# Data sourcing

The live registry is `data/registry/sources.yaml`, and it is shown on the Methodology page. Access was checked directly on 2026-11-05.

| Source | Status | Notes |
|---|---|---|
| JoSAA opening and closing ranks | **In use** | Public forms with no login or CAPTCHA. Archive offers 2016-2025, and a separate page has the current year |
| JoSAA Business Rules 2026 | **In use** | Read by hand to write the eligibility rules |
| JoSAA seat matrix 2026 | **In use** | All 1,038 programmes and 67,323 seats. The load stops unless rows add up to the page's own totals. Also the official home-state list |
| CSAB special rounds 2026 | **In use, apart** | Rounds 1 and 2, 715 programmes. The form offers the current year only, so there's no history and no bands. Foreign-candidate rows are left out |
| NIRF 2025 Engineering via Careers360 | **In use, secondary** | Ranks 1-50, 26 JoSAA institutes. Marked `secondary_unverified`. Press sources disagree on some scores |
| NIRF 2025 Engineering ranks 51-100, secondary copies | **In use, secondary** | 23 more JoSAA institutes, 49 in all. CorpReady agrees with all 26 ranks already held, and CollegeDekho gives the same order. Marked `secondary_unverified` |
| Manually entered locations | **In use, partly confirmed** | City and state for all 139 institutes. The seat matrix confirms the state for 40 (`state_official`). Cities and the other 99 stay `manual_unverified` |
| NIRF submissions on institute websites | **In use** | 67 institutes, 3 graduating years each. Self-reported and unaudited. Whole programme level, never a branch |
| Institute fee circulars | **In use** | 12 institutes for 2026-27, 4 with a complete yearly cost |
| Institute placement reports | **In use** | Branch-level: NIT Warangal (2 years), NIT Kurukshetra, IIT Guwahati, IIT (ISM). Definitions differ, so they aren't compared or scored |
| Wikidata | **In use, secondary** | Aggregate counts of documented people. No names stored. Not the alumni network |
| Faculty and academic tables in NIRF submissions | **In use** | 67 institutes. Totals only: names, ages and genders are read to count and are never stored. Whole submission, never a department |
| OpenAlex | **In use, partial** | 26 institutes, display only and never scored. The free daily budget ran out after 28 searches. `ingest.openalex_fetch` resumes where it stopped |
| LinkedIn and similar | **Rejected** | Scraping is prohibited and it holds restricted personal data |
| NIRF official | **Blocked for scripts** | Returned HTTP 403 to scripted requests. Not bypassed |
| JoSAA fee PDF | Rejected | The latest found is a *tentative* CSAB 2022 document, too old and uncertain to present as fees |
| IIT (BHU) 2026-27 fee notice | Rejected | It explicitly excludes first-semester students |
| Aggregator placement and fee figures | Rejected | Institute documents exist, and aggregators disagree with each other |
| NIRF 2026 rank lists on third-party sites | Rejected | Mostly SEO pages that disagree with each other and may repeat 2025. No trustworthy list was found |

## Pilot data collected (2026-11-05)

### Placements (177 rows, 59 institutes)
Each row is `All 4-year UG programmes`, stored with `scope=institution`. Each institute's document is listed in `data/registry/nirf_documents.yaml`.

| | Institutes |
|---|---:|
| Engineering submissions | 56 (45 from NIRF 2026, 11 from NIRF 2025) |
| Overall submissions, kept apart and not scored | 3 (IIT Roorkee, IIIT Bhagalpur, IIIT Dharwad) |
| Used in salary comparison after removing classes under 100 | 52 per year for 2023 and 2024 |
| Pilots covered | 18 of 20. **Missing:** IIIT Allahabad (links return 404), IIEST Shibpur (no recent document found) |

The table above is from the first collection. Eight more institutes were added on 2026-11-06 (see the gap review). **Other gaps:** 72 of 139 JoSAA institutes now have no data here. Sites that failed or showed no document include NIT Patna, Agartala, Raipur (TLS error), Puducherry, Manipur and Sikkim; IIT Patna, Indore, Gandhinagar, Jodhpur, Ropar, Jammu and Bhilai; and many newer IIITs and GFTIs. Their documents may exist. **Absence here doesn't mean an institute doesn't publish one.**

