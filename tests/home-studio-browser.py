"""Homepage discovery, responsive layout and mocked newsletter handoffs.

No request is allowed to reach Beehiiv, analytics or another external service.
HOME_PREVIEW_BASE_ROOT optionally supplies the PR's base checkout for honest
before/after previews; that checkout is captured, never mutated or asserted.
"""
import asyncio, base64, json, mimetypes, os, shutil
from pathlib import Path
from urllib.parse import urlparse, parse_qs
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://superchargeddaily.com'
OUT = Path('/tmp/home-studio')
OUT.mkdir(exist_ok=True)
SCENARIOS = [
    (320, 'dark', 'normal'), (390, 'dark', 'normal'),
    (768, 'dark', 'normal'), (1440, 'dark', 'normal'),
    (390, 'light', 'normal'), (1440, 'light', 'normal'),
    (320, 'dark', 'nojs'), (390, 'dark', 'nojs'),
    (390, 'dark', 'offline'),
    (320, 'dark', 'large-text'), (390, 'dark', 'large-text'),
]


def route_for(root, mode, requested, signups, analytics):
    async def route(r):
        u = urlparse(r.request.url)
        requested.append(r.request.url)
        if u.hostname == 'alexs-newsletter-84b17e.beehiiv.com':
            signups.append(r.request.url)
            return await r.fulfill(body='<h1>Mock newsletter confirmation</h1>', content_type='text/html')
        if u.hostname == 'sd-events.superchargeddaily.workers.dev':
            analytics.append(r.request.url)
            return await r.fulfill(status=204)
        if u.hostname != 'superchargeddaily.com':
            return await r.abort()
        rel = u.path.lstrip('/') or 'index.html'
        if mode == 'offline' and (rel.endswith('.json') or rel == 'dispatch.html'):
            return await r.abort()
        if rel == 'members-config.json':
            return await r.fulfill(body='{"enabled":false}', content_type='application/json')
        if rel == 'live-data.json':
            # No live event: a launch in progress adds a banner that pushes the showcase below the first screen,
            # so the real file made this test pass or fail depending on the time of day.
            return await r.fulfill(body='{"updated":"2026-01-01T00:00:00Z","events":[]}', content_type='application/json')
        f = root / rel
        if f.is_file() and root in f.resolve().parents:
            return await r.fulfill(body=f.read_bytes(), content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
        return await r.abort()
    return route


async def settled(page):
    await page.wait_for_timeout(500)
    await page.evaluate('document.fonts.ready')


async def preview(page, name, locator=None):
    jpg = OUT / (name + '.jpg')
    await (locator or page).screenshot(path=str(jpg), type='jpeg', quality=58, animations='disabled')
    print('HOME_HOOK_PREVIEW ' + jpg.name + ' ' + base64.b64encode(jpg.read_bytes()).decode(), flush=True)


async def no_overlap(page, selectors, label):
    boxes = [await page.locator(s).bounding_box() for s in selectors]
    assert all(b and b['height'] > 0 for b in boxes), (label, 'Visible content needs real layout boxes', boxes)
    assert all(boxes[i]['y'] + boxes[i]['height'] <= boxes[i + 1]['y'] + 2 for i in range(len(boxes) - 1)), (label, 'Content overlaps or reading order changed', boxes)


async def focus_is_visible(page):
    await page.wait_for_function('document.activeElement.id === "hs-hero-email"')
    field = await page.locator('#hs-hero-email').bounding_box()
    nav = await page.locator('.pn').bounding_box()
    assert field and field['y'] >= (nav['y'] + nav['height'] if nav else 0) - 1, ('Focused email hidden by navigation', field, nav)
    assert field['y'] + field['height'] <= page.viewport_size['height'], ('Focused email below viewport', field)


async def capture_before(browser):
    base = os.environ.get('HOME_PREVIEW_BASE_ROOT')
    if not base:
        return
    base = Path(base).resolve()
    assert (base / 'index.html').is_file(), 'Before preview must come from an actual base checkout'
    for width, theme in [(390, 'dark'), (390, 'light'), (1440, 'dark')]:
        context = await browser.new_context(viewport={'width': width, 'height': 844}, reduced_motion='reduce', service_workers='block')
        await context.add_init_script('localStorage.setItem("sd-theme", ' + json.dumps(theme) + ')')
        await context.route('**/*', route_for(base, 'normal', [], [], []))
        page = await context.new_page()
        await page.goto(SITE + '/', wait_until='domcontentloaded')
        await settled(page)
        await preview(page, f'before-{width}-{theme}')
        await context.close()


async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('google-chrome') or shutil.which('chromium'), args=['--no-sandbox', '--disable-dev-shm-usage'])
        await capture_before(browser)
        for width, theme, mode in SCENARIOS:
            height = 667 if width == 320 else 844
            context = await browser.new_context(viewport={'width': width, 'height': height}, java_script_enabled=mode != 'nojs', reduced_motion='reduce', service_workers='block')
            await context.add_init_script('localStorage.setItem("sd-theme", ' + json.dumps(theme) + ')')
            await context.add_init_script("window.__homeCLS=0;window.__homeShifts=[];new PerformanceObserver(l=>l.getEntries().forEach(e=>{if(!e.hadRecentInput){window.__homeCLS+=e.value;window.__homeShifts.push({value:e.value,start:e.startTime,sources:e.sources.map(s=>({tag:s.node?.tagName,cls:s.node?.className,from:s.previousRect,to:s.currentRect}))})}})).observe({type:'layout-shift',buffered:true})")
            page = await context.new_page()
            errors, requested, signups, analytics = [], [], [], []
            page.on('pageerror', lambda e: errors.append(str(e)))
            await context.route('**/*', route_for(ROOT, mode, requested, signups, analytics))
            await page.goto(SITE + '/', wait_until='domcontentloaded')
            await settled(page)
            assert await page.locator('h1').count() == 1
            assert await page.locator('[data-newsletter-form]').count() == 1, 'One main signup: the hero form'
            assert (await page.locator('h1').inner_text()).strip() == 'Tesla, SpaceX and SpaceXSI news'
            assert await page.evaluate('''() => {
                const blocks=['.ds-home-mast','[data-hv-lead]','.ds-home-latest','#newsletter'].map(s=>document.querySelector(s));
                return blocks.every(Boolean) && blocks.every((node,i)=>!i || blocks[i-1].compareDocumentPosition(node)&Node.DOCUMENT_POSITION_FOLLOWING);
            }'''), 'News first: the masthead, the top story and the latest list come before the signup'
            if width <= 600:
                await no_overlap(page, ['.ds-home-mast', '[data-hv-lead]', '.ds-home-latest', '#newsletter'], (width, mode))
                assert await page.locator('#newsletter input[type=email]').evaluate('(i)=>parseFloat(getComputedStyle(i).fontSize)') >= 16, 'Prevent iOS input zoom'
                if mode != 'large-text':
                    art = await page.locator('[data-hv-lead] img').bounding_box()
                    visible_art = max(0, min(height, art['y'] + art['height']) - max(0, art['y']))
                    # A featured event strip (data/event-pages featureUntil) sits above the masthead and pushes the lead down.
                    feature = await page.locator('.hv-feature').bounding_box() if await page.locator('.hv-feature').count() else None
                    visible_art += feature['height'] if feature and feature['y'] < height else 0
                    assert visible_art >= min(150, art['height'] * .6), (width, mode, 'The top story image belongs on the first screen', art, visible_art)
            else:
                lead = await page.locator('[data-hv-lead]').bounding_box()
                side = await page.locator('.hv-front-side').bounding_box()
                if width >= 1100:
                    assert lead['x'] + lead['width'] <= side['x'], 'Desktop: the top story and the two side stories sit side by side'
            email_box = await page.locator('#newsletter input[type=email]').bounding_box()
            assert email_box['width'] >= 130, (width, 'Email field too narrow', email_box)
            button = await page.locator('#newsletter button[type=submit]').bounding_box()
            assert button['height'] >= 44, (width, 'Signup target too small', button)
            if await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'):
                await preview(page, f'overflow-{width}-{theme}')
                print('HOME_OVERFLOW',await page.evaluate('''() => [...document.querySelectorAll('main *')].map(e=>({tag:e.tagName,cls:e.className?.baseVal??e.className,x:e.getBoundingClientRect().x,right:e.getBoundingClientRect().right,width:e.getBoundingClientRect().width})).filter(e=>e.width&& (e.x < -1 || e.right > innerWidth + 1)).slice(0,45)'''),flush=True)
                raise AssertionError((width,theme,mode,'Horizontal overflow'))
            if mode != 'nojs':
                assert await page.evaluate('window.__homeCLS') < .1, (width, theme, 'Layout shift', await page.evaluate('[window.__homeCLS, window.__homeShifts]'))
            assert not any('.mp4' in u for u in requested), 'Homepage must not download autoplay films'
            assert await page.locator('iframe').count() == 0
            if mode != 'nojs':
                assert await page.locator('[data-hv-lead] img').evaluate('(i)=>i.complete && i.naturalWidth>0')
            assert await page.locator('#ds-tools li').count() == 11
            for link in await page.locator('.ds-section-head a').all():
                box = await link.bounding_box()
                assert box['height'] >= 24 and box['width'] >= 24, (width, 'Target below WCAG 2.2 AA (24px)', await link.inner_text(), box)
            assert set(await page.locator('.ds-section-head a').evaluate_all('(a)=>a.map(x=>x.getAttribute("href"))')) >= {'/dispatch.html', '/calendar.html'}, 'Section routes work without JavaScript'
            await page.screenshot(path=str(OUT / f'home-{width}-{theme}-{mode}.png'))
            if mode == 'normal' and (width, theme) in [(390, 'dark'), (390, 'light'), (768, 'dark'), (1440, 'dark')]:
                await preview(page, f'after-{width}-{theme}')
            if mode == 'normal' and width == 1440 and theme == 'dark':
                await preview(page, 'after-toolkit-desktop', page.locator('.hs-tools'))
                expanded = page.locator('[data-hv-feed]')
                assert await expanded.locator('li:visible').count() <= 4
                await expanded.locator('..').get_by_role('button', name='Show all headlines', exact=False).click()
                assert await expanded.locator('li:visible').count() > 4
                await page.goto(SITE + '/', wait_until='domcontentloaded')
                await settled(page)
                await page.locator('.pn a.pn-sub').click()
                await focus_is_visible(page)
            if mode == 'normal' and width == 390 and theme == 'dark':
                await page.locator('.pn .pn-menu').click()
                await page.locator('.pn-sheet .pn-sub-sheet').click()
                await focus_is_visible(page)
                assert not await page.locator('body').evaluate('(e)=>e.classList.contains("pn-lock")')
            if mode in ['normal', 'nojs'] and width in [320, 390] and theme == 'dark':
                form = page.locator('#newsletter form')
                await form.locator('input[type=email]').fill('invalid')
                await form.locator('button').click()
                assert not signups, 'Invalid email cannot leave the website'
                await form.locator('input[type=email]').fill('review@example.com')
                await form.locator('button').click()
                await page.wait_for_url('https://alexs-newsletter-84b17e.beehiiv.com/**')
                query = parse_qs(urlparse(signups[-1]).query)
                assert query['email'] == ['review@example.com']
                assert query['utm_source'] == ['website'] and query['utm_content'] == ['website'] and query['utm_medium'] == ['site-band']
                assert all('review%40example.com' not in u and 'review@example.com' not in u for u in analytics), 'Email must never enter analytics'
            if mode == 'normal' and width in [320, 390] and theme == 'dark':
                # Slim phone bar: hidden while the hero form is on screen, shown once it scrolls away,
                # jumps back to the hero form, and stays closed after the reader dismisses it.
                await page.goto(SITE + '/', wait_until='domcontentloaded')
                await settled(page)
                bar = page.locator('.sd-bar')
                assert await bar.count() == 1 and not await bar.is_visible(), 'Bar waits until the hero form has scrolled away'
                await page.locator('#hs-wire-h').scroll_into_view_if_needed()  # well past the signup, which now sits just above the trackers
                await page.wait_for_timeout(250)
                assert await bar.is_visible(), 'Bar appears once the hero form is off screen'
                box = await bar.bounding_box()
                assert box['height'] <= 72 and box['x'] >= 0 and box['x'] + box['width'] <= width, box
                await bar.get_by_role('link', name='Sign up').click()
                await page.wait_for_timeout(700)
                assert await page.evaluate("document.activeElement && document.activeElement.id") == 'hs-hero-email'
                assert not await bar.is_visible(), 'Bar hides while the hero form is visible'
                await page.locator('#hs-wire-h').scroll_into_view_if_needed()  # well past the signup, which now sits just above the trackers
                await page.wait_for_timeout(250)
                await bar.get_by_role('button', name='Close newsletter bar').click()
                assert await page.locator('.sd-bar').count() == 0
                await page.reload(wait_until='domcontentloaded')
                await settled(page)
                assert await page.locator('.sd-bar').count() == 0, 'Dismissed bar stays away'
                await page.evaluate("localStorage.removeItem('sd-bar-closed')")
            if mode == 'nojs':
                assert not await page.locator('.hs-tool-filters').is_visible()
            if mode == 'offline':
                assert (await page.locator('[data-hv-h]').inner_text()).strip(), 'Saved reporting survives unavailable JSON'
            if mode == 'large-text':
                # Simulate text-only enlargement from measured sizes, so nested spans
                # are enlarged once, without exponential relative-font inheritance.
                await page.evaluate('''() => {
                    const nodes=[...document.querySelectorAll('main h1,main h2,main h3,main p,main a,main button,main input,main strong,main small,main span,main b,main li')];
                    const sizes=nodes.map(n=>{const s=getComputedStyle(n);return [n,parseFloat(s.fontSize),parseFloat(s.lineHeight)]});
                    sizes.forEach(([n,f,l])=>{n.style.setProperty('font-size',f*2+'px','important');if(Number.isFinite(l))n.style.setProperty('line-height',l*2+'px','important')});
                }''')
                await page.wait_for_timeout(100)
                assert not await page.evaluate('document.documentElement.scrollWidth > innerWidth + 1'), '200% text needs a single reading column'
                await no_overlap(page, ['.ds-home-mast', '[data-hv-lead]', '.ds-home-latest', '#newsletter'], '200% text')
                for selector in ['#hs-hero-email', '#newsletter button[type=submit]', '.ds-home-latest .ds-section-head a']:
                    box = await page.locator(selector).bounding_box()
                    assert box and box['width'] > 0 and box['x'] >= -1 and box['x'] + box['width'] <= width + 1, ('Enlarged control clipped', selector, box)
                await preview(page, f'after-{width}-large-text')
            assert not errors, (width, theme, mode, errors)
            print(width, theme, mode, 'passed', flush=True)
            await context.close()
        # The browser repaint follows data/home-latest.json: a pin leads until its pinUntil, then the newest card does.
        feed = json.loads((ROOT / 'data/home-latest.json').read_text())
        story = feed['cards'][3]
        for label, until, expected in [('future pin', '2099-01-01T00:00:00Z', story['href']), ('expired pin', '2020-01-01T00:00:00Z', feed['cards'][0]['href'])]:
            context = await browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce', service_workers='block')
            page = await context.new_page()
            errors, served = [], []
            page.on('pageerror', lambda e: errors.append(str(e)))
            await context.route('**/*', with_feed(json.dumps({**feed, 'pins': [{**story, 'pinUntil': until}]}), served, route_for(ROOT, 'normal', [], [], [])))
            await page.goto(SITE + '/', wait_until='domcontentloaded')
            await settled(page)
            assert served, (label, 'feed not requested')
            await page.wait_for_function('h=>document.querySelector("[data-hv-lead]").getAttribute("href")===h', arg=expected, timeout=5000)
            assert not errors, (label, errors)
            print(label, 'passed', flush=True)
            await context.close()
        # Force a different cached lead with actual generated variants, not a fictional URL.
        responsive_story = next((c for c in feed['cards'][1:] if c.get('imageSets') and c.get('img') != feed['cards'][0].get('img')), None)
        assert responsive_story, 'Expected a second story with responsive image variants'
        context = await browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, reduced_motion='reduce', service_workers='block')
        page = await context.new_page()
        served, requested, errors = [], [], []
        page.on('pageerror', lambda e: errors.append(str(e)))
        await context.route('**/*', with_feed(json.dumps({**feed, 'pins': [{**responsive_story, 'pinUntil': '2099-01-01T00:00:00Z'}]}), served, route_for(ROOT, 'normal', requested, [], [])))
        await page.goto(SITE + '/', wait_until='domcontentloaded')
        await page.wait_for_function('h=>document.querySelector("[data-hv-lead]").getAttribute("href")===h', arg=responsive_story['href'])
        await page.wait_for_function('src=>{const i=document.querySelector("[data-hv-img]");return i.complete && !!i.naturalWidth && i.currentSrc!==new URL(src, location.origin).href}', arg=responsive_story['img'])
        for fmt, srcset in responsive_story['imageSets'].items():
            assert await page.locator(f'[data-hv-lead] picture source[type="image/{fmt}"]').get_attribute('srcset') == srcset
        selected = await page.locator('[data-hv-img]').evaluate('(img)=>img.currentSrc')
        assert selected.endswith(('.avif','.webp')), selected
        assert not errors, errors
        await context.close()
        print('responsive refreshed lead passed', flush=True)
        await browser.close()

def with_feed(body, served, fallback):
    async def route(r):
        if urlparse(r.request.url).path != '/data/home-latest.json':
            return await fallback(r)
        served.append(True)
        return await r.fulfill(body=body, content_type='application/json')
    return route

asyncio.run(main())
