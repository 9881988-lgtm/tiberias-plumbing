# Eydelstein Digital Lab

The existing GitHub Pages site, redesigned on 2026-10-27. No framework or runtime build is required to serve it.

## Content and generated pages

For service-design and translation releases run `SITE_SCOPE=service-design node digital-agency/source/build.mjs` from the repository root. This refreshes the localized landing pages, translated service editions and innovation copy, then applies navigation and reciprocal language links to existing editions without regenerating their approved tariff blocks. `service-studio.css` is the visual layer shared by internal services; `software-fr.mjs` and `service-editions.mjs` contain the additional language editions. PDF files are never build outputs.

- `content.mjs` contains the HE / EN / RU / FR content.
- `studio.mjs` contains the headline and catalogue labels for the homepage; `../studio.css` styles only the four homepages. To rebuild those pages without rewriting separately approved product pages, run `SITE_SCOPE=home node digital-agency/source/build.mjs` from the repository root.
- `build.mjs` creates the four static HTML pages and the local sitemap. Run it with Node.js and the `lucide` package available to Node resolution. Lucide is used at build time only, so there is no runtime icon CDN.
- `../styles.css` and `../script.js` are the shared, directly editable site assets.
- Main Hebrew page: `/digital-agency/`. Other languages: `/digital-agency/en/`, `/digital-agency/ru/`, `/digital-agency/fr/`.
- Old `?lang=` links resolve to the corresponding static page while preserving other query parameters and the fragment.
- Changes to language URLs also require updating the root sitemap.

## Homepage and Galany Hotel interactive presentation

From the repository root, run `SITE_SCOPE=showcase node digital-agency/source/build.mjs` with Lucide available to Node. This builds the four homepages and the hotel presentation, adds its service entry points and updates the agency sitemap without rebuilding approved service offers. Keep the root sitemap in sync. Run `node --test digital-agency/source/{hotel-story,studio}.test.mjs` after changes.

The public film https://youtu.be/4gpCUpiyufE is split at the 24 fps frame boundaries in `hotel-story.mjs`. Keep the seven numbered MP4 files, posters and original Hebrew captions in `../hotel-crm/media/`. The build writes the localized cue summaries in RU, EN and FR; it does not encode video. Chapter links use `#chapter-1` through `#chapter-7`.

If the sculpture changes, run `esbuild source/lab-scene.js --bundle --minify --format=esm --legal-comments=eof --outfile=assets/lab-scene.js` from `digital-agency/` with Three.js 0.180.0 installed. Keep its license and a static WebP fallback in `assets/`.

## Service galleries

From `digital-agency/`, use `node source/editions.mjs galany-crm` for the CRM only, or `node source/editions.mjs` for all internal pages. The normal site build runs this automatically. Only the marked ED fragments are regenerated; commercial and legal copy is maintained in the existing page sources. The Cyprus edition keeps Greek; the call centre changes language at runtime. Contacts and forms share typography but have no gallery.

Edit `source/edition-copy.mjs` for caption sets and model order. The runtime uses `inside.js` and `inside.css`. Build the Three.js r180 module using `esbuild source/service-art.js --bundle --minify --format=esm --legal-comments=eof --outfile=assets/service-art.js`. Each model must have a matching transparent square `assets/editions/<name>.webp` rendered at the initial camera position for browsers with no WebGL or with data saver enabled. Run `node --test source/editions.test.mjs`.

## Galany CRM software pages (5 November 2026)

`software-content.mjs` is the HE/RU/EN copy source. `software.mjs` renders 12 static pages under `software/`, `galany-crm/`, `ai-sales-agent/` and `call-center-software/`. The normal `build.mjs` command also rebuilds them and the local sitemap. These are distinct product intents, not automatically generated keyword/location pages. Canonicals and reciprocal hreflang links use real static URLs.

The cloud CRM is operational; its text assistance and voice module are integrated. Customer telephony is still a pilot, not a live production promise. External channel activation, Booking/Airbnb and Calendar integrations require supported connections and acceptance testing. Public brand: Galany CRM. Existing application/interface name: Golani CRM. The screenshot is a previously verified test interface with fictional data, not customer data or proof of live platform sync.

