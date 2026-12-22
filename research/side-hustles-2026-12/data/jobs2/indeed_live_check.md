# Indeed live re-check (connector re-run 2026-12-22, by me, not the scout)
Method: re-ran the scout's searches through mcp__Indeed__search_jobs, >=6 s apart, and matched title + company + location + posted date.
(JOBSEARCH_n ids are per-session counters, so they differ from the scout's; matching is on title/company/date.)

## S1 search="rental delivery driver warehouse" location="Vancouver, BC" CA
- MATCH Warehouse & Operations Assistant | Luma Sphere Lighting Design & Management | Burnaby, BC | Nov 23, 2026 | Part-time   (new id JOBSEARCH_252)
- MATCH Warehouse Associate/Class 5 Delivery Driver - Dayshift M-F | Red Rentals | Surrey, BC | Nov 27, 2026 | Permanent   (new id JOBSEARCH_253)

## S2 search="equipment rental" location="Surrey, BC" CA
- MATCH Senior Equipment Rental Specialist/Dispatcher | Confidential | Burnaby, BC | Nov 16, 2026 | Permanent   (new id JOBSEARCH_255)
- MATCH Yard Coordinator | Cooper Equipment Rentals | Surrey, BC | Nov 26, 2026 | Full-time   (new id JOBSEARCH_258)

## D1 get_job_details JOBSEARCH_252 (Luma Sphere, new id)
- All 6 cited quotes for Luma Sphere present verbatim in the live detail text: "Pull, prep and pack lighting fixtures, cable, truss and accessories for upcoming shows"; "Receive orders back from shows and rentals, and check them in against what went out"; "Keep our rental system up to date: check-outs, returns, inventory counts and damage notes"; "Part-time, 20 hours/week, Monday to Friday, roughly 9:30am to 1:30pm, plus additional on-call work as shows require"; "Pay: $22.00-$28.00 per hour"; "Expected hours: 16.0 – 24.0 per week".
- (rate limit hit on D2 get_job_details JOBSEARCH_258: 'Try again in 44 seconds'; waited and retried, pacing >=12 s from here)
- (3 more rate-limit rejections despite 30-80 s waits; backing off ~4 min without calls)
- (retry at ~04:46 UTC also rate-limited, 'Try again in 38 seconds'; limit appears shared account-wide)
- (final attempts 04:58:01 and 04:59:01 UTC, each made one second after a minute boundary: both rejected, 'Try again in 57 seconds'. The quota appears to be used up by another caller within the first seconds of every minute. I stopped here rather than keep retrying. Not re-checked: Cooper and Red Rentals posting details (JB-01 evidence #7-#11) and all JB-02, JB-03 and JB-04 postings.)
