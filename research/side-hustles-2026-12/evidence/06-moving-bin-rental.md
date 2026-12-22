# 6. Reusable moving-bin rental: all evidence

Source findings: `data/craigslist/findings.json` (idea CR-01). Every quote below is copied from a saved capture (the screenshot and capture files named below are not in the public repository, see REPORT.md); "quote found" means my script found it there, and the live column says whether the page (or connector search) was fetched again afterwards.

### E1. revenue
- Quote: - 20 Moving Bins: $87 (+$19/extra week)
- Shows: Competitor price for a 20-bin, 2-week package: $87 delivered and picked up, +$19 per extra week (about $4.35 per bin per 2 weeks). Ad first posted 2026-12-19.
- Link: https://www.craigslist.org/view/d/vancouver-moving-bin-rentals-free/3APp65rRb22JDg2Qihn43v (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [23-ad-moving-bin-rentals.txt](captures/06-moving-bin-rental/23-ad-moving-bin-rentals.txt)

### E2. revenue
- Quote: - 100 Moving Bins: $299 (+$75/extra week)
- Shows: Same operator, 100 bins for 2 weeks $299 (about $2.99 per bin), +$75 per extra week: price per bin falls about 31% from the 20-bin tier, so volume customers are cheaper per bin.
- Link: https://www.craigslist.org/view/d/vancouver-moving-bin-rentals-free/3APp65rRb22JDg2Qihn43v (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [23-ad-moving-bin-rentals.txt](captures/06-moving-bin-rental/23-ad-moving-bin-rentals.txt)

