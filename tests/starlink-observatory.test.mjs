import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {execFileSync} from 'node:child_process';
const ctx={};vm.createContext(ctx);for(const p of ['starlink-model.js','starlink-view.js'])vm.runInContext(fs.readFileSync(p,'utf8'),ctx);
const M=ctx.SDStarlink,data=JSON.parse(fs.readFileSync('data/starlink-observatory.json'));
const copy=()=>structuredClone(data);
test('count categories reconcile, including failed orbital attempts and prototypes',()=>{M.validate(data);assert.equal(data.totals.launched-data.totals.down,data.totals.inOrbit);assert.equal(data.other.launched,62);assert.ok(data.totals.down-data.totals.failedToOrbit>=0);});
test('reject misleading count replacements and generation mismatches',()=>{let d=copy();// The tracked-orbit count can equal McDowell's in-orbit total on a given day (11,204 on 9 Nov 2026); then the swap is not a change, so also try one off.
for(const n of new Set([d.orbits.count,d.totals.inOrbit+1])){if(n===data.totals.inOrbit)continue;d=copy();d.totals.inOrbit=n;assert.throws(()=>M.validate(d));}d=copy();d.generations[0].working++;assert.throws(()=>M.validate(d));d=copy();d.totals.working=d.totals.inOrbit+1;assert.throws(()=>M.validate(d));});
test('altitude distribution counts only valid propagation records',()=>{assert.equal(data.orbits.altitudes.reduce((n,b)=>n+b.count,0),data.orbits.valid);assert.ok(data.orbits.valid<=data.orbits.count);assert.ok(data.orbits.points.every(([lon,lat,,h])=>Math.abs(lon)<=180&&Math.abs(lat)<=90&&h>=80));});
test('freshness follows source epoch rather than a page build clock',()=>{const now=Date.parse('2026-10-23T12:00:00Z');assert.equal(M.freshness('2026-10-15T00:00:00Z',now),'older snapshot');assert.equal(M.freshness('2026-10-23T10:00:00Z',now),'dated snapshot');assert.equal(M.freshness('not-a-date',now),'unverified');assert.equal(M.freshness('2027-01-01T00:00:00Z',now),'unverified');});
test('earth projection has correct front/back visibility and unit radius',()=>{assert.ok(M.project(0,0,0,0).z>.999);assert.ok(M.project(180,0,0,0).z<-.999);const p=M.project(75,34);assert.ok(Math.abs(p.x*p.x+p.y*p.y+p.z*p.z-1)<1e-10);});
test('rendered data is escaped, CSV formulas and source dates are preserved',()=>{const d=copy();d.generations[0].description='<img onerror="alert(1)">';const html=ctx.SDStarlinkView.render(d);assert.ok(html.includes('&lt;img onerror='));assert.ok(!html.includes('<img onerror='));assert.ok(M.safeCSV([['=HYPERLINK("x")','a,b','a"b']]).startsWith('"\t='));assert.ok(html.includes(data.countsAt)&&html.includes(data.orbits.latest));});
test('snapshots keep sparse observation history, no interpolated points',()=>{assert.equal(data.history.length,JSON.parse(fs.readFileSync('data/starlink-history.json')).snapshots.length);assert.ok(data.history[0].updated<data.history[1].updated);let d=copy();d.history.reverse();assert.throws(()=>M.validate(d));});
test('saved page retains semantic facts and functional source links without JS',()=>{const html=fs.readFileSync('starlink.html','utf8');assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.match(html,/<h1>Starlink tracker<\/h1>/);assert.match(html,/<h2 id="so-title" class="so-hero-title">How many Starlink satellites are in orbit\?[\s\S]*?<\/h2><p class="so-lede">/);assert.equal((html.match(/class="so-gen"/g)||[]).length,6);assert.ok(html.includes(M.fmt(data.totals.inOrbit)));assert.ok(html.includes('Starlink tracker:'));assert.ok(html.includes('Starship Flight 15 (Starlink Group 31-2)'));assert.ok(html.includes('latest-launch'));for(const id of ['overview','constellation','fleet','identify','evidence','latest-launch'])assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(new Set(ids).size,ids.length,'duplicate SVG or DOM IDs');});
test('latest launch is sourced, optional, and never added to McDowell totals',()=>{
  assert.equal(data.latestLaunch.name,'Starship Flight 15 (Starlink Group 31-2)');
  assert.equal(data.latestLaunch.satellites,26);
  assert.equal(data.latestLaunch.booster,'Super Heavy B22');
  assert.equal(data.latestLaunch.boosterFlight,undefined);// the booster's flight count is left out on purpose (Launch Library 2 lists it, SpaceX's page doesn't), not missing data
  assert.ok(data.latestLaunch.sources.some(s=>s.href.includes('spacex.com/launches/starship-flight-15')));
  // Pin the pre-catalogue state so the pending-card checks stay valid after McDowell's table catches up.
  const pend=copy();if(!M.launchPending(pend))pend.countsAt='2026-11-10T00:00:00Z';
  assert.equal(M.launchPending(pend),true);
  if(!M.launchPending(data))assert.ok(!ctx.SDStarlinkView.render(data).slice(0,ctx.SDStarlinkView.render(data).indexOf('id="constellation"')).includes('not yet in that table'));
  const html=ctx.SDStarlinkView.render(pend);
  const card=html.slice(html.indexOf('id="latest-launch"'),html.indexOf('id="constellation"'));
  assert.ok(card.includes('Starship Flight 15 (Starlink Group 31-2)'));
  assert.ok(card.includes('SpaceX says Starship launched 26'));
  assert.ok(card.includes('Deployed')&&!card.includes('Launch Library 2 records the launch as successful'));// outcome is SpaceX's 'deployed', not an inferred success
  assert.ok(card.includes('not yet in that table'));
  assert.ok(card.includes('Super Heavy B22'));
  assert.ok(!/optimi[sz]ed/i.test(card));
  assert.ok(!card.includes('SpaceX reports a successful deployment'));
  const inflated=structuredClone(pend);inflated.totals.launched+=inflated.latestLaunch.satellites;assert.throws(()=>M.validate(inflated));
  const stripped=copy();delete stripped.latestLaunch;assert.doesNotThrow(()=>M.validate(stripped));
  assert.ok(!ctx.SDStarlinkView.render(stripped).includes('Why didn’t the in-orbit number rise after this launch?'));
  const bad=copy();bad.latestLaunch={...bad.latestLaunch,satellites:0};assert.throws(()=>M.validate(bad));
  const badHref=copy();badHref.latestLaunch={...badHref.latestLaunch,sources:[{href:'javascript:alert(1)',label:'x'}]};assert.throws(()=>M.validate(badHref));
  const xss=copy();xss.latestLaunch={...xss.latestLaunch,name:'<img onerror="alert(1)">',sources:[{href:'https://example.com/?q="><img src=x>',label:'<img onerror="alert(2)">'}]};
  const safe=ctx.SDStarlinkView.render(xss);
  assert.ok(safe.includes('&lt;img onerror='));
  assert.ok(!safe.includes('<img onerror='));
  assert.ok(safe.includes('https://example.com/?q=&quot;&gt;&lt;img src=x&gt;'));
});
test('saved snapshot build is deterministic',()=>{const paths=['starlink.html','data/starlink-observatory.json'],before=paths.map(p=>fs.readFileSync(p,'utf8'));execFileSync(process.execPath,['scripts/build-starlink-observatory.mjs']);paths.forEach((p,i)=>assert.equal(fs.readFileSync(p,'utf8'),before[i]));});
