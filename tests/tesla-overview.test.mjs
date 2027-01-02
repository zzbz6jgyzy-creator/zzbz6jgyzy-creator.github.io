import{test}from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import os from'node:os';import path from'node:path';import{createRequire}from'node:module';import{buildTeslaOverview}from'../scripts/build-tesla-overview.mjs';
const require=createRequire(import.meta.url),M=require('../tesla-overview-model.js'),V=require('../tesla-overview-view.js'),saved=JSON.parse(fs.readFileSync('data/tesla-overview.json'));
test('newest means latest valid first-seen build with actual reporting cars',()=>{assert.equal(M.newest([{id:'ghost',count:0,firstSeen:'2030-01-01'},{id:'bad',count:5,firstSeen:'bad'},{id:'old',count:99,firstSeen:'2026-01-01'},{id:'new',count:1,firstSeen:'2026-02-01'}]).id,'new');assert.equal(M.newest([]),null);});
test('same first-seen day tie-breaks by numeric version, not string order',()=>{assert.equal(M.newest([{id:'2026.38.5.6',count:143,firstSeen:'2026-10-24T19:52:52Z'},{id:'2026.38.5.11',count:470,firstSeen:'2026-10-24T19:43:09Z'}]).id,'2026.38.5.11');});
test('preferences validate unknown, duplicate and oversized data',()=>{assert.deepEqual(M.preferences({vehicle:'x',metric:'x',pins:['software','software',null,'injected']}),{vehicle:'model-3',metric:'deliveries',pins:['software']});assert.equal(M.preferences({pins:M.tools.map(x=>x.id)}).pins.length,6);assert.equal(M.preferences(null).vehicle,'model-3');});
test('quarters stay chronological and do not invent missing year-on-year comparisons',()=>{const q=saved.production.quarters;assert.deepEqual(M.quarters([...q].reverse()),q);assert.equal(M.yoy([q.at(-1)],'deliveries'),null);const y=M.yoy(q,'deliveries');assert.ok(y>22&&y<23);assert.match(V.chart(saved,'energyGwh'),/gigawatt-hours of storage deployed/);assert.match(V.chart(saved),/Zero baseline/);assert.equal(M.quarters([{...q[0],deliveries:NaN}]).length,0);});
test('source snapshot validation rejects partial records and unsafe story URLs',()=>{assert.equal(M.validate(saved),saved);assert.throws(()=>M.validate({version:1}));const bad=structuredClone(saved);bad.stories[0].url='javascript:alert(1)';assert.throws(()=>M.validate(bad));assert.equal(M.safePath('//evil.example'),false);assert.equal(M.safePath('/../secret'),false);});
test('Europe briefing counts national recognitions separately from Tesla listings',()=>{
 const source=JSON.parse(fs.readFileSync('data/fsd-europe.json'));
 const eu=source.countries.filter(c=>c.jurisdiction==='EU');
 assert.deepEqual(saved.europe,{updated:source.updated,listed:eu.filter(c=>c.availability?.status==='listed').length,recognised:eu.filter(c=>c.permission?.status!=='unknown'&&c.permission?.date).length});
 const country=(jurisdiction,status,date,listed)=>({jurisdiction,permission:{status,date},availability:{status:listed?'listed':'not-listed'}});
 const fixture=M.snapshot(saved.production,{versions:[]},{updated:'2026-01-01',countries:[
  country('EU','recognised','2026-01-01',true),
  country('EU','recognised','2026-01-01',false),
  country('EU','unknown','2026-01-01',false),
  country('EU','recognised',null,false),
  country('non-EU','recognised','2026-01-01',true)
 ]},{articles:[]});
 assert.deepEqual(fixture.europe,{updated:'2026-01-01',listed:1,recognised:2});
 assert.match(V.brief(fixture),/EU countries with FSD recognition/);
 assert.match(V.brief(fixture),/>2<em> of 27<\/em>/);
 assert.match(V.brief(fixture),/1 Tesla-listed/);
});
test('source text is escaped in saved/browser rendering',()=>{const d=structuredClone(saved);d.stories[0].title='<img src=x onerror=alert(1)>';assert.ok(!V.stories(d).includes('<img src=x'));assert.ok(V.stories(d).includes('&lt;img'));});
test('builder is deterministic, preserves header/footer and publishes all sections without JavaScript',()=>{const dir=fs.mkdtempSync(path.join(os.tmpdir(),'tesla-overview-'));try{fs.mkdirSync(path.join(dir,'data'));for(const f of ['tesla.html','updates-live.json','data/production.json','data/fsd-europe.json','data/articles.json'])fs.copyFileSync(f,path.join(dir,f));const source=fs.readFileSync('tesla.html','utf8');buildTeslaOverview(dir);const first=fs.readFileSync(path.join(dir,'tesla.html'),'utf8');buildTeslaOverview(dir);assert.equal(fs.readFileSync(path.join(dir,'tesla.html'),'utf8'),first);assert.equal(first.slice(0,first.indexOf('<main')),source.slice(0,source.indexOf('<main')));assert.equal(first.slice(first.indexOf('</main>')),source.slice(source.indexOf('</main>')));for(const id of ['overview','lineup','trackers','discover','sources','to-data'])assert.ok(first.includes('id="'+id+'"'));assert.match(first,/CC BY-SA/);assert.match(first,/Exact values/);assert.match(first,/CollectionPage/);}finally{fs.rmSync(dir,{recursive:true,force:true});}});

// Scheduled software commits use GITHUB_TOKEN, so a separate push-triggered build is not sufficient.
test('software snapshot workflow publishes the refreshed Tesla overview itself',()=>{
 const workflow=fs.readFileSync('.github/workflows/updates-snapshot.yml','utf8');
 const refresh=workflow.indexOf('node scripts/build-tesla-overview.mjs');
 const stage=workflow.split('\n').find(line=>line.includes('git add data/intelligence'));
 assert.ok(refresh>workflow.indexOf('node scripts/build-home.js --trackers-only'));
 assert.ok(stage.includes('data/tesla-overview.json')&&stage.includes('tesla.html'));
 assert.ok(workflow.indexOf(stage)>refresh);
 assert.doesNotMatch(workflow,/node scripts\/build-tesla-overview\.mjs\s*\|\|/);
});
test('saved software snapshot and overview use the same reporting build and source time',()=>{
 const current=JSON.parse(fs.readFileSync('updates-live.json'));
 const newest=M.newest(current.versions);
 assert.ok(newest);
 assert.deepEqual(saved.software,{updated:current.updated,id:newest.id,firstSeen:newest.firstSeen,source:'https://teslascope.com/software',count:newest.count});
 const html=fs.readFileSync('tesla.html','utf8');
 assert.ok(html.includes(V.brief(saved)),'saved HTML briefing matches the source snapshot');
 assert.ok(html.includes(M.date(current.updated)),'saved HTML contains the source date');
});
