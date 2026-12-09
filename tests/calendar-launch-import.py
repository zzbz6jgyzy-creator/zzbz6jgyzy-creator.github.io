"""Validate LL2 v2.3 adapter and preservation of the last good cache."""
import datetime,importlib.util,json,pathlib,subprocess,tempfile,unittest
ROOT=pathlib.Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('launches',ROOT/'scripts/fetch-launches.py');M=importlib.util.module_from_spec(spec);spec.loader.exec_module(M)
class Adapter(unittest.TestCase):
 def test_v23_and_old_shape(self):
  data=json.loads((ROOT/'tests/fixtures/ll2-calendar-v23.json').read_text());rows=M.normalize(data,datetime.datetime(2026,10,24,tzinfo=datetime.timezone.utc));self.assertEqual(len(rows),3)
  for row in rows:
   for key in ['id','name','net','url','status','pad','net_precision']:self.assertIn(key,row)
 def test_invalid_retains_previous_file(self):
  with tempfile.TemporaryDirectory()as temp:
   target=pathlib.Path(temp)/'launches.json';target.write_text('last good file');bad=pathlib.Path(temp)/'bad.json';bad.write_text('{"results":[]}');r=subprocess.run(['python3',str(ROOT/'scripts/fetch-launches.py'),'--input',str(bad),'--output',str(target)],capture_output=True);self.assertNotEqual(r.returncode,0);self.assertEqual(target.read_text(),'last good file')
 def test_mixed_provider_rejected(self):
  data=json.loads((ROOT/'tests/fixtures/ll2-calendar-v23.json').read_text());data['results'][0]['launch_service_provider']['name']='Other';self.assertRaises(ValueError,M.normalize,data,datetime.datetime.now(datetime.timezone.utc))
 def test_previous_launches_merge_and_keep_45_days(self):
  now=datetime.datetime(2026,10,27,12,tzinfo=datetime.timezone.utc)
  upcoming=json.loads((ROOT/'tests/fixtures/ll2-calendar-v23.json').read_text())
  previous=json.loads((ROOT/'tests/fixtures/ll2-previous-v23.json').read_text())
  rows=M.merge_rows(M.normalize(upcoming,now),M.normalize(previous,now,allow_empty=True))
  by_id={row['id']:row for row in rows}
  self.assertEqual(by_id['e2886a96-5ce9-4f45-872f-4e25a00be837']['status']['abbrev'],'Success')
  self.assertEqual(by_id['crew-13-fixture']['net'],'2026-10-01T15:10:06Z')
  old=json.loads((ROOT/'tests/fixtures/ll2-previous-v23.json').read_text())
  for item in old['results']:item['net']='2026-08-01T15:10:06Z'
  self.assertEqual(M.normalize(old,now,allow_empty=True),[])
 def test_fresh_go_net_overrides_cached_go_net_and_preserves_done(self):
  now=datetime.datetime(2026,10,28,12,tzinfo=datetime.timezone.utc)
  go=lambda net,window_end:{"id":"starlink-15-21-fixture","name":"Falcon 9 Block 5 | Starlink Group 15-21","net":net,"window_start":net,"window_end":window_end,"url":"https://ll.thespacedevs.com/2.3.0/launches/starlink-15-21-fixture/","status":{"name":"Go for Launch","abbrev":"Go"},"net_precision":{"name":"Minute","abbrev":"MIN"},"launch_service_provider":{"name":"SpaceX"},"pad":{"name":"Space Launch Complex 4E","location":{"name":"Vandenberg SFB, CA, USA"}}}
  done={"id":"crew-13-fixture","name":"Falcon 9 Block 5 | Crew-13","net":"2026-10-01T15:10:06Z","window_start":"2026-10-01T15:10:06Z","window_end":"2026-10-01T15:20:06Z","url":"https://ll.thespacedevs.com/2.3.0/launches/crew-13-fixture/","status":{"name":"Launch Successful","abbrev":"Success"},"net_precision":{"name":"Second","abbrev":"SEC"},"launch_service_provider":{"name":"SpaceX"},"pad":{"name":"Space Launch Complex 40","location":{"name":"Cape Canaveral SFS, FL, USA"}}}
  cached=M.normalize({"results":[go("2026-11-05T05:14:00Z","2026-11-05T09:14:00Z"),done]},now,allow_empty=True)
  fresh=M.normalize({"results":[go("2026-11-05T02:35:00Z","2026-11-05T06:35:00Z")]},now)
  previous=M.normalize({"results":[done]},now,allow_empty=True)
  by_id={row["id"]:row for row in M.merge_rows(cached,fresh,previous)}
  self.assertEqual(by_id["starlink-15-21-fixture"]["net"],"2026-11-05T02:35:00Z")
  self.assertEqual(by_id["crew-13-fixture"]["status"]["abbrev"],"Success")
  # The CLI uses the real clock, so these launch times are relative to it (fixed dates expire and the check goes red).
  fmt=lambda d:d.strftime('%Y-%m-%dT%H:%M:%SZ');now_utc=datetime.datetime.now(datetime.timezone.utc).replace(microsecond=0);soon=now_utc+datetime.timedelta(days=3)
  fresh_net,fresh_end=fmt(soon),fmt(soon+datetime.timedelta(hours=4));cached_net,cached_end=fmt(soon+datetime.timedelta(hours=2,minutes=39)),fmt(soon+datetime.timedelta(hours=6,minutes=39))
  done_net=fmt(now_utc-datetime.timedelta(days=20));done={**done,"net":done_net,"window_start":done_net,"window_end":fmt(now_utc-datetime.timedelta(days=20)+datetime.timedelta(minutes=10))}
  with tempfile.TemporaryDirectory()as temp:
   target=pathlib.Path(temp)/"launches.json"
   target.write_text(json.dumps({"results":[go(cached_net,cached_end),done]}))
   upcoming=pathlib.Path(temp)/"upcoming.json";upcoming.write_text(json.dumps({"results":[go(fresh_net,fresh_end)]}))
   previous_path=pathlib.Path(temp)/"previous.json";previous_path.write_text(json.dumps({"results":[done]}))
   r=subprocess.run(["python3",str(ROOT/"scripts/fetch-launches.py"),"--input",str(upcoming),"--previous-input",str(previous_path),"--output",str(target)],capture_output=True)
   self.assertEqual(r.returncode,0,r.stderr)
   data=json.loads(target.read_text());got={row["id"]:row for row in data["results"]}
   self.assertEqual(got["starlink-15-21-fixture"]["net"],fresh_net)
   self.assertEqual(got["crew-13-fixture"]["status"]["abbrev"],"Success")
 def test_cli_previous_input_writes_merged_file(self):
  with tempfile.TemporaryDirectory()as temp:
   target=pathlib.Path(temp)/'launches.json'
   prev=json.loads((ROOT/'tests/fixtures/ll2-previous-v23.json').read_text())
   ago=(datetime.datetime.now(datetime.timezone.utc)-datetime.timedelta(days=20)).strftime('%Y-%m-%dT%H:%M:%SZ')
   for item in prev.get('results') or []:
    item['net']=ago
    if item.get('window_start'):item['window_start']=ago
    if item.get('window_end'):item['window_end']=(datetime.datetime.now(datetime.timezone.utc)-datetime.timedelta(days=20,minutes=-10)).strftime('%Y-%m-%dT%H:%M:%SZ')
   prev_path=pathlib.Path(temp)/'previous.json';prev_path.write_text(json.dumps(prev))
   upcoming=json.loads((ROOT/'tests/fixtures/ll2-calendar-v23.json').read_text())
   for index,item in enumerate(upcoming.get('results') or []):
    soon=datetime.datetime.now(datetime.timezone.utc)+datetime.timedelta(days=3+index)
    item['net']=soon.strftime('%Y-%m-%dT%H:%M:%SZ')
    if item.get('window_start'):item['window_start']=item['net']
    if item.get('window_end'):item['window_end']=(soon+datetime.timedelta(minutes=10)).strftime('%Y-%m-%dT%H:%M:%SZ')
   upcoming_path=pathlib.Path(temp)/'upcoming.json';upcoming_path.write_text(json.dumps(upcoming))
   r=subprocess.run(['python3',str(ROOT/'scripts/fetch-launches.py'),'--input',str(upcoming_path),'--previous-input',str(prev_path),'--output',str(target)],capture_output=True)
   self.assertEqual(r.returncode,0,r.stderr)
   data=json.loads(target.read_text());ids={row['id'] for row in data['results']}
   self.assertIn('crew-13-fixture',ids);self.assertEqual(next(row['status']['abbrev'] for row in data['results'] if row['id']=='e2886a96-5ce9-4f45-872f-4e25a00be837'),'Success')
 def test_fresh_tbd_replaces_cached_go_but_not_success(self):
  now=datetime.datetime(2026,11,2,12,tzinfo=datetime.timezone.utc)
  row=lambda abbrev,net,prec:{"id":"slip","name":"Falcon 9 Block 5 | Starlink Group 15-21","net":net,"url":"","status":{"name":abbrev,"abbrev":abbrev},"net_precision":{"name":prec,"abbrev":prec},"pad":{"name":"SLC-4E","location":{"name":"Vandenberg"}}}
  rows=M.merge_rows([row("Go","2026-11-06T02:21:00Z","MIN")],[row("TBD","2026-11-30T00:00:00Z","M")])
  self.assertEqual(rows[0]["status"]["abbrev"],"TBD");self.assertEqual(rows[0]["net"],"2026-11-30T00:00:00Z")
  rows=M.merge_rows([row("Success","2026-10-31T04:04:34Z","SEC")],[row("Go","2026-10-31T04:04:34Z","SEC")])
  self.assertEqual(rows[0]["status"]["abbrev"],"Success")
if __name__=='__main__':unittest.main()
