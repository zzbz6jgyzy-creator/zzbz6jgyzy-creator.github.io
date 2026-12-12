# FACTS: texas-registry-tesla-cybercabs-1561-of-2295-driverless-vehicles-pace-since-october
Written Sat 12 Dec 2026 ~12:50pm ET (9:50am PT). Section: Tesla (topic tesla / robotaxi). Follows /dispatch/cybercab-outnumbers-model-y.html (28 Oct) and the 10 Dec Miami article.

## Primary-ish
- FSD Database page https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc (fetched 12 Dec 2026 ~16:57 UTC = 11:57am ET): "Live from the Texas DMV · synced 6m ago"; Tesla Robotaxi 2,295 registered; 1,561 Cybercab, 734 Model Y; +337 this week (17%), +992 past 30 days (76%); 988 2027 Tesla Cybercab, 734 2026 Tesla Model Y, 573 2026 Tesla Cybercab. 1 complaint on file. A mirror, not the state site.
- Texas DMV lookup (txmccs.txdmv.gov/automated-vehicles/ and company page 07ebbc43-ae5b-42ca-a712-d9d5ce5b3516 per our 28 Oct article): script-rendered single-page app; my fetch returned an empty shell. I did not call any back-end endpoints. SO the state's own page was NOT read directly today.
- Our 28 Oct article: 573 Cybercab / 507 Model Y / 1,080 total (53%), authorization AV8313426653583 granted 14 May 2026; SB 2807 effective 28 May 2026.

## Secondhand
- EV, 11 Dec 2026, "Tesla with Hundreds of Cybercabs at Giga Texas, Drone Footage Shows": 1,958 vehicles under Tesla's authorization "on Friday" (EV's download from TxDMV lookup); 1,224 Cybercab, 734 Model Y; 17 Nov 773 Cybercabs, up 451 (58%); share 62.5% vs 51.3%; 2026 MY 573, 2027 MY 651; DMV summary report as of 1 Dec: Tesla 1,841 (up from 1,306 on 16 Nov), Waymo 1,458, 4,146 automated vehicles from 17 companies; Tesla added 117 since 1 Dec; Miami 200 Cybercabs at launch and about 100 more on Friday (Sawyer Merritt on X citing a Tesla robotaxi leader at a launch party); Cybercab personal orders opened 13 Nov at $29,990 plus $299/month; buyers saw "will contact you to prepare for delivery"; Joe Tegtmeyer's 11 Dec flyover.
- Tesla North, 11 Dec 2026, Giga Texas footage article: Tegtmeyer described "hundreds"; did not give verified count; footage does not set a production rate.

## My arithmetic
1,561/2,295 = 68.0%; 1,224/1,958 = 62.5%; 2,295-1,958 = 337 = fsddb "+337 this week" (coincidence unexplained; EV's pull time unknown); 573 -> 1,561 Cybercabs since 28 Oct = +988 (all 2027 MY; 1,561-573); 2,295-1,841 = 454 since 1 Dec ("about 450"); 28 Oct 573/1,080 = 53.1%.

## Caveats
- Not read: the state's list directly; EV's source; DMV summary report; Waymo's current figure.
- The 337 gap: could mean the list jumped ~337 in a day, or that EV's number was older than "Friday". Hence no daily rate.
- Recommendation: re-pull from the DMV lookup (browser) at publish time and update the table row if different.
- Hero is a 2024 concept vehicle in a showroom; caption says so.

## Update lines for existing pages
- /dispatch/cybercab-outnumbers-model-y.html (28 Oct): "Update 12 Dec: the list now shows 1,561 Cybercabs and 734 Model Ys, 68%, per the FSD Database mirror. See [new article]."
- /dispatch/tesla-cybercab-miami-launch-5-dollar-rides-fleet-size-unconfirmed.html: optional: "Update 12 Dec: EV, citing a Tesla shareholder who relayed remarks by a Tesla robotaxi leader, reports 200 Cybercabs in Miami at launch and about 100 more planned for 11 Dec. Secondhand; Tesla has not confirmed."
- /cybercab.html: if it carries a Texas count, refresh it with the new number and date.

## Fact-check 12 Dec 2026 (packaging pass, 12:11pm ET (9:11am PT) Sat 12 Dec)
### Verdict: PUBLISHABLE with softened wording (headline/standfirst now attribute the model split to trackers).
- Total 2,295: confirmed on the state's own TxMCCS company page as indexed by the search tool ("Showing 1-20 of 2295 rows", page 1 of 115; Tesla Robotaxi, LLC; authorization AV8313426653583, authorized 14 May 2026). Could NOT open the state page live: txmccs.txdmv.gov is a script-rendered SPA and returns an empty shell (WebFetch and curl). I did NOT call its back-end endpoints. The indexed copy is undated.
- Company-page IDs differ: 07ebbc43-... (our 28 Oct article) vs 81edcff1-... (the indexed copy; now linked). Re-check which is live in a browser before publishing.
- Cybercab/Model Y split (1,561/734): FSD Database VIN decoding (page read 12 Dec 17:05 UTC = 12:05pm ET, "synced 4m ago"); its daily table: 1,958 for 4-10 Dec, 2,295 on 11 and 12 Dec; +337 this week, +992 past 30 days. CybercabTrackr (11-12 Dec) reports the same totals. The state page lists VINs only, so the split is the trackers' decode, now said in the headline, standfirst and body.
- THE 337 GAP IS EXPLAINED: EV's "11 Dec" 1,958 (1,224 Cybercab / 734 Model Y) was stale: Tesla North (3 Dec) and Tesla Mag (4 Dec) already had 1,958. CybercabTrackr says the list jumped by 337 on Friday 11 Dec (132, then 205 at about 4:30pm PT). That is a tracker's reading; I have not seen state dates. The old table row dated 1,958 to 11 Dec as if current; it now spans 3 to 11 Dec.
- Arithmetic: 1,561/2,295 = 68.0%; 1,561 - 573 = 988; 2,295 - 1,841 = 454; 2,295 - 1,958 = 337; 1,224/1,958 = 62.5%.
- Miami 200 Cybercabs: EV citing Sawyer Merritt, secondhand (stated as such).
### Hero
Commons API: Dllu, CC BY-SA 4.0, taken 2024-11-10. A 2024 Cybercab concept in a showroom (not production), captioned so. Two visitors' faces blurred (derivative of a CC BY-SA file stays CC BY-SA). The sibling file (oblique view) is already live on cybercab.html; this side view file is not on main.
### Slug
Slug keeps "1561-of-2295"; wording is now attributed in headline. Optional shorter slug not needed.