Public pricing, calculators and priced downloads have been withdrawn. Implementation and service terms are discussed in an individual proposal.

`software.js` builds a demo/subscription-proposal draft in WhatsApp or email; it does not collect leads in a backend, send messages, accept a contract or activate a subscription. Campaign source fields are allowlisted and are included in a visitor-approved draft. A draft event is not a signup or purchase. No new analytics account, advertising campaign or paid integration is configured.

SEO includes unique titles/descriptions, crawlable visible content, WebPage/CollectionPage, SoftwareApplication, breadcrumbs and visible FAQ data. No fabricated ratings or review counts. This does not guarantee rich results, indexing or rankings. Search Console sitemap submission and URL inspection require authorized access and are separate from publication.

### Contact routing

Calls on the public site use the owner-confirmed CRM number `+972 55 507 1400` (`tel:+972555071400`). This includes displayed phone numbers, copy-number controls, localized call text and Organization/LocalBusiness telephone metadata. WhatsApp remains a distinct, previously verified channel on `+972 53 361 3100` (`wa.me/972533613100`); do not change its destination merely because the call number changes. Registration of the CRM number in WhatsApp has not been verified. Do not place a test call or change provider routing as part of a website contact edit.

## Facts and scope

The portfolio identifies ReceiptIL as the published product, the local-service website as an in-house project, and the AI contact centre as a pilot proposal. It makes no claims about 123 live apps, unnamed client results, awards, or accounting certification. Phone, email, address and hours are retained. Project pricing is quoted privately. The expired DIGITAL100 promotion is removed.

Project briefs are assembled in the browser and passed to a WhatsApp or email link; the visitor still sends the message. There is no form backend, local storage or automatic submission. Existing Google tag configuration is retained; enquiry events contain categories, not project text.

## Artwork

`../assets/hero.webp` was generated with the built-in image generation tool and optimised for the web. It is an editorial brand illustration, not a client product. Final prompt:

> Premium editorial hero background for Structor Digital. Wide landscape. A tangible still life of silver aluminium display slabs and one black smartphone on a soft-white studio floor. Rectilinear architecture, black screens with flat acid-lime asterisks and neutral grid details. Sharp studio light, realistic materials and hard shadows. Objects on the right, clean negative space on the left for website copy. No people, logos, readable text, spheres, gradients or bokeh. Not a client case study.

`mayim-website.webp` is a captured view of the existing public air-conditioner service website. The ReceiptIL interface is the existing product screenshot. `social-preview.jpg` captures the redesigned hero for link previews.

### Upcoming releases illustration (2026-11-01)

`../assets/iphone-duo-ios-27-2.webp` was generated with the built-in image generation tool and optimised from the original PNG. It is an editorial illustration, not an Apple product photograph or proof of app compatibility. The adjacent text explicitly defers compatibility and release timing until testing. The publication notice continues to identify only ReceiptIL as published.

Official platform references, checked on 1 November 2026:

- https://www.apple.com/iphone-duo/ (foldable iPhone Duo and iOS 27)
- https://support.apple.com/en-us/100100 (current iOS 27.2 update)

The Apple overview image was used only as a physical-proportions reference, not copied into the site: https://www.apple.com/v/iphone/home/cl/images/overview/priority-router/hero_iphone_duo__cvgy57jsl44m_large.jpg

Final generation prompt:

> Use case: product-mockup. Asset: editorial illustration for the upcoming releases section of Structor Digital. Use the reference ONLY to preserve the physical proportions of the real foldable iPhone Duo: ONE book-style foldable smartphone, central vertical hinge, two short broad halves making a nearly square inner display, very thin titanium frame, no notch. NOT two separate phones. Create an original premium studio product illustration: the single phone stands open about 155 degrees at a slight three-quarter angle on a soft white/off-white surface, entirely visible, no hands or people. Its broad inner display shows a tasteful illustrative iOS-style home screen with clean translucent widgets, a few colourful familiar-looking app icons, and a fresh soft mint/sky-blue wallpaper, not any of our apps. Beside it at the lower right sits a small refined translucent rounded-square software-version tile with EXACT, perfectly readable black text on two lines: 'iOS' and '27.2'. This software tile should be visually subordinate to the phone and not block it. Landscape composition approximately 3:2, fully framed device filling around 65 percent of the image. Soft directional studio light, believable gentle shadows, beautifully realistic materials, white background matching a minimal black/white/acid-lime agency website. Do not add an Apple logo, company logo, headlines, people, cables, extra phones, decorative spheres, bokeh, watermarks or extra written words. The illustration must clearly look like one foldable book-shaped smartphone with a central hinge, not a laptop or two connected normal iPhones.

