import test from "node:test";
import assert from "node:assert/strict";
import events from "../workers/sd-events/sd-events.js";
import boards from "../workers/aljr-boards.js";

const origin = "https://superchargeddaily.com";
const make = (path, method = "GET", headers = {}, body) =>
  new Request("https://workers.example.invalid" + path, { method, headers, body });
const fromSite = (headers = {}) => ({ Origin: origin, ...headers });
function fixtures() {
  const values = new Map(), writes = [], keys = [];
  const kv = {
    async get(key, format) {
      if (Array.isArray(key)) return new Map(key.map(k => [k, values.get(k) ?? null]));
      const v = values.get(key) ?? null;
      return format === "json" ? JSON.parse(v) : v;
    },
    async put(key, value) { writes.push(key); values.set(key, value); },
    async list({ prefix, limit }) {
      const match = [...values.keys()].filter(k => k.startsWith(prefix));
      return { list_complete: match.length <= limit, keys: match.slice(0, limit).map(name => ({ name })) };
    },
  };
  const yes = { async limit({ key }) { keys.push(key); return { success: true }; } };
  const no = { async limit() { return { success: false }; } };
  return { values, writes, keys, yes, no, config: {
    EVENTS: kv, BOARDS: kv, EVENT_LIMITER: yes, STATS_LIMITER: yes,
    BOARD_READ_LIMITER: yes, BOARD_WRITE_LIMITER: yes, STATS_TOKEN: "test-secret",
  } };
}

test("site beacon allows the existing bodyless POST and bounds the stored route", async () => {
  const f = fixtures();
  for (const [page, expected] of [["/updates.html", "/updates.html"], ["/future-route.html", "/other"]]) {
    const r = await events.fetch(make("/e?n=theme_toggle&p=" + encodeURIComponent(page), "POST", fromSite()), f.config);
    assert.equal(r.status, 204);
    assert.equal(r.headers.get("Access-Control-Allow-Origin"), origin);
    assert.ok(f.writes.includes("page:theme_toggle:" + expected));
  }
  assert.ok(f.writes.every(x => /^day:|^page:/.test(x)));
});

test("unknown event, unconfigured write limiter and unrelated site cause no analytics writes", async () => {
  const f = fixtures();
  assert.equal((await events.fetch(make("/e?n=unknown", "POST", fromSite()), f.config)).status, 400);
  assert.equal((await events.fetch(make("/e?n=theme_toggle", "POST", { Origin: "https://example.invalid" }), f.config)).status, 403);
  assert.equal((await events.fetch(make("/e?n=theme_toggle", "POST", fromSite()), { ...f.config, EVENT_LIMITER: undefined })).status, 503);
  const throttled = await events.fetch(make("/e?n=theme_toggle", "POST", fromSite()), { ...f.config, EVENT_LIMITER: f.no });
  assert.equal(throttled.status, 429);
  assert.equal(throttled.headers.get("Retry-After"), "60");
  assert.deepEqual(f.writes, []);
});

test("analytics stats require owner authorization and still report existing counts", async () => {
  const f = fixtures(), date = new Date().toISOString().slice(0, 10);
  f.values.set("day:" + date + ":theme_toggle", "2");
  f.values.set("page:theme_toggle:/updates.html", "3");
  assert.equal((await events.fetch(make("/stats?days=30"), f.config)).status, 401);
  const r = await events.fetch(make("/stats?days=30", "GET", { Authorization: "Bearer test-secret" }), f.config);
  assert.equal(r.status, 200);
  const data = await r.json();
  assert.equal(data.totals.theme_toggle, 2);
  assert.equal(data.topPages.theme_toggle["/updates.html"], 3);
  assert.equal(data.topPagesTruncated, false);
});

test("legacy board public reads and trusted CORS preflight still work", async () => {
  const f = fixtures();
  const r = await boards.fetch(make("/"), f.config);
  assert.deepEqual((await r.json()).boards, { catch: [], staging: [], robotaxi: [] });
  assert.equal(r.headers.get("Access-Control-Allow-Origin"), null);
  const cors = await boards.fetch(make("/catch", "OPTIONS", fromSite({ "Access-Control-Request-Method": "POST" })), f.config);
  assert.equal(cors.status, 204);
  assert.equal(cors.headers.get("Access-Control-Allow-Origin"), origin);
});

test("well-formed scores stay sortable; immediate replay returns one row", async () => {
  const f = fixtures(), post = payload => boards.fetch(make("/catch", "POST", fromSite({ "Content-Type": "application/json" }), JSON.stringify(payload)), f.config);
  const a = await (await post({ name: "test pilot", score: 1200, flights: 3 })).json();
  const b = await (await post({ name: "test pilot", score: 1200, flights: 3 })).json();
  assert.ok(a.id);
  assert.equal(a.id, b.id);
  assert.equal(b.rows.length, 1);
  assert.equal(f.writes.length, 1);
  const c = await (await post({ name: "alex", score: 1600, flights: 4 })).json();
  assert.deepEqual(c.rows.map(row => row.score), [1600, 1200]);
});

test("board validates size and field types before storage", async () => {
  const f = fixtures(), post = (body, extra) => boards.fetch(make("/catch", "POST", fromSite({ "Content-Type": "application/json", ...extra }), body), f.config);
  assert.equal((await post(JSON.stringify({ name: "tester", score: "800", flights: 2 }))).status, 400);
  assert.equal((await post(JSON.stringify({ name: "tester", score: 800, flights: 1000 }))).status, 400);
  assert.equal((await post(JSON.stringify({ name: "tester", score: 800, flights: 2 }), { "Content-Length": "1025" })).status, 413);
  assert.deepEqual(f.writes, []);
});
