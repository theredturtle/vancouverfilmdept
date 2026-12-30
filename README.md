# Vancouver Film Dept

A static, progressively enhanced directory and production-planning resource for Vancouver and the Lower Mainland. The generated HTML at the repository root is ready for the existing GitHub Pages deployment. No framework, package installation or server is required in production.

## Local development

Requires Python 3.10+ and Node.js for the JavaScript syntax check.

```sh
python3 scripts/build.py
python3 scripts/serve.py --port 3000
```

Open http://localhost:3000. After editing the generator or supplier data, rebuild and reload. The dev script also accepts `PORT` and `--host`.

```sh
python3 -m unittest discover -s tests -v
node --check assets/site.js
```

## Files to edit

- `data/suppliers.json`: one record per supplier, with multiple categories where relevant.
- `scripts/build.py`: page templates, guide text, navigation, metadata and sitemap generation.
- `assets/site.css` and `assets/site.js`: presentation and progressive interactions.
- Generated `index.html` files, `sitemap.xml` and `robots.txt`: commit after rebuilding. Do not edit generated HTML directly.

All 46 original directory entries are represented by 43 unique supplier records. The initial records retain the previous directory descriptions. No current inventory, ownership, delivery, address or availability claims have been added without verification. `verified_on` is null until an editor actually checks the listing. Add appropriate source details before displaying a reviewed date. The directory and landing pages use alphabetical order. Production companies and location supplies have separate categories from production services.

## Delivery of enquiries

GitHub Pages cannot accept form submissions. The brief builder validates the details in the browser, displays a reviewable email, and offers **Open email draft** and **Copy brief**. It never claims a message was delivered, forwards it to suppliers, or persists personal form details. Long drafts use the copy fallback because mail clients have URL-length limits. Without JavaScript, a direct email and a checklist remain available; the form stays hidden to avoid a GET submission of personal details.

To add server-side submission later, first configure an owned endpoint and inbox, delivery/error handling, spam protection and a privacy update. Replace the email draft flow only after delivery is verified. Do not use a made-up action URL or claim a response SLA before the owner confirms it.

## Directory behavior

Search supports multiple words, normalizes case and accents, and combines with category and saved-only filters. Filters are reflected in the URL. When a camera model has no direct listing match, recognized model searches show camera suppliers to contact, explicitly stating that model stock is not verified. The full listings are present in the initial HTML even with JavaScript disabled.

Shortlists store supplier IDs in local storage. Share links include IDs, category and search filters; they never include project briefs or contact details. Storage or clipboard restrictions degrade to in-memory selection and manually copyable text.

## Analytics

The existing property `G-DBSM2V8XBX` loads only on `vancouverfilmdept.com` and `www.vancouverfilmdept.com`, not previews. Custom events are:

| Event | Meaning |
| --- | --- |
| `directory_search` | Search submitted, with result count and category; no raw query parameter. |
| `supplier_website_opened` | External supplier website clicked, identified by supplier ID. |
| `shortlist_changed` | A save toggle, with supplier count. |
| `guide_opened` | A guide card clicked, with guide ID. |
| `brief_prepared` | Valid brief reviewed, with the selected service. |
| `email_draft_opened` | Visitor clicked to open the email application. |
| `brief_copied` | Visitor copied the prepared text. |

These are intent signals, not confirmed leads, sent email or bookings. Page URLs can contain directory search terms; the privacy text makes this distinction. Measure qualified enquiries and bookings separately from the inbox or an owned CRM. Configure key events in GA only after confirming the reporting definition.

## Deployment and editorial follow-up

This change targets the existing `theredturtle/vancouverfilmdept` GitHub Pages workflow and custom domain. It does not register a new hosted Site or change DNS. Merge/publish only after the owner reviews the refresh. A draft branch is not the live website.

- Confirm the public editor identity and any business affiliations for About.
- Independently verify supplier contacts, current scope, branch-specific links and equipment; then update records with sources and accurate review dates.
- Add business case studies or commercial offerings only with accurate scope and permission.
- Confirm newsletter cadence before making a frequency promise.
- Keep policy, permit and labour information linked to the responsible official sources.

The editorial edition date applies to the refreshed site content, not supplier verification. SEO includes dedicated routes, canonical tags, social metadata with a PNG card, a sitemap and a custom 404. Legacy `#hub-view`, `#wiki-view` and `#news-view` bookmarks redirect to the relevant new pages when JavaScript is available.