**Automatic checks, each of which keeps a document out if it fails:**
- The institute name printed in the document must match exactly, or match a reviewed exception in `nirf_name_overrides.yaml`. Fuzzy matching isn't used, because NIT names differ only by place.
- The document's stated year must be 2025 or later. This correctly rejected IIT Indore's file stored under a 2026 path, which is really from 2024.
- It must be an Engineering or Overall submission, with a table titled `UG [4 Years Program(s)]`.
- Each median in digits must agree with the same amount in words, allowing for misspellings.
- Placed students can't exceed graduating students, and medians must be in a plausible range.

**Reviewed exceptions:** the name list above, and one discrepancy in `nirf_reviewed_discrepancies.yaml`. IIT Guwahati's Engineering submission gives 21,60,000 in digits and 21.63 lakh in words for 2022-23. Its Overall submission gives 21,60,000 in both, so the digits are kept with a note on the row.

**Visual checks:** five tables were compared with the rendered page (IIT Bombay, BIT Mesra, MNNIT, NIT Nagaland, IIT Mandi). Not every document was read by eye.

**Not checked:** whether institutes reported accurately. NIRF figures are self-reported, and this project has not audited them. No second person has reviewed the rows, so they are `official` and not `verified`.

**Engineering and Overall differ.** They matched for IIT Bombay, IIT Kanpur and NIT Surathkal, but not for IIIT Jabalpur or IIT (BHU), probably because Overall covers more programmes. They are stored under separate reporting definitions and never compared.

### Branch-level placements, sectors and recruiters (47 rows, 8 sectors, 107 recruiters)
Transcribed by hand from the institutes' reports, because formats differ and one trap would have defeated a parser: NIT Warangal's 2024-25 table reads Median then Average, and its 2025-26 table reads Average then Median.

| Institute | Graduating | Measured against | Median published per branch |
|---|---|---|---|
| NIT Warangal | 2025, 2026 | Eligible students (CGPA at least 6.5 and took part in all drives), plus total students | Yes |
| NIT Kurukshetra | 2025 | Eligible students, plus offers | Yes |
| IIT Guwahati | 2025 | Registered students | Yes |
| IIT (ISM) Dhanbad | 2025 | Actively participating students | No, only for all B.Tech |

**Checks:** rows were added up and compared with each report's totals. NIT Warangal 2026: 660 plus 6 expected PPO conversions gives its 666. NIT Warangal 2025: 697. NIT Kurukshetra: 676 placed, 787 eligible. IIT (ISM): 632. IIT Guwahati's registered students add up to 842, but its placed figures disagree in its own report: branches sum to 634, its summary says 637 and its salary table 632. That's recorded on those rows.

**Left out:** BIT Mesra (charts without counts or medians, so values would have to be estimated), NIT Tiruchirappalli (rates only), MNNIT and PEC (not yet read).

**Sectors:** IIT (ISM) only, because IIT Guwahati's are in a chart without counts. **Recruiters:** IIT Guwahati only, read from logos in its 2024-25 report, leaving out unclear ones. A listing doesn't show how many were hired or from which branch.

**Recent placements don't measure the alumni network.** They show where new graduates were hired. Nothing here tracks careers over time.

### Alumni sample (Wikidata)
Counts people who list an institute as alma mater, by occupation and employer. Institutes are matched only on an exact name (`data/registry/wikidata_institutions.yaml`), which gave 24 institutes. Samples under 30 aren't shown, leaving 15: 13 IITs, VNIT Nagpur and IIIT Allahabad. So this section is mostly absent for NITs and other institutes, and the matches haven't been individually reviewed. IIT Bombay's sample was dominated by researchers (597 of 906), and no degree level is recorded, so this mostly reflects academic and PhD careers. Names and person identifiers aren't stored.