### E3. demand
- Quote: - 75 Moving Bins (Most Popular): $239 (+$59/extra week)
- Shows: Package-mix signal (competitor's own claim): the 75-bin package is labelled "Most Popular", $239 for 2 weeks (about $3.19 per bin), +$59 per extra week. Used as the central price in the revenue model.
- Link: https://www.craigslist.org/view/d/vancouver-moving-bin-rentals-free/3APp65rRb22JDg2Qihn43v (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [23-ad-moving-bin-rentals.txt](captures/06-moving-bin-rental/23-ad-moving-bin-rentals.txt)

### E4. revenue
- Quote: - Tote Dollies: $10
- Shows: Add-on revenue line: a tote dolly rents for $10 (extra bins $5 each, packing paper $19, mattress bags $24 on the same page).
- Link: https://www.craigslist.org/view/d/vancouver-moving-bin-rentals-free/3APp65rRb22JDg2Qihn43v (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [23-ad-moving-bin-rentals.txt](captures/06-moving-bin-rental/23-ad-moving-bin-rentals.txt)

### E5. other
- Quote: A refundable $2/bin deposit applies and is returned once the bins are picked up.
- Shows: Deposit mechanics: $2 per bin, refunded on pickup, so a 100-bin job holds $200 against loss (low relative to a ~$7-15 bin).
- Link: https://www.craigslist.org/view/d/vancouver-moving-bin-rentals-free/3APp65rRb22JDg2Qihn43v (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [23-ad-moving-bin-rentals.txt](captures/06-moving-bin-rental/23-ad-moving-bin-rentals.txt)

### E6. competition
- Quote: Free delivery and pickup across Vancouver, Burnaby, Surrey, Richmond, Coquitlam, North Vancouver, West Vancouver, New Westminster, Langley, Delta, Maple Ridge, Port Coquitlam, Port Moody, White Rock, and Pitt Meadows.
- Shows: Service area and free delivery: 15 municipalities covered by one operator; the page adds a $49 extended-area fee for Squamish, Abbotsford, Chilliwack and Cultus Lake.
- Link: https://www.craigslist.org/view/d/vancouver-moving-bin-rentals-free/3APp65rRb22JDg2Qihn43v (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [23-ad-moving-bin-rentals.txt](captures/06-moving-bin-rental/23-ad-moving-bin-rentals.txt)

### E7. revenue
- Quote: UNBEATABLE STARTER PACK: 20 Bins (2-Week Rental) ➔ ONLY $90!
- Shows: Second operator, same week: 20 bins for 2 weeks $90 (about $4.50 per bin). Page also lists 30 bins + dolly $165, 40 + dolly $210, 50 + 2 dollies $280. Ad posted 2026-12-16 and titled "Cheapest in Vancouver", i.e. price-led competition.
- Link: https://www.craigslist.org/view/d/vancouver-eco-plastic-moving-box-rental/qc3RMMbDQFzvRdHQqqZKXX (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [22-ad-eco-moving-box-rental.txt](captures/06-moving-bin-rental/22-ad-eco-moving-box-rental.txt)

### E8. revenue
- Quote: Need more time? Easy weekly extensions are available for just $30/week.
- Shows: Extension pricing: $30 per week on top of a package.
- Link: https://www.craigslist.org/view/d/vancouver-eco-plastic-moving-box-rental/qc3RMMbDQFzvRdHQqqZKXX (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [22-ad-eco-moving-box-rental.txt](captures/06-moving-bin-rental/22-ad-eco-moving-box-rental.txt)

### E9. demand
- Quote: The 1st and 15th of the month book up incredibly fast. Secure your $90 package before the calendar fills up!
- Shows: Demand signal, but it is the competitor's own marketing claim: demand is concentrated around the 1st and 15th of the month (peak-date capacity matters; independent proof not found).
- Link: https://www.craigslist.org/view/d/vancouver-eco-plastic-moving-box-rental/qc3RMMbDQFzvRdHQqqZKXX (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [22-ad-eco-moving-box-rental.txt](captures/06-moving-bin-rental/22-ad-eco-moving-box-rental.txt)

### E10. revenue
- Quote: 16 Boxes - Rental From ($99)
- Shows: Third operator, posted 2026-12-13: 16 boxes from $99 with free delivery and pickup in Vancouver (about $6.19 per box; rental period not stated).
- Link: https://www.craigslist.org/view/d/vancouver-need-moving-boxes-easy-to-use/ccni17iNwvZNHtPPcBiWKg (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [33-ad-need-moving-boxes.txt](captures/06-moving-bin-rental/33-ad-need-moving-boxes.txt)

### E11. competition
- Quote: Moving Bin Rentals - Free Delivery & Pickup Across Greater Vancouver
- Shows: In one 164-ad labor/hauling/moving list captured 2026-12-22, four titles are bin/box rentals (list positions 60, 115, 116, 140): three operators plus a junk-pickup-and-bin-rental ad. See analysis/signal-counts.txt. Shows an active, already-competitive niche.
- Link: https://www.craigslist.org/search/area/vancouver?cat=lbs (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [11-lbs.txt](captures/06-moving-bin-rental/11-lbs.txt)

### E12. cost
- Quote: Heavy-Duty Industrial Buckhorn Stack & Nest Plastic Tote - $15 EACH
- Shows: Cost anchor for used commercial totes: $15 each (31.5" x 18.25" x 12", no lids mentioned). Ad first posted 2026-10-29, renewed 2026-11-30.
- Link: https://www.craigslist.org/view/d/burnaby-buckhorn-heavy-duty-stack-nest/ngYyVsiHYUTyhtPpWVT2rA (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [51-ad-buckhorn-totes-15.txt](captures/06-moving-bin-rental/51-ad-buckhorn-totes-15.txt)

### E13. cost
- Quote: -2 large heavy duty bins
- Shows: Cost anchor for used consumer bins: the ad lists 2 large + 3 medium + 4 medium + 2 milk crates (11 pieces) and the same capture shows PRICE: $80, i.e. about $7.27 per piece. Posted 2026-12-19.
- Link: https://www.craigslist.org/view/d/delta-moving-storage-bins/w7qWFTo42TS8cBbfaSe8yv (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [25-ad-moving-storage-bins-80.txt](captures/06-moving-bin-rental/25-ad-moving-storage-bins-80.txt)

### E14. cost
- Quote: 4x8 heavy duty utility trailer..commercial duty
- Shows: Delivery-vehicle cost anchor: used 4x8 utility trailer, the same capture shows PRICE: $850; first posted 2026-10-01 and renewed 2026-12-19 (82 days listed).
- Link: https://www.craigslist.org/view/d/surrey-south-4x8-heavy-duty-utility/1EKyU11V2Q92hzUa8q11Ly (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
- Saved text capture: [32-ad-trailer-4x8-850.txt](captures/06-moving-bin-rental/32-ad-trailer-4x8-850.txt)

### E15. other
- Quote: posted: <time class="date timeago" datetime="2026-10-01T12:16:22-0700">2026-10-01 12:16</time>
- Shows: Listing age: first posted 2026-10-01 12:16 (82 days before the 2026-12-22 capture).
- Link: https://www.craigslist.org/view/d/surrey-south-4x8-heavy-duty-utility/1EKyU11V2Q92hzUa8q11Ly (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches

### E16. other
- Quote: updated: <time class="date timeago" datetime="2026-12-19T11:08:40-0700">2026-12-19 11:08</time>
- Shows: Seller renewed the ad on 2026-12-19 11:08, so a $850 used 4x8 utility trailer was still unsold; renewal is a "still wants to sell" signal, not proof of non-sale.
- Link: https://www.craigslist.org/view/d/surrey-south-4x8-heavy-duty-utility/1EKyU11V2Q92hzUa8q11Ly (captured 2026-12-22, curl)
- Checked: quote found in the saved capture; re-fetched live: still matches
