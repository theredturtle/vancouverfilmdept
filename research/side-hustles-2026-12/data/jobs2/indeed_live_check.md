# Indeed live re-check, 2026-12-22

Done by me through the Indeed connector (`search_jobs`, `get_job_details`), not by the helper and not by scraping. Searches were spaced at least 5 seconds apart. Job IDs (`JOBSEARCH_n`) are per-session counters, so they differ from the helper's; listings are matched on title + company + city + posted date, and posting text is matched on the exact quote (whitespace, dash and apostrophe-insensitive).

Earlier today (about 04:40 to 05:00 UTC) the connector's account-wide rate limit rejected every call I made ("Try again in N seconds"). When I retried at about 21:30 UTC it had cleared, and the whole check below ran without a rejection.

## Result

- JB-01 rental prep and turnaround crew (idea 4 in the report): 15 of 15 evidence items confirmed live
- JB-02 IP-camera, cabling and boardroom-AV installs (idea 7): 12 of 14 evidence items confirmed live
- JB-03 mobile wash-and-prep for rental fleets (below the top ten): 13 of 13 evidence items confirmed live
- JB-04 exterior cleaning route (below the top ten): 12 of 12 evidence items confirmed live
- Total: 52 of 54 confirmed live. Not confirmed: Phantom Security (Surrey, 2026-10-16) and WOW Electrical (Richmond, 2026-04-08), both in JB-02. They did not come back in six searches (one of them naming the company) and may have closed; the helper's saved copy of each still contains the quoted text.

## Searches run (all country CA)

- "rental delivery driver warehouse", Vancouver, BC
- "equipment rental", Surrey, BC
- "security camera installer", Vancouver, BC
- "camera technician low voltage cabling", Vancouver, BC
- "security systems technician access control cameras", Surrey, BC
- "Security Systems Technician 3+ years experience Phantom Security", Surrey, BC (no results)
- "security systems technician", Surrey, BC
- "low-voltage installer access control cameras", Richmond, BC
- "auto detailer", Vancouver, BC
- "fleet vehicle washer", Surrey, BC
- "pressure washing exterior cleaning", Vancouver, BC
- "gutter cleaner window cleaner", Vancouver, BC

Full postings were re-read with `get_job_details` for: Luma Sphere (earlier today), Cooper Equipment Rentals, Red Rentals, Baudcom, NDS Integration, Secure Defence, Enterprise Mobility (Richmond), Platinum Motorcars, DYR Autocare, HydroJet Pressure Cleaning, Out of Reach Window Cleaning and Apex Shine.

## Other postings that appeared in the re-runs (not cited by the helper, not used as evidence)

- Security Systems Technician | RO Tech Solutions | Lower Mainland, BC | 2026-12-17
- Security Systems/ Extra-Low Voltage Technician | Sandhu Security Solutions LTD | Lower Mainland, BC | 2026-11-23
- Access Control/Security Technician | Goldbeck Recruiting | Aldergrove, BC | 2026-11-30

## Per-item results

Status key: LIVE_OK_CONNECTOR = the listing came back in a live search with the same title, company, city and posted date; DETAIL_OK_CONNECTOR = the quote is present in the live full posting; NOT_REFOUND_CONNECTOR = the listing did not come back.

### JB-01