## Validation

Before publishing, validate JavaScript syntax, JSON-LD, local assets and links; test desktop and narrow mobile layouts for all four languages, RTL, menu, service accordions, service-to-brief selection, empty-brief validation and generated contact links. Do not send live test enquiries.

## Public company identity (10 November 2026)

The owner confirmed the public company name **Eydelstein Digital Lab**. Galany CRM remains the product name; Golani CRM remains the label in the existing test-interface image. The agency's page URLs, business contacts and existing parent-company reference are unchanged. A typographic E mark is used for the company. The former social-preview screenshot is not used as the agency's sharing image because it contains the old name. Historical artwork prompts above retain their original wording.

## Dental subscription (10 November 2026)

The dental service pages describe the approved package scope. Public pricing and the priced catalogues have been withdrawn.

The service is administrative, not medical advice. Customer telephony remains a pilot requiring acceptance tests; calendar connectivity and patient-data handling require agreement before live use. No guaranteed patients, missed-call elimination, ratings, rankings or AI recommendations are promised. Reviews must be authentic and non-incentivised, without patient-identifying replies. Both sitemaps include the new pages. `dental.test.mjs` validates the approved terms and page/catalogue links.

## Auto workshop subscription (10 November 2026)

The workshop package has its own scope and a dedicated landing page in Hebrew, Russian and English.

The workshop team confirms scope, diagnosis and safety. Customer call handling requires a tested pilot. Priced PDF versions are no longer served.

## Innovation applications

innovation.mjs builds four localized service pages and the home teasers. Consult the linked official Tnufa program page for current requirements. No grant or acceptance is guaranteed.

## Hotel and small-business one-page offers (19 November 2026)

The owner explicitly requested publication of the four previously approved RU/HE A4 PDFs. `../secretary-offers.mjs` keeps the matching service copy, routes and document links. `secretary.mjs` builds `hotel-secretary/`, `hotel-secretary/ru/`, `small-business-secretary/` and `small-business-secretary/ru/`, and renders the catalogue on RU/HE agency and CRM pages. The small-business offer updates the existing generic receptionist entry without adding a duplicate; the hotel receptionist is separate from Booking and hotel consulting. Booking.com/Airbnb integrations require separate agreement.

The four explicitly approved files in `secretary-catalog/` are public. The rest of the website continues to omit public amounts, calculators and older priced PDFs, except for the separately approved hotel consulting documents below. `publication.test.mjs` has an exact file allowlist, and `secretary.test.mjs` covers the routes, catalogue links, scope and sitemaps. The attached PDFs are byte-identical to the approved one-page documents; existing company branding and contacts on the current website are preserved.

## Hotel consulting PDF editions (19 November 2026)

The owner requested publication of the approved four-page hotel consulting proposal in Hebrew, Russian and English. These are separate from the hotel secretary one-page offer. Both hotel consulting pages link to all three editions in the `#presentations` section, and the hero links to that section. The files are `hotel-consulting-he.pdf`, `hotel-consulting-ru.pdf` and `hotel-consulting-en.pdf` under `hotel-consulting/`.

The Hebrew and Russian documents are the original approved files. The English document translates the same scope and preserves the original four-page layout and contacts. The documents contain the base plan price of ILS 20,000 per month excluding VAT and included 24/7 support. This publication request authorizes only those three priced PDFs. No general public pricing, calculators or unrelated old downloads are restored. `hotel-documents.test.mjs` checks the editions, language links and approved file hashes.

