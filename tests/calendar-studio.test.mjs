import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import{createRequire}from'node:module';import{buildCalendarStudio}from'../scripts/build-calendar-studio.mjs';
const require=createRequire(import.meta.url),M=require('../calendar-studio-model.js'),V=require('../calendar-studio-view.js'),data=JSON.parse(fs.readFileSync(new URL('../data/calendar-studio.json',import.meta.url))),now=new Date('2026-10-24T16:00:00Z'),state={...M.preferences(),zone:'UTC'},event={id:'test',title:'A, B; C\\D\nRocket 🚀',group:'spacex',category:'Launch',start:'2026-11-08T04:45:00Z',date:'2026-11-08',precision:'datetime',status:'Go',sources:[],where:'Pad 1',note:'Target\nnotes'};
test('published day precision never shifts in any time zone; timed dates do',()=>{const day={...event,precision:'day'};for(const z of ['America/Los_Angeles','Pacific/Auckland','Asia/Tokyo','Europe/Dublin'])assert.equal(M.dayKey(day,z),'2026-11-08');assert.equal(M.dayKey(event,'America/Los_Angeles'),'2026-11-07');});
test('DST and invalid zones use Intl rules',()=>{assert.equal(M.zone('broken'),'UTC');assert.match(M.time({...event,start:'2026-10-24T12:00Z'},'Europe/Dublin'),/^13:00/);assert.match(M.time({...event,start:'2026-10-26T12:00Z'},'Europe/Dublin'),/^12:00/);});
test('an elapsed target never implies completed or live',()=>{assert.match(M.label({...event,start:'2026-10-20T12:00Z'},now),/awaiting update/);assert.equal(M.label({...event,status:'Success'},now),'Launch successful');assert.match(M.label({...event,status:'In Flight'},now),/source reported/);});
test('editorial in-flight stays on the horizon after lift-off',()=>{const later=new Date('2026-11-14T09:00:00Z');const flying={...event,start:'2026-11-13T22:47:00Z',status:'in-flight'};assert.equal(M.upcoming(flying,later),true);assert.equal(M.upcoming({...event,start:'2026-11-13T22:47:00Z',status:'Go'},later),false);assert.match(M.label(flying,later),/source reported/);const launches={results:[{id:'a',name:'Starship | Flight 15',net:'2026-11-13T22:47:00Z',net_precision:{abbrev:'SEC'},status:{abbrev:'In Flight',name:'Launch in Flight'},url:'https://ll.thespacedevs.com/x',pad:{}}]};const kept=M.normalize({curated:[{id:'starship-f15',title:'Starship Flight 15',start:'2026-11-13T22:47:00Z',status:'in-flight',precision:'datetime'}],watching:[]},{events:{}},launches,{},later);assert.equal(kept.events[0].status,'in-flight');});
test('month/quarter/year/half/unknown plans stay off daily filters and ICS',()=>{for(const precision of ['month','quarter','half','year','unknown']){const e={...event,precision};assert.equal(M.dated(e),false);assert.equal(M.filter([e],state,now).length,0);assert.equal(M.filter([e],{...state,view:'planning'},now).length,1);assert.doesNotMatch(M.calendar([e],now.toISOString()),/BEGIN:VEVENT/);}});
test('an unrecognised provider precision does not display its date placeholder',()=>{
  const launches={results:[{id:'fy-test',name:'Falcon 9 | Sample mission',net:'2027-06-30T00:00:00Z',net_precision:{abbrev:'FY'},status:{abbrev:'TBD'},pad:{}}]};
  const [e]=M.normalize({}, {}, launches, {}, now).events;
  assert.equal(e.precision,'unknown');
  assert.equal(e.start,launches.results[0].net);
  assert.equal(M.dateLabel(e,'UTC'),'No date announced');
  assert.equal(M.filter([e],state,now).length,0);
  assert.equal(M.filter([e],{...state,view:'planning'},now).length,1);
  assert.doesNotMatch(M.calendar([e],now.toISOString()),/BEGIN:VEVENT/);
});
test('month grid starts Monday, includes every day once, and handles leap year',()=>{const cells=M.monthDays('2028-02');assert.equal(new Date(cells[0].date+'T12:00Z').getUTCDay(),1);assert.equal(cells.filter(c=>c.inMonth).length,29);assert.equal(new Set(cells.map(c=>c.date)).size,cells.length);});
test('exact LL2 mission identities stay distinct, launch and docking separate',()=>{const fixture=JSON.parse(fs.readFileSync(new URL('./fixtures/ll2-calendar-v23.json',import.meta.url)));const l=fixture.results[0],extra=['Rivada 1','Rivada 10','Rivada 11'].map((name,i)=>({...l,id:'rivada-'+i,name:'Falcon 9 | '+name,status:{abbrev:'Go'},net:'2027-01-01T00:00Z',net_precision:{abbrev:'Y'}}));const d=M.normalize({curated:[],watching:[]},{events:{}},{results:extra},{});assert.equal(d.events.length,3);assert.notEqual(M.identity({title:'Dragon CRS-35 launch'}),M.identity({title:'Dragon CRS-35 docking'}));assert.notEqual(M.identity({title:'Falcon 9 | Starlink Group 15-16'}),M.identity({title:'Falcon 9 | Starlink Group 15-18'}));});
test('manual day rescheduling and broadcast attachment never invent an occurrence time',()=>{const seed={curated:[{id:'starship-f15',title:'Starship Flight 15',start:'2026-11-08T12:00Z',precision:'day',group:'spacex'}],watching:[]};const d=M.normalize(seed,{events:{'starship-flight-15':{title:'Starship Flight 15',date:'2026-11-12',precision:'day',status:'net'}}},{results:[]},{events:[{title:'Starship Flight 15',start:'2026-11-12T07:00Z',fallbackUrl:'https://example.com/stream'}]});assert.equal(d.events[0].start,'2026-11-12T12:00:00Z');assert.equal(d.events[0].id,'starship-15');assert.match(d.events[0].coverage.url,/example/);assert.equal(d.events.length,1);});
test('SpaceX earnings retain company and earnings category',()=>{const e=data.events.find(e=>e.id==='spacex-q3-2026-earnings');assert.equal(e.group,'spacex');assert.equal(e.category,'Earnings');});
test('ICS text escapes, CRLF, UTF-8 75-octet folding and stable UID',()=>{const ics=M.calendar([event],now.toISOString());assert.match(ics,/A\\, B\\; C\\\\D\\nRocket/);for(const line of ics.split('\r\n'))assert.ok(Buffer.byteLength(line)<=75,line);assert.doesNotMatch(ics.replace(/\r\n/g,''),/[\r\n]/);assert.match(ics,/UID:test@superchargeddaily.com/);assert.match(M.calendar([{...event,start:'2026-11-09T04:45Z'}],now.toISOString()),/UID:test@superchargeddaily.com/);assert.match(ics,/DTSTART:20261108T044500Z/);});
test('all-day ICS has exclusive next-day end, no fabricated TZ and tentative status',()=>{const ics=M.calendar([{...event,precision:'day'}],now.toISOString());assert.match(ics,/DTSTART;VALUE=DATE:20261108/);assert.match(ics,/DTEND;VALUE=DATE:20261109/);assert.match(ics,/STATUS:TENTATIVE/);assert.doesNotMatch(ics,/TZID/);});
test('invalid preferences recover, source text and HTML cannot inject markup',()=>{assert.deepEqual(M.preferences({saved:'bad',view:'broken'}).saved,[]);assert.equal(M.url('javascript:alert(1)'), '');const html=V.card({...event,title:'<img src=x onerror=alert(1)>'},{...state,saved:[]},now);assert.doesNotMatch(html,/<img src=x/);assert.match(html,/&lt;img/);});
test('snapshot is unique, planning has no fake day and data build is reproducible',()=>{assert.equal(new Set(data.events.map(e=>e.id)).size,data.events.length);assert.ok(data.events.length>40);for(const e of data.events.filter(e=>e.precision==='unknown')){assert.equal(M.dateLabel(e,'UTC'),'No date announced');assert.equal(M.dated(e),false);assert.doesNotMatch(M.calendar([e],now.toISOString()),/BEGIN:VEVENT/);}const files=['calendar.html','data/calendar-studio.json','data/calendar.ics'];buildCalendarStudio();const first=files.map(f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8'));buildCalendarStudio();assert.deepEqual(files.map(f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8')),first);});