- JB-01:1 DETAIL_OK_CONNECTOR: "Pull, prep and pack lighting fixtures, cable, truss and accessories for upcoming shows"
- JB-01:2 DETAIL_OK_CONNECTOR: "Receive orders back from shows and rentals, and check them in against what went out"
- JB-01:3 DETAIL_OK_CONNECTOR: "Keep our rental system up to date: check-outs, returns, inventory counts and damage notes"
- JB-01:4 DETAIL_OK_CONNECTOR: "Part-time, 20 hours/week, Monday to Friday, roughly 9:30am to 1:30pm, plus additional on-call w..."
- JB-01:5 DETAIL_OK_CONNECTOR: "Pay: $22.00-$28.00 per hour"
- JB-01:6 DETAIL_OK_CONNECTOR: "Expected hours: 16.0 – 24.0 per week"
- JB-01:7 DETAIL_OK_CONNECTOR: "Inspect equipment as it is returned to the yard, identify and report visible damage or maintena..." (live text: detail_cooper_258.txt)
- JB-01:8 DETAIL_OK_CONNECTOR: "Wash, dry, and detail rental equipment using pressure washers, vacuums, and appropriate cleanin..." (live text: detail_cooper_258.txt)
- JB-01:9 DETAIL_OK_CONNECTOR: "$21.00 - $24.00 per hour" (live text: detail_cooper_258.txt)
- JB-01:10 DETAIL_OK_CONNECTOR: "Inspecting inventory, including equipment returning from site, for damage and faults." (live text: detail_red_253.txt)
- JB-01:11 DETAIL_OK_CONNECTOR: "Pay: $19.00-$24.00 per hour" (live text: detail_red_253.txt)
- JB-01:12 LIVE_OK_CONNECTOR: Luma Sphere Lighting Design & Management, Burnaby, BC, posted November 23, 2026: "Warehouse & Operations Assistant"
- JB-01:13 LIVE_OK_CONNECTOR: Cooper Equipment Rentals, Surrey, BC, posted November 26, 2026: "Yard Coordinator"
- JB-01:14 LIVE_OK_CONNECTOR: Red Rentals, Surrey, BC, posted November 27, 2026: "Warehouse Associate/Class 5 Delivery Driver - Dayshift M-F"
- JB-01:15 LIVE_OK_CONNECTOR: Confidential, Burnaby, BC, posted November 16, 2026: "Senior Equipment Rental Specialist/Dispatcher"

### JB-02

- JB-02:1 LIVE_OK_CONNECTOR: Secure Defence Corporation, Richmond, BC, posted December 08, 2026: "Camera Equipment Service and Installation Technician"
- JB-02:2 NOT_REFOUND_CONNECTOR: Phantom Security, Surrey, BC, posted October 16, 2026: "Security Systems Technician (3+ years experience)"
- JB-02:3 LIVE_OK_CONNECTOR: CBA Electrical & Security Systems Ltd., Vancouver, BC, posted September 29, 2026: "Security Installation & Service Technician"
- JB-02:4 LIVE_OK_CONNECTOR: Canadian Network Installations, Vancouver, BC, posted December 15, 2026: "Telecom & Security Technician - TELUS Telecom Installer Team"
- JB-02:5 LIVE_OK_CONNECTOR: NDS Integration, Surrey, BC, posted December 02, 2026: "Senior Low Voltage Technician (Security & Structured Cabling) – NDS Integration (Surrey, BC)"
- JB-02:6 NOT_REFOUND_CONNECTOR: WOW Electrical Corporation, Richmond, BC, posted April 08, 2026: "Low-Voltage Installer / Technician (Access Control and Cameras)"
- JB-02:7 DETAIL_OK_CONNECTOR: "Baudcom is a Lower Mainland low-voltage contractor. We do structured cabling, data racks, secur..." (live text: detail_baudcom_269.txt)
- JB-02:8 DETAIL_OK_CONNECTOR: "As we bring more cabling and security work in-house, you'll set the standard for how it's done ..." (live text: detail_nds_268.txt)
- JB-02:9 DETAIL_OK_CONNECTOR: "Pay: $22.00-$26.00 per hour" (live text: detail_securedefence_267.txt)
- JB-02:10 DETAIL_OK_CONNECTOR: "Pay: $20.00-$30.00 per hour" (live text: detail_baudcom_269.txt)
- JB-02:11 DETAIL_OK_CONNECTOR: "Pay: $34.00-$42.00 per hour" (live text: detail_nds_268.txt)
- JB-02:12 DETAIL_OK_CONNECTOR: "Your own hand tools, plus the ability to work at heights and lift 50 lb" (live text: detail_baudcom_269.txt)
- JB-02:13 DETAIL_OK_CONNECTOR: "BC security worker licence (CCTV or alarm installer), or able to get one" (live text: detail_nds_268.txt)
- JB-02:14 LIVE_OK_CONNECTOR: Secure Defence Corporation, Richmond, BC, posted December 08, 2026: "Camera Equipment Service and Installation Technician"

### JB-03

