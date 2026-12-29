"""Local routed page, no external writes. Real built scripts, downloads and responsive journeys."""
import asyncio,json,mimetypes,os,pathlib,shutil
from datetime import datetime, timedelta, timezone
from urllib.parse import urlparse
from zoneinfo import ZoneInfo
from playwright.async_api import async_playwright,expect
ROOT=pathlib.Path(__file__).resolve().parents[1];SITE='https://superchargeddaily.com';OUT=pathlib.Path(os.environ.get('CALENDAR_SCREENSHOTS','/tmp/calendar-studio'));OUT.mkdir(parents=True,exist_ok=True);DATA=json.loads((ROOT/'data/calendar-studio.json').read_text());KEY='sd-calendar-studio-v1'
# A page restored from the browser cache reports transferSize 0; only that copy re-checks the JSON.
CACHED="(()=>{const get=performance.getEntriesByType.bind(performance);performance.getEntriesByType=t=>t==='navigation'?get(t).map(e=>new Proxy(e,{get:(o,k)=>k==='transferSize'?0:(typeof o[k]==='function'?o[k].bind(o):o[k])})):get(t)})()"
REFRESH_MODES=['source-failed','malformed','older','newer']
# One hour after the committed snapshot, so the bots' next launch refresh can never make it the older one.
NEWER_AT=datetime.fromisoformat(DATA['launchChecked'].replace('Z','+00:00'))+timedelta(hours=1);NEWER=NEWER_AT.strftime('%Y-%m-%dT%H:%M:%SZ')
NEWER_TEXT='Launch times as of '+str(NEWER_AT.astimezone(ZoneInfo('Europe/Dublin')).day)+NEWER_AT.astimezone(ZoneInfo('Europe/Dublin')).strftime(' %b, %H:%M')
F15=next(e for e in DATA['events'] if e.get('id') in ('starship-15','starship-flight-15','starship-f15') or 'flight 15' in (e.get('title') or '').lower())
F15_DATE=F15['date']  # Flight 15 day from the shared calendar; never hard-code it
F15_LA_TIME=datetime.fromisoformat(F15['start'].replace('Z','+00:00')).astimezone(ZoneInfo('America/Los_Angeles')).strftime('%H:%M')
DONE={'done','ended','success','failure','failed','partial','partial failure','cancelled','canceled'}
def search_token(event):
    hay=' '.join(str(event.get(k) or '') for k in ('title','note','where','category')).lower()
    if event['id'].startswith('starlink-'):
        token=event['id'].removeprefix('starlink-')
        if token.lower() in hay:
            return token
    return event['title'] or event['id']
def pick_launch(events):
    upcoming=[e for e in events if e.get('group')=='spacex' and e.get('category')=='Launch' and e.get('precision')=='datetime' and e.get('status','').lower() not in DONE]
    def unique(e):
        token=search_token(e).lower()
        return sum(1 for x in upcoming if token in ' '.join(str(x.get(k) or '') for k in ('title','note','where','category')).lower())==1
    starlink=[e for e in upcoming if e['id'].startswith('starlink-') and unique(e)]
    chosen=(starlink or [e for e in upcoming if unique(e)] or upcoming)[0]
    return chosen