test('seven-day ranges and month exports contain only their displayed calendar dates',()=>{const rows=[0,6,7,30].map(n=>({...event,id:'day-'+n,start:M.shiftDay('2026-10-24',n)+'T20:00:00Z'}));assert.equal(M.filter(rows,{...state,range:'7'},now).length,2);const exported=M.exportRows(rows,{...state,view:'month',month:'2026-10'},now);assert.equal(exported.length,3);assert.ok(exported.every(e=>M.dayKey(e,'UTC').startsWith('2026-10')));});

test('a newly dated event graduates out of the watchlist without duplicates or losing its date',()=>{const seed={curated:[],watching:[{title:'Grok 5',group:'xai'},{title:'Starship Flight 16 / Starlink 30-1',group:'spacex'}]};const manual={events:{'grok-5':{title:'Grok 5',start:'2026-12-01T12:00:00Z',precision:'datetime',status:'scheduled'}}};const launches={results:[{id:'flight16',name:'Starship | Flight 16',net:'2026-12-02T12:00:00Z',net_precision:{abbrev:'MIN'},status:{abbrev:'Go'},pad:{}}]};const result=M.normalize(seed,manual,launches,{});assert.equal(result.events.length,2);assert.ok(result.events.every(M.dated));assert.equal(result.events.find(e=>e.id==='starship-16').start,'2026-12-02T12:00:00Z');});
test('Launch Library 2 launches never link readers to the LL2 feed or API; editorial links stay',()=>{const fixture=JSON.parse(fs.readFileSync(new URL('./fixtures/ll2-calendar-v23.json',import.meta.url)));const l={...fixture.results[0],id:'ll2-only',name:'Falcon 9 | Test Sat 1',status:{abbrev:'Go'},net:'2027-01-01T00:00:00Z',net_precision:{abbrev:'SEC'},url:'https://ll.thespacedevs.com/2.3.0/launches/ll2-only/'};const d=M.normalize({curated:[],watching:[]},{events:{'test-sat':{title:'Falcon 9 · Test Sat 1',start:'2027-01-01T00:00:00Z',href:'/dispatch/test-sat.html',sources:['https://ll.thespacedevs.com/2.3.0/launches/x/','https://www.spacex.com/launches/test']}}},{results:[l,{...l,id:'ll2-b',name:'Falcon 9 | Other Sat 2'}]},{});const html=d.events.map(e=>V.detail?V.detail(e,'UTC',now):JSON.stringify(e)).join('');assert.doesNotMatch(JSON.stringify(d.events),/thespacedevs/);const other=d.events.find(e=>/Other Sat/.test(e.title));assert.equal(other.href,'');assert.deepEqual(other.sources,[]);const ed=d.events.find(e=>/Test Sat/.test(e.title));assert.equal(ed.href,'/dispatch/test-sat.html');assert.deepEqual(ed.sources.map(s=>s.href),['https://www.spacex.com/launches/test']);assert.doesNotMatch(html,/thespacedevs/);assert.doesNotMatch(JSON.stringify(data.events),/thespacedevs/);});
test('LL2 launches without sources say the countdown is live from the launch schedule; editorial watchlist copy stays for others',()=>{const base={id:'x',title:'Falcon 9 | Test',group:'spacex',category:'Launch',start:'2027-01-01T00:00:00Z',date:'2027-01-01',precision:'datetime',status:'Go',note:'',where:'',href:'',sources:[]};const ll2=V.detail({...base,origin:'Launch Library 2'},'UTC',now),ed=V.detail({...base,origin:'Editorial calendar'},'UTC',now);assert.match(ll2,/Live countdown from the launch schedule/);assert.doesNotMatch(ll2,/Editorial watchlist/);assert.match(ed,/Editorial watchlist; no direct source link is recorded/);});
test('LL2 Success and In Flight become done; editorial times win over In Flight',()=>{const launches={results:[{id:'a',name:'Falcon 9 | Starlink Group 15-16',net:'2026-10-27T07:25:51Z',net_precision:{abbrev:'SEC'},status:{abbrev:'In Flight',name:'Launch in Flight'},url:'https://ll.thespacedevs.com/x',pad:{}}]};const after=new Date('2026-10-27T08:00:00Z');const flown=M.normalize({curated:[],watching:[]},{events:{}},launches,{},after);assert.equal(flown.events[0].status,'done');assert.equal(flown.events[0].providerStatus,'Success');assert.equal(M.label(flown.events[0]),'Completed');assert.doesNotMatch(V.detail(flown.events[0],'UTC',after),/Launch in Flight/);const editorial=M.normalize({curated:[{id:'ll-starlink-15-16',title:'Falcon 9 · Starlink Group 15-16',start:'2026-10-27T07:25:51Z',status:'done',precision:'datetime',note:'Editorial flown time.'}],watching:[]},{events:{}},launches,{},after);assert.equal(editorial.events[0].note,'Editorial flown time.');assert.equal(editorial.events[0].status,'done');assert.equal(editorial.events[0].providerStatus,'Success');assert.doesNotMatch(V.detail(editorial.events[0],'UTC',after),/Launch in Flight/);const early=M.normalize({curated:[],watching:[]},{events:{}},launches,{},new Date('2026-10-27T07:00:00Z'));assert.equal(early.events[0].providerStatus,'Launch in Flight');});
test('shareholder meeting is a Tesla Meeting, now ended',()=>{const manual=JSON.parse(fs.readFileSync(new URL('../data/events.json',import.meta.url)));const result=M.normalize({curated:[],watching:[]},manual,{results:[]},{});const meeting=result.events.find(e=>e.id==='tesla-2026-asm');assert.ok(meeting);assert.equal(meeting.group,'tesla');assert.equal(meeting.category,'Meeting');assert.equal(meeting.status,'ended');assert.equal(Date.parse(meeting.start), Date.parse('2026-12-03T21:00:00Z'));});
test('Flight 16 exports actual liftoff and completed recovery as confirmed', () => {
  const manual = JSON.parse(fs.readFileSync(new URL('../data/events.json', import.meta.url)));
  const source = manual.events['starship-flight-16'];
  const result = M.normalize({ curated: [], watching: [] }, manual, { results: [] }, {});
  const matches = result.events.filter(e => e.id === 'starship-16');
  assert.equal(matches.length, 1);
  const [flight] = matches;
  assert.equal(flight.precision, 'datetime');
  assert.ok(M.dated(flight));
  assert.equal(flight.start, source.start);
  assert.equal(flight.end, source.end);
  assert.ok(Date.parse(flight.end) > Date.parse(flight.start));
  assert.match(flight.where, /Starbase.*Pad 2/i);
  assert.ok(flight.sources.some(s => s.href === 'https://www.spacex.com/launches/starship-flight-16'));
  const ics = M.calendar([flight], '2026-12-15T00:00:00Z');
  assert.match(ics, /UID:starship-16@superchargeddaily\.com/);
  if (source.status === 'cancelled') {
    assert.match(ics, /STATUS:CANCELLED/);
    assert.ok(!M.upcoming(flight, Date.parse(flight.start) + 60_000));
  } else if (M.terminal(flight)) {
    assert.match(ics, /STATUS:CONFIRMED/);
    assert.equal(flight.start, '2026-12-21T15:13:56-06:00');
    assert.match(flight.note,/Both stages recovered/);
    assert.ok(!M.upcoming(flight, Date.parse(flight.start) + 60_000));
  } else {
    assert.match(ics, /STATUS:TENTATIVE/);
  }
  assert.match(M.calendar([{...flight,status:'expected'}]), /STATUS:TENTATIVE/);
});

