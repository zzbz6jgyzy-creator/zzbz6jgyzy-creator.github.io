'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { ll2Events, pickNextEvent } = require('../scripts/live-home-pick');
const home = require('../home-next');
const liveJs = fs.readFileSync(require.resolve('../live.js'), 'utf8');
const countdownJs = fs.readFileSync(require.resolve('../event-countdown.js'), 'utf8');

const id = '8fca9e92-5fe8-405e-8713-a4c9ccff9c95';
const start = Date.parse('2026-12-10T14:00:00Z');
const end = Date.parse('2026-12-10T15:20:00Z');
const launch = {
  id, name: 'Falcon 9 Block 5 | NROL-53',
  net: new Date(start).toISOString(), window_end: new Date(end).toISOString(),
  status: { abbrev: 'Go' }, net_precision: { abbrev: 'MIN' },
};
const next = { ...launch, id: 'later', name: 'Falcon 9 | Next mission',
  net: '2026-12-13T00:20:00Z', window_end: '2026-12-13T04:20:00Z' };
const choose = (now, rows = [launch, next], curated = []) => pickNextEvent(
  curated.concat(ll2Events({ results: rows }, curated, undefined, now)), { now },
);
const label = (e, now) => home.html(e, { dateText: e.start, chip: 'UTC', url: e.fallbackUrl, now });

test('build keeps NROL-53 through the real close, including during a hold', () => {
  for (const now of [start - 1, start, end - 1]) {
    const event = choose(now, [{ ...launch, status: { abbrev: 'Hold' } }, next]);
    assert.equal(event.id, 'll2-' + id);
    assert.equal(Date.parse(event.end), end);
    const html = label(event, now);
    assert.match(html, /data-open-label="Launch window open"/);
    assert.match(html, new RegExp('/calendar.html\\?event=ll2-' + id));
    assert.match(html, /Mission details/);
    assert.doesNotMatch(html, /Live now|Official coverage/);
    if (now >= start) assert.match(html, /data-cd-label>Launch window open/);
  }
  assert.equal(choose(end).id, 'll2-later');
});

test('missing or invalid windows and terminal/in-flight statuses never imply a webcast', () => {
  for (const window_end of [undefined, 'not a date', launch.net]) {
    const event = choose(start - 1, [{ ...launch, window_end }]);
    assert.equal(Date.parse(event.end), start);
    assert.equal(choose(start, [{ ...launch, window_end }]), null);
  }
  for (const abbrev of ['TBD', 'In Flight', 'Success', 'Failure', 'Partial Failure', 'Scrubbed', 'Cancelled']) {
    assert.equal(choose(start + 1, [{ ...launch, status: { abbrev } }]), null);
  }
});

test('curated coverage takes precedence and an explicit live state still takes the live slot', () => {
  const curated = { id: 'nrol53', title: 'NROL-53', page: 'starship', start: launch.net,
    end: launch.window_end, status: 'scheduled', provider: 'x',
    fallbackUrl: 'https://x.com/i/broadcasts/testStream' };
  const now = start + 1;
  assert.equal(choose(now, [launch, next], [curated]).id, curated.id);
  assert.match(label(curated, now), /Official coverage/);
  assert.match(label(curated, now), /https:\/\/x.com\/i\/broadcasts\/testStream/);
  assert.equal(choose(now, [launch, next], [{ ...curated, status: 'live' }]), null);
});

function browserAt(initial, rows = [launch, next]) {
  let now = initial, timer;
  class Clock extends Date { static now() { return now; } }
  const mainSlot = { classList: { contains: () => true }, style: {} };
  const attrs = new Set(['data-prebuilt']);
  let visible = true;
  const section = {
    classList: { add() {} }, innerHTML: 'initial stale markup', parentElement: mainSlot,
    removeAttribute: (key) => attrs.delete(key), remove: () => { visible = false; },
  };
  const document = {
    currentScript: { dataset: { page: 'home' } },
    querySelector(selector) {
      if (visible && selector === 'section.lv[data-prebuilt]' && attrs.has('data-prebuilt')) return section;
      if (visible && selector === 'section.lv.lv-home-next' && !attrs.has('data-prebuilt')) return section;
      return null;
    },
  };
  const window = { SDHomeNext: home, SDCountdown: { tick() {} } };
  const fetch = async (url) => ({ ok: true, json: async () => url.startsWith('/live-data.json')
    ? { events: [] } : url === '/data/launches.json' ? { results: rows } : { events: {} } });
  vm.runInNewContext(liveJs, { window, document, fetch, Date: Clock, URLSearchParams, location: { search: '' },
    matchMedia: () => ({ matches: true }), setTimeout(fn, ms) { timer = { fn, ms }; } });
  return { section, settle: () => new Promise(setImmediate), advance(t) {
    now = t; assert.ok(timer && timer.ms > 0); const fn = timer.fn; timer = null; fn();
  } };
}

test('browser reuses the compact slot, then updates the title, time and href together on close', async () => {
  const b = browserAt(start - 30000);
  await b.settle();
  assert.match(b.section.innerHTML, /NROL-53/);
  b.advance(start + 100);
  await b.settle();
  assert.match(b.section.innerHTML, new RegExp('data-end="' + launch.window_end.replace('.', '\\.') + '"'));
  assert.doesNotMatch(b.section.innerHTML, /Next mission|Live now/);
  b.advance(end + 100);
  await b.settle();
  assert.match(b.section.innerHTML, /Next mission/);
  assert.match(b.section.innerHTML, /calendar\.html\?event=ll2-later/);
  assert.match(b.section.innerHTML, /datetime="2026-12-13T00:20:00Z"/);
  assert.doesNotMatch(b.section.innerHTML, /NROL-53/);
});

test('fresh browser load during the open window matches the build picker', async () => {
  const b = browserAt(start + 900000);
  await b.settle();
  assert.match(b.section.innerHTML, /NROL-53/);
  assert.match(b.section.innerHTML, /Mission details/);
  assert.doesNotMatch(b.section.innerHTML, /Live now/);
});

test('the ticking countdown displays the launch window, not a live claim', () => {
  const attrs = new Map([
    ['data-start', launch.net], ['data-end', launch.window_end],
    ['data-open-label', 'Launch window open'], ['data-open-prefix', 'Closes in '],
    ['data-after-label', 'Window closed'],
  ]);
  const label = {}, time = { textContent: '' };
  const el = { querySelector(k) { return k === '[data-cd-label]' ? label : k === '[data-cd-time]' ? time : null; },
    getAttribute: (k) => attrs.get(k) ?? null, setAttribute: (k, v) => attrs.set(k, v),
    removeAttribute: (k) => attrs.delete(k), hasAttribute: (k) => attrs.has(k) };
  const window = {};
  vm.runInNewContext(countdownJs, { window, Date, URLSearchParams, location: { search: '' },
    document: { readyState: 'loading', addEventListener() {} } });
  window.SDCountdown.render(el, start + 900000);
  assert.equal(label.textContent, 'Launch window open');
  assert.equal(time.textContent, 'Closes in 01:05:00');
  window.SDCountdown.render(el, end);
  assert.equal(label.textContent, 'Window closed');
});
