import importlib.util,unittest
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('gp',ROOT/'scripts/build-starlink-gp.py');gp=importlib.util.module_from_spec(spec);spec.loader.exec_module(gp)
class SourceTests(unittest.TestCase):
 def test_unknown_is_not_optimized(self):
  self.assertEqual(gp.classify('Unrecognised bus','STARLINK-12345',''),'unknown')
  self.assertEqual(gp.classify('Starlink V2MO','STARLINK-12345',''),'v2opt')
  self.assertEqual(gp.classify('Starlink V2MD','STARLINK-12345',''),'v2dtc')
 def test_starshield_excluded(self):
  self.assertIsNone(gp.classify('','Starshield',''))
 def test_epoch_never_falls_back_to_download_clock(self):
  with self.assertRaises(SystemExit):gp.latest_epoch_iso({}, {})
  self.assertEqual(gp.latest_epoch_iso({1:{'EPOCH':'2026-10-20T12:00:00Z'}},{}),'2026-10-20T12:00:00Z')
 def test_six_digit_identifier_keeps_orbital_elements(self):
  row={'NORAD_CAT_ID':123456,'EPOCH':'2026-10-20T12:00:00Z','INCLINATION':53,'RA_OF_ASC_NODE':125,'ECCENTRICITY':.0002,'ARG_OF_PERICENTER':45,'MEAN_ANOMALY':15,'MEAN_MOTION':15.3}
  a,b=gp.omm_to_tle(row);self.assertEqual(len(a),69);self.assertEqual(len(b),69);self.assertEqual(a[-1],gp._tle_checksum(a[:68]));self.assertAlmostEqual(float(b[52:63]),15.3)
 def test_one_celestrak_download_of_the_group_and_no_tle_request(self):
  # CelesTrak answers a second download of the same group with HTTP 403 (about 90% of scheduled runs got that on the
  # JSON request, so the job never refreshed orbits), so the orbit script asks for the Starlink group once, as JSON,
  # and builds its orbit lines from it.
  self.assertNotIn('tle',gp.SRC)
  self.assertEqual([k for k,v in gp.SRC.items() if 'celestrak.org' in v and 'GROUP=starlink' in v],['omm'])
  src=(ROOT/'scripts/build-starlink-gp.py').read_text()
  self.assertEqual(src.count('GROUP=starlink'),1)
  import re;self.assertRegex(src,re.compile(r'INTDES=.*?\n\s+break\n',re.S),'extra launch lookups stop on the first refusal')
 def test_json_alone_reproduces_the_real_orbit_lines(self):
  import json
  from datetime import datetime,timedelta,timezone
  txt=(ROOT/'starlink-gp.js').read_text();data=json.loads(txt[txt.index('{'):txt.rindex('}')+1])
  def exp(s):return (-1 if s[0]=='-' else 1)*float('0.'+s[1:6])*10**int(s[6:8])
  rows={}
  for _,l1,l2 in data['tle'][::40]:
   day=float(l1[20:32]);dt=datetime(2000+int(l1[18:20]),1,1,tzinfo=timezone.utc)+timedelta(days=day-1)
   cat=int(l1[2:7])
   yy=int(l1[9:11]);oid='%d-%s%s'%((1900+yy) if yy>=57 else (2000+yy),l1[11:14],l1[14:17].strip())
   rows[cat]={'NORAD_CAT_ID':cat,'OBJECT_NAME':'STARLINK-%d'%cat,'OBJECT_ID':oid,'ELEMENT_SET_NO':int(l1[64:68]),'EPOCH':dt.strftime('%Y-%m-%dT%H:%M:%S.%f'),'MEAN_MOTION_DOT':float(l1[33:43]),'MEAN_MOTION_DDOT':exp(l1[44:52]),'BSTAR':exp(l1[53:61]),
     'INCLINATION':float(l2[8:16]),'RA_OF_ASC_NODE':float(l2[17:25]),'ECCENTRICITY':float('0.'+l2[26:33]),'ARG_OF_PERICENTER':float(l2[34:42]),'MEAN_ANOMALY':float(l2[43:51]),'MEAN_MOTION':float(l2[52:63]),'REV_AT_EPOCH':int(l2[63:68])}
  out=gp.omm_group_to_tle(rows)
  self.assertGreater(len(rows),200);self.assertEqual(set(out),set(rows))
  for _,l1,l2 in data['tle'][::40]:
   cat=int(l1[2:7]);name,n1,n2=out[cat]
   self.assertEqual((len(n1),len(n2)),(69,69));self.assertEqual(n1[-1],gp._tle_checksum(n1[:68]));self.assertEqual(n2[-1],gp._tle_checksum(n2[:68]))
   self.assertEqual(n1[9:17],l1[9:17])                                                 # launch designator the identify tool shows
   self.assertEqual(n1[64:68],l1[64:68])                                               # element-set number
   self.assertAlmostEqual(float(n1[20:32]),float(l1[20:32]),delta=2e-8)                 # epoch day, ~1 ms
   self.assertAlmostEqual(float(n1[33:43]),float(l1[33:43]),delta=1e-8)                 # first derivative
   for a,b in ((n1[44:52],l1[44:52]),(n1[53:61],l1[53:61])):                              # second derivative, drag term
    self.assertAlmostEqual(exp(a),exp(b),delta=abs(exp(b))*2e-5+1e-12)
   for sl in (slice(8,16),slice(17,25),slice(26,33),slice(34,42),slice(43,51),slice(52,63),slice(63,68)):
    self.assertEqual(n2[sl].strip(),l2[sl].strip(),'orbital element field %s of %d'%(sl,cat))
 def test_epoch_without_a_zone_is_utc_whatever_the_machine_clock_says(self):
  import os,time
  row={'NORAD_CAT_ID':44714,'OBJECT_ID':'2019-074B','EPOCH':'2026-11-17T06:44:51.123456','INCLINATION':53.05,'RA_OF_ASC_NODE':125.5,'ECCENTRICITY':.0001,'ARG_OF_PERICENTER':45,'MEAN_ANOMALY':15,'MEAN_MOTION':15.06}
  old=os.environ.get('TZ');seen=set()
  try:
   for tz in ('UTC','America/New_York','Europe/London','Pacific/Auckland'):
    os.environ['TZ']=tz;time.tzset();seen.add(gp.omm_to_tle(row)[0][18:32])
  finally:
   if old is None:os.environ.pop('TZ',None)
   else:os.environ['TZ']=old
   time.tzset()
  self.assertEqual(len(seen),1)  # the same epoch in every zone
  self.assertAlmostEqual(float(list(seen)[0][2:]),321+(6*3600+44*60+51.123456)/86400,places=7)  # day 321 = 17 Nov, 06:44:51 UTC
 def test_exponent_below_a_tle_field_is_zero_not_a_shifted_column(self):
  self.assertEqual(gp._tle_exp(3e-11),' 00000-0');self.assertEqual(gp._tle_exp(1.5e-4),' 15000-3')
  row={'NORAD_CAT_ID':1,'EPOCH':'2026-11-17T06:44:51Z','INCLINATION':53,'RA_OF_ASC_NODE':125,'ECCENTRICITY':.0002,'ARG_OF_PERICENTER':45,'MEAN_ANOMALY':15,'MEAN_MOTION':15.3,'BSTAR':3e-11}
  a,b=gp.omm_to_tle(row);self.assertEqual(len(a),69);self.assertEqual(a[53:61],' 00000-0')
 def test_a_partial_download_is_not_published(self):
  good={'EPOCH':'2026-11-17T06:44:51Z','INCLINATION':53,'RA_OF_ASC_NODE':125,'ECCENTRICITY':.0002,'ARG_OF_PERICENTER':45,'MEAN_ANOMALY':15,'MEAN_MOTION':15.3}
  omm=lambda n,bad:{i:({**good,'NORAD_CAT_ID':i,'OBJECT_NAME':'STARLINK-%d'%i} if i>bad else {'NORAD_CAT_ID':i,'OBJECT_NAME':'X','EPOCH':'2026-11-17T06:44:51Z'}) for i in range(1,n+1)}
  self.assertEqual(len(gp.omm_group_to_tle(omm(6000,3))),5997)       # a few unreadable rows are skipped and counted
  with self.assertRaises(SystemExit):gp.omm_group_to_tle(omm(6000,2400))  # 40% unreadable: refuse, keep the last good catalogue
if __name__=='__main__':unittest.main()