test('successful provider launch cannot erase the verified editorial Flight 16 mission end',()=>{
 const manual=JSON.parse(fs.readFileSync(new URL('../data/events.json',import.meta.url)));const launches=JSON.parse(fs.readFileSync(new URL('../data/launches.json',import.meta.url)));
 const source=manual.events['starship-flight-16'];assert.equal(source.completionEnd,true);
 const result=M.normalize({curated:[],watching:[]},manual,launches,{});const f=result.events.find(x=>x.id==='starship-16');assert.equal(f.status,'done');assert.equal(f.end,source.end);
 assert.match(M.calendar([f]),/DTEND:20261222T194600Z/);
 const saved=data.events.find(x=>x.id==='starship-16');assert.equal(saved.end,source.end);
 const viewer=JSON.parse(fs.readFileSync(new URL('../data/launch-viewing.json',import.meta.url)));assert.equal(viewer.launches.find(x=>x.id==='starship-16').end,source.end);
 const synthetic={results:[{id:'sample',name:'Starship | Starlink Group 31-3 (Starship Flight 16)',net:'2026-12-21T21:13:57Z',net_precision:{abbrev:'SEC'},status:{abbrev:'Success',name:'Launch Successful'},pad:{}}]};
 const norm=(m,l)=>M.normalize({curated:[],watching:[]},{events:{'starship-flight-16':m}},l,{}).events[0];
 assert.equal(norm({...source,completionEnd:false},synthetic).end,'');
 assert.equal(norm(source,{results:[{...synthetic.results[0],status:{abbrev:'Failure'}}]}).end,'');
});