### Fees (6 institutes, 2026-27, new entrants)
IIT Bombay, Madras, Delhi and Roorkee; NIT Warangal and Calicut. All are for General/OBC-NCL/EWS students with family income above Rs 5 lakh, transcribed by hand. Totals were checked against each document's stated total.

Only IIT Roorkee publishes tuition, hostel and mess in one document, so it is the only one with a complete yearly cost. IIT Delhi has no yearly figures because its circular doesn't state which charges repeat.

**Missing:** IIT Kanpur (the linked file returns 404), Kharagpur, Hyderabad, BHU; NIT Tiruchirappalli (no 2026 B.Tech schedule found), Surathkal, Rourkela; MNNIT; all IIITs and GFTIs.

## Gap review (2026-11-06)
**Closed from official data**
- **Is a programme still offered?** The seat matrix lists exactly the 1,038 programmes with a 2026 cutoff, so a missing programme is now known to be off this year's list, not only suspected.
- **Home states.** The seat matrix prints them. They matched the earlier assumptions exactly for all 41 institutes with state quotas, including the ones flagged below, and they are now loaded from it.
- **Round count.** The current-year form offers 5 rounds for 2026 in November, so round 5 is the final one.

**Corrected by review**
- **Branch labels.** 20 programme names were in the wrong family, because a specialisation or second degree was matched first. Examples: E&ECE at IIT Kharagpur was Electrical, Industrial Chemistry was Mechanical, and ECE (Internet of Things) was CS.
- **Abu Dhabi.** IIT Delhi's four Abu Dhabi programmes now show their own location and don't inherit IIT Delhi's rank, fees or institute-wide placements.
- **Renames.** 22 renames in `programme_lineage.yaml` now share one history. Each pair runs in consecutive years with the same duration, and closing ranks moved by under about 30%. Seven doubtful pairs were left apart and are named in that file. Institutes haven't confirmed any of this.

**Reduced, still open**
| Gap | Before | Now | What would close it |
|---|---|---|---|
| NIRF rank on record | 26 institutes | 49 of 139 | Enter official ranks by hand. All 49 remain secondary. A rank says nothing about the 90 others, many of which may not take part |
| Placements | 59 institutes | 67 of 139 | Keep looking for submissions. 8 of the 67 were added on this date, and 3 of those are Overall submissions, which are shown but not scored |
| Fees | 6 institutes, 2 complete | 12, of which 4 complete | Institute circulars, mostly for hostel and mess. No IIIT or GFTI is covered |
| State confirmed | 0 | 40 of 139 | IITs and IIITs have no state quota, so they need a check against institute pages |

**Still not closed**
- **Quality score.** No option can reach the 50% evidence needed. Institute-wide placements and a NIRF rank reach 22.5%. Six of the eight dimensions have no data, and adding research counts from OpenAlex would still only reach about 40%. It should stay unscored until faculty and curriculum data exist. Filling it with proxies would look like knowledge we don't have.
- **Branch placements.** 38 of 1,143 programmes. Institutes rarely publish them, and the reports that do use different definitions.
- **Official NIRF ranks.** nirfindia.org still blocks scripts. This isn't bypassed, so a person needs to enter them.
- **State counselling and alumni outcomes.** Not collected.

**Known bias:** with a budget set, an institute that publishes its charges can lose points, while one that publishes nothing stays neutral. The default weight is small, but it can favour institutes with no published fees.

## Faculty and academic data (2026-11-06)
`ingest.nirf_academics` reads the tables in each accepted NIRF submission, then `ingest.load_academics` loads the totals.

**Checks**
- Faculty rows must be numbered without gaps. IIIT Guwahati's aren't, so it's shown with a note and left out of comparisons.
- A second count of current regular staff, taken directly from the document's text rather than its tables, matched all 67 documents.
- Funding amounts in digits must match the amount in words, or the amount is dropped. None disagreed.
- Where a table splits across pages, the amount is read from the document's text instead, and has no words check.