LAUNCH=pick_launch(DATA['events'])
assert LAUNCH['precision']=='datetime'
SEARCH=search_token(LAUNCH)
LAUNCH_START=datetime.fromisoformat(LAUNCH['start'].replace('Z','+00:00'))
EXPECTED_ICS_START=LAUNCH_START.astimezone(timezone.utc).strftime('%Y%m%dT%H%M%SZ')
EXPECTED_LA_TIME=LAUNCH_START.astimezone(ZoneInfo('America/Los_Angeles')).strftime('%H:%M')
async def main():
 async with async_playwright()as p:
  browser=await p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH')or shutil.which('google-chrome')or shutil.which('chromium'),args=['--no-sandbox','--disable-dev-shm-usage'])
  async def context(width=390,mode='normal'):
   c=await browser.new_context(viewport={'width':width,'height':1000},reduced_motion='reduce',java_script_enabled=mode!='no-js',timezone_id='Europe/Dublin',service_workers='block');page=await c.new_page();errors=[];requests=[];page.on('pageerror',lambda e:errors.append(str(e)));page.on('request',lambda r:requests.append(r.url));await c.add_init_script("localStorage.setItem('sd-theme','dark');Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.__copied=text}})")
   if mode=='light':await c.add_init_script("localStorage.setItem('sd-theme','light')")
   if mode=='bad-prefs':await c.add_init_script("localStorage.setItem('"+KEY+"',JSON.stringify({saved:{bad:1},zone:'broken'}))")
   if mode=='blocked-storage':await c.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('blocked')}})")
   if mode in REFRESH_MODES:await c.add_init_script(CACHED)
   async def route(r):
    u=urlparse(r.request.url)
    if u.hostname!='superchargeddaily.com':return await r.abort()
    if mode=='blocked-js'and'/calendar.bundle.'in u.path:return await r.abort()
    if u.path=='/data/calendar-studio.json':
     if mode=='source-failed':return await r.abort()
     if mode=='malformed':return await r.fulfill(body='{"version":1,"events":[]}',content_type='application/json')
     if mode=='older':return await r.fulfill(body=json.dumps({**DATA,'launchChecked':'2020-01-01T00:00Z'}),content_type='application/json')
     if mode=='newer':return await r.fulfill(body=json.dumps({**DATA,'launchChecked':NEWER}),content_type='application/json')
    f=ROOT/(u.path.lstrip('/')or'index.html')
    if f.is_file()and ROOT in f.resolve().parents:return await r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(str(f))[0]or'application/octet-stream')
    return await r.abort()
   await c.route('**/*',route);await page.clock.set_fixed_time(1792857600);await page.goto(SITE+'/calendar.html',wait_until='domcontentloaded')
   if mode in ['no-js','blocked-js']:await page.wait_for_load_state('load')  # a failed calendar script hands back the static listing at load
   if mode not in ['no-js','blocked-js']:await page.wait_for_selector('.cs-enhanced');await page.wait_for_function("document.getElementById('cs-result-count').textContent.length>0")
   return c,page,errors,requests
  checks=[]
  for width in [320,390,768,1440]:
   c,page,errors,requests=await context(width)
   assert await page.locator('h1').count()==1
   for view in ['agenda','month','saved','planning']:
    await page.locator('[data-view='+view+']').click();assert not await page.evaluate('document.documentElement.scrollWidth>innerWidth+1'),(width,view,'overflow')
    if width in [390,1440]:
     await page.evaluate('scrollTo(0,0)');await page.screenshot(path=str(OUT/f'{view}-{width}.png'),full_page=True)
    checks.append([width,view])
   await page.locator('[data-view=agenda]').click()
   assert await page.locator('#cs-results .cs-static-detail').count()==0,'Interactive agenda should not duplicate hidden event details'
   if width==390:
    await page.locator('#cs-category').select_option('Spacewalk')
    await expect(page.locator('#cs-results [data-event-card="iss-us-eva-102"]')).to_have_count(0)
    await expect(page.locator('#cs-results [data-event-card="iss-us-eva-103"]')).to_have_count(0)
    await expect(page.locator('#cs-results [data-event-card="iss-us-eva-104"]')).to_have_count(0)
    await page.locator('#cs-range').select_option('past')
    await expect(page.locator('#cs-results [data-event-card="iss-us-eva-102"]')).to_contain_text('Completed')
    await page.locator('#cs-results [data-open="iss-us-eva-102"]').click()
    await expect(page.locator('#cs-dialog')).to_contain_text('Spacewalk')
    await expect(page.locator('#cs-dialog a[href="https://plus.nasa.gov/scheduled-video/u-s-spacewalk-102/"]').first).to_be_visible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#cs-results [data-event-card="iss-us-eva-103"]')).to_contain_text('Completed')
    await page.locator('#cs-results [data-open="iss-us-eva-103"]').click()
    await expect(page.locator('#cs-dialog')).to_contain_text('12:14–18:23 UTC')
    await expect(page.locator('#cs-dialog')).to_contain_text('Loop B is not yet restored')
    await page.keyboard.press('Escape')
    await expect(page.locator('#cs-results [data-event-card="iss-us-eva-104"]')).to_contain_text('Completed')
    await page.locator('#cs-results [data-open="iss-us-eva-104"]').click()
    await expect(page.locator('#cs-dialog')).to_contain_text('12:06–18:33 UTC')
    await expect(page.locator('#cs-dialog')).to_contain_text('cooling Loop B is operating normally')
    await expect(page.locator('#cs-dialog a[href="https://www.nasa.gov/blogs/spacestation/2026/12/29/astronauts-complete-spacewalk-restore-station-cooling-functionality/"]').first).to_be_visible()
    await page.keyboard.press('Escape')
    await page.locator('#cs-category').select_option('Rollout')
    await expect(page.locator('#cs-results [data-event-card="artemis-iii-short-stack-rollout"]')).to_contain_text('Completed')
    await page.locator('#cs-results [data-open="artemis-iii-short-stack-rollout"]').click()
    await expect(page.locator('#cs-dialog')).to_contain_text('Both calendar times are approximate')
    await page.keyboard.press('Escape')
    await page.locator('#cs-category').select_option('Launch')
    await page.locator('#cs-search').fill('Starship Flight 16')
    await page.locator('#cs-results [data-open="starship-16"]').click()
    await expect(page.locator('#cs-dialog')).to_contain_text('Both stages recovered')
    async with page.expect_download() as mission_info: await page.locator('#cs-dialog-export').click()
    mission_download=await mission_info.value;mission_ics=pathlib.Path(await mission_download.path()).read_text()
    assert 'UID:starship-16@superchargeddaily.com' in mission_ics and 'DTEND:20261222T194600Z' in mission_ics and 'STATUS:CONFIRMED' in mission_ics
    await page.keyboard.press('Escape')
    await page.locator('#cs-search').fill('')
    await page.locator('#cs-range').select_option('upcoming')
    await page.locator('#cs-category').select_option('all')
   await page.locator('#cs-search').fill(SEARCH);await expect(page.locator('#cs-results .cs-event')).to_have_count(1)
   await page.locator('#cs-results [data-save]').click();await expect(page.locator('#cs-saved-count')).to_have_text('1');await page.reload();await page.wait_for_selector('.cs-enhanced');await page.wait_for_function("document.getElementById('cs-result-count').textContent.length>0");await expect(page.locator('#cs-saved-count')).to_have_text('1')
   await page.locator('[data-view=saved]').click();await expect(page.locator('#cs-results .cs-event')).to_have_count(1)
   await page.locator('#cs-results [data-open]').click();assert await page.locator('#cs-dialog').is_visible();await page.locator('#cs-dialog-copy').click();assert 'event='+LAUNCH['id'] in await page.evaluate('window.__copied')
   async with page.expect_download()as info:await page.locator('#cs-dialog-export').click()
   download=await info.value;text=pathlib.Path(await download.path()).read_text();assert 'UID:'+LAUNCH['id']+'@superchargeddaily.com'in text;assert 'DTSTART:'+EXPECTED_ICS_START in text
   await page.keyboard.press('Escape');assert not await page.locator('#cs-dialog').is_visible()
   await page.locator('#cs-zone').select_option('America/Los_Angeles');assert EXPECTED_LA_TIME in await page.locator('#cs-results .cs-event-time').inner_text()
   await page.locator('[data-view=month]').click();cell=page.locator('.cs-month-grid [tabindex="0"]');await cell.focus();old=await cell.get_attribute('data-date');await page.keyboard.press('ArrowRight');assert await page.locator('.cs-month-grid [tabindex="0"]').get_attribute('data-date')!=old;assert await page.locator('.cs-month-grid [tabindex="0"]').evaluate('(e)=>document.activeElement===e')
   async with page.expect_download()as info:await page.locator('#cs-export').click()
   downloaded=await info.value;ics=pathlib.Path(await downloaded.path()).read_text();starts=[line for line in ics.splitlines()if line.startswith('DTSTART')];assert starts and all('202610'in line for line in starts),starts
   await page.locator('[data-month="1"]').click();await expect(page.locator('.cs-month-bar h3')).to_have_text('November 2026')
   await page.locator('.cs-month-grid [data-date="'+F15_DATE+'"]').click()
   await expect(page.locator('.cs-day-panel')).to_contain_text('Starship Flight 15')
   panel=await page.locator('.cs-day-panel').inner_text()
   assert 'Completed' in panel
   assert 'In progress' not in panel
   assert 'Time unconfirmed' not in panel
   assert F15_LA_TIME in panel, (F15_LA_TIME, panel)
   assert not errors,errors;assert not any('ll.thespacedevs.com'in u for u in requests);await c.close()

  # The homepage may pass the launch provider's UUID, while the calendar uses a canonical event id.
  # Verify the exact external-style link and the canonical share URL, even when the mission is not in the active filter.
  aliases=[e for e in DATA['events'] if e.get('providerId') and e['id']!='ll2-'+e['providerId']]
  assert aliases,'Expected a normalized launch with provider ID'
  alias=next((e for e in aliases if e.get('id')=='ussf-494'),aliases[0])
  c,page,errors,requests=await context()
  await page.goto(SITE+'/calendar.html?event=ll2-'+alias['providerId'])
  await expect(page.locator('#cs-dialog')).to_be_visible()
  await expect(page.locator('#cs-dialog h2')).to_have_text(alias['title'])
  assert page.url.endswith('?event='+alias['id']),page.url
  await page.locator('#cs-dialog-save').click()
  await expect(page.locator('#cs-dialog-save')).to_have_attribute('aria-pressed','true')
  await page.keyboard.press('Escape')
  await expect(page.locator('#cs-dialog')).not_to_be_visible()
  assert not errors,errors;await c.close();checks.append('provider deep link')
  for mode in ['light','no-js','blocked-js','bad-prefs','blocked-storage']+REFRESH_MODES:
   c,page,errors,requests=await context(mode=mode)
   if mode in ['no-js','blocked-js']:
    assert await page.locator('.cs-static-only').is_visible();assert await page.locator('.cs-static-detail').count()>40;assert not await page.locator('.cs-toolbar').is_visible()
   elif mode=='blocked-storage':await expect(page.locator('#cs-storage')).to_contain_text('unavailable')
   elif mode in ['source-failed','malformed','older']:await expect(page.locator('#cs-freshness')).to_contain_text('Launch times may be out of date');assert await page.locator('#cs-results .cs-event').count()>0
   elif mode=='newer':await expect(page.locator('#cs-freshness')).to_contain_text(NEWER_TEXT)
   if mode in REFRESH_MODES:assert any('/data/calendar-studio.json'in u for u in requests),(mode,'cached page did not re-check')
   assert not await page.evaluate('document.documentElement.scrollWidth>innerWidth+1'),mode;assert not errors,errors;await c.close();checks.append(mode)
  # The frozen clock above also replaces performance, hiding how the page arrived. Without it, a page from the network
  # already holds the newest snapshot and must not download it again.
  c=await browser.new_context(viewport={'width':390,'height':1000},service_workers='block');page=await c.new_page();requests=[];page.on('request',lambda r:requests.append(r.url))
  async def plain(r):
   u=urlparse(r.request.url);f=ROOT/(u.path.lstrip('/')or'index.html')
   if u.hostname=='superchargeddaily.com'and f.is_file()and ROOT in f.resolve().parents:return await r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(str(f))[0]or'application/octet-stream')
   return await r.abort()
  await c.route('**/*',plain);await page.goto(SITE+'/calendar.html');await page.wait_for_selector('.cs-enhanced');await page.wait_for_load_state('networkidle')
  assert await page.evaluate("performance.getEntriesByType('navigation')[0].transferSize>0");assert not any('/data/calendar-studio.json'in u for u in requests),'network page re-fetched its own data';await c.close();checks.append('network-copy')
  await browser.close();(OUT/'results.json').write_text(json.dumps({'passed':checks},indent=2));print('Passed calendar responsive journeys, exports, time zones, keyboard and fallback cases:',len(checks))
asyncio.run(main())
