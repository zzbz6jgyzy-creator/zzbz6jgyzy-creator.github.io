"""FSD tracker: responsive layout, no-JS and blocked-JS fallbacks, tooltips and table view (no network)."""
import asyncio, mimetypes, os, shutil
from pathlib import Path
from urllib.parse import urlparse
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://superchargeddaily.com'
OUT = Path('/tmp/fsd-tracker')
OUT.mkdir(exist_ok=True)


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('google-chrome') or shutil.which('chromium'),
            args=['--no-sandbox', '--disable-dev-shm-usage'])
        cases = [(320, 'dark', 'normal'), (360, 'dark', 'normal'), (390, 'dark', 'normal'), (768, 'dark', 'normal'), (1440, 'dark', 'normal'),
                 (390, 'light', 'normal'), (1440, 'light', 'normal'), (390, 'dark', 'nojs'), (390, 'dark', 'blocked-js')]
        for width, theme, mode in cases:
            ctx = await browser.new_context(viewport={'width': width, 'height': 1000}, java_script_enabled=mode != 'nojs', accept_downloads=True,
                                            reduced_motion='reduce', service_workers='block')
            await ctx.add_init_script(f"try{{localStorage.setItem('sd-theme','{theme}')}}catch(e){{}}")
            page = await ctx.new_page()
            errors, hosts = [], set()
            page.on('pageerror', lambda e: errors.append(str(e)))

            async def route(r):
                u = urlparse(r.request.url)
                hosts.add(u.hostname)
                if u.hostname != 'superchargeddaily.com':
                    return await r.abort()
                if mode == 'blocked-js' and 'fsd-tracker.bundle.' in u.path:
                    return await r.abort()
                f = ROOT / u.path.lstrip('/')
                if f.is_file() and ROOT in f.resolve().parents:
                    return await r.fulfill(body=f.read_bytes(), content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
                return await r.abort()

            await ctx.route('**/*', route)
            await page.goto(SITE + '/fsd-tracker.html', wait_until='domcontentloaded')
            await page.wait_for_timeout(400)
            tag = f'{width}-{theme}-{mode}'
            assert await page.locator('h1').count() == 1, tag
            assert not await page.evaluate('document.documentElement.scrollWidth>innerWidth+1'), (tag, 'overflow')
            assert await page.locator('.ft-kpi').count() == 5, tag
            assert await page.locator('#miles svg').count() == 2 and await page.locator('#software .ft-chart').count() == 2, tag
            assert await page.locator('.ft-heat tbody tr').count() == 6, tag
            assert await page.locator('#atlas svg.ft-map').count() == 2 and await page.locator('.ft-tiles li').count() == 27 and await page.locator('.ft-rec li').count() == 13, tag
            assert 'Germany' in await page.locator('.ft-rec li').last.inner_text(), tag
            assert await page.locator('.ft-rec li').last.locator('time').get_attribute('datetime') == '2026-12-22', tag
            assert await page.locator('.ft-meter').count() == 2, tag
            # No overlapping labels in the recognition list (WCAG 1.4.10 at 320 px): chip and link boxes must not intersect.
            for li in await page.locator('.ft-rec li').all():
                chip, link = await li.locator('.ft-chip').bounding_box(), await li.locator('.ft-cite').bounding_box()
                assert chip['x'] + chip['width'] <= link['x'] + 0.5 or link['x'] + link['width'] <= chip['x'] + 0.5 or chip['y'] + chip['height'] <= link['y'] or link['y'] + link['height'] <= chip['y'], (tag, 'chip and source link overlap')
            assert await page.locator('.ft-rel li').count() == 8, tag
            assert await page.locator('.ft-bar').count() == 7, tag
            assert await page.locator('#adoption .ft-table tbody tr').count() == 7, tag
            assert await page.locator('#safety .ft-claims li').count() == 4 and await page.locator('#safety .ft-caveats li').count() == 4, tag
            assert await page.locator('#promises .ft-promise').count() == 18, tag
            for li in await page.locator('#promises .ft-promise').all():
                t, st = await li.locator('h3').bounding_box(), await li.locator('.ft-pstatus').bounding_box()
                assert t['x'] + t['width'] <= st['x'] + 0.5 or st['x'] + st['width'] <= t['x'] + 0.5 or t['y'] + t['height'] <= st['y'] or st['y'] + st['height'] <= t['y'], (tag, 'promise title and status overlap')
            assert await page.locator('#next .ft-refresh tbody tr').count() == 5 and await page.locator('.sd-band').count() == 1, tag
            assert (await page.locator('#ft-pick').is_visible()) == (mode != 'nojs' and mode != 'blocked-js'), (tag, 'picker needs script')
            # One Save image button per drawn chart, only with script.
            assert await page.locator('.ft-save').count() == (5 if mode == 'normal' else 0), tag
            for card in await page.locator('.ft-fig:has(.ft-save)').all():
                src = (await card.locator('figcaption, .ft-event-foot').first.inner_text()).strip()
                assert len(src) > 20, (tag, 'every share image has a source line', src)
            if mode == 'normal' and width == 1440 and theme == 'dark':
                async with page.expect_download() as dl:
                    await page.locator('#adoption .ft-save').focus()
                    await page.keyboard.press('Enter')
                assert await page.evaluate("document.activeElement.classList.contains('ft-save')"), (tag, 'keyboard focus stays on the button')
                await page.wait_for_function("document.querySelector('#adoption .ft-save-msg').textContent==='Image saved'")
                png = Path(await (await dl.value).path()).read_bytes()
                assert png[:8] == b'\x89PNG\r\n\x1a\n' and int.from_bytes(png[16:20], 'big') == 1200 and int.from_bytes(png[20:24], 'big') == 630, (tag, 'share image is a 1200x630 PNG')
            if mode == 'normal' and width == 390 and theme == 'dark':
                def garage(car):
                    return "localStorage.setItem('sd-my-tesla-garage-v2', JSON.stringify({schema:2,activeId:'a',cars:[" + car + "]}));localStorage.removeItem('sd-fsd-country')"
                # Owner-confirmed computer is echoed as entered; no FSD eligibility is asserted.
                await page.evaluate(garage("{id:'a',model:'S',year:2018,cc:'NL',hw:'hw25'}"))
                await page.reload(wait_until='domcontentloaded')
                await page.wait_for_timeout(300)
                assert await page.locator('#ft-pick-sel').input_value() == 'NL', (tag, 'country comes from the saved car')
                car = await page.locator('#ft-car-out').inner_text()
                assert 'HW2.5' in car and 'as you confirmed' in car and 'lists FSD' not in car, (tag, car)
                # No confirmed computer: say so, never guess from the year.
                await page.evaluate(garage("{id:'a',model:'Y',year:2023,cc:'DE'}"))
                await page.reload(wait_until='domcontentloaded')
                await page.wait_for_timeout(300)
                car = await page.locator('#ft-car-out').inner_text()
                assert 'not confirmed' in car and 'HW3' not in car and 'HW4' not in car, (tag, car)
                # A confirmed 'no Autopilot computer' is echoed, not reported as unconfirmed.
                await page.evaluate(garage("{id:'a',model:'Y',year:2017,cc:'DE',hw:'none'}"))
                await page.reload(wait_until='domcontentloaded')
                await page.wait_for_timeout(300)
                car = await page.locator('#ft-car-out').inner_text()
                assert 'no Autopilot computer' in car and 'not confirmed' not in car, (tag, car)
                # A hostile garage record must not break the rest of the script.
                await page.evaluate(garage("{id:'a',model:'constructor',year:2023,cc:'DE',hw:'toString'}"))
                await page.reload(wait_until='domcontentloaded')
                await page.wait_for_timeout(300)
                assert not await page.locator('#ft-car').is_visible() and await page.locator('.ft-save').count() == 5, (tag, 'hostile garage')
                await page.evaluate("localStorage.removeItem('sd-my-tesla-garage-v2')")
            assert not errors, (tag, errors)
            # The table view is a native <details>, so it works with no script.
            await page.locator('#adoption .ft-table-view summary').click()
            assert await page.locator('#adoption .ft-table').is_visible(), tag
            if width <= 700:
                assert not await page.locator('#adoption .ft-desk').is_visible(), tag
                assert await page.locator('#adoption .ft-hbars li').count() == 7, tag
                assert await page.locator('#adoption .ft-hbars').is_visible(), tag
            else:
                assert await page.locator('#adoption .ft-desk').is_visible() and not await page.locator('#adoption .ft-phone').is_visible(), tag
            if mode in ('normal',) and width > 700:
                await page.locator('.ft-bar').nth(6).focus()
                tip = page.locator('.ft-tip')
                assert await tip.is_visible(), tag
                assert '1.74 million' in await tip.inner_text(), tag
                await page.keyboard.press('Escape')
                assert not await tip.is_visible(), tag
            visible_svgs = [await el.is_visible() for el in await page.locator('#miles .ft-chart, #software .ft-chart').all()]
            assert visible_svgs.count(True) == 2, (tag, 'one miles and one software chart visible per width')
            step = page.locator('#europe .ft-desk svg')
            assert (await step.is_visible()) == (width > 700), (tag, 'step chart only on wide screens; the dated list is always there')
            for el in await page.locator('.ft a.ft-cite, .ft summary, .ft-jump a').all():
                box = await el.bounding_box()
                if box:
                    assert box['height'] >= 24, (tag, 'target size')
            if width in (390, 1440) and mode == 'normal':
                await page.screenshot(path=str(OUT / f'{tag}.png'), full_page=True)
            await ctx.close()
        await browser.close()
    print('FSD tracker browser checks passed.')


asyncio.run(main())