test('only an explicit nonterminal launch window stays upcoming until its close',()=>{
 const launch={...event,category:'Launch',precision:'datetime',status:'expected',start:'2026-12-20T15:00:00-06:00',end:'2026-12-20T16:15:00-06:00'};
 const before='2026-12-20T20:59:59Z',at='2026-12-20T21:00:00Z',inside='2026-12-20T21:45:00Z',close='2026-12-20T22:15:00Z';
 assert.equal(M.windowOpen(launch,before),false);assert.equal(M.upcoming(launch,before),true);
 assert.equal(M.windowOpen(launch,at),true);assert.equal(M.upcoming(launch,inside),true);assert.match(M.label(launch,inside),/window open.*liftoff not confirmed/);
 assert.equal(M.upcoming(launch,close),false);
 const provider={...launch,origin:'Launch Library 2',end:'',windowStart:'2026-12-20T21:00:00Z',windowEnd:'2026-12-20T22:15:00Z'};
 assert.equal(M.upcoming(provider,inside),true);assert.equal(M.upcoming(provider,close),false);
 for(const e of [{...launch,end:''},{...launch,end:launch.start},{...launch,end:'unknown'},{...launch,category:'Crew operations'},{...launch,status:'cancelled'},{...provider,status:'success'}]){
  assert.equal(M.windowOpen(e,inside),false);assert.equal(M.upcoming(e,inside),false);
 }
 assert.equal(M.label({...launch,status:'hold'},inside),'On hold');
});