**Limits**
- Self-reported and unaudited, and not read line by line by a person.
- Whole institute only. No submission gives faculty by department, so `/programmes/{id}/faculty` always returns `department_level: null`.
- A student-faculty ratio uses regular staff only. IIIT Kota reports 10 regular staff out of 59 listed, so its 99 students per regular faculty member is what the document says, and it's shown beside the fuller count.
- Scores compare per-person figures across Engineering submissions with at least 20 regular faculty, and submissions may be a year apart.
- Nothing here measures teaching. The brief's named profiles, qualifications by person, Google Scholar and faculty-level publications aren't collected. They add personal data and aren't needed for anything shown.

**Counselling rules:** the assistant's answers on freeze, float, slide, withdrawal and fees summarise JoSAA's Business Rules of 1 June 2026, read by hand, with clause references. They need updating each year.

## What was fetched
Round 1 and the last round for each of 2021-2026, which is 12 tables and 132,982 rows. Each table takes one `ALL` query, with 2 seconds between requests and an identifying user agent.

```
python -m ingest.josaa_fetch --years 2021-2025 --current
python -m ingest.seat_matrix
python -m ingest.csab_fetch
python -m ingest.load
```

## Pipeline
1. **Fetch**: raw HTML goes to `data/raw/josaa`, with a JSON file recording URL, time and SHA-256.
2. **Parse**: `josaa_parse.py` rejects any table whose header has changed.
3. **Normalise**: names map through `institutions.yaml`. Unknown names stop the load, so no duplicate institutes are created.
4. **Load**: upserts are safe to re-run, and past records stay unchanged.

Built so far: JoSAA fetch and load, NIRF PDF extraction, and the CSV importer for placements and fees (see `data/import/README.md`). Not built: Excel import, general PDF extraction, review queues, scheduled refresh and the admin interface.

## Open items for a person to resolve
1. **JoSAA reuse rights.** The terms page neither allows nor forbids reuse. Ask JoSAA before commercial launch.
2. **Official NIRF rankings.** nirfindia.org still blocks scripts. Institute submissions now supply outcomes, but ranks still come from a secondary source. Someone needs to enter ranks from the official site. Also, look for the missing pilot submissions (IIIT Allahabad, IIEST Shibpur).
7. **Sample review of placement rows.** Have a person check a sample against the source PDFs, then mark checked rows `verified`.
6. **Location check.** Review all 139 cities, and the state of the 99 institutes the seat matrix doesn't confirm, starting with the 20 pilots.
8. **Programme renames.** Ask a person who knows JoSAA to review `programme_lineage.yaml`, and the pairs left out of it.
9. **CSAB reuse rights and rules.** As with JoSAA, reuse isn't addressed. Check CSAB eligibility rules before giving these leads more prominence.

## First 20 pilot institutions
Chosen to cover institution types, regions and a range of cutoffs. They get deeper data collection first. Cutoffs already cover all institutes.

- **IITs (8):** Bombay, Delhi, Madras, Kanpur, Kharagpur, Roorkee, Hyderabad, BHU Varanasi
- **NITs (6):** Tiruchirappalli, Surathkal, Warangal, Rourkela, Calicut, MNNIT Allahabad
- **IIITs (3):** IIIT Allahabad, ABV-IIITM Gwalior, IIITDM Jabalpur
- **GFTIs (3):** BIT Mesra, PEC Chandigarh, IIEST Shibpur

Their website addresses were entered from general knowledge and have not been individually verified.

## Scraping rules
Use only permitted access. Never bypass CAPTCHAs, logins or blocks. Don't collect restricted personal data. Keep raw documents apart from validated records.

## Routes beyond JEE
`/exams` shows past figures from official documents, with no bands or probabilities. Each route states its limits on the page.

