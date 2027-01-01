// Generated from data/fsd-europe.json by scripts/build-fsd-europe.mjs. Edit the JSON source.
window.FSD_EUROPE = {
  "schemaVersion": 1,
  "updated": "2027-01-01",
  "revision": "europe-2027-01-01-swiss-authority-evidence",
  "note": "National recognition, Tesla-listed availability and customer observations are separate facts. Market availability does not establish eligibility for every car. Driver supervision remains required.",
  "thresholds": {
    "euPopulationM": 448.9,
    "statesNeeded": 15,
    "populationNeeded": 65,
    "populationBasis": "Legacy rounded demographic sum; not legal voting weights. Not used for a vote tally."
  },
  "countries": [
    {
      "code": "NL",
      "slug": "netherlands",
      "name": "Netherlands",
      "jurisdiction": "EU",
      "authority": "RDW",
      "permission": {
        "status": "recorded",
        "date": "2026-04-10",
        "evidence": [
          "s-27eff0758607"
        ],
        "reviewedAt": "2026-10-23"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": "HW4+",
        "software": "2026.39.100 (Tesla Assisted Driving v14.2.2.7) observed in at least one Netherlands car on 10 Nov 2026",
        "model": null,
        "note": "RDW’s 3 Nov 2026 notice applies the approved changes to HW4 and newer. The driver-set speed margin is capped at +10% (down from +50%) and resets to 0% at each start, with other speed-related functions off by default. A Netherlands owner posted a 10 Nov 2026 video of 2026.39.100 with the Tesla Assisted Driving name and the new speed-offset menu. Teslascope had not recorded 2026.39.100 by 10 Nov 12:40 UTC; its Europe sample is still 2026.39.6. Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-01557dac7f9c",
          "s-c55a052f27a6",
          "s-bbznll-20261110",
          "s-fsd-watcher-de-20261110"
        ]
      },
      "context": {
        "summary": "Granted the provisional Art. 39 approval",
        "evidence": [
          "s-8bd1015b0ba9",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-01557dac7f9c",
        "s-c55a052f27a6",
        "s-8bd1015b0ba9",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-27eff0758607",
        "s-bbznll-20261110",
        "s-fsd-watcher-de-20261110",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-04-10",
      "pop": 17.9,
      "regulator": "RDW",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "RDW notice approving Tesla Assisted Driving changes, 3 Nov 2026",
          "url": "https://www.rdw.nl/over-rdw/nieuws/2026/rdw-keurt-wijzigingen-aan-tesla-rijhulpsysteem-goed"
        },
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "RDW provisional approval, 10 April 2026",
          "url": "https://www.rdw.nl/nieuws/2026/toelichting-rdw-op-europese-typegoedkeuring-tesla-met-voorlopige-geldigheid-in-nederland"
        },
        {
          "label": "RDW statement",
          "url": "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-tesla-with-provisional-validity-in-the-netherlands"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "LT",
      "slug": "lithuania",
      "name": "Lithuania",
      "jurisdiction": "EU",
      "authority": "Lithuanian Transport Safety Administration",
      "permission": {
        "status": "recorded",
        "date": "2026-05-20",
        "evidence": [
          "s-db0bbde0b445"
        ],
        "reviewedAt": null
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-954b301ed9a7",
          "s-db0bbde0b445",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-954b301ed9a7",
        "s-db0bbde0b445",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-05-20",
      "pop": 2.9,
      "regulator": "Lithuanian Transport Safety Administration",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Lithuanian Transport Ministry",
          "url": "https://sumin.lrv.lt/lt/naujienos/juras-taminskas-lietuva-tarp-pirmuju-europoje-kur-automobiliai-nuo-siol-gali-vairuoti-patys-cRIY/"
        },
        {
          "label": "Reuters, 20 May",
          "url": "https://www.reuters.com/world/europe/tesla-launches-full-self-driving-lithuania-2026-05-20/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "EE",
      "slug": "estonia",
      "name": "Estonia",
      "jurisdiction": "EU",
      "authority": "Transpordiamet",
      "permission": {
        "status": "reported",
        "date": "2026-05-29",
        "evidence": [
          "s-4ec18ab8360c"
        ],
        "reviewedAt": null
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-4ec18ab8360c",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-4ec18ab8360c",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-05-29",
      "pop": 1.4,
      "regulator": "Transpordiamet",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Estonian World",
          "url": "https://estonianworld.com/technology/estonia-approves-teslas-self-driving-system-for-its-roads/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "DK",
      "slug": "denmark",
      "name": "Denmark",
      "jurisdiction": "EU",
      "authority": "Færdselsstyrelsen",
      "permission": {
        "status": "recorded",
        "date": "2026-06-09",
        "evidence": [
          "s-4c89088d4eff"
        ],
        "reviewedAt": null
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised after own review",
        "evidence": [
          "s-4c89088d4eff",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-4c89088d4eff",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-06-09",
      "pop": 6,
      "regulator": "Færdselsstyrelsen",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Færdselsstyrelsen, 9 Jun",
          "url": "https://www.fstyr.dk/nyheder/2026/jun/teslas-foererassistentsystem-fsd-supervised-er-foreloebigt-godkendt-i-danmark"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "BE",
      "slug": "belgium",
      "name": "Belgium",
      "jurisdiction": "EU",
      "authority": "FOD Mobiliteit / Flemish mobility minister",
      "permission": {
        "status": "recorded",
        "date": "2026-06-10",
        "evidence": [
          "s-809d6f317968"
        ],
        "reviewedAt": null
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-10384cf0f7d3",
          "s-809d6f317968",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-10384cf0f7d3",
        "s-809d6f317968",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-06-10",
      "pop": 11.7,
      "regulator": "FOD Mobiliteit / Flemish mobility minister",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Vlaams Parlement, 15 Oct",
          "url": "https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/2075354/verslag/2079815"
        },
        {
          "label": "EVXL, 10 Jun",
          "url": "https://evxl.co/2026/06/10/tesla-fsd-belgium-denmark-approval/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "SI",
      "slug": "slovenia",
      "name": "Slovenia",
      "jurisdiction": "EU",
      "authority": "AVP",
      "permission": {
        "status": "recorded",
        "date": "2026-09-07",
        "evidence": [
          "s-27dbaf13ccd4"
        ],
        "reviewedAt": "2026-10-23"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-27dbaf13ccd4",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-27dbaf13ccd4",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-09-07",
      "pop": 2.1,
      "regulator": "AVP",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "GOV.SI, 8 Sep",
          "url": "https://www.gov.si/novice/2026-09-08-slovenija-odpira-vrata-naprednim-tehnologijam-avtomatizirane-voznje/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "CZ",
      "slug": "czechia",
      "name": "Czechia",
      "jurisdiction": "EU",
      "authority": "Ministry of Transport (MDČR)",
      "permission": {
        "status": "recorded",
        "date": "2026-09-21",
        "evidence": [
          "s-fdfea0826668"
        ],
        "reviewedAt": "2026-10-23"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "reported",
        "date": "2026-10-07",
        "evidence": [
          "s-c2bbdc3c57b4"
        ],
        "note": "A dated owner-report article describes software deliveries. This is a secondary report, not independent fleet telemetry."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-c2bbdc3c57b4",
          "s-fdfea0826668",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-c2bbdc3c57b4",
        "s-fdfea0826668",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-09-21",
      "pop": 10.9,
      "regulator": "Ministry of Transport (MDČR)",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Czech Ministry of Transport",
          "url": "https://md.gov.cz/Media/Media-a-tiskove-zpravy/Ceska-republika-uznala-prozatimni-schvaleni-system"
        },
        {
          "label": "ProTeslu, 7 Oct (owners on 2026.33.100)",
          "url": "https://proteslu.cz/novinky/fsd-v-cesku-po-dvou-tydnech-nova-vlna-aktualizaci"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "HR",
      "slug": "croatia",
      "name": "Croatia",
      "jurisdiction": "EU",
      "authority": "DZM",
      "permission": {
        "status": "reported",
        "date": "2026-09-29",
        "evidence": [
          "s-87e4a94f8542"
        ],
        "reviewedAt": null
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-87e4a94f8542",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-87e4a94f8542",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-09-29",
      "pop": 3.9,
      "regulator": "DZM",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "N1 / HINA, 29 Sep",
          "url": "https://n1info.hr/magazin/auto/teslin-sustav-samostalne-voznje-s-nadzorom-odobren-u-hrvatskoj/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "DE",
      "slug": "germany",
      "name": "Germany",
      "jurisdiction": "EU",
      "authority": "KBA / BMV",
      "permission": {
        "status": "recorded",
        "date": "2026-12-22",
        "evidence": [
          "s-bmv-germany-recognition-20261222"
        ],
        "reviewedAt": "2026-12-22"
      },
      "availability": {
        "status": "listed",
        "date": "2026-12-22",
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-germany-rollout-20261222"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla Europe announced rollout to German owners on 22 December. This is a staged rollout; individual vehicle eligibility and software delivery remain separate. Tesla’s 30 December market list now includes this market; individual eligibility and delivered software remain separate."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "The German federal transport ministry says the approved driver assistance requires active supervision; the adjustable speed tolerance is capped at 10%, activation must be confirmed before each drive, and the legal speed limit still applies. Tesla's app and delivered software determine vehicle eligibility. The rollout announcement does not give a complete VIN list or completion date.",
        "evidence": [
          "s-bmv-germany-recognition-20261222",
          "s-tesla-germany-rollout-20261222",
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "German national recognition effective 22 December; staged rollout announced.",
        "evidence": [
          "s-bmv-germany-recognition-20261222",
          "s-tesla-germany-rollout-20261222",
          "s-b6a3633d96a3",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": "2026-12-22",
        "note": "Germany accepts the provisional Dutch RDW type approval for Tesla Assisted Driving under Article 39(5) of Regulation (EU) 2018/858, effective 22 December. Tesla Europe announced that German rollout had started the same day. This is a national recognition, not the final EU-wide implementing decision or a confirmation that every eligible car has received the software."
      },
      "sourceIds": [
        "s-bmv-germany-recognition-20261222",
        "s-tesla-germany-rollout-20261222",
        "s-c55a052f27a6",
        "s-b6a3633d96a3",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-12-22",
      "pop": 83.4,
      "regulator": "KBA / BMV",
      "note": "Tesla Europe announced rollout to German owners on 22 December. This is a staged rollout; individual vehicle eligibility and software delivery remain separate. Tesla’s 30 December market list now includes this market; individual eligibility and delivered software remain separate.",
      "sources": [
        {
          "label": "German Federal Ministry of Transport: national recognition effective 22 December",
          "url": "https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html"
        },
        {
          "label": "Tesla Europe: Germany rollout starts",
          "url": "https://x.com/teslaeurope/status/2135389932977836314"
        },
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "BMV",
          "url": "https://www.bmv.de/SharedDocs/DE/Artikel/StV/Digitalisierung-der-Mobilitaet/aktueller-stand-tesla-assistenzsysteme.html"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "FR",
      "slug": "france",
      "name": "France",
      "jurisdiction": "EU",
      "authority": "Ministry of Transport / UTAC",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Will vote for EU-wide deployment at the 15 Dec committee (transport ministry, 4 Dec 2026); no national recognition",
        "evidence": [
          "s-fr-ministry-20261204",
          "s-976ccc18b5b3",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": "2026-12-10",
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-976ccc18b5b3",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-fr-ministry-20261204",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 68.3,
      "regulator": "Ministry of Transport / UTAC",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "French transport ministry, 4 Dec",
          "url": "https://www.ecologie.gouv.fr/presse/systeme-conduite-assistee-tesla-apres-son-adaptation-france-soutient-deploiement"
        },
        {
          "label": "Reuters, 3 Sep",
          "url": "https://www.reuters.com/technology/france-starts-tests-teslas-self-driving-tech-2026-09-03/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "IT",
      "slug": "italy",
      "name": "Italy",
      "jurisdiction": "EU",
      "authority": "Ministry of Transport (MIT)",
      "permission": {
        "status": "recorded",
        "date": "2026-11-20",
        "evidence": [
          "s-it-salvini-20261120"
        ],
        "reviewedAt": "2026-11-20"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Salvini announced a provisional approval by the Ministero delle infrastrutture e dei trasporti after a technical feasibility check, ahead of the EU recognition process. Tesla's Italian product page says the system needs active driver supervision and does not make the car autonomous. National recognition does not bind Italy's TCMV vote. Consult Tesla's current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6",
          "s-it-salvini-20261120",
          "s-teslaeurope-20261120"
        ]
      },
      "context": {
        "summary": "Provisional national approval (Salvini / MIT, 20 Nov 2026); Tesla listing not independently confirmed",
        "evidence": [
          "s-it-salvini-20261120",
          "s-teslaeurope-20261120",
          "s-it-salvini-20261029",
          "s-a0fab7ffcd45"
        ],
        "reviewedAt": "2026-11-20",
        "note": "Imported editorial context plus the 20 Nov ministerial announcement. National recognition is not a recorded committee vote."
      },
      "sourceIds": [
        "s-it-salvini-20261120",
        "s-teslaeurope-20261120",
        "s-it-salvini-20261029",
        "s-c55a052f27a6",
        "s-a0fab7ffcd45",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-11-20",
      "pop": 59,
      "regulator": "Ministry of Transport (MIT)",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla vehicle safety FAQ: markets listed for FSD (Supervised)",
          "url": "https://www.tesla.com/fsd/safety"
        },
        {
          "label": "Matteo Salvini on X, 20 Nov 2026",
          "url": "https://x.com/matteosalvinimi/status/2123739830194512067"
        },
        {
          "label": "Tesla Europe on X, 20 Nov 2026",
          "url": "https://x.com/teslaeurope/status/2123723334542332026"
        },
        {
          "label": "Matteo Salvini on X, 29 Oct",
          "url": "https://x.com/matteosalvinimi/status/2115720560994836862"
        },
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Not a Tesla App",
          "url": "https://www.notateslaapp.com/news/4430/tesla-fsd-inches-closer-to-regulatory-approval-in-italy"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "ES",
      "slug": "spain",
      "name": "Spain",
      "jurisdiction": "EU",
      "authority": "Ministry of Industry / DGT",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "No unilateral approval; waits for EU",
        "evidence": [
          "s-83c8f2e76c02",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-83c8f2e76c02",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 48.6,
      "regulator": "Ministry of Industry / DGT",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Minister Hereu via X",
          "url": "https://x.com/mgualdo/status/2080338935620800589"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "SE",
      "slug": "sweden",
      "name": "Sweden",
      "jurisdiction": "EU",
      "authority": "Transportstyrelsen / Trafikverket",
      "permission": {
        "status": "recorded",
        "date": "2026-12-28",
        "evidence": [
          "s-transportstyrelsen-sweden-recognition-20261228",
          "s-teknikveckan-sweden-exemption-20261229"
        ],
        "reviewedAt": "2026-12-29"
      },
      "availability": {
        "status": "listed",
        "date": "2026-12-28",
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-sweden-rollout-20261228"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla Europe announced that rollout starts in Sweden on 28 December. This is a manufacturer-announced staged rollout; no first customer installation, specific Swedish build or completion date has been independently verified. Tesla’s 30 December market list now includes this market; individual eligibility and delivered software remain separate."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": "HW4 / AI4 or later (RDW guidance)",
        "software": null,
        "model": null,
        "note": "Teknikveckan reported on 29 December that the Swedish Transport Agency confirmed Tesla applied on 22 December and that an exemption from registration inspection for specified existing Tesla vehicles had been granted (case TSV 2026-13861). The grant date and case document have not been independently obtained. Reported earliest production dates and type-approval IDs: Model 3 — 1 July 2023 (e4*2007/46*1293*32); Model Y GFBB (Berlin) — 7 April 2024 (e4*2007/46*1293*35); Model Y GFSH (Shanghai) — 28 March 2024 (e4*2007/46*1293*35); Model Y SP — 7 May 2024 (e4*2018/858*00135*10); Model S/X — 27 January 2023 (e4*2018/858*00086*04); Model S Plaid — 1 June 2025 (e4*KS18/858*00070*00). Build date alone does not establish entitlement: the applicable type approval, HW4 / AI4 or later, eligible software and package are required. Tesla must communicate vehicle eligibility; no Swedish build, first customer installation or existing-car rollout date is independently verified. The driver remains responsible.",
        "evidence": [
          "s-transportstyrelsen-sweden-conditions-20261228",
          "s-rdw-tad-eu-process-20261215",
          "s-tesla-sweden-rollout-20261228",
          "s-c55a052f27a6",
          "s-teknikveckan-sweden-exemption-20261229"
        ]
      },
      "context": {
        "summary": "Swedish national recognition and rollout announcement, 28 December; registration-inspection exemption for specified existing cars confirmed to Teknikveckan on 29 December.",
        "evidence": [
          "s-transportstyrelsen-sweden-recognition-20261228",
          "s-tesla-sweden-rollout-20261228",
          "s-transportstyrelsen-sweden-conditions-20261228",
          "s-rdw-tad-eu-process-20261215",
          "s-6e10a62f6935",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49",
          "s-teknikveckan-sweden-exemption-20261229"
        ],
        "reviewedAt": "2026-12-29",
        "note": "Sweden’s Transport Agency announced on 28 December that it now accepts the Dutch provisional type approval rather than waiting for the EU administrative process. This is a Swedish national decision, not a final EU-wide implementing act. Tesla Europe announced that rollout starts in Sweden on 28 December. This is a manufacturer-announced staged rollout; no first customer installation, specific Swedish build or completion date has been independently verified. Teknikveckan reports that Sweden’s Transport Agency directly confirmed the grant of Tesla’s registration-inspection exemption for specified existing vehicles, case TSV 2026-13861, after a 22 December application. The report lists six production-date/type-approval combinations for Model 3, Y, S and X, not a blanket grant for every car. The grant date and underlying case record have not been independently obtained. This does not confirm delivery of software to existing cars."
      },
      "sourceIds": [
        "s-transportstyrelsen-sweden-recognition-20261228",
        "s-tesla-sweden-rollout-20261228",
        "s-transportstyrelsen-sweden-conditions-20261228",
        "s-rdw-tad-eu-process-20261215",
        "s-c55a052f27a6",
        "s-6e10a62f6935",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-teknikveckan-sweden-exemption-20261229",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-12-28",
      "pop": 10.6,
      "regulator": "Transportstyrelsen / Trafikverket",
      "note": "Tesla Europe announced that rollout starts in Sweden on 28 December. This is a manufacturer-announced staged rollout; no first customer installation, specific Swedish build or completion date has been independently verified. Tesla’s 30 December market list now includes this market; individual eligibility and delivered software remain separate.",
      "sources": [
        {
          "label": "Swedish Transport Agency, 28 Dec: acceptance of Dutch provisional TAD approval",
          "url": "https://www.transportstyrelsen.se/sv/om-oss/det-har-ar-transportstyrelsen/forskning-och-innovation/automatiserade-vagtransporter/transportstyrelsens-syn-pa-avancerade-forarstodssystem-i-sverige/"
        },
        {
          "label": "Tesla Europe, 28 Dec: Sweden rollout starts",
          "url": "https://x.com/teslaeurope/status/2137576896334627071"
        },
        {
          "label": "Swedish Transport Agency, 28 Dec: TAD and existing-vehicle exemption procedure",
          "url": "https://www.transportstyrelsen.se/sv/om-oss/det-har-ar-transportstyrelsen/forskning-och-innovation/automatiserade-vagtransporter/teslas-forarassistanssystem-tad/"
        },
        {
          "label": "RDW, 15 Dec: TAD type approval procedure and HW4 or later",
          "url": "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-for-tesla-assisted-driving"
        },
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Reuters, 18 Jun",
          "url": "https://www.reuters.com/business/autos-transportation/sweden-may-oppose-teslas-supervised-self-driving-tech-europe-over-speeding-2026-06-18/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        },
        {
          "label": "Teknikveckan, 29 Dec: Swedish Transport Agency response on exemption TSV 2026-13861",
          "url": "https://teknikveckan.se/gront-ljus-for-tad-i-teslor-som-redan-rullar-pa-svenska-vagar/"
        }
      ]
    },
    {
      "code": "GR",
      "slug": "greece",
      "name": "Greece",
      "jurisdiction": "EU",
      "authority": "Ministry of Transport (YME)",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Intends to fast-track recognition",
        "evidence": [
          "s-3ca28aa0436d",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-3ca28aa0436d",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 10.4,
      "regulator": "Ministry of Transport (YME)",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "ETSC",
          "url": "https://etsc.eu/lithuania-and-estonia-authorise-tesla-fsd-with-belgium-and-greece-fast-tracking/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "FI",
      "slug": "finland",
      "name": "Finland",
      "jurisdiction": "EU",
      "authority": "Traficom",
      "permission": {
        "status": "recorded",
        "date": "2026-11-10",
        "evidence": [
          "s-traficom-en-20261111"
        ],
        "reviewedAt": "2026-11-17"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed. Commercial taxi use announced (Menevä, 100 Model Y, rides not started)."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Traficom’s 11 Nov 2026 notice: the driver remains fully responsible; winter snow, slush or dirt on cameras can limit the system; the previous 50% overspeed setting is gone and speed-offset settings reset at each start. National recognition does not bind Finland’s TCMV vote. Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-traficom-en-20261111",
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval (Traficom, 10 Nov 2026); Tesla listing not independently confirmed",
        "evidence": [
          "s-traficom-en-20261111",
          "s-traficom-fi-20261111",
          "s-07f6e5d3dd29",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": "2026-11-17",
        "note": "Traficom recognised the Dutch provisional type-approval so Tesla Assisted Driving may be used on Finnish roads. The June 2026 Reuters item that Finland may approve before the EU vote is now superseded by this authority notice. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-traficom-en-20261111",
        "s-traficom-fi-20261111",
        "s-07f6e5d3dd29",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-11-10",
      "pop": 5.6,
      "regulator": "Traficom",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla vehicle safety FAQ: markets listed for FSD (Supervised)",
          "url": "https://www.tesla.com/fsd/safety"
        },
        {
          "label": "Traficom, English notice, 11 Nov 2026",
          "url": "https://www.traficom.fi/en/news/teslas-driver-assistance-system-now-permitted-finnish-roads"
        },
        {
          "label": "Traficom, Finnish notice, 11 Nov 2026",
          "url": "https://www.traficom.fi/fi/uutiset/teslan-kuljettajaa-avustava-jarjestelma-nyt-sallittu-suomen-tieliikenteessa"
        },
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Reuters, 23 Jun",
          "url": "https://www.reuters.com/business/autos-transportation/finland-may-approve-teslas-supervised-self-driving-software-before-eu-vote-2026-06-23/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "IE",
      "slug": "ireland",
      "name": "Ireland",
      "jurisdiction": "EU",
      "authority": "NSAI / Dept of Transport",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "No verified current position is retained.",
        "evidence": [
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 5.4,
      "regulator": "NSAI / Dept of Transport",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "PL",
      "slug": "poland",
      "name": "Poland",
      "jurisdiction": "EU",
      "authority": "Transportowy Dozór Techniczny",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Requires local testing",
        "evidence": [
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 36.7,
      "regulator": "Transportowy Dozór Techniczny",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "RO",
      "slug": "romania",
      "name": "Romania",
      "jurisdiction": "EU",
      "authority": "RAR",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Dutch approval not recognised; dossier under review",
        "evidence": [
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 19,
      "regulator": "RAR",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "PT",
      "slug": "portugal",
      "name": "Portugal",
      "jurisdiction": "EU",
      "authority": "IMT",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Following EU developments",
        "evidence": [
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 10.6,
      "regulator": "IMT",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "HU",
      "slug": "hungary",
      "name": "Hungary",
      "jurisdiction": "EU",
      "authority": "Transport ministry (KBM)",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Waits for EU decision",
        "evidence": [
          "s-2ede2663c5b1",
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-2ede2663c5b1",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 9.6,
      "regulator": "Transport ministry (KBM)",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Totalcar, 29 Jul",
          "url": "https://totalcar.hu/hirek/2026/07/29/tesla-fsd-onvezetes-magyarorszag-miniszteriumi-dontes-kbm/"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "AT",
      "slug": "austria",
      "name": "Austria",
      "jurisdiction": "EU",
      "authority": "BMIMI",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [
          "s-bmimi-tad-20261229"
        ],
        "reviewedAt": "2026-12-29"
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Austria is absent from the 30 December Tesla market list. BMIMI confirmed on 29 December that TAD is not yet permitted on Austrian public roads. No customer rollout date is established."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": "HW4 / AI4 or later under RDW guidance; Austrian road use remains prohibited",
        "software": null,
        "model": null,
        "note": "BMIMI says that adding TAD to an already registered Austrian vehicle by OTA update requires notification and approval under §33 KFG. A separate physical inspection can generally be waived where the manufacturer certifies conformity with an approved variant or type extension and confirms the update followed its instructions. That procedure does not itself permit TAD road use. No Austrian customer build, launch date or first installation is verified.",
        "evidence": [
          "s-bmimi-tad-20261229",
          "s-rdw-tad-eu-process-20261215"
        ]
      },
      "context": {
        "summary": "BMIMI confirms TAD road use is not yet permitted in Austria. The national Automated Driving Ordinance (AutomatFahrV) is being revised to accommodate UN R171 / DCAS.",
        "evidence": [
          "s-bmimi-tad-20261229",
          "s-rdw-tad-eu-process-20261215"
        ],
        "reviewedAt": "2026-12-29",
        "note": "The EU committee vote concerns type approval, not current Austrian permission for road use or the delivery of Tesla software. BMIMI expects the EU type-approval process to conclude around mid-to-late January 2027; there is no fixed date for Austrian customer use."
      },
      "sourceIds": [
        "s-bmimi-tad-20261229",
        "s-rdw-tad-eu-process-20261215",
        "s-tesla-safety-markets-20261215",
        "s-c55a052f27a6",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 9.1,
      "regulator": "BMIMI",
      "note": "Austria is absent from the 30 December Tesla market list. BMIMI confirmed on 29 December that TAD is not yet permitted on Austrian public roads. No customer rollout date is established.",
      "sources": [
        {
          "label": "Austrian mobility ministry (BMIMI), 29 Dec: TAD road use, EU vote and existing-vehicle approval",
          "url": "https://infothek.bmimi.gv.at/neue-rechtliche-entwicklungen-bei-fahrerassistenzsystemen/"
        },
        {
          "label": "RDW, 15 Dec: TAD type approval procedure and HW4 or later",
          "url": "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-for-tesla-assisted-driving"
        }
      ]
    },
    {
      "code": "BG",
      "slug": "bulgaria",
      "name": "Bulgaria",
      "jurisdiction": "EU",
      "authority": "Authority not verified",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "No verified current position is retained.",
        "evidence": [
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 6.4,
      "regulator": "",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "SK",
      "slug": "slovakia",
      "name": "Slovakia",
      "jurisdiction": "EU",
      "authority": "Ministry of Transport (MDSR)",
      "permission": {
        "status": "recorded",
        "date": "2026-10-16",
        "evidence": [
          "s-dcfa56db63ec"
        ],
        "reviewedAt": "2026-10-23"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval",
        "evidence": [
          "s-9da61f5e0623",
          "s-ec307461c898",
          "s-821a7fb3b2e7",
          "s-060ebaff33f8"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-9da61f5e0623",
        "s-ec307461c898",
        "s-821a7fb3b2e7",
        "s-060ebaff33f8",
        "s-dcfa56db63ec",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-10-16",
      "pop": 5.4,
      "regulator": "Ministry of Transport (MDSR)",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Slovak Ministry of Transport recognition",
          "url": "https://www.mindop.sk/media/tlacove-spravy/detail/slovensko-umoznilo-ciastocne-autonomne-riadenie-aut"
        },
        {
          "label": "TN Live (ministry statement), 16 Oct",
          "url": "https://tnlive.sk/domace/clanok/1057565-slovensko-povolilo-revolucnu-technologiu-od-tesly-auta-mozu-samostatne-zatacat-ci-prejst-krizovatkou"
        },
        {
          "label": "Tesla Europe on X, 16 Oct",
          "url": "https://x.com/teslaeurope/status/2111095942015566145"
        },
        {
          "label": "Noviny.sk, 16 Oct",
          "url": "https://www.noviny.sk/slovensko/1273637-asistovane-riadenie-prichadza-na-slovensko-volant-ale-zostava-v-rukach-vodica"
        },
        {
          "label": "Pravda, 7 Oct",
          "url": "https://www.pravda.sk/auto/magazin/clanok/2055389-slovensko-onedlho-povoli-autonomne-riadenie-tesla-fsd-vodic-vsak-zodpovednost-neodovzda-autu"
        }
      ]
    },
    {
      "code": "LV",
      "slug": "latvia",
      "name": "Latvia",
      "jurisdiction": "EU",
      "authority": "Ministry of Transport / CSDD",
      "permission": {
        "status": "recorded",
        "date": "2026-10-26",
        "evidence": [
          "s-b143c16ac1d2"
        ],
        "reviewedAt": "2026-10-28"
      },
      "availability": {
        "status": "listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-safety-markets-20261215"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Recognised RDW approval (Ministry of Transport / CSDD, 26 Oct 2026); Tesla says rollout begins soon",
        "evidence": [
          "s-d8a3f32f6ac7",
          "s-3da5d41d22de",
          "s-aac9fa5753fb",
          "s-595e74d0188f",
          "s-e3bbda0052e9",
          "s-26c6def121b8",
          "s-1ec6ca08a6fe"
        ],
        "reviewedAt": "2026-10-28",
        "note": "Tesla asked Latvia to start recognition on 13 Apr 2026, according to the Ministry of Economics report."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-595e74d0188f",
        "s-e3bbda0052e9",
        "s-d8a3f32f6ac7",
        "s-3da5d41d22de",
        "s-aac9fa5753fb",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-b143c16ac1d2",
        "s-26c6def121b8",
        "s-1ec6ca08a6fe",
        "s-tesla-mag-20261108",
        "s-tesla-safety-markets-20261215",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "approved",
      "stage": "live",
      "rolloutLive": true,
      "date": "2026-10-26",
      "pop": 1.9,
      "regulator": "Ministry of Transport / CSDD",
      "note": "Tesla lists customer availability in this market. Vehicle eligibility still applies; this listing does not establish a first customer install date.",
      "sources": [
        {
          "label": "Tesla vehicle safety FAQ: markets listed for FSD (Supervised)",
          "url": "https://www.tesla.com/fsd/safety"
        },
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "Latvian Ministry of Transport / CSDD recognition, 26 Oct",
          "url": "https://www.sam.gov.lv/lv/jaunums/latvija-atzist-niderlande-izsniegto-provizorisko-tipa-apstiprinajumu-tesla-izstradatajai-vaditaja-paligsistemai"
        },
        {
          "label": "Apollo.lv (CSDD statement), 26 Oct",
          "url": "https://www.apollo.lv/8571479/csdd-atzist-niderlande-izsniegto-provizorisko-apstiprinajumu-tesla-izstradatajai-vaditaja-paligsistemai"
        },
        {
          "label": "BB.LV (CSDD statement), 26 Oct",
          "url": "https://lat.bb.lv/raksts/musu-latvija/2026/10/26/latvija-atzist-tesla-vaditaja-paligsistemu-117934"
        },
        {
          "label": "Tesla Europe on X, 26 Oct",
          "url": "https://x.com/teslaeurope/status/2114667445223149619"
        },
        {
          "label": "EVwire, Tesla press, 26 Oct",
          "url": "https://evwire.com/p/latvia-approves-fsd-supervised-tad-tenth-eu-country"
        },
        {
          "label": "Electric Vehicles, 26 Oct",
          "url": "https://eletric-vehicles.com/tesla/tesla-fsd-approved-in-latvia-the-10th-eu-country-to-back-dutch-ruling/"
        },
        {
          "label": "Latvian Ministry of Economics report",
          "url": "https://tapportals.mk.gov.lv/legal_acts/59bac950-a57d-4a56-884a-285ef95b6d83"
        },
        {
          "label": "Reuters via Devdiscourse, 26 Oct",
          "url": "https://www.devdiscourse.com/article/international/3997318-tesla-says-latvia-approved-its-self-driving-system-fsd"
        }
      ]
    },
    {
      "code": "CY",
      "slug": "cyprus",
      "name": "Cyprus",
      "jurisdiction": "EU",
      "authority": "Authority not verified",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "No verified current position is retained.",
        "evidence": [
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 0.9,
      "regulator": "",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "LU",
      "slug": "luxembourg",
      "name": "Luxembourg",
      "jurisdiction": "EU",
      "authority": "SNCH",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "Testing authorisation granted",
        "evidence": [
          "s-ceb8f4f6d674",
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ceb8f4f6d674",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 0.7,
      "regulator": "SNCH",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "notanfsdtracker",
          "url": "https://notanfsdtracker.com/eu-tracker"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "MT",
      "slug": "malta",
      "name": "Malta",
      "jurisdiction": "EU",
      "authority": "Authority not verified",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "First customer installation date not yet confirmed."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "Consult Tesla’s current vehicle eligibility guidance and the Tesla app. A market listing does not establish eligibility for a particular car.",
        "evidence": [
          "s-c55a052f27a6"
        ]
      },
      "context": {
        "summary": "No verified current position is retained.",
        "evidence": [
          "s-ddf43be4eb49"
        ],
        "reviewedAt": null,
        "note": "Imported editorial context; follow the linked dated sources. It is not a recorded committee vote."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-ddf43be4eb49",
        "s-tesla-safety-markets-20261230"
      ],
      "status": "watch",
      "stage": "watch",
      "rolloutLive": false,
      "date": null,
      "pop": 0.5,
      "regulator": "",
      "note": "This country is absent from the checked Tesla availability list. This is not a finding about every possible permit or demonstration.",
      "sources": [
        {
          "label": "Tesla Assisted Driving availability and conditions",
          "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving"
        },
        {
          "label": "tad-tracker",
          "url": "https://tad-tracker.eu/en/"
        }
      ]
    },
    {
      "code": "GB",
      "slug": "united-kingdom",
      "name": "United Kingdom",
      "jurisdiction": "UK",
      "authority": "UK authorities",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Absent from the checked Tesla market list; local jurisdiction and vehicle conditions remain separate."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "No independently verified first customer installation date is retained."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "This is a separate jurisdiction. EU recognition and committee voting rules must not be applied automatically.",
        "evidence": [
          "s-2bb11d6c28c7"
        ]
      },
      "context": {
        "summary": "Separate national route; check the dated authority sources.",
        "evidence": [
          "s-2bb11d6c28c7"
        ],
        "reviewedAt": null,
        "note": "An old statement or demonstration does not establish current retail permission."
      },
      "sourceIds": [
        "s-2bb11d6c28c7",
        "s-c55a052f27a6",
        "s-tesla-safety-markets-20261230"
      ]
    },
    {
      "code": "NO",
      "slug": "norway",
      "name": "Norway",
      "jurisdiction": "EEA",
      "authority": "Norwegian Public Roads Administration",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Absent from the checked Tesla market list; local jurisdiction and vehicle conditions remain separate."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "No independently verified first customer installation date is retained."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "This is a separate jurisdiction. EU recognition and committee voting rules must not be applied automatically.",
        "evidence": [
          "s-eae2f83674a8"
        ]
      },
      "context": {
        "summary": "Not approved. On 29 Oct 2026 Statens vegvesen said it is not considering an earlier introduction while the system does not meet UN R171, that customer demonstrations are not yet allowed, and that it follows the EU process without a vote as an EEA country.",
        "evidence": [
          "s-eae2f83674a8"
        ],
        "reviewedAt": "2026-11-05",
        "note": "An old statement or demonstration does not establish current retail permission."
      },
      "sourceIds": [
        "s-eae2f83674a8",
        "s-c55a052f27a6",
        "s-tesla-safety-markets-20261230"
      ]
    },
    {
      "code": "CH",
      "slug": "switzerland",
      "name": "Switzerland",
      "jurisdiction": "Swiss",
      "authority": "ASTRA",
      "permission": {
        "status": "recorded",
        "date": "2026-12-18",
        "evidence": [
          "s-astra-swiss-approval-20261218",
          "s-keystone-swiss-approval-20261221"
        ],
        "reviewedAt": "2027-01-01"
      },
      "availability": {
        "status": "listed",
        "date": "2026-12-21",
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-tesla-swiss-rollout-20261221"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Tesla Europe confirmed a staged Swiss rollout on 21 December. The announcement did not give a build, hardware list or completion date. Tesla’s 30 December market list now includes this market; individual eligibility and delivered software remain separate."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "No independently verified first customer installation date is retained."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "ASTRA says the approved system remains driver assistance, with the driver required to maintain control and full responsibility. Check Tesla’s app and touchscreen for eligibility. No Swiss hardware list or software build has been independently verified.",
        "evidence": [
          "s-astra-swiss-approval-20261218",
          "s-keystone-swiss-approval-20261221",
          "s-tesla-swiss-rollout-20261221",
          "s-64b57246c893"
        ]
      },
      "context": {
        "summary": "Swiss national approval on 18 December; Tesla announced staged rollout on 21 December. This is separate from the EU process.",
        "evidence": [
          "s-astra-swiss-approval-20261218",
          "s-keystone-swiss-approval-20261221",
          "s-tesla-swiss-rollout-20261221",
          "s-64b57246c893"
        ],
        "reviewedAt": "2027-01-01",
        "note": "Switzerland’s Federal Roads Office (ASTRA) said in its 21 December update that the system was approved on 18 December after a review of road safety and recognition of Swiss road signs. ASTRA spokesperson Thomas Rohrbach confirmed to Keystone-SDA that the application was Tesla’s. This is Swiss national permission for supervised driver assistance, not an EU recognition or permission for autonomous driving. Tesla Europe announced staged rollout on 21 December. No independently verified first customer installation, specific build or completion date is retained."
      },
      "sourceIds": [
        "s-astra-swiss-approval-20261218",
        "s-keystone-swiss-approval-20261221",
        "s-tesla-swiss-rollout-20261221",
        "s-64b57246c893",
        "s-c55a052f27a6",
        "s-tesla-safety-markets-20261230"
      ]
    },
    {
      "code": "IS",
      "slug": "iceland",
      "name": "Iceland",
      "jurisdiction": "EEA",
      "authority": "Authority not verified",
      "permission": {
        "status": "unknown",
        "date": null,
        "evidence": [],
        "reviewedAt": null
      },
      "availability": {
        "status": "not_listed",
        "date": null,
        "evidence": [
          "s-tesla-safety-markets-20261230",
          "s-c55a052f27a6"
        ],
        "reviewedAt": "2026-12-30",
        "note": "Absent from the checked Tesla market list; local jurisdiction and vehicle conditions remain separate."
      },
      "observations": {
        "status": "unverified",
        "date": null,
        "evidence": [],
        "note": "No independently verified first customer installation date is retained."
      },
      "conditions": {
        "hardware": null,
        "software": null,
        "model": null,
        "note": "This is a separate jurisdiction. EU recognition and committee voting rules must not be applied automatically.",
        "evidence": []
      },
      "context": {
        "summary": "Separate national route; check the dated authority sources.",
        "evidence": [],
        "reviewedAt": null,
        "note": "An old statement or demonstration does not establish current retail permission."
      },
      "sourceIds": [
        "s-c55a052f27a6",
        "s-tesla-safety-markets-20261230"
      ]
    }
  ],
  "sources": [
    {
      "id": "s-tesla-safety-markets-20261230",
      "url": "https://www.tesla.com/en_sa/fsd/safety",
      "label": "Tesla worldwide safety report checked 30 Dec: 28 FSD markets including Germany, Sweden and Switzerland",
      "type": "manufacturer",
      "checkedAt": "2026-12-30"
    },
    {
      "id": "s-teknikveckan-sweden-exemption-20261229",
      "url": "https://teknikveckan.se/gront-ljus-for-tad-i-teslor-som-redan-rullar-pa-svenska-vagar/",
      "label": "Teknikveckan, 29 Dec: Swedish Transport Agency response on exemption TSV 2026-13861",
      "type": "media",
      "publishedAt": "2026-12-29",
      "checkedAt": "2026-12-29"
    },
    {
      "id": "s-bmimi-tad-20261229",
      "url": "https://infothek.bmimi.gv.at/neue-rechtliche-entwicklungen-bei-fahrerassistenzsystemen/",
      "label": "Austrian mobility ministry (BMIMI), 29 Dec: TAD road use, EU vote and existing-vehicle approval",
      "type": "authority",
      "publishedAt": "2026-12-29",
      "checkedAt": "2026-12-29"
    },
    {
      "id": "s-transportstyrelsen-sweden-recognition-20261228",
      "url": "https://www.transportstyrelsen.se/sv/om-oss/det-har-ar-transportstyrelsen/forskning-och-innovation/automatiserade-vagtransporter/transportstyrelsens-syn-pa-avancerade-forarstodssystem-i-sverige/",
      "label": "Swedish Transport Agency, 28 Dec: acceptance of Dutch provisional TAD approval",
      "type": "authority",
      "publishedAt": "2026-12-28",
      "checkedAt": "2026-12-28"
    },
    {
      "id": "s-transportstyrelsen-sweden-conditions-20261228",
      "url": "https://www.transportstyrelsen.se/sv/om-oss/det-har-ar-transportstyrelsen/forskning-och-innovation/automatiserade-vagtransporter/teslas-forarassistanssystem-tad/",
      "label": "Swedish Transport Agency, 28 Dec: TAD and existing-vehicle exemption procedure",
      "type": "authority",
      "publishedAt": "2026-12-28",
      "checkedAt": "2026-12-28"
    },
    {
      "id": "s-tesla-sweden-rollout-20261228",
      "url": "https://x.com/teslaeurope/status/2137576896334627071",
      "label": "Tesla Europe, 28 Dec: Sweden rollout starts",
      "type": "manufacturer",
      "publishedAt": "2026-12-28",
      "checkedAt": "2026-12-28"
    },
    {
      "id": "s-rdw-tad-eu-process-20261215",
      "url": "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-for-tesla-assisted-driving",
      "label": "RDW, 15 Dec: TAD type approval procedure and HW4 or later",
      "type": "authority",
      "publishedAt": "2026-12-15",
      "checkedAt": "2026-12-28"
    },
    {
      "id": "s-bmv-germany-recognition-20261222",
      "url": "https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html",
      "label": "German Federal Ministry of Transport, 22 Dec: Germany accepts the Dutch provisional type approval",
      "type": "authority",
      "publishedAt": "2026-12-22",
      "checkedAt": "2026-12-22"
    },
    {
      "id": "s-tesla-germany-rollout-20261222",
      "url": "https://x.com/teslaeurope/status/2135389932977836314",
      "label": "Tesla Europe, 22 Dec: German customer rollout starts",
      "type": "manufacturer",
      "publishedAt": "2026-12-22",
      "checkedAt": "2026-12-22"
    },
    {
      "id": "s-tesla-swiss-rollout-20261221",
      "url": "https://x.com/teslaeurope/status/2134954543490425252",
      "label": "Tesla Europe, 21 Dec: Tesla Assisted Driving rolling out to Swiss owners",
      "type": "manufacturer",
      "publishedAt": "2026-12-21",
      "checkedAt": "2026-12-21"
    },
    {
      "id": "s-tesla-safety-markets-20261215",
      "url": "https://www.tesla.com/fsd/safety",
      "label": "Tesla vehicle safety FAQ: markets listed for FSD (Supervised)",
      "type": "manufacturer",
      "checkedAt": "2026-12-15"
    },
    {
      "id": "s-ft-commission-20261215",
      "url": "https://www.ft.com/content/d260038e-c603-47e5-bbc9-25c2d569dbb2",
      "label": "Financial Times, 15 Dec: Commission expects formal decision in January",
      "type": "media",
      "checkedAt": "2026-12-15",
      "publishedAt": "2026-12-15"
    },
    {
      "id": "s-tesla-eu-rollout-20261215",
      "url": "https://x.com/teslaeurope/status/2132784660543390140",
      "label": "Tesla Europe, 15 Dec: software ready; rollout to follow formal approval",
      "type": "manufacturer",
      "checkedAt": "2026-12-15",
      "publishedAt": "2026-12-15"
    },
    {
      "id": "s-tesla-eu-vote-20261215",
      "url": "https://x.com/teslaeurope/status/2132784551839637855",
      "label": "Tesla Europe, 15 Dec: EU member states voted in favour",
      "type": "manufacturer",
      "checkedAt": "2026-12-15",
      "publishedAt": "2026-12-15"
    },
    {
      "id": "s-cna-tad-postpone-20261125",
      "url": "https://www.channelnewsasia.com/business/eu-postpones-discussion-approve-teslas-self-driving-tech-6581441",
      "label": "CNA / Reuters, 25 Nov 2026: Commission spokesperson says the TCMV meeting is postponed to 15 Dec 2026. A vote is not guaranteed.",
      "type": "media",
      "checkedAt": "2026-11-25",
      "publishedAt": "2026-11-25"
    },
    {
      "id": "s-teslaeurope-20261120",
      "url": "https://x.com/teslaeurope/status/2123723334542332026",
      "label": "Tesla Europe on X, 20 Nov 2026: Now approved in Italy; rollout begins soon. No date.",
      "type": "manufacturer",
      "checkedAt": "2026-11-20",
      "publishedAt": "2026-11-20"
    },
    {
      "id": "s-it-salvini-20261120",
      "url": "https://x.com/matteosalvinimi/status/2123739830194512067",
      "label": "Italian transport minister Matteo Salvini on X, 20 Nov 2026: MIT granted a provisional approval (omologazione provvisoria) of Tesla Assisted Driving",
      "type": "authority",
      "checkedAt": "2026-11-20",
      "publishedAt": "2026-11-20"
    },
    {
      "id": "s-traficom-en-20261111",
      "url": "https://www.traficom.fi/en/news/teslas-driver-assistance-system-now-permitted-finnish-roads",
      "label": "Traficom: Tesla’s driver assistance system is now permitted on Finnish roads, 11 Nov 2026",
      "type": "authority",
      "checkedAt": "2026-11-17",
      "publishedAt": "2026-11-11"
    },
    {
      "id": "s-traficom-fi-20261111",
      "url": "https://www.traficom.fi/fi/uutiset/teslan-kuljettajaa-avustava-jarjestelma-nyt-sallittu-suomen-tieliikenteessa",
      "label": "Traficom: Teslan kuljettajaa avustava järjestelmä on nyt sallittu Suomen tieliikenteessä, 11 Nov 2026",
      "type": "authority",
      "checkedAt": "2026-11-17",
      "publishedAt": "2026-11-11"
    },
    {
      "id": "s-tesla-mag-20261108",
      "url": "https://www.tesla-mag.com/en/tesla-fsd-supervised-europe-approved-countries-tracker/",
      "label": "Tesla Mag Europe tracker, 8 Nov 2026",
      "type": "media",
      "checkedAt": "2026-11-10",
      "publishedAt": "2026-11-08"
    },
    {
      "id": "s-fsd-watcher-de-20261110",
      "url": "https://x.com/FSDWatcherDE/status/2120124525132063167",
      "label": "FSDWatcherDE on X, quoting Netherlands owner screens of Tesla Assisted Driving v14.2.2.7, 10 Nov 2026",
      "type": "tracker",
      "checkedAt": "2026-11-10",
      "publishedAt": "2026-11-10"
    },
    {
      "id": "s-fsd-de-20261110",
      "url": "https://x.com/FSD_DE/status/2120030184116265138",
      "label": "FSD_DE on X, 2026.39.100 rolling out in FSD-approved European countries, 10 Nov 2026",
      "type": "tracker",
      "checkedAt": "2026-11-10",
      "publishedAt": "2026-11-10"
    },
    {
      "id": "s-bbznll-20261110",
      "url": "https://x.com/BBZNLL/status/2120114956817576168",
      "label": "BBZ on X, Netherlands owner video of 2026.39.100, 10 Nov 2026",
      "type": "owner",
      "checkedAt": "2026-11-10",
      "publishedAt": "2026-11-10"
    },
    {
      "id": "s-01557dac7f9c",
      "url": "https://www.rdw.nl/over-rdw/nieuws/2026/rdw-keurt-wijzigingen-aan-tesla-rijhulpsysteem-goed",
      "label": "RDW notice on Tesla Assisted Driving changes, 3 Nov 2026",
      "type": "authority",
      "checkedAt": "2026-11-10",
      "publishedAt": "2026-11-03"
    },
    {
      "id": "s-it-salvini-20261029",
      "url": "https://x.com/matteosalvinimi/status/2115720560994836862",
      "label": "Italian transport minister Matteo Salvini on X, 29 Oct",
      "type": "authority",
      "checkedAt": "2026-10-29",
      "publishedAt": "2026-10-29"
    },
    {
      "id": "s-c55a052f27a6",
      "url": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving",
      "label": "Tesla Assisted Driving availability and conditions",
      "type": "manufacturer",
      "checkedAt": "2026-10-26",
      "publishedAt": null
    },
    {
      "id": "s-27eff0758607",
      "url": "https://www.rdw.nl/nieuws/2026/toelichting-rdw-op-europese-typegoedkeuring-tesla-met-voorlopige-geldigheid-in-nederland",
      "label": "RDW provisional approval, 10 April 2026",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": "2026-04-10"
    },
    {
      "id": "s-dcfa56db63ec",
      "url": "https://www.mindop.sk/media/tlacove-spravy/detail/slovensko-umoznilo-ciastocne-autonomne-riadenie-aut",
      "label": "Slovak Ministry of Transport recognition",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": "2026-10-16"
    },
    {
      "id": "s-eae2f83674a8",
      "url": "https://www.vegvesen.no/fag/trafikk/its-portalen/its-i-statens-vegvesen/metr/forerstottesystemer/",
      "label": "Norwegian Public Roads Administration: driver support systems",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": null
    },
    {
      "id": "s-64b57246c893",
      "url": "https://blog.astra.admin.ch/automatisiertes-oder-assistiertes-fahren-die-wichtigsten-unterschiede-zwischen-den-stufen-2-und-3/",
      "label": "ASTRA explanation and dated authority comment",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": null
    },
    {
      "id": "s-a15bc6e10960",
      "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A32018R0858",
      "label": "Regulation (EU) 2018/858, Articles 39 and 83",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": null
    },
    {
      "id": "s-3ff445463a7c",
      "url": "https://commission.europa.eu/law/law-making-process/adopting-eu-law/implementing-and-delegated-acts/comitology_en",
      "label": "European Commission: comitology",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": null
    },
    {
      "id": "s-8bd1015b0ba9",
      "url": "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-tesla-with-provisional-validity-in-the-netherlands",
      "label": "RDW statement",
      "type": "authority",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-ceb8f4f6d674",
      "url": "https://notanfsdtracker.com/eu-tracker",
      "label": "notanfsdtracker",
      "type": "tracker",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-ddf43be4eb49",
      "url": "https://tad-tracker.eu/en/",
      "label": "tad-tracker",
      "type": "tracker",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-954b301ed9a7",
      "url": "https://www.reuters.com/world/europe/tesla-launches-full-self-driving-lithuania-2026-05-20/",
      "label": "Reuters, 20 May",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-db0bbde0b445",
      "url": "https://sumin.lrv.lt/lt/naujienos/juras-taminskas-lietuva-tarp-pirmuju-europoje-kur-automobiliai-nuo-siol-gali-vairuoti-patys-cRIY/",
      "label": "Lithuanian Transport Ministry",
      "type": "authority",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-4ec18ab8360c",
      "url": "https://estonianworld.com/technology/estonia-approves-teslas-self-driving-system-for-its-roads/",
      "label": "Estonian World",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-4c89088d4eff",
      "url": "https://www.fstyr.dk/nyheder/2026/jun/teslas-foererassistentsystem-fsd-supervised-er-foreloebigt-godkendt-i-danmark",
      "label": "Færdselsstyrelsen, 9 Jun",
      "type": "authority",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-10384cf0f7d3",
      "url": "https://evxl.co/2026/06/10/tesla-fsd-belgium-denmark-approval/",
      "label": "EVXL, 10 Jun",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-809d6f317968",
      "url": "https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/2075354/verslag/2079815",
      "label": "Vlaams Parlement, 15 Oct",
      "type": "authority",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-27dbaf13ccd4",
      "url": "https://www.gov.si/novice/2026-09-08-slovenija-odpira-vrata-naprednim-tehnologijam-avtomatizirane-voznje/",
      "label": "GOV.SI, 8 Sep",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": null
    },
    {
      "id": "s-c2bbdc3c57b4",
      "url": "https://proteslu.cz/novinky/fsd-v-cesku-po-dvou-tydnech-nova-vlna-aktualizaci",
      "label": "ProTeslu, 7 Oct (owners on 2026.33.100)",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-fdfea0826668",
      "url": "https://md.gov.cz/Media/Media-a-tiskove-zpravy/Ceska-republika-uznala-prozatimni-schvaleni-system",
      "label": "Czech Ministry of Transport",
      "type": "authority",
      "checkedAt": "2026-10-23",
      "publishedAt": null
    },
    {
      "id": "s-87e4a94f8542",
      "url": "https://n1info.hr/magazin/auto/teslin-sustav-samostalne-voznje-s-nadzorom-odobren-u-hrvatskoj/",
      "label": "N1 / HINA, 29 Sep",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-b6a3633d96a3",
      "url": "https://www.bmv.de/SharedDocs/DE/Artikel/StV/Digitalisierung-der-Mobilitaet/aktueller-stand-tesla-assistenzsysteme.html",
      "label": "BMV",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-976ccc18b5b3",
      "url": "https://www.reuters.com/technology/france-starts-tests-teslas-self-driving-tech-2026-09-03/",
      "label": "Reuters, 3 Sep",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-a0fab7ffcd45",
      "url": "https://www.notateslaapp.com/news/4430/tesla-fsd-inches-closer-to-regulatory-approval-in-italy",
      "label": "Not a Tesla App",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-83c8f2e76c02",
      "url": "https://x.com/mgualdo/status/2080338935620800589",
      "label": "Minister Hereu via X",
      "type": "manufacturer",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-6e10a62f6935",
      "url": "https://www.reuters.com/business/autos-transportation/sweden-may-oppose-teslas-supervised-self-driving-tech-europe-over-speeding-2026-06-18/",
      "label": "Reuters, 18 Jun",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-3ca28aa0436d",
      "url": "https://etsc.eu/lithuania-and-estonia-authorise-tesla-fsd-with-belgium-and-greece-fast-tracking/",
      "label": "ETSC",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-07f6e5d3dd29",
      "url": "https://www.reuters.com/business/autos-transportation/finland-may-approve-teslas-supervised-self-driving-software-before-eu-vote-2026-06-23/",
      "label": "Reuters, 23 Jun",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-2ede2663c5b1",
      "url": "https://totalcar.hu/hirek/2026/07/29/tesla-fsd-onvezetes-magyarorszag-miniszteriumi-dontes-kbm/",
      "label": "Totalcar, 29 Jul",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-9da61f5e0623",
      "url": "https://tnlive.sk/domace/clanok/1057565-slovensko-povolilo-revolucnu-technologiu-od-tesly-auta-mozu-samostatne-zatacat-ci-prejst-krizovatkou",
      "label": "TN Live (ministry statement), 16 Oct",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-ec307461c898",
      "url": "https://x.com/teslaeurope/status/2111095942015566145",
      "label": "Tesla Europe on X, 16 Oct",
      "type": "manufacturer",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-821a7fb3b2e7",
      "url": "https://www.noviny.sk/slovensko/1273637-asistovane-riadenie-prichadza-na-slovensko-volant-ale-zostava-v-rukach-vodica",
      "label": "Noviny.sk, 16 Oct",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-060ebaff33f8",
      "url": "https://www.pravda.sk/auto/magazin/clanok/2055389-slovensko-onedlho-povoli-autonomne-riadenie-tesla-fsd-vodic-vsak-zodpovednost-neodovzda-autu",
      "label": "Pravda, 7 Oct",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-2bb11d6c28c7",
      "url": "https://www.tesla.com/en_gb/support/full-self-driving-subscriptions",
      "label": "Tesla UK subscription guidance",
      "type": "manufacturer",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-a0625a99e194",
      "url": "https://www.streetinsider.com/Reuters/EU+vote+on+Teslas+supervised+self-driving+system+pushed+back/27104594.html",
      "label": "Source for 6 Oct 2026",
      "type": "media",
      "checkedAt": null,
      "publishedAt": null
    },
    {
      "id": "s-d8a3f32f6ac7",
      "url": "https://x.com/teslaeurope/status/2114667445223149619",
      "label": "Tesla Europe on X, 26 Oct",
      "type": "manufacturer",
      "checkedAt": "2026-10-26",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-595e74d0188f",
      "url": "https://www.apollo.lv/8571479/csdd-atzist-niderlande-izsniegto-provizorisko-apstiprinajumu-tesla-izstradatajai-vaditaja-paligsistemai",
      "label": "Apollo.lv (CSDD statement), 26 Oct",
      "type": "media",
      "checkedAt": "2026-10-26",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-e3bbda0052e9",
      "url": "https://lat.bb.lv/raksts/musu-latvija/2026/10/26/latvija-atzist-tesla-vaditaja-paligsistemu-117934",
      "label": "BB.LV (CSDD statement), 26 Oct",
      "type": "media",
      "checkedAt": "2026-10-26",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-3da5d41d22de",
      "url": "https://tapportals.mk.gov.lv/legal_acts/59bac950-a57d-4a56-884a-285ef95b6d83",
      "label": "Latvian Ministry of Economics report on recognising the RDW approval",
      "type": "authority",
      "checkedAt": "2026-10-26",
      "publishedAt": null
    },
    {
      "id": "s-aac9fa5753fb",
      "url": "https://www.devdiscourse.com/article/international/3997318-tesla-says-latvia-approved-its-self-driving-system-fsd",
      "label": "Reuters via Devdiscourse, 26 Oct",
      "type": "media",
      "checkedAt": "2026-10-26",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-b143c16ac1d2",
      "url": "https://www.sam.gov.lv/lv/jaunums/latvija-atzist-niderlande-izsniegto-provizorisko-tipa-apstiprinajumu-tesla-izstradatajai-vaditaja-paligsistemai",
      "label": "Latvian Ministry of Transport / CSDD recognition, 26 Oct",
      "type": "authority",
      "checkedAt": "2026-10-28",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-26c6def121b8",
      "url": "https://evwire.com/p/latvia-approves-fsd-supervised-tad-tenth-eu-country",
      "label": "EVwire (Tesla press), 26 Oct",
      "type": "media",
      "checkedAt": "2026-10-28",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-1ec6ca08a6fe",
      "url": "https://eletric-vehicles.com/tesla/tesla-fsd-approved-in-latvia-the-10th-eu-country-to-back-dutch-ruling/",
      "label": "Electric Vehicles, 26 Oct",
      "type": "media",
      "checkedAt": "2026-10-28",
      "publishedAt": "2026-10-26"
    },
    {
      "id": "s-nbc-changes-202612",
      "url": "https://www.notebookcheck.net/Tesla-Assisted-Driving-EU-seeks-changes-before-vote.1465699.0.html",
      "label": "Notebookcheck: Commission says technical changes to Tesla Assisted Driving are still required; draft decision for the 15 Dec TCMV, listed with a possible vote.",
      "type": "media",
      "checkedAt": "2026-12-04",
      "publishedAt": "2026-12-03"
    },
    {
      "id": "s-nfsd-agm-20261203",
      "url": "https://notanfsdtracker.com/musk-tesla-assisted-driving-eu-china-fsd-approval-this-month",
      "label": "Not an FSD Tracker †: Musk at Tesla's 3 Dec shareholder meeting said Tesla thinks it will probably get EU-wide approval this month (third-party transcript).",
      "type": "media",
      "checkedAt": "2026-12-04",
      "publishedAt": "2026-12-03"
    },
    {
      "id": "s-fr-ministry-20261204",
      "url": "https://www.ecologie.gouv.fr/presse/systeme-conduite-assistee-tesla-apres-son-adaptation-france-soutient-deploiement",
      "label": "French transport ministry press release, 4 Dec 2026: France will vote for EU-wide deployment of Tesla Assisted Driving at the 15 Dec technical committee",
      "type": "authority",
      "checkedAt": "2026-12-10",
      "publishedAt": "2026-12-04"
    },
    {
      "id": "s-nata-tad-v14313-20261207",
      "url": "https://www.notateslaapp.com/news/5147/tesla-starts-rolling-out-fsd-v14313-in-europe",
      "label": "Not a Tesla App, 7 Dec 2026: Tesla Assisted Driving v14.3.13 rolling out in Europe with 2026.45.3.1",
      "type": "media",
      "checkedAt": "2026-12-10",
      "publishedAt": "2026-12-07"
    },
    {
      "id": "s-astra-swiss-approval-20261218",
      "url": "https://blog.astra.admin.ch/automatisiertes-oder-assistiertes-fahren-die-wichtigsten-unterschiede-zwischen-den-stufen-2-und-3/",
      "label": "Swiss Federal Roads Office (ASTRA), 21 Dec update: approval dated 18 Dec",
      "type": "authority",
      "publishedAt": "2026-12-21",
      "checkedAt": "2027-01-01"
    },
    {
      "id": "s-keystone-swiss-approval-20261221",
      "url": "https://www.swissinfo.ch/ger/tesla-erh%C3%A4lt-schweizer-zulassung-f%C3%BCr-fahrassistenten/92578316",
      "label": "Keystone-SDA / Swissinfo, 21 Dec: ASTRA spokesperson confirms Tesla approval",
      "type": "media",
      "publishedAt": "2026-12-21",
      "checkedAt": "2027-01-01"
    }
  ],
  "events": [
    {
      "id": "event-world-market-review-20261230",
      "date": "2026-12-30",
      "precision": "day",
      "country": null,
      "type": "availability",
      "summary": "Tesla’s worldwide safety-report FAQ checked 30 December lists 28 markets. Germany, Sweden and Switzerland are now listed, including 14 EU markets. This is a source-check date and not the individual rollout date; national recognition and customer installation remain separate.",
      "evidence": [
        "s-tesla-safety-markets-20261230"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": "2026-12-30"
    },
    {
      "id": "event-sweden-existing-cars-exemption-20261229",
      "date": "2026-12-29",
      "precision": "day",
      "country": "SE",
      "type": "statement",
      "summary": "Teknikveckan reports that Sweden’s Transport Agency directly confirmed the grant of Tesla’s registration-inspection exemption for specified existing vehicles, case TSV 2026-13861, after a 22 December application. The report lists six production-date/type-approval combinations for Model 3, Y, S and X, not a blanket grant for every car. The grant date and underlying case record have not been independently obtained. This does not confirm delivery of software to existing cars.",
      "evidence": [
        "s-teknikveckan-sweden-exemption-20261229",
        "s-transportstyrelsen-sweden-conditions-20261228",
        "s-rdw-tad-eu-process-20261215"
      ],
      "sourceType": "media",
      "reviewedAt": "2026-12-29"
    },
    {
      "id": "event-austria-road-use-20261229",
      "date": "2026-12-29",
      "precision": "day",
      "country": "AT",
      "type": "statement",
      "summary": "Austrian ministry confirms TAD is not yet allowed on Austrian public roads; inclusion of DCAS (UN R171) in domestic rules is under review. Existing registered vehicles receiving TAD by OTA need notification and approval under §33 KFG; a manufacturer conformity confirmation can generally replace a physical inspection. No Austrian customer release date is confirmed.",
      "evidence": [
        "s-bmimi-tad-20261229",
        "s-rdw-tad-eu-process-20261215"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-12-29"
    },
    {
      "id": "event-sweden-availability-20261228",
      "date": "2026-12-28",
      "precision": "day",
      "country": "SE",
      "type": "availability",
      "summary": "Tesla Europe announced that rollout starts in Sweden on 28 December. This is a manufacturer-announced staged rollout; no first customer installation, specific Swedish build or completion date has been independently verified.",
      "evidence": [
        "s-tesla-sweden-rollout-20261228"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": "2026-12-28"
    },
    {
      "id": "event-sweden-recognition-20261228",
      "date": "2026-12-28",
      "precision": "day",
      "country": "SE",
      "type": "recognition",
      "summary": "Sweden’s Transport Agency announced on 28 December that it now accepts the Dutch provisional type approval rather than waiting for the EU administrative process. This is a Swedish national decision, not a final EU-wide implementing act.",
      "evidence": [
        "s-transportstyrelsen-sweden-recognition-20261228"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-12-28"
    },
    {
      "id": "event-germany-rollout-20261222",
      "date": "2026-12-22",
      "precision": "day",
      "country": "DE",
      "type": "availability",
      "summary": "Tesla Europe announced rollout to German owners on 22 December. This is a staged rollout; the last checked worldwide Tesla market list was dated 15 December, and individual vehicle eligibility and software delivery remain separate.",
      "evidence": [
        "s-tesla-germany-rollout-20261222"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": "2026-12-22"
    },
    {
      "id": "event-germany-recognition-20261222",
      "date": "2026-12-22",
      "precision": "day",
      "country": "DE",
      "type": "recognition",
      "summary": "Germany's federal transport ministry confirms national acceptance of the Dutch provisional approval under Article 39(5), effective 22 December. This is a separate national decision from the EU committee vote.",
      "evidence": [
        "s-bmv-germany-recognition-20261222"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-12-22"
    },
    {
      "id": "event-swiss-rollout-20261221",
      "date": "2026-12-21",
      "precision": "day",
      "country": "CH",
      "type": "availability",
      "summary": "Tesla Europe says Tesla Assisted Driving began rolling out to Swiss owners on 21 December. The announcement does not specify supported hardware, a software build, or when all eligible cars will receive it. Switzerland is outside the EU; this is separate from the 15 December EU vote.",
      "evidence": [
        "s-tesla-swiss-rollout-20261221"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": "2026-12-21"
    },
    {
      "id": "event-swiss-national-approval-20261218",
      "date": "2026-12-18",
      "precision": "day",
      "country": "CH",
      "type": "recognition",
      "summary": "Switzerland’s Federal Roads Office (ASTRA) said in its 21 December update that the system was approved on 18 December after a review of road safety and recognition of Swiss road signs. ASTRA spokesperson Thomas Rohrbach confirmed to Keystone-SDA that the application was Tesla’s. This is Swiss national permission for supervised driver assistance, not an EU recognition or permission for autonomous driving.",
      "evidence": [
        "s-astra-swiss-approval-20261218",
        "s-keystone-swiss-approval-20261221"
      ],
      "sourceType": "authority",
      "reviewedAt": "2027-01-01"
    },
    {
      "id": "event-25",
      "date": "2026-11-10",
      "precision": "day",
      "country": "NL",
      "type": "observation",
      "summary": "A Netherlands owner posted a video of software 2026.39.100: the in-car name is Tesla Assisted Driving software v14.2.2.7, with speed offset limited to 0, 5 or 10% and a 0% default after each start. Teslascope had not recorded 2026.39.100 by 10 Nov 12:40 UTC.",
      "evidence": [
        "s-bbznll-20261110",
        "s-fsd-watcher-de-20261110"
      ],
      "sourceType": "owner",
      "reviewedAt": "2026-11-10"
    },
    {
      "id": "event-26",
      "date": "2026-11-10",
      "precision": "day",
      "country": null,
      "type": "software",
      "summary": "Community trackers report 2026.39.100 rolling out to FSD-approved European countries, carrying the RDW-approved Tesla Assisted Driving name and +10% speed-margin cap. This is not a Tesla company post and Teslascope has not recorded the build.",
      "evidence": [
        "s-fsd-de-20261110"
      ],
      "sourceType": "tracker",
      "reviewedAt": "2026-11-10"
    },
    {
      "id": "event-27",
      "date": "2026-11-08",
      "precision": "day",
      "country": "LV",
      "type": "availability",
      "summary": "Tesla Mag, citing Tesla’s vehicle-safety-report page, says Tesla lists ten European markets including Latvia as of 8 Nov 2026. This tracker could not re-open Tesla’s manufacturer pages (403), so Latvia’s availability status stays not independently listed.",
      "evidence": [
        "s-tesla-mag-20261108"
      ],
      "sourceType": "media",
      "reviewedAt": "2026-11-10"
    },
    {
      "id": "event-23",
      "date": "2026-10-29",
      "precision": "day",
      "country": "IT",
      "type": "statement",
      "summary": "Italy's transport minister Matteo Salvini says Italy \"supports a swift EU approval of Tesla Assisted Driving\" after a call with Elon Musk. No national recognition yet.",
      "evidence": [
        "s-it-salvini-20261029"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-10-29"
    },
    {
      "id": "event-20",
      "date": "2026-10-26",
      "precision": "day",
      "country": "LV",
      "type": "statement",
      "summary": "Tesla Europe: \"Now approved in Latvia. Rollout begins soon.\" No date given.",
      "evidence": [
        "s-d8a3f32f6ac7"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": "2026-10-26"
    },
    {
      "id": "event-21",
      "date": "2026-10-26",
      "precision": "day",
      "country": "LV",
      "type": "recognition",
      "summary": "Latvia's Ministry of Transport / CSDD recognises the RDW approval, the tenth EU country.",
      "evidence": [
        "s-b143c16ac1d2",
        "s-595e74d0188f",
        "s-e3bbda0052e9"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-10-28"
    },
    {
      "id": "tesla-availability-2026-10-23",
      "date": "2026-10-23",
      "precision": "day",
      "country": null,
      "type": "availability",
      "summary": "Tesla’s current support page lists nine European markets. The country list and vehicle eligibility conditions are tracked separately from legal recognition and individual installations.",
      "evidence": [
        "s-c55a052f27a6"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": "2026-10-23"
    },
    {
      "id": "event-3",
      "date": "2026-10-16",
      "precision": "day",
      "country": "SK",
      "type": "statement",
      "summary": "Tesla Europe: \"Now approved in Slovakia. Rollout begins soon.\" No date given.",
      "evidence": [
        "s-ec307461c898"
      ],
      "sourceType": "manufacturer",
      "reviewedAt": null
    },
    {
      "id": "event-4",
      "date": "2026-10-16",
      "precision": "day",
      "country": "SK",
      "type": "recognition",
      "summary": "Slovakia's Ministry of Transport recognises the RDW approval, the ninth EU country.",
      "evidence": [
        "s-9da61f5e0623"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-1",
      "date": "2026-10-15",
      "precision": "day",
      "country": "BE",
      "type": "statement",
      "summary": "Flemish mobility minister Annick De Ridder tells parliament Belgium will not suspend or change its recognition; adjusting or removing the speed offset is being considered for the EU file.",
      "evidence": [
        "s-809d6f317968"
      ],
      "sourceType": "authority",
      "reviewedAt": null
    },
    {
      "id": "event-2",
      "date": "2026-10-09",
      "precision": "day",
      "country": null,
      "type": "terminology",
      "summary": "The current Tesla support page uses Tesla Assisted Driving. The precise Europe-wide rename date is not established from a primary source.",
      "evidence": [
        "s-ddf43be4eb49"
      ],
      "sourceType": "tracker",
      "reviewedAt": null
    },
    {
      "id": "event-5",
      "date": "2026-10-07",
      "precision": "day",
      "country": "SK",
      "type": "statement",
      "summary": "Slovak transport minister says a recognition letter goes to the RDW within days.",
      "evidence": [
        "s-060ebaff33f8"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-6",
      "date": "2026-10-06",
      "precision": "day",
      "country": null,
      "type": "committee",
      "summary": "119th TCMV lists only a continuation of discussions on the Dutch Art. 39 request. No vote.",
      "evidence": [
        "s-a0625a99e194"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-7",
      "date": "2026-10-06",
      "precision": "day",
      "country": "DE",
      "type": "statement",
      "summary": "German transport ministry backs EU-wide approval, with a 10% speed tolerance cap.",
      "evidence": [
        "s-b6a3633d96a3"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-8",
      "date": "2026-09-29",
      "precision": "day",
      "country": "HR",
      "type": "recognition",
      "summary": "Croatia's DZM recognises the RDW approval, the eighth EU country.",
      "evidence": [
        "s-87e4a94f8542"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-9",
      "date": "2026-09-21",
      "precision": "day",
      "country": "CZ",
      "type": "recognition",
      "summary": "Czech Ministry of Transport recognises the RDW approval.",
      "evidence": [
        "s-fdfea0826668"
      ],
      "sourceType": "authority",
      "reviewedAt": null
    },
    {
      "id": "event-10",
      "date": "2026-09-07",
      "precision": "day",
      "country": "SI",
      "type": "recognition",
      "summary": "Slovenia's AVP recognises the RDW approval (ministry notice 8 Sep).",
      "evidence": [
        "s-27dbaf13ccd4"
      ],
      "sourceType": "authority",
      "reviewedAt": null
    },
    {
      "id": "event-11",
      "date": "2026-09-03",
      "precision": "day",
      "country": "FR",
      "type": "testing",
      "summary": "France starts road tests of the system with two vehicles.",
      "evidence": [
        "s-976ccc18b5b3"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-12",
      "date": "2026-07-29",
      "precision": "day",
      "country": "HU",
      "type": "statement",
      "summary": "Hungary's transport ministry says it will wait for the EU decision.",
      "evidence": [
        "s-2ede2663c5b1"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-13",
      "date": "2026-06-23",
      "precision": "day",
      "country": "FI",
      "type": "statement",
      "summary": "Reuters: Finland may approve before the EU vote; Traficom reviewing.",
      "evidence": [
        "s-07f6e5d3dd29"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-14",
      "date": "2026-06-18",
      "precision": "day",
      "country": "SE",
      "type": "statement",
      "summary": "Sweden's Trafikverket recommends the EU reject the system while it can exceed speed limits.",
      "evidence": [
        "s-6e10a62f6935"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-15",
      "date": "2026-06-10",
      "precision": "day",
      "country": "BE",
      "type": "recognition",
      "summary": "Belgium recognises the RDW approval.",
      "evidence": [
        "s-10384cf0f7d3"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-16",
      "date": "2026-06-09",
      "precision": "day",
      "country": "DK",
      "type": "recognition",
      "summary": "Denmark's Færdselsstyrelsen recognises the RDW approval after its own review.",
      "evidence": [
        "s-4c89088d4eff"
      ],
      "sourceType": "authority",
      "reviewedAt": null
    },
    {
      "id": "event-17",
      "date": "2026-05-29",
      "precision": "day",
      "country": "EE",
      "type": "recognition",
      "summary": "Estonia recognises the RDW approval.",
      "evidence": [
        "s-4ec18ab8360c"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-18",
      "date": "2026-05-20",
      "precision": "day",
      "country": "LT",
      "type": "recognition",
      "summary": "Lithuania becomes the first state to recognise the Dutch approval.",
      "evidence": [
        "s-954b301ed9a7"
      ],
      "sourceType": "media",
      "reviewedAt": null
    },
    {
      "id": "event-22",
      "date": "2026-04-13",
      "precision": "day",
      "country": "LV",
      "type": "statement",
      "summary": "Tesla asks Latvia to start recognising the RDW approval, according to a Ministry of Economics report.",
      "evidence": [
        "s-3da5d41d22de"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-10-26"
    },
    {
      "id": "event-19",
      "date": "2026-04-10",
      "precision": "day",
      "country": "NL",
      "type": "recognition",
      "summary": "RDW grants provisional EU type approval (Art. 39, Reg. (EU) 2018/858).",
      "evidence": [
        "s-8bd1015b0ba9"
      ],
      "sourceType": "authority",
      "reviewedAt": null
    },
    {
      "id": "event-24",
      "date": "2026-11-03",
      "precision": "day",
      "country": "NL",
      "type": "terminology",
      "summary": "RDW approves Tesla-requested changes: rename to Tesla Assisted Driving (TAD) on HW4+, speed margin capped at +10% (from +50%), resets to 0% at each start.",
      "evidence": [
        "s-01557dac7f9c"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-11-05"
    },
    {
      "id": "event-28",
      "date": "2026-11-10",
      "precision": "day",
      "country": "FI",
      "type": "recognition",
      "summary": "Traficom recognises the Dutch provisional type-approval; Tesla Assisted Driving may be used on Finnish roads. Tesla can start offering it; Tesla listing is not independently confirmed. Eleventh EU country.",
      "evidence": [
        "s-traficom-en-20261111",
        "s-traficom-fi-20261111"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-11-11"
    },
    {
      "id": "event-29",
      "date": "2026-11-20",
      "precision": "day",
      "country": "IT",
      "type": "recognition",
      "summary": "Italy's transport ministry grants a provisional approval (omologazione provvisoria) of Tesla Assisted Driving after a technical feasibility check, ahead of the EU recognition process, announced by minister Matteo Salvini. Tesla Europe says rollout begins soon; no date. Twelfth EU country.",
      "evidence": [
        "s-it-salvini-20261120",
        "s-teslaeurope-20261120"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-11-20"
    },
    {
      "id": "event-tcmv-postponed-2026-12-15",
      "date": "2026-11-25",
      "precision": "day",
      "country": null,
      "type": "committee",
      "summary": "Commission spokesperson says the TCMV meeting is postponed to 15 Dec 2026. A vote or decision is not guaranteed.",
      "evidence": [
        "s-cna-tad-postpone-20261125"
      ],
      "sourceType": "media",
      "reviewedAt": "2026-11-25"
    },
    {
      "id": "event-fr-statement-2026-12-04",
      "date": "2026-12-04",
      "precision": "day",
      "country": "FR",
      "type": "statement",
      "summary": "France's transport ministry says it will vote for EU-wide deployment of Tesla Assisted Driving at the 15 Dec technical committee, after Tesla made safety changes that France and other member states asked for following UTAC road tests in August and September. The ministry says that if a qualified majority approves, Tesla can deploy in France by over-the-air update. No national recognition.",
      "evidence": [
        "s-fr-ministry-20261204"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-12-10"
    },
    {
      "id": "event-tad-v14313-2026-12-07",
      "date": "2026-12-07",
      "precision": "day",
      "country": null,
      "type": "software",
      "summary": "Not a Tesla App reports Tesla Assisted Driving v14.3.13 rolling out to European customers with software 2026.45.3.1, first spotted by the FSD Europe account on X. This is not a Tesla company post.",
      "evidence": [
        "s-nata-tad-v14313-20261207"
      ],
      "sourceType": "media",
      "reviewedAt": "2026-12-10"
    },
    {
      "id": "event-tcmv-vote-2026-12-15",
      "date": "2026-12-15",
      "precision": "day",
      "country": null,
      "type": "committee",
      "summary": "The Austrian mobility ministry reports that 22 of 27 EU member states, representing 93.61% of the EU population, backed the Tesla Assisted Driving type-approval proposal in the TCMV on 15 December. BMIMI puts anticipated EU-wide type approval around mid-to-late January 2027, without a firm date. The Commission must formally adopt, translate and publish its implementing act, then RDW must amend the existing approval. New registrations and actual road use are separate: national rules still govern customer activation and use. The January estimate is not a rollout date.",
      "evidence": [
        "s-bmimi-tad-20261229",
        "s-rdw-tad-eu-process-20261215",
        "s-tesla-eu-vote-20261215",
        "s-ft-commission-20261215",
        "s-tesla-eu-rollout-20261215"
      ],
      "sourceType": "authority",
      "reviewedAt": "2026-12-29"
    }
  ],
  "changelog": [
    {
      "date": "2026-12-30",
      "code": "",
      "type": "availability",
      "text": "Tesla’s worldwide safety-report FAQ checked 30 December lists 28 markets. Germany, Sweden and Switzerland are now listed, including 14 EU markets. This is a source-check date and not the individual rollout date; national recognition and customer installation remain separate.",
      "source": "https://www.tesla.com/en_sa/fsd/safety",
      "evidence": "manufacturer"
    },
    {
      "date": "2026-12-29",
      "code": "SE",
      "type": "statement",
      "text": "Teknikveckan reports that Sweden’s Transport Agency directly confirmed the grant of Tesla’s registration-inspection exemption for specified existing vehicles, case TSV 2026-13861, after a 22 December application. The report lists six production-date/type-approval combinations for Model 3, Y, S and X, not a blanket grant for every car. The grant date and underlying case record have not been independently obtained. This does not confirm delivery of software to existing cars.",
      "source": "https://teknikveckan.se/gront-ljus-for-tad-i-teslor-som-redan-rullar-pa-svenska-vagar/",
      "evidence": "media"
    },
    {
      "date": "2026-12-29",
      "code": "AT",
      "type": "statement",
      "text": "Austrian ministry confirms TAD is not yet allowed on Austrian public roads; inclusion of DCAS (UN R171) in domestic rules is under review. Existing registered vehicles receiving TAD by OTA need notification and approval under §33 KFG; a manufacturer conformity confirmation can generally replace a physical inspection. No Austrian customer release date is confirmed.",
      "source": "https://infothek.bmimi.gv.at/neue-rechtliche-entwicklungen-bei-fahrerassistenzsystemen/",
      "evidence": "authority"
    },
    {
      "date": "2026-12-29",
      "code": "",
      "type": "committee",
      "text": "The Austrian mobility ministry reports that 22 of 27 EU member states, representing 93.61% of the EU population, backed the Tesla Assisted Driving type-approval proposal in the TCMV on 15 December. BMIMI puts anticipated EU-wide type approval around mid-to-late January 2027, without a firm date. The Commission must formally adopt, translate and publish its implementing act, then RDW must amend the existing approval. New registrations and actual road use are separate: national rules still govern customer activation and use. The January estimate is not a rollout date.",
      "source": "https://infothek.bmimi.gv.at/neue-rechtliche-entwicklungen-bei-fahrerassistenzsystemen/",
      "evidence": "authority"
    },
    {
      "date": "2026-12-28",
      "code": "SE",
      "type": "availability",
      "text": "Tesla Europe announced that rollout starts in Sweden on 28 December. This is a manufacturer-announced staged rollout; no first customer installation, specific Swedish build or completion date has been independently verified.",
      "source": "https://x.com/teslaeurope/status/2137576896334627071",
      "evidence": "manufacturer"
    },
    {
      "date": "2026-12-28",
      "code": "SE",
      "type": "recognition",
      "text": "Sweden’s Transport Agency announced on 28 December that it now accepts the Dutch provisional type approval rather than waiting for the EU administrative process. This is a Swedish national decision, not a final EU-wide implementing act.",
      "source": "https://www.transportstyrelsen.se/sv/om-oss/det-har-ar-transportstyrelsen/forskning-och-innovation/automatiserade-vagtransporter/transportstyrelsens-syn-pa-avancerade-forarstodssystem-i-sverige/",
      "evidence": "authority"
    },
    {
      "date": "2026-12-22",
      "code": "DE",
      "type": "availability",
      "text": "Tesla Europe announced rollout to German owners on 22 December. This is a staged rollout; the last checked worldwide Tesla market list was dated 15 December, and individual vehicle eligibility and software delivery remain separate.",
      "source": "https://x.com/teslaeurope/status/2135389932977836314",
      "evidence": "manufacturer"
    },
    {
      "date": "2026-12-22",
      "code": "DE",
      "type": "recognition",
      "text": "Germany's federal transport ministry confirms national acceptance of the Dutch provisional approval under Article 39(5), effective 22 December. This is a separate national decision from the EU committee vote.",
      "source": "https://www.bmv.de/SharedDocs/DE/Pressemitteilungen/2026/118-bilger-wichtiger-schritt-fuer-die-mobilitaet-der-zukunft-in-europa.html",
      "evidence": "authority"
    },
    {
      "date": "2026-12-21",
      "code": "CH",
      "type": "availability",
      "text": "Tesla Europe says Tesla Assisted Driving began rolling out to Swiss owners on 21 December. The announcement does not specify supported hardware, a software build, or when all eligible cars will receive it. Switzerland is outside the EU; this is separate from the 15 December EU vote.",
      "source": "https://x.com/teslaeurope/status/2134954543490425252",
      "evidence": "manufacturer"
    },
    {
      "date": "2026-12-18",
      "code": "CH",
      "type": "recognition",
      "text": "Switzerland’s Federal Roads Office (ASTRA) said in its 21 December update that the system was approved on 18 December after a review of road safety and recognition of Swiss road signs. ASTRA spokesperson Thomas Rohrbach confirmed to Keystone-SDA that the application was Tesla’s. This is Swiss national permission for supervised driver assistance, not an EU recognition or permission for autonomous driving.",
      "source": "https://blog.astra.admin.ch/automatisiertes-oder-assistiertes-fahren-die-wichtigsten-unterschiede-zwischen-den-stufen-2-und-3/",
      "evidence": "authority"
    },
    {
      "date": "2026-12-15",
      "code": "",
      "type": "committee",
      "text": "EU member states voted in favour of EU-wide type approval for Tesla Assisted Driving on 15 December. The European Commission expects to adopt its authorising decision in January 2027, with no exact date announced. Dutch regulator RDW would then need to grant EU-wide type approval before Tesla can roll it out to eligible vehicles in additional EU markets. The vote itself does not change national availability or vehicle eligibility.",
      "source": "https://x.com/teslaeurope/status/2132784551839637855",
      "evidence": "manufacturer"
    },
    {
      "date": "2026-12-07",
      "code": "",
      "type": "software",
      "text": "Not a Tesla App reports Tesla Assisted Driving v14.3.13 rolling out to European customers with software 2026.45.3.1. Not a Tesla company post.",
      "source": "https://www.notateslaapp.com/news/5147/tesla-starts-rolling-out-fsd-v14313-in-europe",
      "evidence": "media"
    },
    {
      "date": "2026-12-04",
      "code": "FR",
      "type": "statement",
      "text": "France's transport ministry says it will vote for EU-wide deployment of Tesla Assisted Driving at the 15 December technical committee, after Tesla made changes France and other member states asked for. Authorisation still needs a qualified majority of member states. Until this statement our France profile said it opposed the system in its current form.",
      "source": "https://www.ecologie.gouv.fr/presse/systeme-conduite-assistee-tesla-apres-son-adaptation-france-soutient-deploiement",
      "evidence": "authority"
    },
    {
      "date": "2026-12-03",
      "code": "",
      "type": "statement",
      "text": "Musk told Tesla's shareholder meeting the company thinks it will probably get EU-wide approval this month. No regulator has decided; the next possible vote is 15 December.",
      "source": "https://notanfsdtracker.com/musk-tesla-assisted-driving-eu-china-fsd-approval-this-month",
      "evidence": "media"
    },
    {
      "date": "2026-12-03",
      "code": "",
      "type": "tcmv",
      "text": "Reported: the Commission says technical changes to Tesla Assisted Driving are still required, and the 15 December TCMV draft agenda lists it with a possible vote.",
      "source": "https://www.notebookcheck.net/Tesla-Assisted-Driving-EU-seeks-changes-before-vote.1465699.0.html",
      "evidence": "media"
    },
    {
      "date": "2026-11-20",
      "code": "IT",
      "type": "recognition",
      "text": "The Ministero delle infrastrutture e dei trasporti granted a provisional approval (omologazione provvisoria) of Tesla Assisted Driving, announced by minister Matteo Salvini after a technical feasibility check and ahead of the EU recognition process. Tesla Europe says rollout begins soon; no date, and Tesla listing is not independently confirmed. The twelfth EU country. About 28.6% of the EU population as of Eurostat 1 Jan 2026 (author's arithmetic).",
      "source": "https://x.com/matteosalvinimi/status/2123739830194512067",
      "evidence": "authority"
    },
    {
      "date": "2026-11-14",
      "code": "FI",
      "type": "statement",
      "text": "Commercial taxi use announced (Menevä, 100 Model Y, rides not started).",
      "source": "https://superchargeddaily.com/dispatch/robo-meneva-helsinki-tesla-taxis.html",
      "evidence": "media"
    },
    {
      "date": "2026-11-11",
      "code": "FI",
      "type": "recognition",
      "text": "Traficom recognised the Dutch provisional type-approval on 10 Nov 2026 (notice published 11 Nov 07:53). Tesla Assisted Driving may be used on Finnish roads and Tesla can start offering it. That is not a Tesla listing; first customer installation is not confirmed. The eleventh EU country. National recognition does not bind Finland’s TCMV vote.",
      "source": "https://www.traficom.fi/en/news/teslas-driver-assistance-system-now-permitted-finnish-roads",
      "evidence": "authority"
    },
    {
      "date": "2026-11-10",
      "code": "NL",
      "type": "observation",
      "text": "A Netherlands owner posted 2026.39.100 with Tesla Assisted Driving v14.2.2.7 and the RDW +10% speed-offset cap. Teslascope has not recorded that build; its Europe sample is still 2026.39.6 (42 cars in NL, BE, CZ, DK, SK, SI, LT, EE).",
      "source": "https://x.com/BBZNLL/status/2120114956817576168",
      "evidence": "owner"
    },
    {
      "date": "2026-11-10",
      "code": "",
      "type": "software",
      "text": "Community trackers report 2026.39.100 rolling out in FSD-approved European countries. This is the OTA delivery of the RDW’s 3 Nov changes, not a new country approval. No TCMV agenda for 1 Dec is published.",
      "source": "https://x.com/FSD_DE/status/2120030184116265138",
      "evidence": "tracker"
    },
    {
      "date": "2026-11-08",
      "code": "LV",
      "type": "availability",
      "text": "Tesla Mag reports Tesla’s vehicle-safety-report page lists Latvia among ten deployed European markets. Tesla’s manufacturer pages remain 403 to this tracker, so Latvia is not independently re-listed.",
      "source": "https://www.tesla-mag.com/en/tesla-fsd-supervised-europe-approved-countries-tracker/",
      "evidence": "media"
    },
    {
      "date": "2026-10-29",
      "code": "IT",
      "type": "statement",
      "text": "Italy’s transport minister Matteo Salvini says Italy supports a swift EU approval of Tesla Assisted Driving, after a call with Elon Musk. This is a statement of support, not a recognition; Italy’s count status is unchanged.",
      "source": "https://x.com/matteosalvinimi/status/2115720560994836862",
      "evidence": "authority"
    },
    {
      "date": "2026-10-28",
      "code": "LV",
      "type": "recognition",
      "text": "Latvia’s 26 Oct recognition is recorded from the Ministry of Transport / CSDD notice. Tesla still does not list customer availability; rollout begins soon.",
      "source": "https://www.sam.gov.lv/lv/jaunums/latvija-atzist-niderlande-izsniegto-provizorisko-tipa-apstiprinajumu-tesla-izstradatajai-vaditaja-paligsistemai",
      "evidence": "authority"
    },
    {
      "date": "2026-10-26",
      "code": "LV",
      "type": "statement",
      "text": "Tesla Europe: \"Now approved in Latvia. Rollout begins soon.\" No date given.",
      "source": "https://x.com/teslaeurope/status/2114667445223149619",
      "evidence": "company_claim"
    },
    {
      "date": "2026-10-26",
      "code": "LV",
      "type": "recognition",
      "text": "Latvia's Ministry of Transport / CSDD recognises the RDW approval, the tenth EU country.",
      "source": "https://www.sam.gov.lv/lv/jaunums/latvija-atzist-niderlande-izsniegto-provizorisko-tipa-apstiprinajumu-tesla-izstradatajai-vaditaja-paligsistemai",
      "evidence": "authority"
    },
    {
      "date": "2026-10-23",
      "code": "",
      "type": "availability",
      "text": "Tesla’s current support page lists nine European markets. The country list and vehicle eligibility conditions are tracked separately from legal recognition and individual installations.",
      "source": "https://www.tesla.com/nl_NL/support/tesla-assisted-driving",
      "evidence": "company_claim"
    },
    {
      "date": "2026-10-16",
      "code": "SK",
      "type": "statement",
      "text": "Tesla Europe: \"Now approved in Slovakia. Rollout begins soon.\" No date given.",
      "source": "https://x.com/teslaeurope/status/2111095942015566145",
      "evidence": "company_claim"
    },
    {
      "date": "2026-10-16",
      "code": "SK",
      "type": "recognition",
      "text": "Slovakia's Ministry of Transport recognises the RDW approval, the ninth EU country.",
      "source": "https://tnlive.sk/domace/clanok/1057565-slovensko-povolilo-revolucnu-technologiu-od-tesly-auta-mozu-samostatne-zatacat-ci-prejst-krizovatkou",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-10-15",
      "code": "BE",
      "type": "statement",
      "text": "Flemish mobility minister Annick De Ridder tells parliament Belgium will not suspend or change its recognition; adjusting or removing the speed offset is being considered for the EU file.",
      "source": "https://www.vlaamsparlement.be/nl/parlementair-werk/commissies/commissievergaderingen/2075354/verslag/2079815",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-10-09",
      "code": "",
      "type": "terminology",
      "text": "The current Tesla support page uses Tesla Assisted Driving. The precise Europe-wide rename date is not established from a primary source.",
      "source": "https://tad-tracker.eu/en/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-10-07",
      "code": "SK",
      "type": "statement",
      "text": "Slovak transport minister says a recognition letter goes to the RDW within days.",
      "source": "https://www.pravda.sk/auto/magazin/clanok/2055389-slovensko-onedlho-povoli-autonomne-riadenie-tesla-fsd-vodic-vsak-zodpovednost-neodovzda-autu",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-10-06",
      "code": "",
      "type": "committee",
      "text": "119th TCMV lists only a continuation of discussions on the Dutch Art. 39 request. No vote.",
      "source": "https://www.streetinsider.com/Reuters/EU+vote+on+Teslas+supervised+self-driving+system+pushed+back/27104594.html",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-10-06",
      "code": "DE",
      "type": "statement",
      "text": "German transport ministry backs EU-wide approval, with a 10% speed tolerance cap.",
      "source": "https://www.bmv.de/SharedDocs/DE/Artikel/StV/Digitalisierung-der-Mobilitaet/aktueller-stand-tesla-assistenzsysteme.html",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-09-29",
      "code": "HR",
      "type": "recognition",
      "text": "Croatia's DZM recognises the RDW approval, the eighth EU country.",
      "source": "https://n1info.hr/magazin/auto/teslin-sustav-samostalne-voznje-s-nadzorom-odobren-u-hrvatskoj/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-09-21",
      "code": "CZ",
      "type": "recognition",
      "text": "Czech Ministry of Transport recognises the RDW approval.",
      "source": "https://md.gov.cz/Media/Media-a-tiskove-zpravy/Ceska-republika-uznala-prozatimni-schvaleni-system",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-09-07",
      "code": "SI",
      "type": "recognition",
      "text": "Slovenia's AVP recognises the RDW approval (ministry notice 8 Sep).",
      "source": "https://www.gov.si/novice/2026-09-08-slovenija-odpira-vrata-naprednim-tehnologijam-avtomatizirane-voznje/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-09-03",
      "code": "FR",
      "type": "testing",
      "text": "France starts road tests of the system with two vehicles.",
      "source": "https://www.reuters.com/technology/france-starts-tests-teslas-self-driving-tech-2026-09-03/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-07-29",
      "code": "HU",
      "type": "statement",
      "text": "Hungary's transport ministry says it will wait for the EU decision.",
      "source": "https://totalcar.hu/hirek/2026/07/29/tesla-fsd-onvezetes-magyarorszag-miniszteriumi-dontes-kbm/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-06-23",
      "code": "FI",
      "type": "statement",
      "text": "Reuters: Finland may approve before the EU vote; Traficom reviewing.",
      "source": "https://www.reuters.com/business/autos-transportation/finland-may-approve-teslas-supervised-self-driving-software-before-eu-vote-2026-06-23/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-06-18",
      "code": "SE",
      "type": "statement",
      "text": "Sweden's Trafikverket recommends the EU reject the system while it can exceed speed limits.",
      "source": "https://www.reuters.com/business/autos-transportation/sweden-may-oppose-teslas-supervised-self-driving-tech-europe-over-speeding-2026-06-18/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-06-10",
      "code": "BE",
      "type": "recognition",
      "text": "Belgium recognises the RDW approval.",
      "source": "https://evxl.co/2026/06/10/tesla-fsd-belgium-denmark-approval/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-06-09",
      "code": "DK",
      "type": "recognition",
      "text": "Denmark's Færdselsstyrelsen recognises the RDW approval after its own review.",
      "source": "https://www.fstyr.dk/nyheder/2026/jun/teslas-foererassistentsystem-fsd-supervised-er-foreloebigt-godkendt-i-danmark",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-05-29",
      "code": "EE",
      "type": "recognition",
      "text": "Estonia recognises the RDW approval.",
      "source": "https://estonianworld.com/technology/estonia-approves-teslas-self-driving-system-for-its-roads/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-05-20",
      "code": "LT",
      "type": "recognition",
      "text": "Lithuania becomes the first state to recognise the Dutch approval.",
      "source": "https://www.reuters.com/world/europe/tesla-launches-full-self-driving-lithuania-2026-05-20/",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-04-13",
      "code": "LV",
      "type": "statement",
      "text": "Tesla asks Latvia to start recognising the RDW approval, according to a Ministry of Economics report.",
      "source": "https://tapportals.mk.gov.lv/legal_acts/59bac950-a57d-4a56-884a-285ef95b6d83",
      "evidence": "officially_confirmed"
    },
    {
      "date": "2026-04-10",
      "code": "NL",
      "type": "recognition",
      "text": "RDW grants provisional EU type approval (Art. 39, Reg. (EU) 2018/858).",
      "source": "https://www.rdw.nl/en/news/2026/rdw-explanation-of-european-type-approval-tesla-with-provisional-validity-in-the-netherlands",
      "evidence": "reported_unconfirmed"
    },
    {
      "date": "2026-11-03",
      "code": "NL",
      "type": "terminology",
      "text": "RDW approves rename to Tesla Assisted Driving and a +10% speed-margin cap (from +50%), with a 0% default at each start.",
      "source": "https://www.rdw.nl/over-rdw/nieuws/2026/rdw-keurt-wijzigingen-aan-tesla-rijhulpsysteem-goed",
      "evidence": "authority"
    },
    {
      "date": "2026-11-25",
      "code": "EU",
      "type": "committee",
      "text": "A European Commission spokesperson told Reuters the TCMV meeting expected to consider Tesla Assisted Driving has been postponed to 15 December 2026. Two earlier meetings ended without a vote. A decision is not guaranteed, and a rejection at EU level would invalidate national approvals already granted.",
      "source": "https://www.channelnewsasia.com/business/eu-postpones-discussion-approve-teslas-self-driving-tech-6581441",
      "evidence": "media"
    }
  ],
  "process": {
    "window": {
      "value": "2027-01",
      "precision": "month",
      "confirmed": false,
      "evidence": [
        "s-bmimi-tad-20261229",
        "s-rdw-tad-eu-process-20261215",
        "s-ft-commission-20261215"
      ]
    },
    "summary": "The Austrian mobility ministry reports that 22 of 27 EU member states, representing 93.61% of the EU population, backed the Tesla Assisted Driving type-approval proposal in the TCMV on 15 December. BMIMI puts anticipated EU-wide type approval around mid-to-late January 2027, without a firm date. The Commission must formally adopt, translate and publish its implementing act, then RDW must amend the existing approval. New registrations and actual road use are separate: national rules still govern customer activation and use. The January estimate is not a rollout date.",
    "evidence": [
      "s-bmimi-tad-20261229",
      "s-rdw-tad-eu-process-20261215",
      "s-fr-ministry-20261204",
      "s-nbc-changes-202612",
      "s-nfsd-agm-20261203",
      "s-cna-tad-postpone-20261125",
      "s-a15bc6e10960",
      "s-3ff445463a7c",
      "s-eae2f83674a8",
      "s-tesla-eu-vote-20261215",
      "s-ft-commission-20261215",
      "s-tesla-eu-rollout-20261215"
    ],
    "reportedMeeting": {
      "date": "2026-12-15",
      "confirmed": true,
      "note": "The Austrian mobility ministry reports that 22 of 27 EU member states, representing 93.61% of the EU population, backed the Tesla Assisted Driving type-approval proposal in the TCMV on 15 December. BMIMI puts anticipated EU-wide type approval around mid-to-late January 2027, without a firm date. The Commission must formally adopt, translate and publish its implementing act, then RDW must amend the existing approval. New registrations and actual road use are separate: national rules still govern customer activation and use. The January estimate is not a rollout date.",
      "evidence": [
        "s-bmimi-tad-20261229",
        "s-rdw-tad-eu-process-20261215",
        "s-tesla-eu-vote-20261215",
        "s-ft-commission-20261215",
        "s-tesla-eu-rollout-20261215"
      ]
    }
  },
  "recognitionShare": {
    "pct": 49.5,
    "label": "About 49.5% of EU population (Eurostat, 1 Jan 2025)",
    "asOf": "2026-12-28",
    "basis": "Eurostat demo_pjan, 1 Jan 2025, using the same pinned population data as FSD by the numbers; editorial arithmetic from the 14 recognising states, not committee votes"
  }
};
