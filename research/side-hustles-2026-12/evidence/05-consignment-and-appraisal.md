# 5. Commission consignment and appraisal for closing businesses and estates: all evidence

Source findings: `data/craigslist/findings.json` (idea CR-02). Every quote below is copied from a saved capture (the screenshot and capture files named below are not in the public repository, see REPORT.md); "quote found" means my script found it there, and the live column says whether the page (or connector search) was fetched again afterwards.

### E1. demand
- Quote: Looking to sell or trade late mother's collection of antiques and collectibles consists of smalls, porcelain, Italian blue glassware and costume jewelry, Ukrainian decorated porcelain, etc etc all of it is pretty much vintage
- Shows: Demand for a "value it and take it off my hands" service: a seller asks for an appraiser/buyer. Posted 2026-07-14 and still renewed on 2026-12-21 (161 days). Caveat: it is a private antiques collection, not business equipment.
- Link: https://www.craigslist.org/view/d/port-coquitlam-central-looking-for/qyzE5Z5NJoTt83EAKaNng9 (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [26-ad-wanted-appraiser-buyer.txt](captures/05-consignment-and-appraisal/26-ad-wanted-appraiser-buyer.txt)

### E2. competition
- Quote: You park it here for free and we get to work selling it for you.
- Shows: Competitor offering zero-fee consignment for commercial trucks/equipment (page also says "No hidden fees", "No advertising fee", "No storage fee"), so the going commission is unknown and may be low. Posted 2026-11-24, renewed 2026-12-17.
- Link: https://www.craigslist.org/view/d/abbotsford-need-help-selling-your/5TXQ136FG3dxXtRKpUMhYR (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [47-ad-need-help-selling-commercial-equipment.txt](captures/05-consignment-and-appraisal/47-ad-need-help-selling-commercial-equipment.txt)

### E3. competition
- Quote: Officewise Recycling Corp has been helping companies do this for over 30 years.
- Shows: Established dealer that targets companies closing down or going virtual (recycling/repurposing model), so the closure segment is already served at the low-value end. Posted 2026-12-19.
- Link: https://www.craigslist.org/view/d/burnaby-closing-down-or-going-virtual/sLZmuG4pmQzfw83xxzZWLj (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [27-ad-closing-down-or-going-virtual.txt](captures/05-consignment-and-appraisal/27-ad-closing-down-or-going-virtual.txt)

### E4. competition
- Quote: Full-Service Estate Liquidation
- Shows: Estate clear-out competitor (donations, recycling and dump runs; no prices published). The only "liquidation" service ads in the services category: the search returned 2 results (captures/52-bbb-liquidation.txt).
- Link: https://www.craigslist.org/view/d/vancouver-too-much-stuff-hire-us-estate/oBiEGqVbQa8arLXUzDWP5J (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [31-ad-estate-liquidations-clearouts.txt](captures/05-consignment-and-appraisal/31-ad-estate-liquidations-clearouts.txt)

### E5. revenue
- Quote: Sell : $8000
- Shows: Ticket-size anchor: a refurbished La Marzocco Linea 3 Group espresso machine asked at $8,000 in an ad categorised "by owner"; posted 2026-11-06 and renewed 2026-12-21 (46 days listed). High-value equipment can sit for weeks.
- Link: https://www.craigslist.org/view/d/vancouver-la-marzocco-linea-group/x32PQCTZR64YjRSghz5gSQ (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [45-ad-la-marzocco-linea-8000.txt](captures/05-consignment-and-appraisal/45-ad-la-marzocco-linea-8000.txt)

### E6. revenue
- Quote: NUOVA SIMONELLI - AURELIA 2 Group ESPRESSO MACHINE \| $4,000
- Shows: Ticket-size anchor from the business/commercial list: 2-group espresso machine $4,000 (the list has 8 espresso machines priced $2,000-$8,000 and 52 commercial-kitchen/espresso equipment matches, 15 priced $2,000+; approximate keyword count, see analysis/signal-counts.txt).
- Link: https://www.craigslist.org/search/area/vancouver?cat=bfa (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [07-bfa.txt](captures/05-consignment-and-appraisal/07-bfa.txt)

### E7. revenue
- Quote: Morgana AutoCreaser Pro 33 \| $8,000
- Shows: Ticket-size anchor outside food service: print-finishing machine asked $8,000 (a Morgana folder $12,500 and a paper cutter $12,497 are in the same list), so closing print shops also generate high-value lots.
- Link: https://www.craigslist.org/search/area/vancouver?cat=bfa (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [07-bfa.txt](captures/05-consignment-and-appraisal/07-bfa.txt)

### E8. other
- Quote: posted: <time class="date timeago" datetime="2026-07-14T19:19:08-0700">2026-07-14 19:19</time>
- Shows: Listing age: first posted 2026-07-14 19:19 (161 days before the 2026-12-22 capture).
- Link: https://www.craigslist.org/view/d/port-coquitlam-central-looking-for/qyzE5Z5NJoTt83EAKaNng9 (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches

### E9. other
- Quote: updated: <time class="date timeago" datetime="2026-12-21T05:22:05-0700">2026-12-21 05:22</time>
- Shows: Poster renewed the wanted ad on 2026-12-21 05:22, i.e. the "appraiser/buyer" search was still unanswered after five months.
- Link: https://www.craigslist.org/view/d/port-coquitlam-central-looking-for/qyzE5Z5NJoTt83EAKaNng9 (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches

### E10. other
- Quote: posted: <time class="date timeago" datetime="2026-11-06T14:01:10-0700">2026-11-06 14:01</time>
- Shows: Listing age: first posted 2026-11-06 14:01 (46 days before the 2026-12-22 capture).
- Link: https://www.craigslist.org/view/d/vancouver-la-marzocco-linea-group/x32PQCTZR64YjRSghz5gSQ (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches

### E11. other
- Quote: updated: <time class="date timeago" datetime="2026-12-21T10:34:31-0700">2026-12-21 10:34</time>
- Shows: Renewed 2026-12-21 10:34: an $8,000 refurbished espresso machine was still listed after 6+ weeks.
- Link: https://www.craigslist.org/view/d/vancouver-la-marzocco-linea-group/x32PQCTZR64YjRSghz5gSQ (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
