import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync,writeFileSync,mkdtempSync,mkdirSync,cpSync,rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join,dirname } from 'node:path';
const require=createRequire(import.meta.url), {cybercab,software,starshipCard,cybercabCard,starlinkCard,fsdCard,softwareCard}=require('../home-tracker-data.js');
const fallback={value:'349',label:'Previously verified registry count'};
const snapshot={checked:'2026-10-22T06:00:23Z',source:{url:'https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc'},history:[{date:'2026-10-22',cybercab:351},{date:'2026-10-20',cybercab:349}]};
const card=cybercab(snapshot,fallback);
assert.equal(card.value,'351');assert.equal(card.asOf,'2026-10-22');assert.match(card.label,/as of 22 Oct 2026/);assert.match(card.label,/22 Oct 2026, 07:00 Irish time/);assert.match(card.label,/not cars in service/);
assert.equal(cybercab({...snapshot,history:[{date:'2026-10-22',cybercab:0}]},fallback).value,'0');
assert.equal(cybercab({...snapshot,history:[{date:'2026-10-22',cybercab:1234}]},fallback).value,'1,234');
for(const bad of [null,{}, {...snapshot,checked:'invalid'}, {...snapshot,source:{url:'http://unverified.example'}}, {...snapshot,history:[]}, ...[-1,1.5,null,'351'].map(cybercab=>({...snapshot,history:[{date:'2026-10-22',cybercab}]})),{...snapshot,history:[{date:'2026-02-30',cybercab:400}]},{...snapshot,history:[{date:'2026-10-23',cybercab:400}]}]) assert.deepEqual(cybercab(bad,fallback),fallback);
assert.equal(cybercab(null),null);
assert.equal(software({updated:'2026-10-27T09:01:15Z',fleet:3368,versions:[{id:'2026.38.5.6',count:143,percent:4.2,firstSeen:'2026-10-24T19:52:52Z',fleet:3368},{id:'2026.38.5.11',count:470,percent:14,firstSeen:'2026-10-24T19:43:09Z',fleet:3368}]}).value,'2026.38.5.11');
console.log('PASS snapshot validation, sorting, zero counts, dates, source and last-good fallback');
// Mission control cards (11 Dec 2026): bad data renders nothing so the builder keeps the saved card; labels say what a number is.
for(const f of [starshipCard,cybercabCard,starlinkCard,fsdCard,softwareCard]){assert.equal(f(null),'');assert.equal(f({}),'');}
const cc=cybercabCard(snapshot);assert.match(cc,/data-mc="cybercab"/);assert.match(cc,/<strong class="mc-v">351<\/strong>/);assert.match(cc,/Registered is not in service/);assert.match(cc,/\+2 since 20 Oct/);assert.match(cc,/role="img" aria-label="/);
const L={totals:{launched:100,inOrbit:90,working:88,operational:70,down:10,failedToOrbit:2}};
const sl=starlinkCard(L);assert.match(sl,/<strong class="mc-v">90<\/strong>/);assert.match(sl,/not a service test/);assert.match(sl,/8 reentered/);
assert.equal(starlinkCard({totals:{...L.totals,inOrbit:91}}),'','orbit plus down must equal launched');
const S={next:{flight:16,headline:'No official date',precision:'unknown',start:'2026-12-16T00:00:00Z'},flights:[{flight:15,outcome:'worked',date:'2026-11-13'}]};
const ss=starshipCard(S,null);assert.match(ss,/Flight 16/);assert.doesNotMatch(ss,/NET /,'an unknown date is not shown as a launch date');
assert.match(starshipCard(S,{start:'2026-12-16T12:30:00Z',precision:'datetime'}),/>16 Dec, 12:30 UTC<\/p>/,'a confirmed time replaces the no-date headline');assert.match(starshipCard(S,{date:'2026-12-16',precision:'day'}),/>NET 16 Dec<\/p>/);
const F={countries:[{code:'IT',jurisdiction:'EU',permission:{status:'recognised',date:'2026-11-20'},availability:{status:'listed'}},{code:'FR',jurisdiction:'EU',permission:{status:'unknown'}},{code:'NO',jurisdiction:'EEA'}]};
const fc=fsdCard(F);assert.match(fc,/<strong class="mc-v">1<small> of 2<\/small><\/strong>/);assert.match(fc,/Latest: IT, 20 Nov 2026/);assert.match(fc,/of 2/);assert.match(fc,/Italy|IT/);assert.match(fc,/not an EU committee vote/);assert.doesNotMatch(fc,/>NO</);
const sw=softwareCard({updated:'2026-10-27T09:01:15Z',fleet:3368,versions:[{id:'2026.38.5.11',count:470,percent:14,firstSeen:'2026-10-24T19:43:09Z',fleet:3368}]});assert.match(sw,/2026\.38\.5\.11/);assert.match(sw,/not a rollout/);
console.log('PASS mission control cards: invalid data renders nothing, honesty labels present');
const temp=mkdtempSync(join(tmpdir(),'sd-home-trackers-'));
try{
 const files=['index.html','dispatch.html','home-pair.js','home-tracker-data.js','starship-data.js','fsd-europe-data.js','cybercab-data.js','updates-live.json','data/articles.json','scripts/build-home.js','scripts/live-home-pick.js','scripts/event-shared.cjs','ds-components.js','starlink-live.js','home-next.js','news-keep.js','data/events.json'];
 for(const f of files){mkdirSync(dirname(join(temp,f)),{recursive:true});cpSync(f,join(temp,f));}
 mkdirSync(join(temp,'data'),{recursive:true});
 const fixture={...snapshot,history:[{date:'2026-10-22',cybercab:1234},{date:'2026-10-20',cybercab:1200}]};writeFileSync(join(temp,'data/robotaxi-tx.json'),JSON.stringify(fixture));
 const updated=new Date().toISOString();
 const firmware={updated,fleet:100,versions:[{id:'2026.99.1',count:0,pending:10,percent:0,firstSeen:updated},{id:'2026.99.0',count:1,percent:1,firstSeen:updated}]};
 writeFileSync(join(temp,'updates-live.json'),JSON.stringify(firmware));
 const before=readFileSync(join(temp,'index.html'),'utf8');
 execFileSync(process.execPath,[join(temp,'scripts/build-home.js'),'--trackers-only']);
 const after=readFileSync(join(temp,'index.html'),'utf8'),rx=/<!--hv:trk-->[\s\S]*?<!--\/hv:trk-->/,stamp=/<p class="hv-updated">[\s\S]*?<\/p>/;
 const outside=h=>h.replace(rx,'').replace(stamp,'');
 assert.equal(outside(before),outside(after));assert.match(after,/data-mc="cybercab"[\s\S]*?<strong class="mc-v">1,234<\/strong>/);
 const software=after.match(/<article[^>]+data-mc="software"[\s\S]*?<\/article>/)?.[0];
 assert.ok(software.includes('2026.99.0|'+updated));assert.doesNotMatch(software,/2026\.99\.1/);
 assert.ok(after.match(stamp)[0].includes('datetime="'+updated+'"'));assert.match(after.match(stamp)[0],/Software tracker/);
 writeFileSync(join(temp,'data/robotaxi-tx.json'),'<html>upstream unavailable</html>');
 execFileSync(process.execPath,[join(temp,'scripts/build-home.js'),'--trackers-only']);
 assert.equal(readFileSync(join(temp,'index.html'),'utf8'),after);
 assert.match(after,/Get the free briefing/);
 console.log('PASS tracker-only rebuild refreshes the source timestamp and installed software, preserves other regions, and keeps last good counts');
}finally{rmSync(temp,{recursive:true,force:true});}