| Route | Source | Status |
|---|---|---|
| NEET UG | MCC allotment results, 2026: Round 1 (revised provisional result II, labelled provisional), Rounds 2 and 3, stray round | Last rank allotted, calculated by us |
| NEET UG fees | Each deemed university's own fee proforma (Annexure C) on MCC's Participating Institute Details page, 2026 | Declared by the college, shown word for word and linked. Not checked by us |
| NEET UG, Karnataka state quota | KEA UGNEET 2026 final allotment lists, medical and dental, Rounds 1 to 3 and stray round | Last rank allotted, calculated by us. Course fees as KEA prints them |
| CLAT UG | Consortium of NLUs, fifth provisional list, 2026, every university | Official cut-off tables |
| GATE to NITs | CCMT 2026 maximum and minimum GATE scores, all 84 institutes and six rounds; 2023 to 2025 for bands | Official |
| Maharashtra engineering | State CET Cell, CAP Rounds I to IV, 2025-26 | Official, every stage as published |
| KCET engineering (Karnataka) | KEA UGCET allotment cut-off ranks, 2024 to 2026, general and Kalyana Karnataka seats, Rounds 1 to 3 (2026 Rounds 1 and 2) | Official; 2026 Round 2 provisional |
| UPTAC B.Tech (Uttar Pradesh) | UPTAC 2026 Opening Rank & Closing Rank Details, B.Tech, Rounds 1 to 4 and special round 1 (JEE Main rows only) | Official |

**How each source was collected and checked (November 2026):**
- **KCET (2026-11-23).** KEA's UGCET pages list each round's engineering cut-off ranks (`PROF_CODE_E_R_*` general, `*_E_H_*` Kalyana Karnataka). Mock and superseded provisional lists are left out (`data/registry/exam_history.yaml`). `python -m ingest.kcet` reads both layouts (one table per college from 2025; a grid of short course codes in 2024), placing each table under the nearest college heading above it on rotated pages, and caches each file's reading by sha256. History uses Rounds 1 and 2 of every year so years are measured alike; 2024 joins only for nine course codes that name one current course. Backtest: the Safer edge held for 85.9% of seats in 2026. KEA breaks words across lines inside cells; split words are rejoined when the joined word appears whole in KEA's own course names. The 2026 third-round files didn't download as PDFs and are listed as not available.
- **UPTAC (2026-11-22).** UPTAC's OR-CR page (uptac.samarth.edu.in/index.php/cut-off-matrix) lists 26,653 B.Tech rows, 50 to a page. All 534 pages were read in the browser one at a time, about a second apart; each page's first serial was checked against the running count, and the total against the page's own. Saved as `data/raw/uptac/uptac-2026-orcr-from-page.json`; `python -m ingest.exam_extract … --uptac <file>` builds the route. Only JEE Main rows are kept (special rounds also rank by CUET UG and Class 12 marks). Special-round ranks print as 87671.0000000 and 14 main-round ranks carry a tie-break .01; the whole rank is used. Rules come from UPTAC's Information Brochure 2026-27: main rounds are for candidates who passed Class 12 in UP or whose parent is UP-domiciled; others (OSGE) join only special rounds; 15% of private-institute seats are management or NRI quota, outside counselling.
- **CCMT history (2026-11-22).** CCMT's own Opening Score-Closing Score page (ccmt.admissions.nic.in/or-cr) links each year's table. 2023 and 2024 use the same page as 2025 (7,658 and 9,232 rows); 2026 is an older report page that also loads its whole table (10,574 rows). Each was paged or read in the browser with no extra server calls, checked against the page's own record count, and saved as `data/raw/ccmt/ccmt-<year>-orcr-from-page.json`. `python -m ingest.ccmt_history` rebuilds the GATE route from the latest year and adds bands: a seat's closing score is its lowest minimum score in Rounds 1 to 3, and Safer means at least 50 points above every one of the last three years. At that edge the seat was still reached in 89% of seats in 2025 and 94% in 2026.
- **CCMT.** The public page loads the whole table into the browser. Its data API needs the page's own token, which we didn't use or bypass. We paged through the table in the browser, with no extra server calls, and saved all 10,906 rows. 891 rows repeat another row exactly, so each is kept once. Round 1 prints groups as G1, later rounds as Group 1. Both read as Group N.
- **Maharashtra.** Each round's PDF is reconciled against its own text: every merit number and percentile pair, course code and institute code must appear exactly once in the records. All four rounds match exactly. Later rounds add stages such as VII, I-Non PWD, I-Non Defence and MH (minority seats), and minority tables have their own heading. Both are kept as published.
- **KEA.** Every row must sit under KEA's header, and serial numbers must run from 1 with no gap. Each course and category has a single fee in every list.
- **MCC fee forms.** Downloaded one at a time, a second apart, from MCC's public profile link for each of 102 deemed institutes. One returns no document. Contact names and phone numbers in the forms are never stored. A field the college left as 0 shows nothing.
- **State quota audit.** Karnataka (KEA) publishes clean final allotment lists, so it is added. Tamil Nadu labels every 2026 allotment list provisional, so it isn't added yet. Maharashtra's medical portal showed no public list.