## Approved secretary pricing (19 November 2026)
`secretary-pricing.mjs` is the shared catalogue source for dental, automotive and small-business offers: 149 ILS/month phone AI only; 590 ILS/month AI plus website and social promotion/posts. Call usage is agreed, not a fixed minute allocation. Hotel pricing is separate and unchanged.
The reviewed tracked HTML under `dental-secretary/`, `auto-secretary/` and `small-business-secretary/` is canonical for detail-page builds. The corresponding builders copy that approved HTML into their target (including clean temporary builds), rather than regenerate outdated commercial copy. Edit these canonical HTML files when changing detail copy. PDF brochures are separately approved assets and are not regenerated by these builders.

## Dental and workshop download buttons (22 November 2026)

Only the approved 149/590 ILS RU and HE editions are published for dental and workshop services. Each service directory contains its two PDFs; both localized pages link to both files next to pricing. The byte hashes and relative links are checked by `secretary-documents.test.mjs`.

## Hotel consulting for Cyprus

The four Cyprus pages and four downloadable proposals are separate from the original Israel editions. The approved Cyprus base fee is EUR 5,500/month excluding VAT. `hotel-cyprus-copy.mjs` is shared by the web and print templates. To regenerate the approved four-page PDFs, run `node digital-agency/source/hotel-cyprus-pdf.mjs` with playwright-core and Chrome available. The site build preserves the PDFs and adds language links, canonical sitemap URLs and entry points from the existing hotel pages.

## Google Analytics 4

- The shared script selects G-P6VFK6LL54 for Digital Lab and G-NXNGMW4ZWN for Mayim. Consent, cookies and events are separate. The request and poster forms pass the confirmed WEB reference to the local analytics adapter for per-page deduplication. Do not put this reference in GA4. The AI call centre WhatsApp button is a contact click, not an accepted enquiry.
- Run `node --test digital-agency/source/*.test.mjs scripts/test-site-analytics.mjs scripts/test-mayim-consultant.mjs` from the repository root. Cross-site checks require a full checkout or the following additional sparse directories: `ac-cleaning solar-boilers home-services scripts receiptil structo-robotics nocloud-ai offline-budget portfolio-apps neravia-ai-v2 tavora-ai-translator teymia-habit`. Keep the agency form and analytics script versions in sync when changing the confirmation contract.

- `analytics.js` runs only on the public agency directory, with a verified web measurement ID and after analytics opt-in. Visitors can withdraw consent from the footer. The separate existing Ads tag remains unchanged.
- In the GA4 web stream, turn Enhanced Measurement off to avoid duplicate page and file events and automatic form interactions. Leave Google Signals, advertising personalization, user-provided data collection, and optional sharing off. The Analytics destination does not receive Ads draft events.
- The integration measures `page_view` once per page, `file_download` for a click on an in-scope PDF link, and `generate_lead` only after the enquiry API reports a confirmed enquiry. Mark `generate_lead` as a key event in the GA4 property; do not use `form_submit` for this. Invalid attempts and email or WhatsApp drafts are not leads. Direct requests to PDF URLs do not run the page tag.
- URL query strings, fragments, form contents, and enquiry references are not sent. Allowed UTM source, medium, and campaign values are limited to short slugs; use labels, never personal data. Referrers are reduced to their origin. Do not add contact details to URLs, PDF filenames or campaign labels. The lead event contains only the selected product and intent.
- Reporting: use Traffic acquisition for incoming sources, Pages and screens for viewed pages, and Explore with event name `file_download` and File name for PDFs. Use `generate_lead` under Events/Key events for confirmed opted-in enquiries. Check CRM totals separately; behavior before consent, content served outside this directory, and past visits are not measured by this integration.

## AI automation and hotel video

The four editions of `ai-automation/` are generated by `automation.mjs` and `automation-copy.mjs`. Keep the three video IDs, languages and chapter offsets in the latter. The French edition starts in English. The video player loads only on interaction and the linked chapters also work without JavaScript. The homepage feature uses `entry.css`. The business workflows page and hotel walkthrough link back to the feature. Use the standard home build for changes across all three entry points. Refresh the root sitemap for new routes. Run `node --test digital-agency/source/automation.test.mjs` to check the output.