test('Crew-13 relocation is recorded as completed docking using actual NASA times',()=>{
 const crew=data.events.find(x=>x.id==='crew-13-port-relocation');
 assert.equal(crew.category,'Docking');assert.equal(crew.status,'done');assert.ok(M.terminal(crew));
 assert.equal(crew.start,'2026-12-21T06:20:00-05:00');assert.equal(crew.end,'2026-12-21T07:08:00-05:00');
 assert.equal(Date.parse(crew.end)-Date.parse(crew.start),48*60*1000);assert.match(crew.note,/48-minute orbital relocation/);
 assert.match(M.calendar([crew]),/STATUS:CONFIRMED/);
});

test('ISS spacewalks have their own category, stable IDs and occurrence precision',()=>{
 const stream102='https://plus.nasa.gov/scheduled-video/u-s-spacewalk-102/';
 const stream103='https://plus.nasa.gov/scheduled-video/u-s-spacewalk-103/';
 const manual={events:{
  'iss-us-eva-102':{title:'ISS U.S. Spacewalk 102 · cooling-system repair',group:'spacex',start:'2026-12-24T12:30:00Z',precision:'datetime',status:'scheduled',href:stream102,summary:'Coverage at 11:00 UTC.'},
  'iss-us-eva-103':{title:'ISS U.S. Spacewalk 103 · pump replacement',group:'spacex',date:'2026-12-26',precision:'day',status:'expected',href:stream103,summary:'Coverage at 10:30 UTC; EVA start unconfirmed.'}
 }};
 const result=M.normalize({},manual,{results:[]},{},'2026-12-23T12:00Z');
 const [a,b]=result.events;
 assert.equal(a.id,'iss-us-eva-102');assert.equal(b.id,'iss-us-eva-103');
 assert.equal(a.category,'Spacewalk');assert.equal(b.category,'Spacewalk');
 assert.equal(a.href,stream102);assert.equal(b.href,stream103);
 assert.equal(a.start,'2026-12-24T12:30:00Z');assert.equal(a.end,'');
 assert.match(M.time(a,'Europe/Dublin'),/^12:30/);assert.match(M.time(a,'America/New_York'),/^07:30/);
 assert.equal(b.precision,'day');assert.equal(M.dayKey(b,'Pacific/Auckland'),'2026-12-26');
 assert.match(M.time(b,'Europe/Dublin'),/time unconfirmed/i);
 assert.match(M.calendar([a]),/DTSTART:20261224T123000Z/);assert.doesNotMatch(M.calendar([a]),/DTEND:/);
 assert.match(M.calendar([b]),/DTSTART;VALUE=DATE:20261226/);assert.match(M.calendar([b]),/DTEND;VALUE=DATE:20261227/);
 assert.match(M.calendar([a,b]),/STATUS:TENTATIVE/);
 assert.equal(M.windowOpen(a,'2026-12-24T12:31Z'),false);
 assert.equal(M.filter(result.events,{...state,category:'Spacewalk'},new Date('2026-12-23T12:00Z')).length,2);
 assert.equal(M.filter(result.events,{...state,category:'Launch'},new Date('2026-12-23T12:00Z')).length,0);
 const viewer=JSON.parse(fs.readFileSync(new URL('../data/launch-viewing.json',import.meta.url)));
 assert.ok(!viewer.launches.some(x=>x.id.startsWith('iss-us-eva-')));
 for (const id of ['iss-us-eva-102','iss-us-eva-103','iss-us-eva-104']) assert.equal(data.events.find(x=>x.id===id)?.category,'Spacewalk');
});