By default each list puts top colleges first, as on the JEE shortlist: two parts official NIRF 2025 rank in the matching field (Medical for MBBS, Dental for BDS, Law, Engineering) to one part how contested the seat is within the same course, category and quota. Ranks come from `data/registry/nirf_2025_exam_routes.yaml`, read from nirfindia.org, and apply only where the counselling document names the same ranked institution. `python -m ingest.exam_rankings` attaches them and stops if any entry finds no institute. Students can switch to "Closest to my figure".

The project owner reports written confirmation from these authorities. Candidate identifiers, such as CLAT admit card numbers, are never stored.

### Institute profiles beyond JEE (2026-11-11)
`python -m ingest.exam_profiles` adds a `profiles` section to `exam_routes.json`, after the extract, fee and ranking steps. It stops if a registry entry matches no institute, or a NIRF document doesn't print the expected institute name.

| What | Coverage | Source | Status |
|---|---|---|---|
| Official websites | All 26 NLUs in the CLAT data | The Consortium of NLUs' member list (`exam_institute_websites.yaml`). GNLU Silvassa gets GNLU's site, with a note | Official |
| Law placements and higher studies | 12 NLUs | Each NLU's NIRF Law submission, posted on its own website (`exam_nirf_documents.yaml`, raw files in `data/raw/nirf_law`) | Self-reported to NIRF, not audited |
| Law faculty and research | The same 12 | The same submissions: faculty counts, doctorates, experience, PhD scholars, sponsored research | Self-reported to NIRF, not audited |
| Law fees, 2026-27 | 8 NLUs: NLSIU, NALSAR, NLIU, NUJS, CNLU, HNLU, DBRANLU, NLU Tripura | Each university's own fee notice, transcribed by hand (`exam_fees.yaml`, raw files in `data/raw/nlu_fees`) | Official, as printed |
| Other NIRF 2025 ranks | 27 NEET, 10 GATE and 1 MHT-CET institutes | NIRF's Overall, University and Research lists, read in the browser (`nirf_2025_other_lists.yaml`) | Official. These cover the whole university |

**How the law submissions were read.** nirfindia.org blocks scripts and serves its PDFs as downloads, so each submission comes from the university's own site. Two independent readings are taken: the table reader, and a reading of the document's text (`ingest/nirf_programme.py`). A year is kept only when both agree, or when only the text has it. The table reader had dropped two of NLUO's three years where a blank row split the table. Every median must match its amount in words. Two did not: MNLU Mumbai 2023-24 (digits 1,00,000, words "Ten Lakh") and RMLNLU 2024-25 (words "thirty one"). Both medians are hidden. RMLNLU's 2024-25 year is left out entirely after review, because its 31 placed students also look like an entry error.

**Joining other NIRF lists.** NIRF reuses one institution number across its lists, for example IR-L-U-0285 (Law) and IR-O-U-0285 (Overall) for NLIU. Ranks are joined on that number, never on names. A university's Overall, University or Research rank covers the whole university, and the page says so.

**Medical colleges.** Websites for NIRF-ranked medical and dental colleges were looked up on Wikidata by NIRF's exact name, which matched 20 of 53. The others differ by a word or a city, and the match isn't loosened. Those addresses were used only to look for NIRF submissions. Three sites published one: AIIMS Raipur, Dr. D. Y. Patil Vidyapeeth (Medical and Dental) and UCMS Delhi. Their outcomes and faculty are read the same way as for law, and their websites are shown as confirmed, because each site publishes the institute's own submission. Other Wikidata addresses aren't shown. The share of medical faculty with a PhD isn't shown, because MD or MS, not a PhD, is the usual qualification.

