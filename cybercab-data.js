// Cybercab Tracker data. Edit this file to update the page.
// Every item needs a real source link. Change `updated` when you edit.
window.CYBERCAB = {
  updated: "2026-12-10",
  updatedLabel: "10 Dec 2026",
  stats: [
    { value: "1,000+", label: "Cybercabs in Texas (Tesla on X, 3 Dec 2026). A company figure, not a count of cars in service", src: "https://x.com/Tesla/status/2128604219531989330" },
    { live: "cybercab", value: "1,224", label: "Cybercabs registered (checked 9 Dec 2026). Texas DMV list via FSD Database; registered is not in service", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { live: "share", value: "63%", label: "Cybercab share of Tesla’s 1,958 registered Texas robotaxis (1,224 Cybercab, 734 Model Y; Texas DMV via FSD Database, checked 9 Dec 2026)", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { value: "125k+", label: "Listed yearly production capacity at Giga Texas", src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" }
  ],
  fleet: [
    { date: "2026-09-03", label: "3 Sep", value: 45, src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-09-25", label: "25 Sep", value: 102, src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-10-02", label: "2 Oct", value: 169, src: "https://www.cybercab.news/article/production-decaled-cybercabs-leave-giga-texas-oct7" },
    { date: "2026-10-08", label: "8 Oct", value: 319, src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-10-15", label: "15 Oct", value: 349, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-22", label: "22 Oct", value: 351, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-23", label: "23 Oct", value: 420, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-24", label: "24 Oct", value: 431, src: "https://x.com/RtaxiTracker/status/2114109646168326418" },
    { date: "2026-10-25", label: "25 Oct", value: 463, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-27", label: "27 Oct", value: 544, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-28", label: "28 Oct", value: 573, src: "https://txmccs.txdmv.gov/truckstop/companies/81edcff1-8a6e-4ed0-be1f-60668515e223/automated-motor-vehicles" },
    { date: "2026-11-26", label: "26 Nov", value: 1107, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-12-03", label: "3 Dec", value: 1224, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-12-09", label: "9 Dec", value: 1224, src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" }
  ],
  share: {
    cybercab: 1224,
    total: 1958,
    approx: false,
    src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc"
  },
  cities: [
    { name: "Austin, TX", status: "live", note: "Public paid rides in the Tesla Robotaxi app since 3 Sep 2026.", src: "https://www.cybercab.news/article/dallas-cybercab-next-oct10" },
    { name: "Dallas, TX", status: "live", note: "Public Cybercab rides opened 19 Nov 2026 (reported).", src: "https://teslarati.com/tesla-cybercab-without-steering-wheel-pedals-expands-public-rides-dallas" },
    { name: "Miami, FL", status: "live", note: "Cybercab rides opened 10 Dec 2026 at 11am EST, per Tesla’s Robotaxi account. Model Y Robotaxi rides already run there.", src: "https://x.com/robotaxi/status/2131056484650037700" },
    { name: "Houston, TX", status: "staging", note: "Large Cybercab staging lot spotted. No public Cybercab service announced.", src: "https://www.cybercab.news/article/production-decaled-cybercabs-leave-giga-texas-oct7" }
  ],
  milestones: [
    { date: "2026-12-10", label: "10 Dec 2026", text: "Cybercab rides open in Miami at 11am EST, Tesla’s Robotaxi account says (“Cybercab is all yours, Miami”). Miami is the first Cybercab city outside Texas. Tesla’s 11:29am post says all Miami Cybercab rides are “currently $5”, with no end date. Tesla gave no Miami fleet size or Cybercab service area.", src: "https://x.com/robotaxi/status/2131056484650037700" },
    { date: "2026-12-07", label: "7 Dec 2026", text: "Tesla’s @robotaxi account posts a bigger Miami service area that crosses to Miami Beach. Tesla gave no square-mileage; Robotaxi Tracker measured 124.6 sq mi, up from 59.2.", src: "https://x.com/robotaxi/status/2130010287076180298" },
    { date: "2026-12-09", label: "9 Dec 2026", text: "CBS Miami reports Tesla’s official Miami Cybercab launch is Thursday 10 Dec, its third Cybercab city after Austin and Dallas, and that some riders have already taken rides.", src: "https://www.cbsnews.com/miami/news/tesla-cybercab-launch-miami-third-city-robotaxi-riders-county-officials-waymo/" },
    { date: "2026-12-03", label: "3 Dec 2026", text: "Tesla says there are over 1,000 Cybercabs in Texas and that its fleet has driven over 10 million autonomous miles. Company figures, not a count of cars in service.", src: "https://x.com/Tesla/status/2128604219531989330" },
    { date: "2026-12-03", label: "3 Dec 2026", text: "Shareholder meeting: Musk says Tesla is “gonna sell a few cybercabs this month”, with sales scaling in 2027, and that software to recover stuck cars is a week or two away.", src: "https://teslanorth.com/2026/12/03/tesla-2026-shareholder-meeting-transcript-what-elon-musk-said/" },
    { date: "2026-12-02", label: "2 Dec 2026", text: "Tesla’s Robotaxi account teases Cybercab in Miami for 10 December.", src: "https://driveteslacanada.ca/news/tesla-cybercab-miami-december-10/" },
    { date: "2026-11-19", label: "19 Nov 2026", text: "Public Cybercab rides open in Dallas (reported).", src: "https://teslarati.com/tesla-cybercab-without-steering-wheel-pedals-expands-public-rides-dallas" },
    { date: "2024-10-10", label: "10 Oct 2024", text: "Cybercab unveiled at Tesla’s We, Robot event.", src: "https://www.cybercab.news/article/dallas-cybercab-next-oct10" },
    { date: "2026-05-14", label: "14 May 2026", text: "Tesla gets its Texas automated-vehicle authorisation under SB 2807.", src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-08-31", label: "31 Aug 2026", text: "First Cybercabs appear on the Texas DMV registry.", src: "https://www.cybercab.news/article/dyk-cybercab-fleet-share-43-oct9" },
    { date: "2026-09-03", label: "3 Sep 2026", text: "Austin launch event. Public paid rides begin, with 45 Cybercabs registered.", src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-09-25", label: "25 Sep 2026", text: "57 more Cybercabs registered, taking Tesla’s Texas fleet past 500.", src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-10-02", label: "2 Oct 2026", text: "Registered Cybercabs reach 169.", src: "https://www.cybercab.news/article/production-decaled-cybercabs-leave-giga-texas-oct7" },
    { date: "2026-10-08", label: "8 Oct 2026", text: "Record batch of 150 added. 319 Cybercabs registered.", src: "https://eletric-vehicles.com/tesla/tesla-adds-150-cybercabs-in-texas-nearly-doubling-its-registered-count/" },
    { date: "2026-10-10", label: "10 Oct 2026", text: "Tesla says 300+ Cybercabs serve Austin, 8x in 30 days. Dallas named next.", src: "https://www.cybercab.news/article/dallas-cybercab-next-oct10" },
    { date: "2026-10-12", label: "12 Oct 2026", text: "Tesla’s Robotaxi account confirms riders can now talk to their Grok bot inside a Robotaxi, Cybercab included.", src: "https://www.cybercab.news/article/dyk-grok-bot-cybercab-oct12" },
    { date: "2026-10-15", label: "15 Oct 2026", text: "Texas DMV registry reaches 349 Cybercabs (+30 from 319 on 8 Oct); Model Y robotaxis still 420. Weekly Cybercabs added: +30.", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-16", label: "16 Oct 2026", text: "Robotaxi app tells Austin riders rides now run until midnight (6am–midnight, up from 11pm). Same evening, Tesla’s Texas DMV registry passes 800: +34 Model Ys (454), Cybercabs flat at 349. Full story in Dispatch.", src: "/dispatch/robotaxi-austin-midnight-803.html" },
    { date: "2026-10-13", label: "13 Oct 2026", text: "A Tesla UI engineer says on-demand rear and side camera views for Cybercab riders are in development (no date). New seats are also coming, per chief engineer Eric Earley.", src: "https://www.notateslaapp.com/news/4819/tesla-cybercab-to-let-riders-see-rear-and-side-camera-feeds" },
    { date: "2026-10-21", label: "21 Oct 2026", text: "Q3 earnings call: Tesla says Cybercab launches in Dallas next month and more cities follow before year-end. Musk says the Austin Cybercab fleet is up about 10x since launch.", src: "https://teslanorth.com/2026/10/21/tesla-q3-2026-call-takeaways/" },
    { date: "2026-10-21", label: "21 Oct 2026", text: "Texas DMV registry passes 850 (858): +53 Model Y robotaxis (507) and +2 Cybercabs (351).", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-23", label: "23 Oct 2026", text: "Biggest Cybercab batch since 8 Oct: +69 on the Texas DMV registry, taking Cybercabs to 420 and Tesla’s Texas total to 927 (Model Y robotaxis unchanged at 507).", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-24", label: "24 Oct 2026", text: "+11 Cybercabs on the Texas DMV registry, taking Cybercabs to 431 and Tesla’s Texas total to 938 (Model Y robotaxis unchanged at 507).", src: "https://x.com/RtaxiTracker/status/2114109646168326418" },
    { date: "2026-10-25", label: "25 Oct 2026", text: "Texas DMV registry shows 463 Cybercabs (+32 from 431) and Tesla’s Texas total passes 950 (970), with Model Y robotaxis unchanged at 507. +167 Tesla robotaxi registrations in seven days.", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-10-28", label: "28 Oct 2026", text: "Cybercabs outnumber Model Ys on Tesla’s Texas DMV list: 573 Cybercabs and 507 Model Ys, 1,080 in total. Waymo lists 1,207 (812 Jaguar I-Pace, 395 Zeekr RT). Full story in Dispatch.", src: "/dispatch/cybercab-outnumbers-model-y.html" },
    { date: "2026-10-30", label: "30 Oct 2026", text: "124 more Model Y robotaxis appear on the Texas DMV list (507 → 631). Cybercab stays 573; Tesla’s Texas total is 1,204. Registered is not in service; the registry has no city split. FSD Database’s daily series lists 1,204 from 30 Oct; first ingested here on 31 Oct UTC after a 30 Oct 21:39 UTC reading still at 507.", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-11-01", label: "1 Nov 2026", text: "40 more Model Y robotaxis appear on the Texas DMV list (631 → 671; FSD Database shows the new batch under the registry spelling “Modey Y”, but the VINs are Model Y). Cybercab stays 573; Tesla’s Texas total is 1,244. Registered is not in service. FSD Database’s daily series lists 1,244 from 1 Nov; checked here 2 Nov 2026.", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-11-02", label: "2 Nov 2026", text: "Tesla Robotaxi opened in Fort Worth from 6am CT. Tesla has not said Cybercabs serve that city; public Cybercab rides remain Austin-only. Full story in Dispatch.", src: "/dispatch/tesla-robotaxi-fort-worth.html" },
    { date: "2026-11-04", label: "4 Nov 2026", text: "tesla.com/robotaxi now lists Fort Worth among cities where you can already hail a car. Tesla has still not said Cybercabs serve that city; public Cybercab rides remain Austin-only.", src: "https://www.tesla.com/robotaxi" },
    { date: "2026-11-07", label: "7 Nov 2026", text: "FSD Database still lists 1,244 Tesla robotaxis on the Texas DMV register (573 Cybercab, 671 Model Y), unchanged from 1 Nov. Registered is not in service. Rechecked 8 Nov, still 1,244.", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-11-09", label: "9 Nov 2026", text: "38 more Model Y robotaxis appear on the Texas DMV list (671 → 709). Cybercab stays 573; Tesla’s Texas total is 1,282. Registered is not in service; the registry has no city split. FSD Database’s VIN list matches the 9 Nov TxDMV pull in Dispatch.", src: "https://fsddb.com/robotaxi?operator=tesla-robotaxi-llc" },
    { date: "2026-11-09", label: "9 Nov 2026", text: "Tesla’s @robotaxi account posted a bigger Austin service area. Tesla gave no square-mileage. Robotaxi Tracker measured about 442 sq mi (from 272); RoboTracker lists 435. Full story in Dispatch.", src: "/dispatch/tesla-robotaxi-austin-bigger-service-area.html" },
    { date: "2026-11-10", label: "10 Nov 2026", text: "20 more Model Y robotaxis appear on the Texas DMV list (709 → 729). Cybercab stays 573; Tesla’s Texas total is 1,302. Registered is not in service; the registry has no city split. Texas AV Tracker first-seen dates and Teslanorth’s evening TxDMV check put the drop on 10 Nov; first ingested here 11 Nov 07:43 UTC after a 10 Nov 22:28 UTC reading still at 1,282.", src: "https://teslanorth.com/2026/11/10/tesla-passes-waymo-texas-robotaxi-registry-1302/" },
    { date: "2026-11-11", label: "11 Nov 2026", text: "tesla.com/robotaxi now lists San Antonio among cities where you can already hail a car. Tesla has still not said Cybercabs serve that city; public Cybercab rides remain Austin-only.", src: "https://www.tesla.com/robotaxi" }
  ],
  watch: [
    { text: "Electrek reported 5 Nov that Tesla met NHTSA’s 30 Oct Cybercab Special Order deadline and asked to keep the answers confidential. It says the public AQ26002 docket now has three Tesla filings: a one-page letter whose only readable sentence is that the entire file is confidential business information; a Question 8 placeholder with the same request; and the Cybercab First Responder Interaction Plan dated 3 Sep. NHTSA’s AQ26002 record still lists the audit as open, with no finding or recall (dot.report, last updated 9 Nov 2026 08:12:06).", src: "https://electrek.co/2026/11/05/tesla-cybercab-nhtsa-sworn-answers-confidential/" },
    { text: "December 2026: Tesla said on its Q3 call that Cybercabs would reach customers by the end of 2026, and Musk said on 3 Dec that Tesla would sell a few this month.", src: "https://teslanorth.com/2026/12/03/tesla-2026-shareholder-meeting-transcript-what-elon-musk-said/" }
  ]
};