test('ISS EVAs 102, 103 and 104 are completed and export stable UIDs',()=>{
 const a=data.events.find(x=>x.id==='iss-us-eva-102'),b=data.events.find(x=>x.id==='iss-us-eva-103'),c=data.events.find(x=>x.id==='iss-us-eva-104'),at=new Date('2026-12-29T19:00Z');
 assert.equal(a.status,'done');assert.ok(M.terminal(a));assert.equal(a.start,'2026-12-24T12:22:00Z');assert.equal(a.end,'2026-12-24T18:42:00Z');
 assert.equal(Date.parse(a.end)-Date.parse(a.start),380*60*1000);assert.match(a.note,/repair remains ongoing/);
 assert.equal(b.status,'done');assert.ok(M.terminal(b));assert.equal(b.start,'2026-12-27T12:14:00Z');assert.equal(b.end,'2026-12-27T18:23:00Z');assert.equal(Date.parse(b.end)-Date.parse(b.start),369*60*1000);assert.match(b.note,/Loop B is not yet restored/);
 assert.equal(c.status,'done');assert.ok(M.terminal(c));assert.equal(c.precision,'datetime');assert.equal(c.start,'2026-12-29T12:06:00Z');assert.equal(c.end,'2026-12-29T18:33:00Z');assert.equal(Date.parse(c.end)-Date.parse(c.start),387*60*1000);assert.match(c.note,/cooling Loop B is operating normally/);
 assert.match(M.time(c,'Europe/Dublin'),/^12:06/);assert.match(M.time(c,'America/New_York'),/^07:06/);
 assert.deepEqual(M.filter([a,b,c],{...state,category:'Spacewalk'},at).map(e=>e.id),[]);
 assert.deepEqual(M.filter([a,b,c],{...state,category:'Spacewalk',range:'past'},at).map(e=>e.id),[a.id,b.id,c.id]);
 assert.match(M.calendar([a]),/UID:iss-us-eva-102@superchargeddaily.com/);assert.match(M.calendar([a]),/DTSTART:20261224T122200Z/);assert.match(M.calendar([a]),/DTEND:20261224T184200Z/);assert.match(M.calendar([a]),/STATUS:CONFIRMED/);
 assert.match(M.calendar([b]),/UID:iss-us-eva-103@superchargeddaily.com/);assert.match(M.calendar([b]),/DTSTART:20261227T121400Z/);assert.match(M.calendar([b]),/DTEND:20261227T182300Z/);assert.match(M.calendar([b]),/STATUS:CONFIRMED/);
 assert.match(M.calendar([c]),/UID:iss-us-eva-104@superchargeddaily.com/);assert.match(M.calendar([c]),/DTSTART:20261229T120600Z/);assert.match(M.calendar([c]),/DTEND:20261229T183300Z/);assert.match(M.calendar([c]),/STATUS:CONFIRMED/);
});
test('Artemis III rollout is completed and tanking broadcasts retain correct UTC targets',()=>{
 const rollout=data.events.find(x=>x.id==='artemis-iii-short-stack-rollout');
 assert.equal(rollout.category,'Rollout');assert.equal(rollout.status,'done');assert.equal(rollout.start,'2026-12-28T11:00:00Z');assert.equal(rollout.end,'2026-12-28T21:00:00Z');assert.match(rollout.note,/Both calendar times are approximate/);assert.match(M.calendar([rollout]),/DTSTART:20261228T110000Z/);assert.match(M.calendar([rollout]),/DTEND:20261228T210000Z/);assert.match(M.calendar([rollout]),/STATUS:CONFIRMED/);assert.ok(M.filter(data.events,{...state,category:'Rollout',range:'past'},new Date('2026-12-29T19:00Z')).some(x=>x.id===rollout.id));
 const rows=[
  ['artemis-iii-tanking-coverage','Test','2027-01-06T12:00:00Z','20270106T120000Z'],
  ['artemis-iii-tanking-briefing','Briefing','2027-01-07T18:00:00Z','20270107T180000Z']
 ];
 const at=new Date('2026-12-26T14:43:00Z');
 for(const [id,category,start,ics] of rows){
  const e=data.events.find(x=>x.id===id);assert.ok(e);assert.equal(e.category,category);assert.equal(e.start,start);assert.equal(e.href,'https://www.nasa.gov/live/');assert.ok(M.upcoming(e,at,'Europe/Dublin'));assert.ok(M.filter(data.events,{...state,category},at).some(x=>x.id===id));assert.ok(!M.filter(data.events,{...state,category:'Launch'},at).some(x=>x.id===id));assert.ok(M.calendar([e]).includes('DTSTART:'+ics));assert.ok(M.calendar([e]).includes('UID:'+id+'@superchargeddaily.com'));assert.match(V.detail(e,'Europe/Dublin',at),/NASA|nasa\.gov/);
 }
});