- JB-03:1 DETAIL_OK_CONNECTOR: "You will be responsible for washing, cleaning, sanitizing, inspecting, and preparing a variety ..." (live text: detail_enterprise_296.txt)
- JB-03:2 DETAIL_OK_CONNECTOR: "This position pays $20.00 / hour" (live text: detail_enterprise_296.txt)
- JB-03:3 DETAIL_OK_CONNECTOR: "Transport vehicles to and from mechanic and detailing shops" (live text: detail_platinum_294.txt)
- JB-03:4 DETAIL_OK_CONNECTOR: "Pay: $19.00-$22.00 per hour" (live text: detail_platinum_294.txt)
- JB-03:5 DETAIL_OK_CONNECTOR: "Wash and clean fleet vehicles, including exterior surfaces and accessible areas, using appropri..." (live text: detail_dyr_299.txt)
- JB-03:6 DETAIL_OK_CONNECTOR: "Pay: $20.00 per hour" (live text: detail_dyr_299.txt)
- JB-03:7 DETAIL_OK_CONNECTOR: "Expected hours: 8.0 per week" (live text: detail_dyr_299.txt)
- JB-03:8 DETAIL_OK_CONNECTOR: "Reliable transportation to designated job sites." (live text: detail_dyr_299.txt)
- JB-03:9 LIVE_OK_CONNECTOR: Enterprise Mobility, Richmond, BC, posted December 09, 2026: "Automotive Detailer - Car Washer - Richmond"
- JB-03:10 LIVE_OK_CONNECTOR: Platinum Motorcars, Surrey, BC, posted December 17, 2026: "Auto Detailer / Lot Attendant"
- JB-03:11 LIVE_OK_CONNECTOR: VK Auto Detailing, Richmond, BC, posted December 02, 2026: "Car Automotive Detailer"
- JB-03:12 LIVE_OK_CONNECTOR: ace car spa, Vancouver, BC, posted November 26, 2026: "Auto Detailer"
- JB-03:13 LIVE_OK_CONNECTOR: LS AUTO LAB, North Vancouver, BC, posted December 12, 2026: "Car Detailer"

### JB-04

- JB-04:1 LIVE_OK_CONNECTOR: HydroJet Pressure Cleaning, Richmond, BC, posted November 23, 2026: "Exterior Cleaning Technician / Pressure Washer"
- JB-04:2 LIVE_OK_CONNECTOR: Champion Window and Pressure Cleaning, Burnaby, BC, posted December 07, 2026: "Rope Access Technician"
- JB-04:3 LIVE_OK_CONNECTOR: Out of Reach Window Cleaning Inc., North Vancouver, BC, posted December 15, 2026: "Rope Access Technician – Exterior Maintenance (2027 Season)"
- JB-04:4 LIVE_OK_CONNECTOR: Apex Shine, Vancouver, BC, posted December 06, 2026: "Gutter Cleaner/ Window Cleaner technation"
- JB-04:5 DETAIL_OK_CONNECTOR: "*HydroJet Pressure Cleaning* is a professional exterior cleaning company based in Richmond, BC,..." (live text: detail_hydrojet_304.txt)
- JB-04:6 DETAIL_OK_CONNECTOR: "Pressure washing driveways, sidewalks, patios, and building exteriors." (live text: detail_hydrojet_304.txt)
- JB-04:7 DETAIL_OK_CONNECTOR: "Pay: $20.00-$32.00 per hour" (live text: detail_hydrojet_304.txt)
- JB-04:8 DETAIL_OK_CONNECTOR: "Pay: $18.25-$35.05 per hour" (live text: detail_apex_311.txt)
- JB-04:9 DETAIL_OK_CONNECTOR: "Own reliable vehicle and valid driver's licence." (live text: detail_apex_311.txt)
- JB-04:10 DETAIL_OK_CONNECTOR: "Pay: $30.00-$38.00 per hour" (live text: detail_outofreach_306.txt)
- JB-04:11 DETAIL_OK_CONNECTOR: "work that is expected to begin *mid to late March 2027*, depending on weather and project sched..." (live text: detail_outofreach_306.txt)
- JB-04:12 DETAIL_OK_CONNECTOR: "Rope access certification (*IRATA or SPRAT*)" (live text: detail_outofreach_306.txt)