**Alumni samples.** `python -m ingest.exam_alumni` counts people on Wikidata who list an institute as where they studied, as for JEE: exact name matches only, aggregate counts only, and no sample under 30 people shown. Medical colleges are matched at college level only. A university's item, such as Banaras Hindu University, would count graduates of every faculty, so it isn't used for one of its colleges. GATE institutes reuse the JEE counts where their name exactly matches a JoSAA institute. This is a small public sample of notable people. It isn't the alumni network.

**Not found yet:** law fees for the other 18 NLUs. NLU Jodhpur's brochure and its programme page disagree, so neither is shown. NIRF Law submissions for 14 NLUs, whose sites didn't show one or build their pages with scripts.
## Fee sprint, batch 1 (21 Nov 2026)
Added from official 2026-27 documents, read on screen or as text, awaiting independent review: NIT Tiruchirappalli (pilot, previously missing), NIT Karnataka Surathkal (pilot), NIT Uttarakhand (complete yearly cost, including hostel and mess). Each row reconciles to the document's own semester or course totals.

To load them on the machine that holds `data/raw`: `python -m ingest.fetch_fee_documents`, then `python -m ingest.import_records fees ../data/import/fees_official.csv`, then again with `--commit`.

**Found but not entered yet**
| Institute | Why | Document |
|---|---|---|
| IIT Kanpur | PDFs are scanned images; needs reading by eye | DoSA: Fee Structure for New UG 2026-27 (1st sem) and Cumulative Fee Structure for Loan 2026-27 |
| NIT Delhi | Redirects to old.nitdelhi.ac.in, not reachable from the sandbox | nitdelhi.ac.in/wp-content/uploads/2026/02/Fee-structure-B-Tech.pdf |
| NIT Sikkim | Text extraction scrambles the fee labels and the first-semester total doesn't reconcile | nitsikkim.ac.in, B.Tech Fee structure for Academic Year 2026-27 |
| MNNIT Allahabad, VNIT Nagpur | No official 2026-27 document found by search; aggregator figures only, which aren't used | Institute websites |

Batch 2 (29 Nov 2026): NIT Durgapur, from its scanned 2 March 2026 office order, read by eye; both semester totals reconcile.

Next targets by seats and demand: MNNIT Allahabad, VNIT Nagpur, NIT Silchar, NIT Patna, NIT Jalandhar, IIT Kharagpur, IIT (BHU), IIT (ISM), IIEST Shibpur.

## Talk to seniors (official alumni and student channels)

`data/registry/college_connect.yaml` lists, per institute, only channels the institute runs or recognises: its
alumni office, its alumni association, a student–alumni cell under the dean, or an open house for applicants.
Each entry has the page that shows it exists and the date it was read. `python -m ingest.college_connect`
writes `backend/app/data/college_connect.json`, which is committed and served with each college. Threshold
doesn't host contact between people. Institutes not yet looked up say so and point to their own website.
Coverage on 29 Nov 2026: alumni or student channels for 22 institutes (14 IITs, 8 NITs). Every JoSAA institute (138) also links to its JoSAA profile, which names its admissions contact. We link rather than copy it: it names an official, often with a personal phone number, and JoSAA keeps it current.

## Institute websites (JoSAA institutes)

A JoSAA institute's website comes, in order, from `institutions.yaml` (pilot institutes), from JoSAA's own
Participating Institutes table (`josaa_institute_websites.yaml`, read 29 Nov 2026), or from the site that published
the institute's accepted NIRF submission. JoSAA's table filled 69 of the 70 that had none. HNB Garhwal University
isn't in JoSAA's 2026 table and still has no website on record. Addresses are kept as JoSAA prints them; for
NIELIT Ropar and Kohima that is NIELIT's main site rather than a centre page.