test('provider deep-link aliases resolve canonical launch IDs without confusing similar missions',()=>{
 const rows=[{id:'ussf-494',providerId:'0825dab9-0f0f-4855-818e-3e88038d5799'},{id:'starlink-15-19',providerId:'b'},{id:'ll2-c',providerId:'c'},{id:'editorial'}];
 assert.equal(M.resolveEvent(rows,'ll2-0825dab9-0f0f-4855-818e-3e88038d5799'),rows[0]);
 assert.equal(M.resolveEvent(rows,'ussf-494'),rows[0]);
 assert.equal(M.resolveEvent(rows,'ll2-b'),rows[1]);
 assert.equal(M.resolveEvent(rows,'ll2-c'),rows[2]);
 assert.equal(M.resolveEvent(rows,'ll2-494'),undefined);
 assert.equal(M.resolveEvent(rows,'ll2-'),undefined);
 assert.equal(M.resolveEvent(rows,null),undefined);
});

test('static event cards keep unique details and sources but avoid duplicating summary; interactive cards defer the hidden detail markup',()=>{
 const e={...event,title:'Unique test title',note:'Unique summary text',where:'Unique location',origin:'Editorial calendar',sources:[{href:'https://example.com/source',label:'Source'}]};
 const staticCard=V.card(e,state,now),interactive=V.card(e,{...state,enhanced:true},now),modal=V.detail(e,'UTC',now);
 for(const t of ['Unique test title','Unique summary text','Unique location']){assert.ok(staticCard.includes(t));assert.ok(interactive.includes(t));assert.ok(modal.includes(t))}
 assert.equal(staticCard.split('Unique summary text').length,2);
 assert.match(staticCard,/cs-static-detail/);assert.match(staticCard,/https:\/\/example\.com\/source/);assert.match(staticCard,/Timing precision/);
 assert.doesNotMatch(interactive,/cs-static-detail/);assert.match(modal,/https:\/\/example\.com\/source/);
});


