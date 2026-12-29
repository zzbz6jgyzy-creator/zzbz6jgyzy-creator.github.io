#!/usr/bin/env python3
"""Exercise the generated security headers in Chromium with local and mocked public routes only.
No external account sign-in, API calls, live video playback or real device location is performed.
"""
import asyncio
import json
import mimetypes
import os
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qs, urlparse
from playwright.async_api import async_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
SITE = 'https://superchargeddaily.com'
PROJECT = json.loads((ROOT / 'members-config.json').read_text())['url'].rstrip('/')
HEADER_BLOCK = subprocess.check_output(['node', '--input-type=module', '-e',
    "import {headers} from './astro/scripts/prepare-legacy.mjs'; process.stdout.write(headers([]).split('\\n\\n')[0]);"], cwd=ROOT, text=True)
HEADERS = dict(line.strip().split(': ', 1) for line in HEADER_BLOCK.splitlines()[1:])
FIXTURE = '''<!doctype html><meta charset="utf-8"><title>Security header compatibility</title>
<iframe id="same" src="/security-frame.html"></iframe>
<iframe id="youtube" src="https://www.youtube-nocookie.com/embed/test"></iframe>
<iframe id="x" src="https://platform.twitter.com/embed/test"></iframe>
<iframe id="trade" src="https://s.tradingview.com/embed/test"></iframe>
<iframe id="ol" src="https://obviouslater.com/embed/test"></iframe>
<script src="https://unlisted.example.test/probe.js"></script>
<script>window.fixtureReady=true</script>'''

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or shutil.which('google-chrome') or shutil.which('chromium'), args=['--no-sandbox', '--disable-dev-shm-usage'])
        c = await browser.new_context(geolocation={'latitude': 53.34, 'longitude': -6.26}, permissions=['geolocation'], timezone_id='Europe/Dublin', service_workers='block')
        oauth = []
        async def route(r):
            u = urlparse(r.request.url)
            if r.request.url.startswith(PROJECT + '/'):
                if u.path == '/auth/v1/authorize':
                    oauth.append(parse_qs(u.query))
                    return await r.fulfill(status=200, content_type='text/html', body='<p>Mock Google authorization</p>')
                return await r.fulfill(status=200, headers={'access-control-allow-origin': SITE, 'access-control-allow-headers': '*', 'content-type': 'application/json'}, body='{}')
            if u.hostname == 'accounts.google.com':
                return await r.fulfill(body='<p>Mock Google authorization</p>', content_type='text/html')
            if u.hostname == 'unlisted.example.test':
                return await r.fulfill(body='window.reportOnlyProbeRan=true;', content_type='text/javascript')
            if u.hostname in ['www.youtube-nocookie.com','platform.twitter.com','s.tradingview.com','obviouslater.com']:
                return await r.fulfill(body='<p>Mock external frame</p>', content_type='text/html')
            if u.hostname == 'outside.example.test':
                return await r.fulfill(body=f'<iframe id="cross" src="{SITE}/security-frame.html"></iframe>', content_type='text/html')
            if u.hostname != 'superchargeddaily.com':
                return await r.abort()
            if u.path == '/security-fixture.html':
                return await r.fulfill(body=FIXTURE, headers=HEADERS, content_type='text/html')
            if u.path == '/security-frame.html':
                return await r.fulfill(body='<p>Same-origin content</p>', headers=HEADERS, content_type='text/html')
            if u.path == '/data/launch-viewing.json':
                return await r.fulfill(body=(ROOT/'tests/fixtures/launch-viewing.json').read_text(),headers=HEADERS,content_type='application/json')
            if u.path == '/members-config.json':
                cfg=json.loads((ROOT/'members-config.json').read_text());cfg['enabled']=True
                return await r.fulfill(body=json.dumps(cfg), headers=HEADERS, content_type='application/json')
            f=ROOT/(u.path.lstrip('/') or 'index.html')
            if f.is_file() and ROOT in f.resolve().parents:
                return await r.fulfill(body=f.read_bytes(), headers=HEADERS, content_type=mimetypes.guess_type(str(f))[0] or 'application/octet-stream')
            return await r.abort()
        await c.route('**/*',route)
        page=await c.new_page()
        response=await page.goto(SITE+'/security-fixture.html')
        assert response.headers['x-frame-options']=='SAMEORIGIN'
        assert 'content-security-policy-report-only' in response.headers and 'content-security-policy' not in response.headers
        assert response.headers['referrer-policy']=='strict-origin-when-cross-origin'
        assert response.headers['permissions-policy']=='camera=(), microphone=(), payment=(), usb=()'
        assert await page.evaluate('!!window.fixtureReady && !!window.reportOnlyProbeRan'), 'report-only must never block a resource'
        await expect(page.frame_locator('#same').get_by_text('Same-origin content')).to_be_visible()
        for name in ['youtube','x','trade','ol']:
            await expect(page.frame_locator('#'+name).get_by_text('Mock external frame')).to_be_visible()
        print('PASS: report-only policy, same-origin viewer and external embeds',flush=True)
        console=[];page.on('console',lambda msg:console.append(msg.text))
        await page.goto('https://outside.example.test/',wait_until='load')
        assert not await page.frame_locator('#cross').get_by_text('Same-origin content').is_visible(), 'cross-site inbound iframe should be refused'
        assert any('X-Frame-Options' in s or 'sameorigin' in s.lower() for s in console),console
        print('PASS: cross-site inbound framing rejected',flush=True)
        await c.grant_permissions(['geolocation'], origin=SITE)
        await c.add_init_script("""Object.defineProperty(navigator.geolocation,'getCurrentPosition',{value:(ok,fail)=>{navigator.permissions.query({name:'geolocation'}).then(p=>p.state==='granted'?ok({coords:{latitude:53.34,longitude:-6.26}}):fail({code:1}))}})""")
        await page.clock.set_fixed_time(datetime(2026,10,24,16,tzinfo=timezone.utc)); await page.goto(SITE+'/see-the-launch.html',wait_until='domcontentloaded')
        await page.wait_for_selector('.lv-enhanced');await page.locator('#lv-geo').click()
        await expect(page.locator('#lv-location-status')).to_contain_text('53.34°, -6.26°', timeout=15000)
        await page.locator('#lv-map').scroll_into_view_if_needed()
        load_map = page.get_by_role('button',name='Load map',exact=True)
        if await load_map.is_visible():
            await load_map.click()
        await expect(page.locator('#lv-map svg').first).to_be_visible(timeout=20000)
        print('PASS: real launch-viewer map and simulated browser geolocation',flush=True)
        await page.goto(SITE+'/members.html',wait_until='domcontentloaded')
        await page.get_by_role('button',name='Continue with Google',exact=True).click(timeout=15000, no_wait_after=True)
        await expect(page.get_by_text('Mock Google authorization')).to_be_visible(timeout=15000)
        assert oauth and oauth[0]['provider']==['google'] and oauth[0].get('code_challenge') and oauth[0]['code_challenge_method']==['s256'] and oauth[0]['redirect_to']==[SITE+'/members.html'],oauth
        print('PASS: real member OAuth initiation and mocked Google authorization endpoint, no live sign-in',flush=True)
        await browser.close()

asyncio.run(main())