test('Grok 5 limited beta is a dated milestone, separate from undated public release', () => {
  const built = buildCalendarStudio();
  const beta = built.events.find(e => e.id === 'grok-5-beta-announcement');
  const watch = built.events.find(e => e.id === 'watch-grok-5');
  assert.ok(beta && watch);
  assert.equal(beta.precision, 'day');
  assert.equal(beta.date, '2026-12-31');
  assert.equal(beta.status, 'done');
  assert.ok(beta.sources.some(s => s.href === 'https://spacexsi.com/news/grok-5'));
  assert.equal(watch.precision, 'unknown');
  assert.equal(watch.status, 'expected');
  assert.match(watch.note, /No date for general public release/);
  assert.ok(watch.sources.some(s => s.href === 'https://x.com/milichab/status/2139239700510748985'));
  assert.equal(M.dated(watch), false);
  assert.doesNotMatch(M.calendar([watch]), /BEGIN:VEVENT/);
  assert.match(M.calendar([beta]), /DTSTART;VALUE=DATE:20261231/);
  for (const id of ['watch-grok-4-8', 'watch-grok-4-9']) {
    const entry = built.events.find(e => e.id === id);
    assert.equal(entry.precision, 'unknown');
    assert.match(entry.note, /No separate public release date confirmed/);
    assert.ok(entry.sources.length > 0);
  }
});
