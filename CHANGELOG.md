# jonathanwallace.ca change log

What changed on the site, when, and why. Newest first. Times are America/Toronto.
Any assistant (Claude, Cursor agents, Grok Bot teammates) should read this before editing the site, and add an entry after every change.

## 2026-12-24: Midland and Penetanguishene living guides

Why: next two evergreen guides from the AEO audit, in Jonathan's own words. Jonathan approved publishing both on December 24, 2026.
- New pages /blog-is-midland-a-good-place-to-live.html and /blog-is-penetanguishene-a-good-place-to-live.html, same format as the Tiny guide, each with matching FAQPage schema. They use the existing community photos.
- Added to the blog index, sitemap, llms.txt, redirects, both community pages and the comparison post.
- Midland vs Penetanguishene: corrected the line that said Penetanguishene has no library or community centre. It has both.
- Language is described as a fact about each town, never as a reason to live there or not.

## 2026-12-24: New thumbnail for the Tiny Township living guide
- Jonathan asked for an estate-style home with a triple car garage, not on the water, made in Artlist, and approved publishing it without a further look.
- New image `assets/img/blog-is-tiny-township-a-good-place-to-live-card.jpg` replaces the Balm Beach photo in the article body, on the blog index card and in the link preview and schema image. The house is generated, not a real listing.

## 2026-12-24: Tiny Township living guide rebuilt in Jonathan's own words

Why: The AEO audit named "Is Tiny Township a good place to live?" as the first evergreen guide to rebuild. Jonathan gave his own take and approved the draft for publishing on December 24, 2026.
- /blog-is-tiny-township-a-good-place-to-live.html rewritten in first person: direct answer up top, 2026 tax table, drive times, winter, a buyer checklist, who it suits, four Q&A with matching FAQPage schema, and Township of Tiny sources.
- Corrected: the page said Jonathan lives in Midland. He lives in Tiny.
- Taxes: compared only with Midland, Penetanguishene, Tay and Wasaga Beach, always named. Do not write "lowest in the region".
- Drive times are Jonathan's, from the south or middle of Tiny: about 35 minutes to the north end of Barrie, about 50 to the south end.
- The client story is kept general on purpose. Do not add the clients' work or home details.
- Same URL. Meta description, blog card text, llms.txt and sitemap lastmod updated.

## 2026-12-24: AEO audit fixes: ranking claim, legal fee figure, related guides

Why: Jonathan asked for the AEO audit findings that could be fixed to be fixed now.
- RateMyAgent ranking claim now names Penetanguishene only, on every page, in structured data, llms.txt and the content/ source files. Jonathan chose this on December 24, 2026, replacing the December 17 decision to keep "#1 in Midland". RateMyAgent's December 19 page lists him third in Midland and first in Penetanguishene.
- New footnote everywhere the claim appears: "*Based on RateMyAgent's Penetanguishene agent ranking, as of December 19, 2026. Rankings update regularly." 14 blog posts that had no asterisk or footnote now have both.
- Do not write "#1 in Midland" on new pages. Standing proof line below updated to match.
- Selling guide for Midland: the legal fee range now matches the cost to sell page (often about $1,000 to $2,000).
- New build post: phone written as 705-433-2525, like the rest of the site.
- Keep reading links added to five evergreen guides, pointing to related guides and answers that had few links.

## 2026-12-24: Website forms: leads reach Make and Follow Up Boss again

Why: Jonathan asked for an end to end test of the Meta ad lead flow. The form saved to Netlify, but browsers blocked the copy sent to Make, so no contact, text or email followed.
- main.js and find-your-home.html now send leads with a keepalive fetch without credentials instead of navigator.sendBeacon. Make replies with a wildcard CORS header, which browsers reject for beacons carrying JSON.
- Covers every form that uses the shared webhook, the vendor intro alert and known-lead PDF downloads. Do not switch these back to sendBeacon.

## 2026-12-24: Daily trending blog: 2027 Bank of Canada rate hikes and housing market outlook

Why: Daily trending blog: 2027 Bank of Canada rate hikes and housing market outlook.
- New post /blog-2027-rate-hike-outlook-north-simcoe with card image assets/img/blog-2027-rate-hike-outlook-north-simcoe-card.jpg.
- Card image copied verbatim from the supplied 1920 x 1080 JPEG. Kicker says North Simcoe, not Georgian Bay.
- Added to blog.html (card and ItemList rebuilt from the visible order), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-24: Client valuation pages open with a private link or a code

Why: Jonathan asked for the client valuation files to be protected so strangers can't download them. Until now anyone who guessed the street address in the link could open the page and PDFs. Jonathan chose private links for new emails and a code for links already sent.
- Everything under /eval/ (pages, photos and PDFs) is locked by netlify/edge-functions/eval-gate.js. A private link ends in ?k= and opens directly. The plain address asks for a 6-character code, checked by eval-code.js.
- One visit with the link or code keeps that page open on that device for 180 days. It opens only that client's page.
- Links and codes come from the EVAL_SECRET variable in Netlify. Never put EVAL_SECRET, a private link or a code in this repo, a pull request or an issue. Changing EVAL_SECRET replaces every link and code.
- Jonathan's private list at /eval shows every page with its link and code. New pages appear there after they deploy.
- When you send a client a page, use the private link from that list, never the plain address. New /eval pages need no extra setup.
- "Share with a friend" on the page now sends the private link.

## 2026-12-23: 11 Mackenzie Court evaluation page: bottom buttons match the other evaluation pages

Why: Jonathan asked for the buttons at the bottom to be like the rest.
- Your Copies now has the same four buttons as 425 Farquhar Street: letter of opinion, sold comparables, both, and share with a friend.
- Added sold-comparables.pdf (the six sold homes on the page) and letter-and-sold-comparables.pdf. The disclaimers moved under the buttons, in the standard wording.

## 2026-12-23: 11 Mackenzie Court evaluation page: letter of opinion download

Why: Jonathan asked for the letter of opinion on the page, at the lower end of the value.
- Added letter-of-opinion.pdf ($585,000 to $600,000, as of December 23, 2026) and a download button at the bottom of the page.
- The range at the top of the page stays at $600,000 to $650,000, at Jonathan's direction.

## 2026-12-23: 11 Mackenzie Court evaluation page: photos for every home

Why: Jonathan asked for all the photos to be on the page.
- Added ten REALM listing photos each for 491 Shewfelt, 44 Byrnes, 133 Oxley, 9 Mackenzie, 495 Shewfelt, 16 Brule, 126 Robert, 61 Byrnes and 86 Oxley. All 11 homes now have photos.

## 2026-12-23: 11 Mackenzie Court evaluation page: new price range

Why: Jonathan raised the range after reviewing the May 2025 sale of 9 Mackenzie Crt next door.
- Expected sale price is now $600,000 to $650,000 (was $550,000 to $625,000), in the hero and the page descriptions.

## 2026-12-23: 11 Mackenzie Court evaluation page: homes from Jonathan's REALM list

Why: Jonathan emailed himself a REALM list of comparable homes and asked for the page to be published.
- Sold is now 4 Charles St, 13 Charles St, 491 Shewfelt Cres (Midland), 44 Byrnes Cres and 133 Oxley Dr, all from that list. They are the closest matches on style, size, age and double garage.
- Added 9 Mackenzie Crt next door ($675,000, May 30, 2025) as a sixth sold home after Jonathan raised it. It is older than the others.
- For sale is now 495 Shewfelt Cres (Midland, from the list), 16 Brule St, 126 Robert St W, 61 Byrnes Cres and 86 Oxley Dr, with REALM details as of December 23, 2026.
- Added the "Prepared for The Estate of" line above the address, at Jonathan's request.
- Removed 53 Therrien Crt, 24 Marchand Dr, 27 Beausoleil Dr and 71 Edward St. Added photos for 4 Charles St and 13 Charles St from images already on the site.

## 2026-12-23: Private evaluation page for 11 Mackenzie Court, Penetanguishene

Why: Jonathan Wallace asked for a landing page with five sold and five for-sale homes for his appointment.
- New page at /eval/11-mackenzie-court, same card layout as 425 Farquhar Street. Shows his expected sale price, $550,000 to $625,000, as of December 23, 2026. No client name, letter of opinion or PDFs.
- Sold: 4 Charles St, 13 Charles St, 53 Therrien Crt, 24 Marchand Dr, 27 Beausoleil Dr, from the December 22 REALM pull. For sale: 126 Robert St W, 71 Edward St, 16 Brule St, 61 Byrnes Cres, 86 Oxley Dr.
- The unvisited disclosure sits at the bottom; remove it once Jonathan has walked the home.
- Added the noindex headers and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-12-23: Daily trending blog: FHSA December 31, 2026 deadline for first-time buyers

Why: Daily trending blog: FHSA December 31, 2026 deadline for first-time buyers.
- New post /blog-fhsa-december-31-deadline-north-simcoe with card image assets/img/blog-fhsa-december-31-deadline-north-simcoe-card.jpg.
- Card image copied verbatim from the supplied 1920 x 1080 JPEG. Kicker says North Simcoe, not Georgian Bay.
- Added to blog.html (card and ItemList rebuilt from the visible order), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-22: Daily trending blog: Canada low-ratio mortgage insurance rules ($1.5M cap and 30-year amortization, Feb 1 2027)

Why: Daily trending blog: Canada low-ratio mortgage insurance rules ($1.5M cap and 30-year amortization, Feb 1 2027).
- New post /blog-low-ratio-mortgage-rules-2027-north-simcoe with card image assets/img/blog-low-ratio-mortgage-rules-2027-north-simcoe-card.jpg.
- Card image copied verbatim from the supplied 1920 x 1080 JPEG. Kicker says Mortgages and North Simcoe, not Georgian Bay.
- Added to blog.html (card and ItemList rebuilt from the visible order), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-21: Daily trending blog: underwater mortgages and negative equity in Ontario (Equifax Q3 2026)

Why: Daily trending blog: underwater mortgages and negative equity in Ontario (Equifax Q3 2026).
- New post /blog-underwater-mortgage-midland-north-simcoe-2027 with card image assets/img/blog-underwater-mortgage-midland-north-simcoe-2027-card.jpg.
- Card image converted from the supplied Artlist plate to 1920 x 1080 JPEG. Kicker says North Simcoe, not Georgian Bay.
- Added to blog.html (card and ItemList rebuilt from the visible order), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-20: Technical and on-page SEO consolidation

Why: the December 20, 2026 Search Console and codebase audit found duplicate town and `.html` URLs, a stale Bank of Canada title, long titles and meta descriptions, missing image alt text, and host/scheme variants still showing in Search Console.
- Forced HTTPS apex in `_redirects`, `netlify.toml` and `_headers`, with HSTS `max-age=31536000; includeSubDomains`. Live `http://www` had been taking two hops.
- Town pages keep the trailing-slash canonical already indexed by Google. An edge function 301s the non-slash form, because Netlify redirect rules cannot add or remove a trailing slash.
- Non-canonical `.html` and pretty-URL aliases now 301 to each page's canonical. Internal links point at those canonicals.
- `sitemap.xml` now lists `/listings` (the listings canonical) plus the eight indexable listing pages, with lastmod updated where pages changed.
- Homepage `<h1>` now names Jonathan Wallace, REALTOR® for Midland and Penetanguishene, and still leads with "What's my home worth?"
- December 9 Bank of Canada post title, H1 and cards now state the 2.75% hike instead of the pre-decision question.
- Titles over 65 characters and meta descriptions over 165 characters were tightened. Proof numbers, the RateMyAgent #1 wording, asterisk and dated footnote are unchanged.
- Homepage RealEstateAgent `areaServed` now includes Orillia, Springwater and Severn. The mixed-case RateMyAgent URL on the homepage now matches the lowercase URL used sitewide.
- Empty image alts on public pages were filled, decorative hero posters kept `alt=""`, and oversized site images were compressed in place without renaming files.

## 2026-12-20: Mortgage calculator goes live

Why: Jonathan asked for the mortgage calculator to be deployed. It was designed and reviewed on December 7 and 12 (branches cursor/mortgage-calculator-3bbe and claude/mortgage-calculator-v2, PR #329) but never merged.
- Brought the claude/mortgage-calculator-v2 work onto current main unchanged: /mortgage-calculator.html, assets/css/mortgage-calculator.css, assets/js/mortgage-calculator.js, scripts/check_mortgage_math.mjs, plus the links from resources, buy, find-your-home, the Penetanguishene first-time buyer guide, the waterfront guide and the December 9 Bank of Canada post, and the sitemap.xml, llms.txt and netlify.toml entries.
- What it does: payment with semi-annual compounding, minimum down payment, CMHC premium (Home Start on 30-year insured), 8% Ontario tax on the premium, Ontario land transfer tax with the $4,000 first-time refund, editable closing costs, new-build HST relief, FHSA and Home Buyers' Plan, stress-test payment, and cash to close.
- Closed the December 12 open item: the Ontario land transfer tax brackets (0.5% to $55,000, 1% to $250,000, 1.5% to $400,000, 2% to $2,000,000, 2.5% above) and the $4,000 first-time refund were rechecked; each bracket break gives the same tax from both formulas.
- scripts/check_mortgage_math.mjs and scripts/check_site.py pass. Checked at 390 px and 1400 px: no script errors, no sideways scroll.
## 2026-12-20: Sabrina's MG Homes header bubble cropped to match

Why: Jonathan Wallace asked for Sabrina to appear the same size in her bubble as he and Tony do.
- New assets/img/mg-homes/sabrina-staunton-duo.webp: a tighter crop of her square headshot (about 1.3x zoom, head raised in frame), used only in the .mg-duo header on /mg-homes. Her agent card keeps sabrina-staunton-square.webp.

## 2026-12-20: MG Homes form header shows Jonathan + Sabrina × Tony

Why: Jonathan Wallace asked for Sabrina Staunton's headshot in the "Want to know more?" header on /mg-homes, so it reads Jonathan + Sabrina × Tony.
- /mg-homes: the .mg-duo row above the info form now holds Jonathan's and Sabrina's square headshots as an overlapping pair, then the gold ×, then Tony Marcelli. Uses the existing sabrina-staunton-square.webp.
- assets/css/mg-homes.css: new .mg-duo__pair (overlap) and the circle minimum drops from 84px to 78px so three fit on a 390px phone.

## 2026-12-20: Faris Team listings relist 51 Beck Boulevard and drop two gone listings

Why: daily Faris Team listings sync with REALTOR.ca. Confirmed 2026-12-20.
- Relisted 51 Beck Boulevard, Penetanguishene. Old MLS S14095000 (REALTOR.ca ID 30419655, $649,900) no longer exists: its page 404s and the MLS search is empty. The same address is active again as MLS S14264484 (REALTOR.ca ID 30602434) at $614,900. Beds stay 3 + 1, baths stay 2, type stays House. Address, town and neighbourhood are unchanged. The new highres photo returns HTTP 200. Updated in place; no second 51 Beck Boulevard entry.
- Removed 308 Russell Street, Midland, MLS S14163240 (REALTOR.ca ID 30494675), $349,900. Listing page returns 404, and both the MLS search and the address search are empty.
- Removed 277 Gloucester Street, Midland, MLS S13799550 (REALTOR.ca ID 30295682), $419,000. Listing page returns 404, and both the MLS search and the address search are empty.
- Faris Team cards on /listings/ go from 48 to 46. The file updated date is 2026-12-20, and the file note count is 46. Did not add Jonathan Wallace's own listings that appeared on the Faris Team office search: 549 Barnes Avenue (S14266110), Lot 4 18 Rumble Court (S14265860), Lot 14 12 Greenlaw Court (S14265880), Lot 9 9 Swan Lane (S14265334), Lot 7 96 Scarlett Line (S14265232). 47 Georgias Walk (S14229432) stays skipped. Both 301 Concession 4 Road E entries (S14175336 and S14170994) stay. listings/index.html rebuilt from the data file. Jonathan Wallace's own listings are unchanged.

## 2026-12-20: Daily trending blog: fixed vs variable mortgage rates

Why: Daily trending blog: fixed vs variable mortgage rates (RBC and Scotia fixed-rate hikes, 5-year bond yield 3.40%).
- New post /blog-fixed-vs-variable-mortgage-midland-north-simcoe-2027 with card image assets/img/blog-fixed-vs-variable-mortgage-midland-north-simcoe-2027-card.jpg.
- Card image converted from the supplied Artlist plate to 1920 x 1080 JPEG. Kicker says North Simcoe, not Georgian Bay.
- Added to blog.html (card and ItemList rebuilt from the visible order), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-18: Affordability post switched to minimum-down-payment math

Why: Jonathan Wallace asked for the payment and income examples to use the minimum down payment with CMHC insurance instead of 20% down ("nobody has 20%"), matching the December 18 newsletter.
- Average $512,568: minimum down about $26,300 (stated as one figure at Jonathan's request, no 5%/10% breakdown), 4% CMHC premium (about $19,500) added to the loan, Ontario sales tax on the premium (about $1,560) at closing. Payment about $2,860 a month at 4.73% over 25 years vs about $3,110 a year earlier ($579,000 at 4.40%). Income needed about $106,000 at the 6.73% stress test and a 39% housing-cost limit.
- Updated in the body, the visible FAQ and the FAQPage JSON-LD, the "In short" line (about $250 lower) and the method note.

## 2026-12-18: Affordability post updated with the January outlook

Why: Jonathan Wallace asked to update /blog-why-homes-still-unaffordable-midland-north-simcoe with his own read on where the market is heading, to match the December 18 newsletter.
- New section "What am I watching heading into 2027?" in his first-person voice: the January 27 Bank of Canada decision (big six split: RBC, Scotiabank, National Bank expect a hike; BMO, CIBC, TD a pause), early-2022 five-year renewals (Ratehub.ca: up to 19% payment jump), and Ontario's enhanced new home HST rebate (up to $130,000, sign by March 31, 2027, not extended per the finance minister on Global News). Buyer and seller actions; link to the new-build post.
- Five sources added. Byline, dateModified and the "current as of" note moved to December 18.

## 2026-12-18: Blog: 5 things to check before buying a new build; MG Homes page updates

Why: Jonathan Wallace asked for a general new-build buying post (not a "Meet the Builder" post, to avoid narrowing the newsletter audience) that introduces Tony Marcelli of MG Homes in one section, written in the "we" voice with Sabrina Staunton. Linked from the December 18 newsletter.
- New post /blog-buying-new-build-home-simcoe-county: five checks (Tarion and the HCRA Ontario Builder Directory, job site visit, floor plan, HST plus rebates, who is on site). Tony section from Jonathan's own notes (Harleys with his wife Raylene, at his request). REALTOR.ca links to the four MG Homes listings and /mg-homes. FAQPage, BlogPosting, Person, RealEstateAgent and BreadcrumbList schema. No brokerage sources.
- Card assets/img/blog-buying-new-build-home-simcoe-county-card.jpg: Jonathan asked for the 96 Scarlett Line low-angle street rendering as the hero, framing changed only to meet the SOP size (cropped from the sky to 16:9, 1920 x 1080; house, landscaping and the "AI-assisted rendering" tag unchanged). No lettering: the bright daytime plate cannot carry SOP lettering without a gradient or darkening, which the SOP rules out.
- blog.html card, ItemList JSON-LD rebuilt from the visible order, sitemap.xml and llms.txt updated.
- /mg-homes: Sabrina Staunton's bio rewritten from the bio Jonathan supplied (23+ years, 19+ with Faris Team, 30+ personal property deals, land development, leadership and mentoring, Tiny Township) plus Midland Readers' Choice Best Broker 2020 and 2025 (confirmed on faristeam.ca/our-team). Her photo replaced with her colour headshot from her faristeam.ca profile, at Jonathan's request.
- Homepage footer: the RateMyAgent footnote ("*Based on RateMyAgent's Midland agent ranking, through November 7, 2026. Rankings update regularly.") added at the very bottom of the page, under the copyright line, at Jonathan's request. The existing footnotes beside each claim stay.

## 2026-12-18: MG Homes partnership band on the homepage and new /mg-homes landing page

Why: Jonathan Wallace asked for a Faris Team x MG Homes collaboration section right under the homepage valuation hero (styled after his reference: logo, bold x, logo on black), linking to a landing page with all four MG Homes builds and their renderings, a section on Tony Marcelli, a Jonathan Wallace + Sabrina Staunton contact block, and a name/phone/email information form.
- Homepage: new black band (assets/css/mg-homes.css) after the hero stats and before Straight Answers. Faris Team logo, white rounded x, MG Homes logo, one line of copy and a "See the homes" pill. Whole band links to /mg-homes. Solid colours, no gradient, no shadow.
- New page /mg-homes (mg-homes.html): hero with the same logo lockup; jump links; one block per home (96 Scarlett Line, 18 Rumble Court, 12 Greenlaw Court, 9 Swan Lane) with the four approved listing photos from the shared Drive folder (PHOTO 1 to 4, each carrying its "AI-assisted rendering" tag), thumbnail switcher and lightbox, specs from the CLEAN floor plans and the render SOP, no prices and no stock model names; Meet the builder (Tony Marcelli, "we" framing); Your agents (Jonathan Wallace 705-433-2525, Sabrina Staunton, Broker, 705-241-9009 / sabrina@faristeam.ca, from her email signature); Netlify form mg-homes-interest (name, phone, email, optional home checkboxes, CASL); FAQ with FAQPage JSON-LD, plus WebPage, HomeAndConstructionBusiness and ItemList of SingleFamilyResidence schema.
- Phone numbers appear in the agent cards on this page by Jonathan's request (exception to the footer-only phone rule, this page only).
- main.js lead beacon: mg-homes-interest adds the "MG Homes" tag and "MG Home: <addresses>" in Follow Up Boss; Intent: Buyer comes from the topic field as usual.
- Images in assets/img/mg-homes/ (1800 px and 800 px WebP; one JPG for og:image). Tony's photo and the MG Homes / Faris Team logos come from the October 29 Scarlett Estates pitch repo.
- sitemap.xml and llms.txt updated.

## 2026-12-17: Weekly market update, December 7 to 13, 2026

Why: Jeff Barr's Simcoe County weekly report for December 7 to 13 arrived December 17. Jonathan Wallace asked for the social set and then for the post to go live.
- New post /blog-market-update-dec-7-13-2026, built from last week's post file (byline, subscribe blocks and disclaimer unchanged, card in the body). Figures are Jeff's, including his week-over-week changes. Six Q&A with matching FAQPage schema; national context from CREA's December 15 release (Canadian Press via BNN Bloomberg).
- Card assets/img/market-dec-7-13-2026-card.jpg: Artlist Nano Banana 2 image-to-image render styled after Jonathan's photo (winter dusk, no water, house number removed), "GEORGIAN BAY MARKET UPDATE" in ivory Playfair caps, gold rule, week line. No shadow or gradient.
- blog.html: new card in the LATEST MARKET UPDATE slot; the 2026 year in review moved to the top of the archive. ItemList JSON-LD rebuilt from the visible card order (102). sitemap.xml, llms.txt and netlify.toml (/market-update-latest and the trailing-slash form) updated. Homepage synced by scripts/sync_home_slots.py.
- Instagram carousel slides in assets/img/social/market-update-dec-7-13-2026/.

## 2026-12-17: Faris Team listings drop 1 Hallen Drive

Why: 1 Hallen Drive, Penetanguishene is no longer on REALTOR.ca. MLS search for S14085416 lands on a 404 page ("listing no longer exists", REALTOR.ca ID 30409860), and the address search is empty with no relist. Confirmed 2026-12-17.
- Removed 1 Hallen Drive, Penetanguishene, MLS S14085416 (REALTOR.ca ID 30409860), $765,000.
- Faris Team cards on /listings/ go from 49 to 48. The file updated date is 2026-12-17, and the file note count is 48. listings/index.html rebuilt from the data file. No other listings changed. Jonathan Wallace's own listings are unchanged.

## 2026-12-17: RateMyAgent rating synced to the live profile (4.97 from 15 verified reviews)

Why: Town pages, interview pages, market history pages and blog proof cards still said 4.96 stars across 16 reviews. The live RateMyAgent profile (rate-my-agent.com/jonathan-wallace-ratings-midland-121710), checked December 17, 2026, shows 4.97 overall from 15 reviews.
- Every stale 4.96 / 16 count on public pages, llms.txt and the content notes now reads 4.97 / 15, dated December 2026 where the line carries a date. About page stat card now says 15 verified reviews.
- Town review splits updated to the live profile: five of the reviews in Midland, four in Penetanguishene.
- Selling waterfront in Tiny blog: "more than $300,000,000 in career volume" corrected to "more than $350 million".
- The "#1 in Midland on RateMyAgent*" wording and its dated footnote are unchanged.

## 2026-12-17: RateMyAgent #1 claim kept, asterisk and dated footnote (PR #354, per Jonathan)

Why: On December 17, 2026 Jonathan approved shipping the asterisk version and restated that the "#1 in Midland on RateMyAgent" wording stays static on the site, marked with an asterisk and a small dated footnote, so search and AI answers keep quoting the #1 he held.
- PR #354 (December 9) re-applied onto current main. The sell pages and the Midland interview page had been redesigned since, so their proof bands and the Midland paragraph got the same asterisk and footnote by hand. Current layouts, ratings and copy are otherwise unchanged.
- Footnote now dated, per Jonathan's December 17 note that the asterisk should say as of the date the ranking changed: "*Based on RateMyAgent's Midland agent ranking, through November 7, 2026. Rankings update regularly." (Saved RateMyAgent captures show him #1 through the November 7 period and not first from the November 8 update.)
- Waterfront cottage interview page: "ranked #1 in Penetanguishene and #2 in Midland on RateMyAgent as of December 2026" changed to "the number one rated agent in Midland and Penetanguishene on RateMyAgent*" with the same footnote, so the site never shows him as #2.
- Rating and review counts are handled separately.

## 2026-12-17: Daily trending blog: why homes remain unaffordable

Why: Daily trending blog: why homes remain unaffordable. Google Trends' Canada and Ontario daily feeds had no real estate terms (weather, Porter Airlines pilots deal, Anthropic, cricket), and the real estate category's 7-day rising searches showed a new term, "why homes remain unaffordable" (+1,750% in Ontario, +950% in Canada), after the Parliamentary Budget Office's December 15 house price assessment and a CBC News story on December 16 asking why housing still feels unaffordable when prices are falling. The post answers the local question for Midland and North Simcoe with board MLS® figures and Bank of Canada average mortgage rates. Other rising terms were covered or excluded: public land building fine (covered December 15), Toronto and Vancouver rent prices (covered December 9), and non-real-estate noise. The angle is affordability math (payment, stress test income, down payment), not the December 11 first-time buyer cost guide, which it links to. No collision with open PRs, the Wednesday market update or the Friday newsletter. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 17, 2026" block with named sources (board MLS®, Bank of Canada, PBO, CBC News), FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-why-homes-still-unaffordable-midland-north-simcoe with card image assets/img/blog-why-homes-still-unaffordable-midland-north-simcoe-card.jpg.
- Card image is newly generated (Artlist plate plus the December 16 card as typography reference), kicker says North Simcoe, not Georgian Bay. No REALM reference was used today (PropTx sign-in not available in the automated run); the house is generated and is not a real property.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-16: 7 Dock Lane page disabled (no longer on REALTOR.ca)

Why: Scheduled listing pages vs REALTOR.ca check. REALTOR.ca (ID 30384907) says MLS® S13879870 no longer exists, and the address search and map show no active listing.
- Page file kept. /listings/7-dock-lane-tay, its trailing-slash form and .html now 302 to / in netlify.toml (reversible).
- Removed from own-listings.json (so /listings/ cards and ItemList rebuild without it), llms.txt (count now 10) and sitemap.xml.

## 2026-12-16: Daily trending blog: downsizing (Kevin O'Leary smaller-homes comments)

Why: Daily trending blog: downsizing. Google Trends' Canada daily feed was led by "kevin o'leary" (also #2 in Ontario), with the news items all about his December 13 comments that buyers should expect smaller homes now that low rates are over (Fortune, December 15). His comments were about the US, so the post uses them only as the hook and answers the local question: is it a good time to downsize in Midland and North Simcoe? The real estate category's 7-day rising searches were otherwise covered or excluded: Royal LePage 2027 forecast (December 10 no-brokerage-report rule), public land building fine (covered December 15), rent prices (covered December 9), US mortgage rates (US only). Downsizing was last covered in the September 18 retirement living interview, not in the last 14 days, and does not overlap today's Wednesday market update (CREA November stats). Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 16, 2026" block with board MLS® figures from the November review, Bank of Canada and Ontario land transfer tax sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-downsizing-midland-north-simcoe with card image assets/img/blog-downsizing-midland-north-simcoe-card.jpg.
- Card image is newly generated (Artlist plate plus the December 15 card as typography reference), kicker says North Simcoe, not Georgian Bay. No REALM reference was used today (PropTx sign-in not available in the automated run); the house is generated and is not a real property.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-15: 267 Robins Point Road relisted at a lower price

Why: REALTOR.ca shows 267 Robins Point Road relisted as S14256746 at $465,900, down from $469,000 under S14171996, confirmed on its listing page.
- Replaced the Faris Team card for 267 Robins Point Road, Tay (Victoria Harbour). MLS S14171996 to S14256746, price $469,000 to $465,900, REALTOR.ca ID now 30594410. Town, neighbourhood, beds, baths and type are unchanged. The new highres photo returns HTTP 200.
- Faris Team cards on /listings/ stay at 49. The file updated date is 2026-12-15. listings/index.html rebuilt from the data file. No other listings changed. Jonathan Wallace's own listings are unchanged.

## 2026-12-15: Daily trending blog: public land building fine (dock and boathouse permits)

Why: Daily trending blog: public land building fine. Google Trends' Canada and Ontario daily feeds had no real estate terms (weather, a Porter Airlines strike notice, an outage), and the real estate category's rising searches over the past 7 days were led by "public land building fine" (Breakout in Ontario, +4,600% in Canada) after the Province announced on December 11 that two Smooth Rock Falls residents were fined for building on public land without a work permit. The same Public Lands Act covers the Georgian Bay shore lands in North Simcoe, so the post answers the local question: do you need a permit to build a dock or boathouse? Skipped: Royal LePage 2027 forecast (December 10 no-brokerage-report rule), rent prices (covered December 9), and the CREA November release (national market stats belong to the Wednesday market update). Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 15, 2026" block with named sources (Ontario, Ontario Court of Justice, Township of Tiny, Fisheries and Oceans Canada, board MLS® figures), FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-dock-permit-georgian-bay-north-simcoe with card image assets/img/blog-dock-permit-georgian-bay-north-simcoe-card.jpg.
- Card image is newly generated (Artlist plate plus the December 14 card as typography reference), kicker says North Simcoe, not Georgian Bay. No REALM reference was used today (PropTx sign-in not available in the automated run); the cottage and dock are generated and are not a real property.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-14: 1555 Baseline Road South relisted under a new MLS® number

Why: Scheduled listing pages vs REALTOR.ca check. The old REALTOR.ca page (ID 30251863, S13760056) now says the listing no longer exists. The same address is live from Faris Team Real Estate Brokerage as MLS® S14248960 at https://www.realtor.ca/real-estate/30586115/1555-baseline-road-s-tiny-rural-tiny, price unchanged at $1,499,900.

- Updated MLS® S13760056 to S14248960 in listings/1555-baseline-road-south-tiny.html (listing-mls, data-listing-mls, hidden mls field, SMS and text-link bodies, page text), llms.txt and scripts/build_newsletter_listings.py. Price and everything else unchanged.

## 2026-12-14: Faris Team listings drop 857 Birchwood Drive

Why: 857 Birchwood Drive, Midland is no longer on REALTOR.ca. MLS search for S14220492 redirects to https://www.realtor.ca/real-estate/30556643/857-birchwood-drive-midland, which 404s ("no longer exists"), and an address search finds no 857. Confirmed 2026-12-14.
- Removed 857 Birchwood Drive, Midland, MLS S14220492 (REALTOR.ca ID 30556643).
- Faris Team cards on /listings/ go from 50 to 49. The file updated date is 2026-12-14, and the file note count is 49. No other listings changed. Jonathan Wallace's own listings are unchanged.

## 2026-12-14: Daily trending blog: lowball offers in a buyer's market

Why: Daily trending blog: lowball offers in a buyer's market. Google Trends' Canada and Ontario daily feeds had no real estate terms (weather, sports, an outage), and the real estate category explore returned 429 (rate-limited) on related queries, so the day's Canadian real estate news and Search Console were used: RBC Economics (December 7) and CMP (December 11) reported buyers gaining leverage as November resales slipped, and jonathanwallace.ca drew Search Console impressions for "low ball offer", "lowball offer on house" and "low balling a house offer". Local data was already on the site: November 2026 list-to-sale ratios (95.1% Midland and Penetanguishene, 93.9% Tiny and Tay, 95.3% Wasaga Beach). Skipped as covered in the last 14 days: Bank of Canada December 9 hike, CMHC rental vacancy and rents, brokerage 2027 forecasts (December 10 rule), property tax 2027. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 14, 2026" block with named sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-lowball-offer-midland-north-simcoe with card image assets/img/blog-lowball-offer-midland-north-simcoe-card.jpg.
- Card image is newly generated (Artlist plate plus the December 13 card as typography reference), kicker says North Simcoe, not Georgian Bay. Today's REALM listing S14255086 (247 Donalda St, Midland; RE/MAX Georgian Bay Realty Ltd, another brokerage) was a loose scene reference only (older two-storey home with a gambrel-style roof, brick lower storey). No listing photo or crop is published, and the listing photo was not uploaded to the image generator.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-13: Faris Team listings drop one, relist one

Why: daily Faris Team sync with REALTOR.ca: one listing gone, one relisted under a new MLS number. Confirmed 2026-12-13.
- Removed 45 Sheppard Street, Severn (Coldwater), MLS S14149548 (REALTOR.ca ID 30479865). MLS search and address search are both empty, and the REALTOR.ca page 404s.
- 5395 Line 8 N, Oro-Medonte is back under a new MLS number. MLS S13754446 (removed 2026-12-09, PR #352) to S14245560, REALTOR.ca URL now ID 30582678. Price $1,329,900, 3 bedrooms, 3 bathrooms, House. Address, town (Oro-Medonte), neighbourhood (Rural Oro-Medonte) and type are the same as the old entry. The new highres photo returns HTTP 200.
- Faris Team cards on /listings/ stay at 50 (one removed, one added). The file updated date is 2026-12-13, and the file note count is 50. No other listings changed. Jonathan Wallace's own listings are unchanged.

## 2026-12-13: Daily trending blog: property tax increases 2027 North Simcoe

Why: Daily trending blog: property tax increases 2027 North Simcoe. Google Trends' Canada and Ontario daily feeds had no real estate terms and the past-24-hour real estate explore returned no related queries, so the 7-day rising list was used: Ontario "property tax" searches were rising (town of caledon property tax breakout, city of kingston property tax +300%, Ontario energy and property tax credit +90%), while every North Simcoe council is in 2027 budget season. The Royal LePage 2027 forecast breakout was skipped under the December 10 no-brokerage-report rule; rent prices were skipped as covered December 9. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 13, 2026" block with named municipal sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-property-tax-increase-2027-north-simcoe with card image assets/img/blog-property-tax-increase-2027-north-simcoe-card.jpg.
- Card image is newly generated (Artlist plate plus the December 10 card as typography reference), subtitle says North Simcoe, not Georgian Bay. Today's REALM listing S14254560 (1031 Cook Dr, Midland; RE/MAX Georgian Bay Realty Ltd, another brokerage) was a loose scene reference only (newer two-storey townhouse row). No listing photo or crop is published, and the listing photo was not uploaded to the image generator.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-12: 15 Meadows Avenue comparables matched to the home

Why: after the walk-through Jonathan Wallace described the home as a 3-bedroom, 1-bath bungalow, about 1,100 to 1,200 sq. ft. on the main floor, unfinished basement, double garage, on a large flat lot, at $550,000 to $600,000.
- Sold section now leads with closer matches between $530,000 and $610,000: 24 Glacier Tr, 72 Bay St, 8 John Dillingno St, 490 Park St, 382 Rope Blvd. 24 Crescent Dr and 1810 Gratrix Rd stay as the large-lot, well-and-septic sales at the top. Removed 83 King Rd, 28 Hunter Ave, 49 Becketts Sdrd, 147 Lumber Rd and 218 Jephson St.
- New comparables carry up to 15 photos each (490 Park St has 14; one would not download). sold-comparables.pdf and the combined PDF rebuilt. Letter unchanged ($550,000 to $600,000, list not higher than $589,900).

## 2026-12-12: 15 Meadows Avenue suggested list price $589,900

Why: Jonathan Wallace set the suggested list price after the walk-through.
- Hero now shows "Suggested list price: not higher than $589,900." under the $550,000 to $600,000 range, as on 425 Farquhar Street.
- Letter value sentence now ends "supporting a maximum recommended list price of $589,900." Replaced letter-of-opinion.pdf and rebuilt the combined PDF.

## 2026-12-12: 15 Meadows Avenue opinion is $550,000 to $600,000 after the walk-through

Why: Jonathan Wallace viewed the home and set the sale price between $550,000 and $600,000 (large flat lot).
- Hero, meta descriptions and the signed letter read $550,000 to $600,000. Still no suggested list price.
- Removed the unvisited disclosure, since he has now been to the home. The "not an appraisal" line stays.
- Replaced letter-of-opinion.pdf and rebuilt the combined PDF. Comparables and sold-comparables.pdf unchanged.

## 2026-12-12: 15 Meadows Avenue opinion lowered to $600,000 to $650,000, new comparables

Why: Jonathan Wallace arrived at the home and said it reads closer to $600,000 to $625,000, $650,000 at most. He asked for Waubaushene and Victoria Harbour sales in that range from REALM.
- Hero, meta descriptions and the signed letter now read $600,000 to $650,000. Still no suggested list price.
- Sold section replaced with seven 2026 sales between $615,000 and $650,000: 24 Crescent Dr, 83 King Rd, 28 Hunter Ave, 49 Becketts Sdrd, 147 Lumber Rd, 1810 Gratrix Rd, 218 Jephson St. The waterfront and $800,000-plus sales from the first version are removed. For sale keeps 161 Forest Harbour Pkwy ($699,999, 267 days); 193 Gouett St (waterfront) removed.
- letter-of-opinion.pdf, sold-comparables.pdf and the combined PDF rebuilt. The unvisited disclosure stays until Jonathan confirms he has walked the home.

## 2026-12-12: Private evaluation for 15 Meadows Avenue, Waubaushene

Why: Jonathan Wallace asked for the letter of opinion landing page for Wayne Boyer, following the Personalized Home Value Report SOP, ahead of his noon appointment at the home. He set the range and may revise it after the visit.
- New page at /eval/15-meadows-avenue, same section order as 425 Farquhar Street. Opinion $700,000 to $750,000 as of December 12, 2026. No suggested list price given. The unvisited disclosure sits under the downloads; remove it once Jonathan confirms he has walked the home.
- Six sales and two for sale from his two December 12 REALM emails: 83 King Rd, 172 Duck Bay Rd (waterfront, shows what $800,000 buys on the water), 66 Meadows Ave, 295 Duck Bay Rd, 52 Meadows Ave, 38 Forest Harbour Pkwy; for sale 161 Forest Harbour Pkwy and 193 Gouett St. The earlier 295 Duck Bay Rd record (S12020135, $749,500, no sale date) is left out because the home relisted and sold for $685,000 on July 4, 2025. Photos at 1024 px, up to 25 per sale and 20 per active (66 Meadows Ave has 20; five of its photos would not download).
- letter-of-opinion.pdf is the signed one-page Faris letter. sold-comparables.pdf is the portrait summary. The combined PDF is the letter followed by the summary.
- Added the noindex headers and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-12-11: Sell header video replaced with a realistic drone pull-out

Why: Jonathan Wallace said the first Sell clip's zoom-out made new detail appear as it moved and did not look real. He picked a new realistic wide drone still (brick bungalow in an established Midland-style subdivision, couple walking a golden retriever, no recycling bins) and a slow drone climb and pull-back over it.
- New assets/video/sell-hero-desktop-v2.mp4 (1080p, 2.6 MB) and sell-hero-mobile-v2.mp4 (720p, 0.9 MB), posters assets/img/sell-hero-v2-poster-1920/1280.webp. Old sell-hero-* video and poster files removed. New file names so browsers do not keep the old clip cached.
- Markup and styles unchanged.

## 2026-12-11: First-time buyer card image redone (no snow, no water)

Why: Jonathan said there is no snow on the ground yet and to stop putting water in the background unless he asks for waterfront. He picked the third plate, then asked that the couple not stand in the street.
- Replaced assets/img/blog-first-time-buyer-midland-buy-now-or-wait-card.jpg: bare trees, dormant lawn, no water, couple on the front walk. Alt text updated on the post and blog cards.
- Blog thumbnail SOP updated with the no-snow and no-water rules (DEC-20261211-01, DEC-20261211-02).

## 2026-12-11: Blog: 2026 year in review (January to November)

Why: Jonathan Wallace asked for a plain-language full-year analysis to back the December 11 newsletter, comparing the whole year with last year rather than November to November.
- New post /blog-market-update-2026-year-in-review, built from last week's post file (byline "Jonathan Wallace, REALTOR®", card in the body, not as a header). Figures from Jeff Barr's monthly reports (January to October CSV plus his November 2026 email); averages weighted by monthly sales. Plain-language rules from the blog SOP: one stats table, six Q&A with matching FAQ schema.
- Card assets/img/market-2026-year-in-review-card.jpg: Artlist Nano Banana 2 text-to-image plate (no reference photo supplied), "GEORGIAN BAY MARKET UPDATE" in ivory Playfair caps, gold rule, "2026 Year in Review" enlarged at Jonathan's request. No shadow or gradient.
- blog.html: new card in the LATEST MARKET UPDATE slot; the Nov 30 to Dec 6 weekly moved to the top of the archive. ItemList JSON-LD rebuilt from the visible card order. sitemap.xml, llms.txt, netlify.toml (/market-update-latest and the pretty URL) updated. Homepage synced by scripts/sync_home_slots.py.

## 2026-12-11: First-time buyer guide: what it costs to buy in Midland, and whether to wait

Why: Jonathan Wallace workshopped this post by voice from his own buyer conversation ("is now a good time to buy, or should I wait?") after the December 9 rate hike, and said to push it live.
- New post /blog-first-time-buyer-midland-buy-now-or-wait with card image assets/img/blog-first-time-buyer-midland-buy-now-or-wait-card.jpg (Artlist Nano Banana 2 text-to-image plate, lettering in code per the blog thumbnail SOP; no reference photo, since he was driving).
- Numbers: $550,000 home, minimum down payment ($30,000), Ontario land transfer tax $7,475 ($3,475 after the $4,000 first-time rebate, no Midland municipal tax), 8% PST on the 4% CMHC premium ($1,664), about $5,000 closing costs, 4.40% five-year fixed, 25-year amortization. Waiting scenarios: price down 3% with rates flat ($2,879 a month) or up half a point ($3,026), against $2,963 today.
- The 95 to 96% sale-to-list figure is Jonathan's market read, written as about 4% to 5% under asking with no source. Down payment programs (FHSA, RRSP Home Buyers' Plan, Home Buyers' Amount, first-time GST rebate on new homes, County of Simcoe Affordable Homeownership Program, on a waitlist) sourced to CRA, CMHC and the County. No brokerage sources.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.

## 2026-12-11: 425 Farquhar Street opinion range final at $425,000 to $450,000

Why: Jonathan Wallace settled on $425,000 as the low end.
- Hero and description meta tags read $425,000 to $450,000. Suggested list price stays not higher than $449,900.
- Replaced letter-of-opinion.pdf and rebuilt the combined PDF. sold-comparables.pdf unchanged.

## 2026-12-11: 425 Farquhar Street opinion range is $430,000 to $450,000

Why: Jonathan Wallace raised the low end of the opinion again.
- Hero and description meta tags now read $430,000 to $450,000. Suggested list price stays not higher than $449,900.
- Replaced letter-of-opinion.pdf and rebuilt the combined PDF. sold-comparables.pdf unchanged.

## 2026-12-11: 425 Farquhar Street opinion range is $425,000 to $450,000

Why: Jonathan Wallace revised the opinion after confirming the interior is in good shape.
- The hero and the meta, Open Graph, and Twitter descriptions now read $425,000 to $450,000. Suggested list price stays not higher than $449,900.
- Replaced letter-of-opinion.pdf with the revised signed letter and rebuilt the combined PDF. sold-comparables.pdf was not changed.

## 2026-12-11: Private evaluation for 425 Farquhar Street, Gravenhurst

Why: Jonathan Wallace asked for the letter of opinion landing page for The Estate of Robert Matson, following the Personalized Home Value Report SOP. He has visited the home.
- New page at /eval/425-farquhar-street, same section order as 188 Old Mill Road, formal letter of opinion framing (no free-report heading). Opinion $420,000 to $440,000 as of December 11, 2026, with a suggested list price not higher than $449,900. No unvisited disclosure, because Jonathan walked the home on December 9.
- Four sold comparables (365 Pinegrove St, 190 Winewood Ave W, 570 Pinedale Rd, 430 Farquhar St) and one for sale (160 Isaac St), from his December 11 REALM email. Photos at 640 px, up to 25 per sold and 20 for the active.
- letter-of-opinion.pdf is the signed one-page Faris letter. sold-comparables.pdf is the portrait summary. The combined PDF is the letter followed by the summary.
- Added the noindex headers and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-12-11: Recognition row icons

Why: Jonathan Wallace asked for Artlist-made icons for the Recognition cards, which were text-only apart from the 2025 Readers' Choice tile.
- New assets/img/emblem-rookie-of-the-year.jpg, emblem-platinum-masters-club.jpg, emblem-top-10-percent.jpg, emblem-certified-luxury-agent.jpg: champagne-gold line art on charcoal, no lettering, matched to emblem-readers-choice-2025.jpg. Generic symbols, not imitations of any organisation's badge.
- Every page with the Recognition/award row now shows all five tiles. Several pages (index, join, newsletter, home-value, the "which agent" pages, seller-valuation) were also missing the Readers' Choice tile; it is now filled in everywhere.
- Open idea: swap the Platinum + Masters Club icon for the official Faris Team badges from his 2026 award graphic if he wants it.

## 2026-12-11: Blog page Friday email sign-up simplified

Why: Jonathan Wallace said the sign-up band on the blog page did not look good and asked for something simpler with cleaner lines.
- blog.html (.nl-band styles only): heading and one line of copy on top; one row below with a rounded email field the same height and shape as the button; the Google one-tap sits beside it behind a thin divider with a small caps label; consent text is one small line under the field with a gold-accent checkbox. Phones stack everything in one column. Copy, form fields, CASL consent text and Google sign-in logic are unchanged.

## 2026-12-10: Buy page header is now an Artlist drone video; intro line removed

Why: second tab in Jonathan Wallace's run of Artlist header videos. He picked a two-storey brick-and-stone family home on a curving subdivision street, asked for a real drone move with a car driving in the background, and asked to drop the paragraph under the headline.
- buy.html: hero photo replaced by a muted 9-second drone loop (assets/video/buy-hero-desktop.mp4, 1080p, 2 MB; buy-hero-mobile.mp4, 720p) with matching stills (assets/img/buy-hero-poster-1920/1280.webp). Same .page-hero--video setup as the Sell page: left-side scrim only, still image for reduced-motion and data-saver visitors, last second crossfades into the first.
- buy.html: removed "From first-time buyers to waterfront dreamers..." under "Find your place on Georgian Bay." Eyebrow, headline and both buttons unchanged. On desktop the headline now wraps onto two balanced lines (.buy-hero h1) so it stays on the street side and off the house.

## 2026-12-10: Sell page header is now an Artlist video

Why: Jonathan Wallace is giving each top tab its own Artlist header video, like the homepage boats. First one: Sell, an all-brick 2010s bungalow with a double garage at golden hour, slow push-in, no water. He asked to see it live before deciding on a drone-style version.
- sell.html: the static hero photo is replaced by a muted 9-second loop (assets/video/sell-hero-desktop.mp4, 1080p, 2 MB; sell-hero-mobile.mp4, 720p) with a matching still (assets/img/sell-hero-poster-1920/1280.webp) that shows first and stays for reduced-motion and data-saver visitors. The loop crossfades its last second into its first so there is no jump.
- styles.css: new .page-hero--video rules. The dark wash fades left to right, so it sits behind the headline and leaves the house bright. Phones get a light even wash. Other pages unchanged.
- The five town sell pages still use the old photo.

## 2026-12-10: Sell pages: "My promise to you" cards get moving Artlist images and detail pop-ups

Why: Jonathan Wallace wanted the four promise cards to have Artlist images with a little movement, stay clickable with the basics showing, and open the details of each promise, adding motion to the site without slowing it down.
- sell.html and the five town sell pages: each card now has an Artlist image (Nano Banana 2, blue hour, December, average family home, no text, people or house numbers) above the same number, title and short text, plus "See what's included". Images are 800 px WebP, 48 to 63 KB each, lazy-loaded. The movement is a slow CSS drift (18 s, staggered per card), so no video files load. It switches off for visitors who ask for reduced motion.
- Clicking a card opens a pop-up (native dialog, assets/js/promise-cards.js) with the image, a one-line lead, four plain points and two links: Get my home's value (jumps to the hero box) and How your home gets sold. The pop-up wording comes from the existing copy on /blog-how-your-home-gets-sold and the sell page; no new claims.
- Files: assets/img/sell-promise-{guarantee,photo-video,floor-plans,marketing}-800.webp. No gradient or shadow on the cards.

## 2026-12-10: Sell pages: compact stats, three rotating reviews up top, shorter hero

Why: Jonathan Wallace wanted the stats band on the sell pages to match the smaller homepage version, three revolving reviews right under it, the reviews at the bottom of the page gone so they show only once, and the "You get a complete ... marketing plan" sentence out of the header.
- sell.html and the five town sell pages: the proof band now uses the homepage stats (same figures and data-stat hooks, smaller type), followed by a row of three review cards that reshuffles on every visit (assets/js/reviews-rotate.js, drawing from all 13 reviews in assets/data/reviews.json). Swipeable row on phones.
- sell.html: the "What clients have said" section at the bottom is removed. The town pages had no bottom reviews.
- Hero intro sentence removed on all six pages; the headline goes straight to the See the plan / Text me links and the valuation box.
- reviews-rotate.js: data-review-pool accepts more than one pool name, separated by spaces. Homepage and /home-value behave as before.

## 2026-12-10: Sell pages lead with the two-step valuation box; long valuation form removed

Why: Jonathan Wallace wanted the sell page's call to action right at the top and as simple as the homepage's, and the long nine-field valuation form gone from the site, replaced by the simple two-step flow.
- sell.html and the five town sell pages (Midland, Penetanguishene, Tay Township, Tiny Township, Wasaga Beach): the hero now holds the same address box as the homepage ("What's your [town] home worth?", Home address, Get my value). Sample address in the box: 14 Jacqueline Lane, Tiny. It opens /home-value.html at step 1 with the address filled in. "See the plan" and "Text me" stay as small links. On phones the intro paragraph is hidden so the box sits right under the headline.
- The long "Request your home valuation" form (Netlify form seller-valuation) is removed from all six pages, which were the only places it lived. In its place near the bottom is a short dark band ("What's your home worth?" + Get my value) that jumps back up to the box. Solid colour, no gradient.
- assets/js/hv-hero-go.js: the box reads data-src, so home-value leads show which sell page they came from (src=sell, sell-midland, etc.). /home-value.html prefills the address for any src, not only homepage. The homepage behaves exactly as before.

## 2026-12-10: Blog page "market hub" block replaced with a Friday newsletter sign-up

Why: Jonathan Wallace said the "Every Wednesday / weekly Georgian Bay market hub" block was awkward and inaccurate, since nothing happens on Wednesdays and blogs go up all the time. He wanted a call to action to join the Friday newsletter instead.
- blog.html: the hub card and its "Open the weekly market hub" button are gone. In their place is a slim dark band, "Get the market in your inbox every Friday", with an inline email field, a "Join the Friday email" button and the standard CASL consent checkbox. It posts to the existing Netlify "newsletter" form (same fields and consent text as /newsletter.html), with loc=blog so blog sign-ups can be told apart. Stacks on mobile.
- No gradient or drop shadow on the band. /weekly.html is unchanged and still reachable from the market update posts.

## 2026-12-10: Rate hike thumbnail on the December 9 economists post

Why: both Inside the Numbers posts showed the same card. Jonathan Wallace asked for the rate increase post to use the Rate Hike thumbnail, matching the November one.
- /blog-inside-the-numbers-bank-of-canada-decision-economists-december-2026 now uses assets/img/blog-bank-of-canada-rate-hike-economists-december-2026-card.jpg, the same image as his December 10 LinkedIn post. Blog card and share image only. Title and copy unchanged.

## 2026-12-10: New thumbnail for the mortgage approval post

Why: the old card said "2027 Housing Outlook", the name of another brokerage's report, and Jonathan Wallace asked for a more appropriate title.
- New Artlist card per SOPs/blog-thumbnail-sop.md: a large and a small house side by side, "How Much House?", no shadow or gradient. Saved as assets/img/blog-full-mortgage-approval-midland-2027-card-v2.jpg so browsers don't show the cached one; the old filename holds the same new image.

## 2026-12-10: Full mortgage approval post rewritten, no other brokerages

Why: Jonathan Wallace does not want blogs to use other real estate brokerages as resources, and said the posts are clunky with percentages and hard for everyday people to read.
- /blog-full-mortgage-approval-midland-2027: every REMAX reference is gone (copy, stats box, Q&A, links, meta, schema). Rewritten as a short plain-language story with a credit card comparison. The stats box is removed. Sources are now government pages only. Same URL, title and card image.
- blog.html card, homepage card and llms.txt blurb updated to match.
- Both rules added to the standing rules below, so the daily trending blog follows them.

## 2026-12-10: Private comparables page for 2 Joshua Court, Orillia

Why: Jonathan Wallace asked for a page in the private evaluation format, with no letter of opinion, to walk a client through the home and the sold comparables photo by photo.
- Added /eval/2-joshua-court: the home, then 12 sales from his December 10, 2026 REALM email, newest first. Every listing photo is included at up to 1280 px, and on this page the photo viewer shows the whole photo instead of cropping it. No opinion of value, client name, PDFs or downloads.
- Added the noindex headers and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-12-10: /seller-valuation/ is open to search engines

Why: Jonathan Wallace said the two-step valuation page shouldn't be hidden ("That's the best one"). It had been noindex, nofollow as an ads-only landing page, so it could not earn organic visits.
- _headers: the X-Robots-Tag noindex rules for /seller-valuation are removed.
- seller-valuation/index.html: robots meta is now index, follow.
- Search title and description now name Midland, Penetanguishene and Tiny, the three towns Jonathan wants to own. Nothing visible on the page changed.
- Added to sitemap.xml and llms.txt. No change to the form, its fields or where leads go.

## 2026-12-10: November 2026 monthly market review and town snapshots

Why: the monthly post from Jeff Barr's November stats, approved by Jonathan to publish a day after the weekly.
- New post /blog-market-update-november-2026.html with its card image. The weekly post keeps the latest market update slot; the November card is first in the archive. Blog ItemList rebuilt. The review carries the jw:backfill period-review marker so /market-update-latest stays on the weekly post.
- Five town pages: snapshot box and town box now show November 2026 (data/town-market.json). Jeff's email has no town new or active listing counts, so those lines are out and the town box shows homes sold. The sentence comparing today's prices with 2021 was removed at Jonathan's direction (2021 was the peak market).
- Weekly post (November 30 to December 6) links to the November review. weekly.html monthly reviews, sitemap.xml and llms.txt updated.

## 2026-12-10: Daily trending blog: REMAX 2027 Housing Outlook, buyers borrowing less than their full approval

Why: Daily trending blog: REMAX Canada 2027 Housing Outlook (buyers borrowing below their maximum mortgage approval). Google Trends' Canada and Ontario daily feeds had no real estate terms (sports, celebrity and weather only), so the topic comes from the day's leading Canadian real estate news. The Bank of Canada hike and big-bank prime story was skipped because the site already covers it (December 9 rate decision post, Inside the Numbers post, November big six prime post). Search Console showed mortgage-rate and septic queries in this area. No collision with posts in the last 14 days or open PRs. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 10, 2026" stats block with named sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-full-mortgage-approval-midland-2027 with card image assets/img/blog-full-mortgage-approval-midland-2027-card.jpg.
- Card image is newly generated in the same type layout as the December 9 card (subtitle says north simcoe, not Georgian Bay), using today's REALM listing S14247338 (418 Dominion Ave, Midland; Sutton Group Incentive Realty Inc., another brokerage) as loose scene reference only (older brick home). No listing photo or crop is published, and the listing photo was not uploaded to the image generator.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.
- Fixed blog.html BreadcrumbList: "Blog" is position 2 again. Earlier daily-blog runs had bumped it to 4 by mistake while renumbering the ItemList.

## 2026-12-09: Weekly market update, November 30 to December 6, 2026

Why: the weekly post from Jeff Barr's stats, approved by Jonathan. The November monthly review publishes separately on December 10.
- New post /blog-market-update-nov-30-dec-6-2026.html with its card image.
- blog.html: new post in the latest market update slot, November 23 to 29 moved to the top of the archive, Blog ItemList rebuilt. Homepage and weekly.html cards synced.
- sitemap.xml, llms.txt and the /market-update-latest redirects updated.

## 2026-12-09: AI visibility build 1: proof tables and the cost-to-sell page

Why: Jonathan asked for deep research on AI visibility, executed and merged. 2026 studies of how AI picks agents point to countable proof (reviews, years, sales volume, awards) and tables.
- Six interview pages: a "Jonathan Wallace at a glance" table before "What actually separates agents" (brokerage, home town, career sales, families, award, reviews, a recent result). Dated, linked to the source, and no ranking claim. When the numbers change, change these tables too.
- New page /cost-to-sell-a-home-midland.html: what a Midland seller pays, line by line, with sources. No commission rate is stated. Linked from the Midland sell page, sitemap.xml and llms.txt.
- Waterfront cottage interview page: new question on capital gains when selling a cottage (page and FAQ schema), sourced to the CRA.
- assets/css/styles.css: .glance table style.
- Left alone on purpose: titles and openings of the Midland and Penetanguishene interview pages, because ChatGPT already names Jonathan Wallace from them; RateMyAgent ranking wording (PRs 354 and 300).

## 2026-12-09: Council audit: speed, links, privacy, forms and AI-search fixes

Why: Jonathan asked for a council audit of the site for AEO, functionality, code and speed ("leave no stone unturned").
- New last build step, scripts/finalize_build.py. It runs on Netlify's build copy only, after check_site.py, so nobody has to do anything on new pages. Do not run it before committing (use --check to test).
  - Links: nav and body links go straight to the canonical URL. Netlify was rewriting about.html links to /about, which then 301ed back to about.html on nearly every click. [build.processing.html] pretty_urls is now false.
  - Photos: srcset through Netlify Image CDN, so phones get phone-sized WebP. Originals and src are untouched; a failed resize falls back to the original.
  - Form labels are connected to their fields, a skip link is added, and sitemap lastmod follows each page's dateModified.
- Hero (index.html, home-value.html): the poster is now a WebP picture under the video. Phones were downloading both the 1280 and the 1920 JPG.
- Cookie notice on phones is fixed to the bottom, so it no longer pushes the page down after it loads. Wording, choices and consent behaviour are unchanged.
- /weekly.html was stuck on Oct 26 to Nov 1. scripts/sync_home_slots.py now syncs its card from blog.html in every build.
- Internal files (CHANGELOG.md, the other .md files, /scripts, /netlify, /tests, /content, /watches, /data, /tools, package files) now return 404 on the public site.
- /home-value.html: going Back from step 3 no longer leaves a dead button or sends a second lead, and the "Send the details" button now shows an error if the details did not send.
- google-reviews function: failures are no longer cached and Google's error text is no longer public.
- Phones: long buttons wrap, so resources, vendors, buy and home tours are no longer wider than the screen.
- AEO: the Midland and Penetanguishene interview pages open with the sentence pattern approved earlier today for Tiny, Tay and Wasaga Beach; the Midland "how long to sell" answer leads with 44 days (October 2026); FAQ schema answers match the visible answers; two article authors use the #jonathan @id; sitemap lists /listings/.
- Not changed: RateMyAgent wording and counts (on hold in PRs 354 and 300), tracking tags, colours.


## 2026-12-09: Tighter gaps between sections on every page

Why: Jonathan Wallace asked on Dec 9 to tighten the large gaps between sections (the About page showed about 130px of empty space between "Call or text 705-433-2525" and "Giving back"). Audit of 69 pages at 1440px and 390px: two plain sections in a row stacked a full bottom padding on a full top padding (about 104px, plus a trailing paragraph margin), and the hero, footer and ask pages added more on top.
- assets/css/styles.css: .section padding is now var(--sec-y) = clamp(32px,4vw,52px) (was clamp(28px,4vw,52px)); a plain section directly after a plain section drops its top padding, so the gap is one padding (52px desktop, 36px phone, was 104px and 56px). Next to a coloured band (hero, sand, navy, footer) the plain side uses 65% of that. Same-colour bands touching collapse to one padding. A trailing paragraph or list margin at the end of a section no longer adds space.
- .page-hero padding clamp(48px,6vw,84px) 0 clamp(36px,5vw,64px) is now clamp(44px,5vw,64px) 0 clamp(32px,4vw,48px). .footer top padding 64px is now 48px; a footer with only the legal line no longer adds a 48px gap above it.
- Blog posts and market-history pages: body .post-hero padding 72px 0 56px is now clamp(40px,5vw,60px) 0 clamp(30px,4vw,44px) (set from styles.css so no post file changed). Posts with the .post-scope layout: main bottom padding 24px to 8px, .post-foot top margin 56px to 32px and padding 28px/44px to 22px/32px.
- assets/css/ask.css: .ask-hero padding clamp(40px,6vw,72px) 0 clamp(30px,4.5vw,52px) is now clamp(36px,5vw,56px) 0 clamp(26px,3.5vw,40px); .ask-q bottom padding clamp(28px,4vw,52px) is now clamp(24px,3vw,36px).
- No page markup, fonts, colours or layouts changed. The home page hero and the home-value address box are untouched.
## 2026-12-09: December 9 Bank of Canada rate decision blog updated with the result

Why: The Bank of Canada announced its December 9, 2026 rate decision at 9:45 a.m. ET. Its press release says it increased the target for the overnight rate by 25 basis points to 2.75%, with the Bank Rate at 3% and the deposit rate at 2.70%. The December 7 preview post still framed the decision as a question, with markets pricing about a 90% chance of a hike.

- /blog-bank-of-canada-rate-decision-december-2026: the short-answer block now says the Bank raised the policy rate by a quarter point to 2.75%, its second straight increase (52 words, including the label). The question-style title and H1 are unchanged.
- Stats block is dated December 9, 2026. The policy rate row is 2.75% since December 9, 2026. The market-odds row is now the December 9 decision: hike of 25 basis points, sourced to the Bank of Canada. The big six prime row stays 4.70%, noted as no new prime announced as of December 9, 2026, sourced to RBC's posted prime of 4.700%.
- Payment section now starts from the hike that happened. The $69 and $55 monthly figures stay, and the arithmetic is still labelled as a simple monthly-compounding illustration, not a rate quote.
- FAQ answers in the visible Q&A and in FAQPage JSON-LD now state the hike to 2.75% and that no big six prime change has been announced. The next scheduled announcement is January 27, 2027, from the Bank's press release.
- Byline updated date, article:modified_time and BlogPosting dateModified are December 9, 2026. datePublished stays December 7, 2026.
- Body sections that still spoke about the decision as upcoming were rewritten to the result: next announcement, why the Bank raised rates, and the earlier case for holding. Meta description, og:description and BlogPosting description no longer cite the 90% odds.

## 2026-12-09 (10:45 AM): Inside the Numbers December 9 post rewritten as a story (PR #355)

Why: Jonathan said the blog posts had become hard to read, reading like stacked random facts rather than a story someone would sit and read for 3 to 5 minutes. Clarification: stats may stay in the body if explained in simple terms.

- Body of /blog-inside-the-numbers-bank-of-canada-decision-economists-december-2026 rewritten in first person as a flowing story (about 975 words, byline now says ~5 min read): opening on the 9:45 decision and why it matters on Georgian Bay, one short "In short" summary sentence naming Jonathan and Faris Team, Bank reasoning with Macklem quote and plain-words restatement, economists who agreed, economists who wanted a hold, what comes next, what it means for variable, HELOC, fixed and 2027 renewals with Jonathan's own payment math explained, then his take and a soft invitation. No subheadings in the body, no bullet lists, no stats block or short-answer box.
- Dense detail moved to the Q&A at the bottom: 8 questions (decision, reasons, economists who agreed, economists who wanted a hold, what next, variable payment math, fixed rates, 2027 renewals), answer-first, sources linked. FAQPage JSON-LD matches the 8 visible questions.
- Title, URL slug, card image and series label unchanged, so the Buffer social drafts still point to the same page.
- check_site.py passes.

## 2026-12-09: Inside the Numbers: Bank of Canada raised the rate to 2.75%, what the economists are saying

Why: Jonathan asked for today's Inside the Numbers post to be the after-the-decision breakdown of what economists say about the December 9 Bank of Canada decision (+25 bps to 2.75%). It does not repeat the December 7 post (odds, 1.13% vs 3.2% history, oil, big-city sales, power of sale, delinquencies, jobs, savings) or the December 9 preview (payment math at $500,000 and $400,000). Sources are named and linked inline: Globe and Mail live updates and Reuters (December 9), Canadian Press via BNN Bloomberg, Global News, Dow Jones via Morningstar, Canadian Mortgage Trends, ING, TD Economics via FXStreet, nesto.ca. Written at 10:00 a.m. ET, before Governor Macklem's 10:30 press conference and before big six bank economists' written reactions were indexed; a refresh can add both.

- New post /blog-inside-the-numbers-bank-of-canada-decision-economists-december-2026 (series label series-inside-the-numbers, isPartOf the series, FAQPage JSON-LD mirror) with card image assets/img/blog-inside-the-numbers-bank-of-canada-decision-economists-december-2026-card.jpg (same plate and type as the December 7 card, new subtitle).
- Social crops for Buffer drafts: assets/img/blog-inside-the-numbers-bank-of-canada-decision-economists-december-2026-social-4x5.jpg (1080x1350, instagram and facebook) and -social-16x9.jpg (1200x675, linkedin and google business).
- Added to blog.html (card directly under the skill-managed latest market update slot, and ItemList position 2), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.
- December 7 post now links to this one (update line under its FAQ and a Keep reading link).
- Payment figures are Jonathan's own arithmetic (monthly compounding, 25 years; $450,000 at 4.00% to 4.25% and 4.75%; HELOC $100,000 interest-only; $380,000 renewal over 20 years at 2.50% to 4.50% and 4.00%), stated as assumptions on the page.
## 2026-12-09: AI-search (AEO) fixes: who and where on the home page, three town pages, a new cottage page, home-value heading

Why: Research Bot's Dec 9 citation-gap research (ChatGPT names Jonathan for Midland and Penetanguishene interview pages but not Tiny, Tay or Wasaga Beach), approved by Jonathan on Dec 9.
- Home page: added a visible section just below the hero stats (the address box is still first on screen, and nothing above it moved on mobile or desktop). Heading: "Georgian Bay REALTOR® for Waterfront, Cottage and Home Sales in Midland, Penetanguishene, Tiny, Tay and Wasaga Beach", plus the first-person opener naming Faris Team Real Estate Brokerage and the five towns. The form heading "What's my home worth?" is unchanged.
- Tiny Township, Tay Township and Wasaga Beach "which real estate agent should you interview" pages: the first (bold) sentence of the answer block now names Jonathan Wallace, REALTOR® with Faris Team Real Estate Brokerage, and the town. Updated date is December 2026 and Article dateModified is 2026-12-09. No ranking or rating claims were added or changed on these pages.
- New page /which-real-estate-agent-should-you-interview-to-sell-a-waterfront-cottage-on-georgian-bay, built on the Tiny Township interview template (answer block, four criteria, seven cottage questions, proof band, eight-question FAQ with FAQPage, Article, BreadcrumbList, RealEstateAgent and Person JSON-LD). It uses existing site photos and links the two existing cottage and waterfront case studies. Its proof line uses the figures confirmed on RateMyAgent on 2026-12-09 (4.97, 15 reviews, #1 in Penetanguishene, #2 in Midland).
- The new page is linked from the five town interview pages ("Also interviewing" line), the home page and /sell.html interview lines, and /resources.html. Added to sitemap.xml (and lastmod 2026-12-09 for the Tiny, Tay and Wasaga pages), both lists in llms.txt, and a .html to pretty-URL redirect in netlify.toml.
- /home-value.html: added a visible heading, "Home values in Midland, by Jonathan Wallace, REALTOR®, Faris Team Real Estate Brokerage", with a two-sentence intro, in its own section below the form. The address box and form are still first.
- Not changed in this PR: the "#1 in Midland" RateMyAgent wording and the 4.96/16 figures elsewhere on the site. RateMyAgent live on 2026-12-09 shows Jonathan #2 in Midland (9 clients, behind Brian Huma), #1 in Penetanguishene (4 clients), 4.97 from 15 reviews. See the separate PR for that wording.

## 2026-12-09: Home page "who and where" block moved off the visible home page

Why: Jonathan (Dec 9, 10:36 AM): "I dont want this text here on the website... add it somewhere else where the AI can find it". The block was the one added earlier today below the home page stats strip.
- Removed the visible home page section (heading "Georgian Bay REALTOR® for Waterfront, Cottage and Home Sales in Midland, Penetanguishene, Tiny, Tay and Wasaga Beach" plus the first-person paragraph) from index.html. Nothing is hidden with CSS; the markup is gone. The hero and stats strip are unchanged.
- Home page RealEstateAgent JSON-LD (#agent): added "description" with the exact paragraph, and "knowsAbout" (waterfront home sales, cottage sales, home sales, Georgian Bay waterfront property, and the five towns). areaServed already listed Midland, Penetanguishene, Tiny Township, Tay Township and Wasaga Beach, and is unchanged.
- Home page meta description, og:description and twitter:description now read: "Georgian Bay REALTOR®, Faris Team Real Estate Brokerage: waterfront, cottage and home sales in Midland, Penetanguishene, Tiny, Tay and Wasaga Beach." (148 characters).
- llms.txt home page entry now carries the same heading facts and the exact paragraph.
- About page: the same heading and paragraph are now visible copy in a section between "Giving back" and "What I stand for".

## 2026-12-09: Faris Team listings drop one

Why: daily Faris Team listings sync with REALTOR.ca. 5395 Line 8 N, Oro-Medonte is no longer on REALTOR.ca. Confirmed 2026-12-09: it was missing from the office map search, the MLS search for S13754446 lands on a page that says the listing no longer exists, the direct URL 404s, and address searches are empty. No relist.
- Removed 5395 Line 8 N, Oro-Medonte, MLS S13754446 (REALTOR.ca ID 30245520).
- Faris Team cards on /listings/ go from 51 to 50. The file updated date is 2026-12-09, and the file note count is 50. No other listings changed. Jonathan Wallace's own listings are unchanged.
- 47 Georgias Walk, Tay (REALTOR.ca ID 30565959, MLS S14229432) is still on the office search and is still skipped as one of Jonathan Wallace's own listings.

## 2026-12-09: Daily trending blog: CMHC rental market report, vacancy rate highest since 1997

Why: Daily trending blog: CMHC rental market report and rental vacancy rate. Google Trends was rate-limited (HTTP 429) and its Canada and Ontario daily feeds had no real estate terms, so the topic comes from the day's leading Canadian real estate news (CMHC 2026 Rental Market Report, December 8, 2026, covered by CBC News and The Globe and Mail). Search Console showed only an "investment property realtor" query in this area. No collision with posts in the last 14 days or open PRs. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 9, 2026" stats block with named sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.

- New post /blog-rental-vacancy-rate-midland-2026 with card image assets/img/blog-rental-vacancy-rate-midland-2026-card.jpg.
- Card image is newly generated in the same type layout as the December 8 card (subtitle says north simcoe, not Georgian Bay), using today's REALM listing S14244328 (817 Eighth Ave, Tay; another brokerage) as loose scene reference only. No listing photo or crop is published.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot synced by scripts/sync_home_slots.py.
## 2026-12-08: Removed realtor lingo "CMA" from visitor-facing copy

Why: Removed realtor lingo 'CMA' from visitor-facing copy at Jonathan's request ("Nobody understands the lingo CMA. Change that on the website. That's realtor lingo.").

- Booking button "Book an in-home evaluation (full CMA)" now reads "Book an in-home evaluation" on /contact.html ("Book a time / Pick the door that fits"), /thank-you.html, and the five "which real estate agent should you interview in..." pages (Midland, Penetanguishene, Tay Township, Tiny Township, Wasaga Beach).
- /blog-selling-your-home-in-midland: "a current comparative market analysis of your specific home" is now "a current, detailed report on what your specific home would sell for"; "The foundation is a comparative market analysis: recent solds..." is now "The foundation is a detailed report on what your home would sell for: recent sales...".
- /blog/get-ready-to-sell-in-spring/get-your-number/: checklist and HowTo schema "Review a fresh comparative market analysis" is now "Review what homes like yours have recently sold for"; FAQ (visible and FAQPage schema) "we'll go over a fresh comparative market analysis based on..." is now "we'll go over a fresh look at what homes like yours have sold for and...".
- Printable spring seller checklist PDF (assets/downloads/spring-seller-checklist.pdf): "Review pricing (fresh CMA) with Jonathan" is now "Review a fresh home evaluation with Jonathan".
- Left alone: the Calendly booking URL slug (.../jonathan-wallace-in-home-evaluation-full-cma), which is Calendly's own event link and is not shown as text, and the noindex AI 30 Days realtor bootcamp kit (ai-30-days/, robots-disallowed) where "CMA prep" is written for agents.

Also: foreign buyer ban reel cache-bust. The reel was swapped in place on Dec 7 (PR #348) to the Ontario CTV background, but the poster still used ?v=2 and the mp4 had no version, so browsers that cached them for 7 days could still show the old B.C. version.
- Every reference to /assets/img/ask/is-the-foreign-buyer-ban-ending.jpg is now ?v=3 (index.html card, ask/index.html og:image and card, the ask/*.html related cards, and the video's own og:image, JSON-LD thumbnailUrl and poster).
- The mp4 <source> on ask/is-the-foreign-buyer-ban-ending.html is now ?v=3. The JSON-LD contentUrl is unchanged.
- scripts/build_ask.py got per-video overrides (POSTER_V_BY_SLUG, VIDEO_V_BY_SLUG) so a rebuild keeps ?v=3 on this video only.

## 2026-12-08: Daily trending blog: Ontario new home HST rebate ending March 31, 2027

Why: Daily trending blog: Ontario new home HST rebate ending March 31, 2027. Google Trends was rate-limited (HTTP 429), so the topic comes from Ontario 2026 Fall Statement coverage (Torkin Manes via Legal 500, December 1, 2026) and the site's own Search Console queries about new builds and builders in Penetanguishene, Wasaga Beach and North Simcoe. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 8, 2026" stats block with named sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.
- New post /blog-ontario-new-home-hst-rebate-2027 with card image assets/img/blog-ontario-new-home-hst-rebate-2027-card.jpg.
- Card image is newly generated in the same type layout as the December 7 card (subtitle says North Simcoe, not Georgian Bay), using today's REALM listing S14240106 (Lot 43 Explorers Landing, Tiny) as loose scene inspiration only. No listing photo or crop is published.
- Added to blog.html (card and ItemList), sitemap.xml and llms.txt. Homepage slot 2 synced by scripts/sync_home_slots.py.

## 2026-12-07: Home-value form changes, "Certified Luxury Agent" award, and rotating reviews

Why: Jonathan's follow-up asks on /home-value.html and the awards list.

- Home-value form, step 3: the visible label "2020 or later" now reads "2020 or newer" in the kitchen, bathroom, roof, windows and furnace age questions. Each option's submitted value stays "2020 or later", so leads into Follow Up Boss and the Make scenario do not change.
- Confirmation step: the heading now reads "We received your request." (the page script used to write "You're set."). The 24-hour review line stays under it. A new line sits above the "Book an in-home evaluation" button: "If an in-person visit feels right for you now, you can book one right into my calendar."
- The separate Friday email (newsletter) sign-up box on the confirmation step is removed, per Jonathan. The newsletter form is not sent from this page any more. Nothing hidden was added.
- The required consent checkbox next to the "Email me my home value" button now reads: "I agree to be contacted by Jonathan Wallace about my home's value. By submitting, you agree to get my weekly market update by email. Unsubscribe anytime. (CASL)". The checkbox name and value are unchanged.
- "Certified Luxury Agent" is added as a badge after the existing awards on every page that shows the award badges (12 badge rows), and to the Person schema "award" list (87 lists) and assets/data/stats.json. Same style, no logo, no certifying body named.
- Reviews: the homepage and /home-value.html review rows now rotate. A small script (assets/js/reviews-rotate.js) picks 3 reviews at random on load from that page's pool in assets/data/reviews.json. The static HTML still shows 3 RateMyAgent reviews, so no-JS users and crawlers see reviews. The row height is locked before the swap so the page does not jump. The two pools do not overlap:
  - Homepage pool (7): RateMyAgent Rachael Bebb and Shane & Danielle Steenhoek, plus Google reviews from Matt, Cheryl, Francesco, Carol and vishwas.
  - Home-value pool (6, seller-leaning): RateMyAgent Daniel Landry, plus Google reviews from Wendy, Ruth, Dan (sellers) and Brenda and Paul (bought and sold).
  - Google review text comes from Jonathan's Google review card captures (/workspace/google-review-cards/google-reviews-full.json), copied verbatim, long ones trimmed with an ellipsis. Google cards use the same card design with a Google source label. The live Google reviews function is broken (Places API billing is not enabled), so the pool is static.


## 2026-12-07: Foreign buyer ban reel: Ontario article behind Jonathan instead of the B.C. one

Why: Jonathan said, "Change the background on the buyer ban to an ontario article, not BC". The reel had a Global News headline about the B.C. housing market behind him.

- Re-rendered the reel from his original green-screen clip (same cuts, same punch-in zooms, same audio and timing) over a new background: the CTV News article "New exemption allows foreign buyers to purchase new homes but will it help affordability?: experts" by Michael Serapio (Canadian Press), published Nov. 8, 2026, https://www.ctvnews.ca/canada/article/ottawa-relaxes-rules-on-foreign-buyers-but-affordability-challenges-still-remain/ . It is built from the live page, with a Toronto condo photo and Ontario's 25 per cent foreign buyer tax in the story. The Faris Team banner stays on top as before.
- Replaced /assets/video/ask/is-the-foreign-buyer-ban-ending.mp4 (720x1280) and the poster /assets/img/ask/is-the-foreign-buyer-ban-ending.jpg in place. Same page, transcript, titles and paths, so no HTML changed.

## 2026-12-07: Small pill buttons under the homepage hero headline

Why: Jonathan asked, "Can the current listings, contact me be smaller buttons?" The links under the hero subline were fairly large underlined text.

- On the homepage hero, "Current listings", "Contact" and "Text me" are now small pill buttons: about 13.4 px Nunito Sans (12.8 px on small phones), 6 px by 14 px padding (6 px by 12 px on small phones), a thin gold (#C9A96A) border, a light dark see-through fill and no underline. They sit on one line on desktop and on a 390 px phone.
- Labels, links and the rest of the hero are unchanged. No form was touched.

## 2026-12-07: Private page for 17 Henry Ball Court, Oro-Medonte

Why: Jonathan Wallace asked for the landing page.
- Added /eval/17-henry-ball-court from the supplied folder, unchanged. Opinion is $950,000 to $1,075,000. Suggested list price is not higher than $1,100,000. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-12-07: Home value is the homepage hero; brighter video; thin see-through stats; home-value form in its own section

Why: Jonathan said the homepage video looked "behind a filter", the stats bar was too tall, the home evaluation should be easy to find in the main header, the multi-step form opened into "weird formatting" inside the hero, the site is "too wordy", and two videos in the same suit sat side by side. He asked to merge these fixes.

- Homepage hero is now the home-value hero: eyebrow (Midland, Penetanguishene, Tiny, Tay, Wasaga Beach), h1 "What's my home worth?", "A local read, not a computer's guess.", a small row of links (Current listings, Contact, Text me) and a white card with the address box and the gold "Get my value" button. The old hero buttons are gone ("Price my home" is replaced by the card). Title, meta description and schema are unchanged. The old h1 "Thinking of selling on Georgian Bay?" no longer appears on the page.
- The hero address box never expands in the header. On the homepage, clicking or tapping the box, pressing Enter, or pressing "Get my value" goes to /home-value.html#start with the cursor in the real address field and the typed address filled in. The address travels in sessionStorage (not the URL). The URL is /home-value.html?src=homepage#start plus any utm_*, gclid and fbclid already on the homepage URL. Keyboard focus alone does not navigate. Without JavaScript the box is a plain GET form to /home-value.html#start. Script: assets/js/hv-hero-go.js. On /home-value.html the same hero box scrolls to the form section below and focuses the field.
- /home-value.html: the whole wizard (steps 1 to 3, the finish panel and the Friday email box) now sits in a full-width section under the hero (id="start") instead of inside the hero card. The numbered step indicator stays across the top (1 Address, 2 Contact, 3 Sharpen). The forms home-valuation, home-valuation-details and newsletter, every field name, hidden field, the honeypot, the action and assets/js/home-value.js are unchanged and moved as-is.
- Brighter video: the full-frame dark tint is replaced by a soft left-side scrim behind the headline (stronger on the left, clear on the right and over the water), a small text shadow, and brightness 1.07 / saturate 1.12 on the video and poster. The video crop sits lower (object-position 62%, 58% on mobile) so more water shows. h1, eyebrow, subline and link text measure at least 4.5:1 against the brightest 2 percent of pixels behind them on the worst of 8 frames, with the text shadow ignored.
- Stats bar: thinner (about 73 px tall on desktop) and semi-transparent (rgba 0.55 with a 6 px blur), laid over the bottom of the video, on both the homepage and /home-value.html. Same four stats and wording on each page. On mobile it is a 2 by 2 grid below the card.
- Video order: the Straight Answers strip and the /ask/ hub now run foreign buyer ban, septic, price for today's buyer, so the two videos in the tan jacket (foreign buyer ban, price for today's buyer) are no longer side by side. Set in content/ask-videos.json. build_ask.py output was applied as a diff only, so the Google Fonts preconnect lines removed in #330, the /weekly.html link and the extra blank line in llms.txt did not come back.
- Copy trimmed on the homepage: the home tours paragraph is now "Honest walkthroughs of Georgian Bay homes on YouTube. Here are the newest three." The insights, "Meet Jonathan" and valuation call-to-action paragraphs are shorter. Headings, numbers, buttons and schema are unchanged.
- /home-value.html: removed the sentence "It is a local read, not a robot's guess." from the finish panel, and changed the hero h1 to "What's my home worth?".

## 2026-12-07: Active listings on /listings/ grouped by town and neighbourhood

Why: Jonathan asked to break the active listings into neighbourhoods so people can search more easily.

- /listings/ now has filter buttons at the top (All, then Midland, Penetanguishene, Tiny, Tay and Nearby areas, each with a count). Picking Tiny or Tay shows its neighbourhood buttons (Lafontaine, Wyevale, Rural Tiny; Port McNicoll, Victoria Harbour, Waubaushene, Rural Tay). Nearby areas splits by town (Barrie, Blue Mountains, Essa, Georgian Bay, Orillia, Oro-Medonte, Severn).
- Every group is plain HTML with a heading and an anchor, for example /listings/#lafontaine, so the page reads with no JavaScript and a link opens straight to a group. With JavaScript the buttons are real buttons with aria-pressed, and they wrap on mobile.
- Jonathan's own listings and the Faris Team cards now sit together in the groups (own cards first). The "Featured this week" block and the "More homes from the Faris Team" section are gone. The intro line is now one short sentence.
- Neighbourhoods come only from the listing's own page (Community fact) or REALTOR.ca (the bracket in town, or the url community). Nothing is guessed. Streets named Lafontaine or Tiny Beaches stay under Rural Tiny.
- New data: assets/data/own-listings.json, and a neighbourhood field on every entry in assets/data/faris-team-listings.json. New entries without the field are placed from the bracket in town or the REALTOR.ca url.
- New scripts/build_listings_index.py builds the cards from the two data files (it runs in the Netlify build before check_site.py, and check_site.py fails if listings/index.html is out of date). assets/js/faris-team-listings.js is removed; assets/js/listings-filter.js replaces it. Listing facts, prices and MLS numbers are unchanged. See "How /listings/ is grouped" in README.md.
- Daily Faris Team sync: keep editing assets/data/faris-team-listings.json, then run python3 scripts/build_listings_index.py and commit listings/index.html with it.

## 2026-12-07: Homepage hero now uses the looping Georgian Bay video

Why: Jonathan liked the two-shot Artlist loop on /home-value.html and asked for it as the banner on the main page.

- The homepage hero background is now the same muted, looping video (wide drift over the bay, then a closer boat with its wake). It reuses the files in assets/video/hv-hero-artlist-* and assets/img/hv-hero-artlist-poster-*.
- Desktop gets the 1920 by 1080 MP4, mobile (860 px and under) the 720p WebM or MP4. Reduced motion, data saver, or JavaScript off show only the poster still.
- The existing dark overlay stays, so the text keeps strong contrast. The headline, copy, buttons and links did not change, and "Price my home" stays above the fold on mobile.

## 2026-12-07: Home-value hero, shorter with a looping Georgian Bay video

Why: Jonathan asked for a shorter hero on /home-value.html with a calm, looping background video of Georgian Bay. After seeing the first Artlist clips he said they looked fake and the boats were too fast, but the background looked good. He asked for about 5 seconds at that angle with the camera moving, then a cut to a closer boat driving with its wake behind it. This is a draft for his review. Nothing is merged or live until he approves the clip in his own words.

- The hero no longer fills the screen on desktop. It is now as tall as its content (about 310 px at 1440 by 900, down from about 830 px). On mobile it stays about the same height, and the address field and Get my value button stay above the fold. Jonathan approved this shorter height.
- The background is a muted, looping 16:9 video (autoplay, playsinline) behind the existing dark overlay. Desktop gets a 1920 by 1080 MP4, mobile (860 px and under) gets a 720p WebM or MP4 chosen by media query on the source tags. A poster JPG shows first.
- Visitors with reduced motion, data saver on, or JavaScript off see only the poster.
- The "Get my value" button is slimmer: 46 px tall, an 8 px radius like the address field instead of a full pill, and medium-weight text. Same label, colour and form.
- The section heading "A local read, not a robot's guess" is now "Someone who knows your street", so it no longer repeats the hero subline.
- The video is now the two-shot Artlist edit (Kling 4.0), 8.8 seconds:
  - Shot A, about 5 seconds: the wide aerial angle from Jonathan's reel frame, with a slow sideways camera drift and small boats moving slowly.
  - Shot B, about 4.6 seconds: a closer aerial of a white motorboat crossing the frame with a white wake behind it, with a granite and pine shoreline.
  - The two shots are joined by a 0.8 second crossfade. The end dissolves over 0.8 seconds back to the first frame of Shot A, so the loop has no jump.
  - Files: assets/video/hv-hero-artlist-desktop.mp4, hv-hero-artlist-mobile.mp4, hv-hero-artlist-mobile.webm, and posters assets/img/hv-hero-artlist-poster-1920.jpg and -1280.jpg.
- The earlier stopgap backup loop (assets/video/hv-hero-backup-*.mp4/.webm, with posters hv-hero-poster-*.jpg) is still in the repo but no longer referenced. To go back to it, point the source data-src values and the poster tags in home-value.html at the backup files.
- Every form field, name, id and the form action are unchanged from main.
## 2026-12-07: Three new reels on the site (foreign buyer ban, price for today's buyer, septic)

Why: Jonathan Wallace sent three finished 9:16 talk-to-camera reels and asked for them to be added to the website. Draft only, not merged.

- Three new Straight Answers pages, built from content/ask-videos.json in the same layout as the rest of the library (video, short answer, CTA, full transcript, VideoObject with transcript, FAQPage, Breadcrumb):
  - /ask/is-the-foreign-buyer-ban-ending (Market, 1:01)
  - /ask/price-for-todays-buyer (Selling, 0:56)
  - /ask/septic-pump-out-before-listing (Selling, 1:06)
- Hub /ask/ and the homepage Straight Answers strip list the three first. The strip shows the six newest, so the CREA forecast, boating and winter-pull videos move off the homepage strip (they stay on /ask/). The "More straight answers" cards on the older /ask pages now lead with the new videos in the same topic.
- Pricing reel also embedded on /sell.html, in a new section before "Sell your home in your town": video left (about 300px wide), heading, two-sentence description, collapsed transcript, link to the /ask page, plus VideoObject.
- Septic reel also embedded on /blog-septic-clauses-real-estate-offers.html, after the "For sellers, the smartest move is getting the pump and inspection done before you list" paragraph, same block and VideoObject.
- Foreign buyer ban reel is on its /ask page, the hub and the homepage strip only. The site has no blog or market page about the ban.
- Media: assets/video/ask/<slug>.mp4 (H.264 720x1280, 30fps, AAC mono 96k, faststart; 7.0 MB, 6.9 MB and 8.4 MB, down from 80 MB, 84 MB and 148 MB) and posters assets/img/ask/<slug>.jpg from the opening frame.
- Transcripts are from the video audio, lightly cleaned, Canadian spelling (neighbour).
- sitemap.xml: added the three /ask pages; lastmod 2026-12-07 on /ask/, the homepage, /sell.html and the septic blog. llms.txt: three new Straight Answers lines.
- scripts/build_ask.py was not changed. It still adds Google Fonts preconnect lines to /ask pages and a blank line to llms.txt when run; those side effects were left out of this change.

## 2026-12-07: Town page stats layout

Why: Jonathan asked to drop the full-width gold home-evaluation bar on the live town pages, take the source line off the stat cards, and retire the stale county-wide strip. The cards already show each town's October 2026 board figures.
- Midland, Penetanguishene, Tiny Township, Tay Township, and Wasaga Beach: removed the Book a home evaluation bar and the September 14 to 20 county strip. The header Price My Home button stays.
- Under the three stat cards, a small text link points at /market-update-latest (the week of November 23 to 29, 2026). The As of October 2026 date stays.
- The note that Midland and Penetanguishene are reported together, and that Tay and Tiny are reported together, plus that the figures are averages, now sits in small print in the footer with a plain source line. It is not a prominent link and it is not in schema.
- scripts/render_town_week.py writes the same card and footer note from data/town-market.json.

## 2026-12-07: Home-value hero, review cards, award row, byline crop

Why: Jonathan asked for the home-value tool to be the first thing on the page, the way Faris Team leads with an address field. The same change covers the review cards, the award row, the RateMyAgent figure, and the sign-off photo.

- /home-value.html opens on the North Simcoe hero photo with a short heading, one line of subhead, the address field, and a gold Get my value button. Contact, optional details, the star line, the review cards, the award row, and the byline sit below that first screen or inside the later steps. Form names home-valuation and home-valuation-details, and every existing field name, stay as they were. There is still no instant price.
- Review cards now follow the shape of a Google review: initial avatar, name, the stars that review actually has (these three are 5 out of 5), the posted date, and the text. The source mark matches the source. Daniel Landry, Rachael Bebb, and Shane and Danielle Steenhoek are RateMyAgent reviews and link to those reviews. The Google G is used only if the Places function returns reviews from Jonathan's Google profile. It currently returns none. No Review or AggregateRating schema was added. A rating on his own page from these testimonials would be self-serving, and the reviews were not written on this site.
- The four award badges leave the form card. On the home-value page and on seller-valuation they sit in one row on a wide screen and a 2 by 2 grid when the row is narrow.
- The RateMyAgent profile checked on December 7, 2026 shows 4.97 from 15 verified reviews. assets/data/stats.json is that figure, as of December 2026. The home-value star line, the seller-valuation proof line, and the stat tiles that read the file use it. Older posts that said 4.96 from 16 as of November 2026 were left as dated statements.
- The round sign-off photo is a new crop of the full headshot, with the head centred and the shoulders in the circle. The gold ring stays. The old 160 pixel crop is no longer used for that circle.

## 2026-12-07: Inside the Numbers with Jonathan Wallace (first post)

Why: Jonathan decided the post should not name or highlight where its national figures come from and that he is the source. He named the series "Inside the Numbers with Jonathan Wallace".
- Post renamed to /blog-inside-the-numbers-bank-of-canada-rate-hike-december-2026, with Netlify 301s from the old URL (with and without .html). Card image is assets/img/blog-inside-the-numbers-bank-of-canada-rate-hike-december-2026-card.jpg: same plate and type layout, headline INSIDE THE NUMBERS with NUMBERS in gold, NORTH SIMCOE kicker, handle at top.
- Removed every mention of the research report, its publisher and its author from the page, meta and og tags, schema, FAQ, source list, cards and llms.txt. Numbers are framed as Jonathan's read of the national data. The body is rewritten in his voice with a different section order.
- Series label: add class `series-label series-inside-the-numbers` to the `.kicker` paragraph (`<p class="kicker series-label series-inside-the-numbers">Inside the Numbers &middot; with Jonathan Wallace</p>`), styled in the post's inline style block (bold Nunito Sans, gold underline). Reuse it and the schema `isPartOf` CreativeWorkSeries on future posts in the series.
- Blog index card, homepage slot, sitemap and llms.txt updated to the new URL and title.

## 2026-12-07: First daily trending blog on the December rate decision

Why: Jonathan Wallace asked for a post on the December 7 national economic and housing numbers. Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 7, 2026" stats block, FAQ with FAQPage JSON-LD, BlogPosting, Person, RealEstateAgent and Breadcrumb schema.
- New post (later renamed, see the entry above) with a generated scene card image. The data is restated in Jonathan's words and no chart or table is reproduced.
- Added to blog.html (first card after the latest market update, ItemList), sitemap.xml and llms.txt. Homepage slot 2 synced by scripts/sync_home_slots.py.

## 2026-12-07: Top 10% of Faris Team Agents

Why: Jonathan asked to add one more Faris Team award beside the three already listed, and to show the awards as a badge row that can hold an image later.
- The fourth name is Top 10% of Faris Team Agents. The other three stay exactly as written.
- The badge row is on the home-value trust strip, the seller-valuation proof, the about recognition row, the homepage, the Friday email pages, and the interview proof lists. Each badge has an empty art slot. Drop an image inside `award-badge__art` when the official artwork arrives. The about page keeps the existing Readers' Choice emblem in that slot.
- Person and RealEstateAgent schema `award` arrays include the new name. The Paul Harris Fellow stays first on the about-page Person entry.

## 2026-12-07: Faris Team Rookie of the Year and Platinum + Masters Club 2026

Why: Jonathan asked to list two Faris Team awards with the existing Readers' Choice award.
- Trust strip on /home-value.html, the seller-valuation proof line, the Friday email page, and the about and homepage recognition lines now read: 2025 Midland Readers' Choice Best Realtor, Faris Team Rookie of the Year, Platinum + Masters Club 2026. Rookie of the Year has no year added.
- Person and RealEstateAgent schema `award` is now those three names. The Paul Harris Fellow stays on the about-page Person entry.
- About copy, the town intros that already named the Readers' Choice award, the interview proof lists, and the stats and brand notes use the same wording.

## 2026-12-07: Faster first paint, home-value steps, town stats, mobile bar, reviews, listing alerts

Why: seven experience fixes, plus a sharper home-value form modelled on the shape of a multi-step evaluation (address, then contact, then optional details) without an automated price.

- Fonts: the site uses Playfair Display and Nunito Sans. Those Latin subsets are now self-hosted in assets/fonts with font-display: swap. Google Fonts stylesheets are gone, including the render-blocking @import in styles.css. The look stays the same families.
- Images: community and key hero photos have smaller WebP files, srcset, lazy-loaded cards, and explicit dimensions. Homepage and town heroes preload the mobile size.
- /home-value.html is three steps. Step 1 is the address (Google Places autocomplete through /.netlify/functions/places-address when GOOGLE_PLACES_API_KEY is set for Functions; otherwise the plain address box). Step 2 is the contact gate and posts the existing Netlify form home-valuation. Step 3 is optional tap chips and posts home-valuation-details. Skip still leaves the lead in place. New fields are in the static form markup: normalized_address, lat, lng, postal_code, municipality, waterfront, lot_size, year_built, water_source, sewer, garage, kitchen_year, bathroom_year, roof_year, windows_year, furnace_year, condition, reason, out_of_area, and the UTM / click-id / landing_page / referrer fields. Existing field names are unchanged. Addresses outside Midland, Penetanguishene, Tiny, Tay, Wasaga Beach, Oro-Medonte, Severn, Springwater and Orillia still submit, with out_of_area=yes. Waterfront, 5+ acres, or 3,000+ sq ft shows a note to book an in-home visit. The finish screen uses the first name, explains the 24-hour personal letter, and embeds the existing Calendly in-home evaluation. Honeypot stays. Cloudflare Turnstile is not a Netlify Forms control (honeypot and reCAPTCHA are), so Turnstile was not added. No AggregateRating schema: a self-serving rating on Jonathan's own entity is blocked by the site check, and the reviews are shown as quotes only.
- Town pages: a dated market box from data/town-market.json (October 2026 averages already on the pages; no median, because the reports do not publish one). Regenerate with scripts/render_town_week.py. Sub-area blurbs use facts already on the site. Listing alerts reuse the newsletter form with a listing_alert field. There were no property-type landing pages in the repo to attach that form to.
- A phone-only Call / Text / Book bar, with body padding so it does not cover the page, and it lifts if the cookie notice crosses it. data-ga4 events: mobile_bar_call, mobile_bar_text, mobile_bar_book.
- Sell, buy, and the five town pages show the three RateMyAgent reviews already published on the homepage, copied in full.

## 2026-12-07: Fix December 9 Bank of Canada card subtitle to North Simcoe

Why: standing Oct 9 rule. Multi-community thumbnails never say "Georgian Bay"; they say "North Simcoe." The daily trending blog card at assets/img/blog-bank-of-canada-rate-decision-december-2026-card.jpg had the subtitle "what a hike means for georgian bay mortgages." The subtitle is now "what a hike means for north simcoe mortgages," with the same casing, font, size, colours and layout. The scene is unchanged. The post title, H1 and body were left alone. Same filename so OG and card references still work.

## 2026-12-07: Daily trending blog: Bank of Canada rate decision, December 9, 2026

Why: daily trending real estate blog routine. The Bank of Canada's December 9 decision is the dominant Canadian housing search topic this week (hike odds at 90%, coverage across The Canadian Press, Reuters and The Globe and Mail), and the site's top Search Console query for November 23 to December 6 was "canadian big six bank predictions" (118 impressions). Built for AEO: question-style title and H2s, a quotable answer block, a dated "as of December 7, 2026" stats block with sources, FAQ with FAQPage JSON-LD, BlogPosting, Person and RealEstateAgent schema.
- New post /blog-bank-of-canada-rate-decision-december-2026 with card image assets/img/blog-bank-of-canada-rate-decision-december-2026-card.jpg.
- Card image is newly generated, using today's REALM new listing S14239312 (Port McNicoll, Tay) as a scene reference only. No listing photo or crop is published.
- Added to blog.html (card and ItemList, now 87 items), sitemap.xml and llms.txt. Homepage slot 2 synced by scripts/sync_home_slots.py.

## 2026-12-06: Faris Team listings drop one

Why: 24 Laurie Crescent, Barrie is no longer on REALTOR.ca. Confirmed 2026-12-06: the listing page 404s as no longer existing, and MLS and address searches are both empty. No relist.
- Removed 24 Laurie Crescent, Barrie, MLS S13861836 (REALTOR.ca ID 30364454).
- Faris Team cards on /listings/ go from 52 to 51. The file updated date is 2026-12-06, and the file note count is 51. No other listings changed. Jonathan Wallace's own featured listings are unchanged.
- No hard-coded card count of 52 on /listings/ or in assets/js/faris-team-listings.js. The cards render from the JSON.

## 2026-12-05: Faris Team listings drop one

Why: 1697 Champlain Road, Tiny is no longer on REALTOR.ca. Confirmed 2026-12-05: the listing page 404s as no longer existing, and MLS and address searches are both empty. No relist.
- Removed 1697 Champlain Road, Tiny, MLS S13808076 (REALTOR.ca ID 30305231).
- Faris Team cards on /listings/ go from 53 to 52. The file updated date is 2026-12-05, and the file note count is 52. No other listings changed. Jonathan Wallace's own featured listings are unchanged.

## 2026-12-04: 8 Joliet Crescent listing page disabled

Why: MLS S13792562 ($874,900) is no longer on REALTOR.ca (MLS and address searches empty). Reversible disable: page file kept; /listings/8-joliet-crescent-tiny (slash, .html) now 302 to /.

## 2026-12-04: Faris Team listings drop two

Why: daily Faris Team listings sync with REALTOR.ca. Two listings are no longer on REALTOR.ca. MLS and address searches are both empty.
- Removed 8 Joliet Crescent, Tiny, MLS S13792562 (REALTOR.ca ID 30288163). MLS and address searches are empty.
- Removed 722 Aberdeen Boulevard, Midland, MLS S13805682 (REALTOR.ca ID 30302716). MLS and address searches are empty.
- Faris Team cards on /listings/ go from 55 to 53. The file updated date is 2026-12-04, and the file note count is 53. No other listings changed. Jonathan Wallace's own featured listings are unchanged.
- No hard-coded card count on /listings/ or in assets/js/faris-team-listings.js. The cards render from the JSON.

## 2026-12-02: Disable 2104 Newton Street listing page

Why: scheduled listing pages check. REALTOR.ca MLS S13767534 returns "no longer exists" and an address search finds nothing. Page file kept; /listings/2104-newton-street-tay and .html now 302 to the homepage in netlify.toml. Reversible by restoring the 200 rewrite and 301s. No other site links pointed to the page.

## 2026-12-02: Faris Team listings relist four, drop one

Why: daily Faris Team listings sync with REALTOR.ca. Four listings were relisted under new MLS numbers at the same price. 2104 Newton Street, Tay is gone.
- Pcl 88-1 Sec M21; Lt 88 Pl M21 Tiny ($179,900, vacant land): MLS S13432212 to S14221566, REALTOR.ca URL now ID 30557732. Address, town, price, beds, baths, type and card order unchanged. The new highres photo returns HTTP 200.
- Lt 13 Pl 1207 Tiny ($219,900, vacant land): MLS S13432270 to S14221554, REALTOR.ca URL now ID 30557730. Address, town, price, beds, baths, type and card order unchanged. The new highres photo returns HTTP 200. This closes the December 1 note that left these two Tiny lots on the old MLS numbers because the new numbers were not confirmed.
- Ph7 - 111 Worsley Street, Barrie ($395,000, condo): MLS S13712928 to S14209520, REALTOR.ca URL now ID 30544736. Address, town, price, beds, baths, type and card order unchanged. The new highres photo returns HTTP 200.
- 1490 Champlain Road, Tiny ($974,900, house): MLS S14108136 to S14195958, REALTOR.ca URL now ID 30529781. Address, town, price, beds, baths, type and card order unchanged. The new highres photo returns HTTP 200.
- Removed 2104 Newton Street, Tay, MLS S13767534 (REALTOR.ca ID 30260520). The REALTOR.ca page 404s as no longer existing, and MLS and address searches are empty.
- Faris Team cards on /listings/ go from 56 to 55. The file updated date is 2026-12-02, and the file note count is 55. No other listings changed.

## 2026-12-01: Weekly market update, November 23 to 29, 2026

Why: weekly Simcoe County market update from the brokerage's weekly stats.
- Added /blog-market-update-nov-23-29-2026.html ("Midland Real Estate: Fewest New Listings of 2026 as a December Rate Hike Looms"), with card image assets/img/market-nov-23-29-2026-card.jpg (Artlist render styled after Jonathan Wallace's photo).
- blog.html: new post in the LATEST MARKET UPDATE slot; Nov 16 to 22 moved to the top of MARKET UPDATES ARCHIVE; Blog ItemList JSON-LD rebuilt from the visible card order.
- Homepage cards synced with scripts/sync_home_slots.py. sitemap.xml, llms.txt and the /market-update-latest redirects point to the new post.

## 2026-12-01: Faris Team listings add one, relist one, drop one

Why: daily Faris Team listings sync with REALTOR.ca.
- Added 857 Birchwood Drive, Midland. Price $439,900, 3 + 1 bedrooms, 2 bathrooms, House, MLS S14220492, REALTOR.ca ID 30556643. Bedroom count uses the same "n + n" spacing as the other cards. The highres photo returns HTTP 200.
- 11 Churchlea Mews, Orillia was relisted. MLS S14129834 to S14220444, price $637,500 to $589,900, REALTOR.ca URL now ID 30556525. Still 3 bedrooms, 3 bathrooms, Townhouse. The previous highres photo still returns HTTP 200. The new listing's photo URL could not be read from REALTOR.ca (the page is blocked here), so the existing image URL is unchanged.
- Removed 1720 Tay Point Road, Penetanguishene, MLS S13844980 (REALTOR.ca ID 30346096). The REALTOR.ca page 404s as no longer existing, and MLS and address searches are empty.
- Faris Team cards on /listings/ stay at 56 (one added, one removed). The file updated date is 2026-12-01. No other listings changed.
- Two Tiny vacant-land cards were left as stored. The office search now shows REALTOR.ca IDs 30557732 (PCL 88-1 SEC M21; LT 88 PL M21 TINY, $179,900) and 30557730 (LT 13 PL 1207 TINY, $219,900). The file still points at IDs 29889825 (MLS S13432212) and 29889828 (MLS S13432270). New MLS numbers were not confirmed, so those cards were not edited.

## 2026-11-30: Lot 18 Lakeland Drive comps widened to 10 km

Why: Jonathan Wallace asked for every vacant lot within 10 km of the lot, any size, sold in 2026 or for sale now.
- Updated /eval/lot-18-lakeland-drive and the comparables PDFs: 10 sales and 40 lots for sale, from REALM, pulled November 30, 2026. Opinion stays $159,900 to $169,900, suggested list price no higher than $179,900. No listing photos on file; cards use the text fallback. Noindex header and pretty-URL redirects unchanged. Jonathan Wallace approved the page as is.

## 2026-11-30: Private page for Lot 18 Lakeland Drive, Tiny

Why: Jonathan Wallace asked for a private letter of opinion page for Tanya Treviranus, in the approved private evaluation format, so she can compare 2026 sales of similar-size lots with the lots for sale.
- Added /eval/lot-18-lakeland-drive: opinion $159,900 to $169,900, suggested list price no higher than $179,900, November 30, 2026. Nine 2026 sales and 41 lots for sale, from REALM, pulled November 30, 2026. No photos. Letter of opinion, comparables and combined PDFs. Noindex header and pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-30: Private page for 254 Macartney Street, Midland

Why: Jonathan Wallace approved the page for Gregory and Bernice Gemmell.
- Added /eval/254-macartney-st from the supplied folder, unchanged. Opinion is $525,000 to $600,000, November 30, 2026. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-30: Private page for 5 Meadowbrook Boulevard, Tiny

Why: Jonathan Wallace approved the page for Faranak Norouzian.
- Added /eval/5-meadowbrook-blvd from the supplied folder, unchanged. Opinion is $1,050,000 to $1,150,000, November 30, 2026. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-30: Listing pages vs REALTOR.ca sync

Why: Monday listing check against REALTOR.ca.
- 20 Rue Eric, Tiny: MLS number S13851424 to S14212288 (relist, price unchanged at $895,000). Updated the page, listing data files and llms.txt.
- 47 Georgias Walk, Tay (MLS S13839488): no longer on REALTOR.ca by MLS and address search, so the page now 302 redirects to the homepage. The HTML file is kept. Reversible: remove the three 302 rules in netlify.toml and restore the 200 rewrite plus 301s.
- 775 Ontario Street, Midland is live again on REALTOR.ca as S14147868 at $599,900 under another Faris Team agent. Page stays disabled; no change made.

## 2026-11-30: Faris Team listings add two and drop seven

Why: daily Faris Team listings sync with REALTOR.ca.
- Added 1780 Methodist Point Road, Tiny. Price $2,050,000, 1 + 2 bedrooms, 4 bathrooms, House, MLS S14203834, REALTOR.ca ID 30538168.
- Added 46 Fourth Street, Midland. Price $499,900, 3 + 1 bedrooms, 3 bathrooms, House, MLS S14183502, REALTOR.ca ID 30516109. Town labels match the existing Tiny and Midland cards. Bedroom counts use the same "n + n" spacing as the other cards.
- Removed seven listings confirmed gone from REALTOR.ca by MLS and address search: 107 Stillwater Crescent, Blue Mountains, MLS X14114262 (the file stored the Blue Mountains X prefix; REALTOR.ca ID 30441165); Block C Part 1 Tiny Beaches Road N, Tiny, MLS S14095142 (30420014); 47 Georgias Walk, Tay (Victoria Harbour), MLS S13839488 (30340107); 44 Jeffery Street, Penetanguishene, MLS S13818770 (30316798); 365 Robins Point Road, Tay (Victoria Harbour), MLS S13719356 (30205528); 6 Midves Court, Springwater (Midhurst), MLS S13673582 (30153822); 3870 Darling Island Road, Severn (Port Severn), MLS S13610356 (30084351).
- Faris Team cards on /listings/ go from 61 to 56. The file updated date is 2026-11-30. Both 301 Concession 4 Road E cards stay (MLS S14175336 Retail and MLS S14170994 Agriculture). No other prices changed. Jonathan Wallace's own featured listings are unchanged.

## 2026-11-29 Giving guide social images

Why: social set for the December giving guide (Facebook, Instagram, Google Business, LinkedIn).
- `assets/img/social/give-back-dec-2026/`: 4:5 feed card (`-feed-v4.jpg`) and 9:16 story card (`-reel-v3.jpg`), Christmas version of the blog card's volunteer scene. Handle at top centre per `SOPs/blog-thumbnail-sop.md` (DEC-20261129-01: never move an element to fix readability; fix the plate).

## 2026-11-28 Huronia Transition Homes wishlist on the giving guide

Why: Jonathan Wallace asked to add the Huronia Transition Homes (Rosewood) Amazon wishlist.
- `blog-give-back-north-simcoe-december-2026.html`: new section with the Rosewood Amazon wishlist link, the admin email and phone for item drop-offs, and the donate page. No street address (the shelter does not publish one).

## 2026-11-28 Hospice Huronia wish list on the giving guide

Why: Jonathan Wallace asked to add the Tomkins House Christmas wish list, since Hospice Huronia is looking for donations.
- `blog-give-back-north-simcoe-december-2026.html`: new section "Fill a Bag for the Hospice Huronia Wish List" (drop-off at 948 Fuller Ave., office hours, call first, items grouped from the hospice's posted list). Hospice line in "A Few More Ways to Help" points to it. New FAQ entry mirrored in FAQPage schema. dateModified and "current as of" moved to November 28.

## 2026-11-27 December giving guide

Why: Jonathan Wallace's newsletter for November 27 is themed on low-cost ways to give back, with full details kept on the site and short lines in the email.
- New post `blog-give-back-north-simcoe-december-2026.html`: volunteer roles, toy and food drop-offs, Midland Toys for Tickets, FAQ (FAQPage schema matches the visible Q&A). Every listing from Jonathan's verified 2026 list; items he marked not confirmed are left out. No sales asks on the page.
- Card `assets/img/blog-give-back-north-simcoe-december-2026-card.jpg` (Artlist render styled after Jonathan's food drive photo, no faces, branding or readable signs; lettering in code per the new project SOP `SOPs/blog-thumbnail-sop.md`). Sits after the volunteer section, not as a header (DEC-20261012-01). No shadow or gradient.
- blog.html: card added after LATEST MARKET UPDATE; ItemList rebuilt from card order. Homepage slot 2 synced by `scripts/sync_home_slots.py`. sitemap.xml, llms.txt and the .html redirect added.

## 2026-11-27 Listing price sync with REALTOR.ca

- 20 Rue Eric (S13851424): list price $937,500 to $895,000 (title, og/twitter titles, JSON-LD, visible price, listings index card, llms.txt, listing data files).
- 4 Charles Street Penetanguishene (S13853812): list price $589,900 to $599,900 (title, og/twitter titles, JSON-LD, visible price, listing data files).
- Why: scheduled Monday/Wednesday/Friday check of listing pages against live REALTOR.ca. MLS numbers unchanged.

## 2026-11-27: FAQ hub for Google AI Mode fan-out, 2026 tax, short-term rental and servicing tables

Why: Google Search now runs more query fan-out and shows more comparison tables. The Chief Of Staff audit (/workspace/chief-of-staff/ai-fanout/audit.md on the bot box, every figure from a municipal, provincial or federal source) found the site had no citeable answers for tax rates, short-term rental rules, Tiny septic re-inspection, well testing, winter roads and similar sub-questions.

- /faq.html is now the hub: 13 new sourced questions (tax rates, short-term rentals, Tiny septic re-inspection, well-water testing, Tiny winter roads, Georgian Bay water levels, commission in Ontario, schools, internet, shore road allowance, Tiny interim control by-law, commute, land transfer tax), each with a Sources line and an anchor id. FAQPage JSON-LD carries the same question and answer text; the contact question stays last.
- Three HTML tables on the hub (not marked up as FAQ answers): 2026 residential tax rates for Midland, Penetanguishene, Tay, Wasaga Beach and Tiny; short-term rental rules by municipality; shoreline and servicing checks by municipality.
- Short versions syndicated onto the five area guides (communities/*.html), each linking back to the matching hub answer, plus the 2026 tax table on every guide. Added to each guide's FAQPage schema too. No new "buying in X" pages.
- Penetanguishene tax claim corrected everywhere it appeared (area guide, Midland vs Penetanguishene blog, sell-penetanguishene, Penetanguishene interview page): official 2026 total residential rates are Penetanguishene 1.68599% and Midland 1.770017%, so Penetanguishene is lower on the same assessed value.
- Tiny municipal water wording: "the Balm Beach area" replaced with Woodland Beach, one of the Township's 16 official system names (Tiny area guide and selling-waterfront blog).
- Left out on purpose (audit lists them as unverified): waterfront vs inland price tables, town-split days on market and sale-to-list, street-level school catchments, measured drive times, internet speeds by address, Tay short-term rental rules, septic re-inspection outside Tiny, conservation authority jurisdiction.
- Refresh dates: the Georgian Bay water level figure is for the week ending November 23, 2026, and the Tiny interim control and winter road closure answers reflect Township pages checked November 27, 2026. Re-check them when this page is next edited.

## 2026-11-26: Seller valuation form logs refusals and accepts in-app browsers with no Origin

Why: Meta Ad A sent 214 landing page views from Nov 20 to 26 with zero leads reaching Make, and the function refused or held back posts without leaving any record.
- /.netlify/functions/seller now writes one log line (no names, emails or phones) for every refused or held-back post: origin, rate limit, bad body, honeypot, too fast, Make error or timeout.
- A post with no Origin, or Origin "null", is accepted when Sec-Fetch-Site is same-origin or the Referer is jonathanwallace.ca, so Facebook/Instagram in-app browsers and strict privacy settings are not refused. Other origins are still refused.
- The page-1 honeypot input is marked to be skipped by browser autofill and password managers (autocomplete new-password, LastPass, 1Password, Bitwarden ignore attributes).

## 2026-11-25: 688 Victoria Street range raised to $465,000

Why: Jonathan Wallace raised the upper end of the opinion for Laurie and Joaquin DeLeon.
- On /eval/688-victoria-street only, the hero and the three description meta tags now read $425,000 to $465,000. The letter and the combined PDF were replaced with the supplied files. The sold-comparables PDF and the photos are unchanged.

## 2026-11-25: Value added to 684 Concession Road 18 West

Why: Jonathan Wallace approved the opinion after the page was already live.
- Replaced /eval/684-concession-road-18-west with the supplied folder, unchanged. Opinion is $390,000 to $450,000. Suggested list price is not more than $469,900. The three PDFs are included. Noindex headers and redirects are unchanged. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-25: Private page for 684 Concession Road 18 West, Tiny

Why: Jonathan Wallace approved the page going live before the site visit.
- Added /eval/684-concession-road-18-west from the supplied folder, unchanged. The value line reads "To be determined after the site visit." No letter or sold-comparables PDFs and no download buttons. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-25: Weekly carousel locked as a script

Why: Jonathan approved the Nov 16 to 22 carousel layout and asked for it to be locked.

- `scripts/weekly_market_carousel.py`: builds the 8 slides, renders them and fails if any text overlaps or runs past 1290 px. No slide numbers; Instagram-style verified badge drawn fresh.
- `assets/img/social/carousel-header.png`: profile header with the old badge removed.
- Approved slides saved as the reference in `assets/img/social/market-update-nov-16-22-2026/`.

## 2026-11-25: Disabled 4 Charles Street, Penetanguishene (no longer on REALTOR.ca)

Why: The Monday/Wednesday/Friday listing check found MLS S13853812 gone from REALTOR.ca (MLS search lands on a "listing no longer exists" page, address search returns nothing).

- listings/4-charles-street-penetanguishene.html kept. /listings/4-charles-street-penetanguishene (and trailing slash, .html) now 302 to / in netlify.toml. Undo by restoring the 200 rewrite and 301s.
- Removed its card and ItemList entry from listings/index.html, and its lines from sitemap.xml and llms.txt.

## 2026-11-25: Weekly market update, November 16 to 22, 2026

Why: Jeff Barr's weekly Simcoe County stats for November 16 to 22.

- New post `blog-market-update-nov-16-22-2026.html` ("New Listings Jumped 12.8%. What That Means for Midland Sellers"), card `assets/img/market-nov-16-22-2026-card.jpg` (Artlist render styled after Jonathan's photo).
- blog.html: new card in LATEST MARKET UPDATE; Nov 9 to 15 moved to the top of the archive; ItemList rebuilt from card order.
- Homepage cards synced by `scripts/sync_home_slots.py`. sitemap.xml, llms.txt and the `/market-update-latest` redirects updated.
- AEO pass: Q&A now leads with two local questions (sellers accepting less than asking, the November 30 expiry drop); Article schema gained description, spatialCoverage, about and temporalCoverage.

## 2026-11-24: Homepage market update cards now sync from the blog automatically

Why: The homepage "Market updates and guides" cards were hand-typed and no publish step updated them, so the homepage still showed Oct 26 to Nov 1 (and the Farlain Lake notice) after newer posts went live.

- index.html cards now sit between HOME SLOTS markers and are copied from blog.html by `scripts/sync_home_slots.py`: slot 1 = the LATEST MARKET UPDATE card, slot 2 = the first card after it (newest published piece). Do not edit them by hand.
- Netlify build runs the sync before `check_site.py`, so a publish that only updates blog.html still ships a current homepage.
- `check_site.py` fails if the homepage cards do not match blog.html.
- Homepage now shows Nov 9 to 15 and the Penetanguishene 1,100 new dwellings post.

## 2026-11-23: Monthly review period labels and wording audit

Why: Final review against the approved backfill requirements called for the full month and year in each title.

- September and August review titles now explicitly include 2026 in the H1, Article headline, social meta, blog cards, ItemList and llms.txt.
- September price paragraph no longer asserts a sales-composition cause that the aggregate workbook cannot prove. Replaced an unverified seasonal generalisation with the observed listing and sales changes.
- No data values, homepage slots, weekly latest redirect or July review changed.

## 2026-11-23: Market history pages for five markets

Why: Jonathan approved one page per market with five years of yearly numbers, so the site answers "how has the X market changed" questions directly.

- Added `market-history-midland-penetanguishene.html`, `market-history-tay-tiny.html`, `market-history-wasaga-beach.html`, `market-history-severn.html`, `market-history-simcoe-county.html`. Answer-first lede, yearly table 2021 to 2025 plus 2026 January to October, October 2026 vs October 2025 snapshot, Article (about Place), FAQPage and BreadcrumbList schema.
- Data is Jeff Barr's board workbook year-end rows only. Midland and Penetanguishene 2021 to 2024 average price, days on market and list to sale ratio are not reported by the board and show as "Not reported" (not estimated). Combined-market notes on each page.
- Linked from the Midland, Penetanguishene and Tiny "Read before you sell or buy" lists; Tay and Wasaga Beach community pages get a new "Read before you sell or buy" section in the same format. New sections on communities.html and weekly.html (before the guides). No Severn community page exists, so Severn links from the hub and communities.html.
- sitemap.xml and a new llms.txt section added. No market share figures.

## 2026-11-23: 2025 year in review (back-filled)

Why: Jonathan approved a 2025 year in review from Jeff Barr's board workbook (full-year rows).

- Added `blog-market-update-2025-year-in-review.html` (Article, FAQPage, BreadcrumbList; jw:backfill marker; hero reuses `assets/img/blog-market-update.jpg`). Angle: new listings held level with 2024 while sales fell 1,555.
- Midland and Penetanguishene 2024 average price, days on market and list to sale ratio are not in the board's year-end row, so no 2024 comparison is shown for those (not computed).
- Card at the end of the market updates archive; Blog ItemList rebuilt. sitemap, llms.txt and extensionless 301 added. No market share figures.

## 2026-11-23: January to May 2026 market review (back-filled) + August review streak fix

Why: Jonathan approved back-filling January to May 2026 from Jeff Barr's revised board workbook. Building it showed March 2026 (547) also beat March 2025 (531), so the August review's streak was six months, not five.

- Added `blog-market-update-january-may-2026.html` (Article, FAQPage, BreadcrumbList; jw:backfill marker; hero reuses `assets/img/blog-market-update.jpg`). One combined post; five-month sales are sums of Jeff's monthly counts, no computed averages.
- Card at the end of the market updates archive (oldest period); Blog ItemList rebuilt. sitemap, llms.txt and extensionless 301 added.
- August review: title and copy corrected to "sixth straight month" (March to August); blog.html card, ItemList and llms.txt updated to match.
- No market share figures.

## 2026-11-23: August 2026 monthly review (back-filled)

Why: Jonathan approved back-filling the August 2026 monthly review from Jeff Barr's revised board workbook.

- Added `blog-market-update-august-2026.html` (Article, FAQPage, BreadcrumbList; jw:backfill marker; hero reuses `assets/img/blog-market-update.jpg`). Angle: April to August 2026 each outsold the same month of 2025; September broke the run.
- Archive card placed with the August weeklies (before Aug 31 to Sep 6); Blog ItemList rebuilt. sitemap, llms.txt and extensionless 301 added.
- County compared to August 2025 only (July 2026 county sales count is still being confirmed). No market share figures.

## 2026-11-23: September 2026 monthly review (back-filled) + backfill marker

Why: Jonathan approved publishing the September 2026 monthly review from Jeff Barr's revised board workbook so the monthly series has no gap.

- Added `blog-market-update-september-2026.html` (Article, FAQPage, BreadcrumbList schema; datePublished 2026-11-23; period label September 2026 in title, byline and meta). Hero reuses `assets/img/blog-market-update.jpg` (no new Artlist spend).
- Archive card on blog.html placed with the September weeklies (between Oct 5 to 11 and Sep 28 to Oct 4); Blog ItemList rebuilt to match. Newest weekly card and homepage slot 1 untouched.
- sitemap.xml, llms.txt and an extensionless 301 added.
- `scripts/check_site.py`: pages carrying `<meta name="jw:backfill" content="period-review">` are skipped when finding the newest market update, so a back-filled review dated today never repoints or fails `/market-update-latest`.
- No market share figures. Numbers are Jeff's reported cells only.

## 2026-11-23: AEO quick wins (PR #287)

Why: Jonathan Wallace asked what can be done now so he shows up more in AI search answers. A baseline of 17 buyer and seller questions found him named for Midland, Penetanguishene and Tay agent questions, but not for Wasaga Beach or Tiny waterfront agent questions, and Clarity flagged two 404s.
- 404s: /YmxvZy1tYX and /YmxvZy1wZW are the first 10 characters of base64 "blog-market-update-..." and "blog-penetanguishene-...". Nothing on the site, sitemap, llms.txt or recent Buffer posts links to them, so it is an outside tool encoding the path. 301s added in netlify.toml to /market-update-latest and /blog-penetanguishene-1100-new-homes.
- Midland and Penetanguishene interview pages: RateMyAgent proof re-dated to November 2026 after checking the live RateMyAgent pages on Nov 23 (number one in both towns, 4.96 across 16 reviews, nine in Midland, five in Penetanguishene). Byline Updated November 2026, Article dateModified and sitemap lastmod 2026-11-23. Same dated line added to llms.txt.
- Added datePublished and dateModified to the Article schema on the Midland Official Plan guide and the West End vs East End post (the only two posts missing them). Dates from the first commit and the existing sitemap lastmod.
- New netlify/functions/deploy-succeeded.mjs: after each production deploy, sends IndexNow the sitemap URLs whose lastmod is in the last 3 days (Bing feeds ChatGPT search and Copilot). Uses the key file added 2026-08-04, which had never been pinged. Skips deploy previews, never fails a deploy.

## 2026-11-23: Private page for 493 Margaret Street, Port McNicoll

Why: Jonathan Wallace approved the final page at the client slug.
- Added /eval/493-margaret-street from the supplied folder, unchanged. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-21: Private page for 899 Tiny Beaches Rd S, Tiny

Why: Jonathan Wallace approved the corrected final page at the client slug.
- Added /eval/899-tiny-beaches-road-south from the supplied folder, unchanged. Opinion is $950,000 to $1,025,000. Suggested list price is not higher than $1,100,000. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-20: New post, Penetanguishene's 1,100 new dwellings
Why: Jonathan Wallace asked for the full version of this week's newsletter Penetang section as a blog post, built from his answers to ten questions on the MidlandToday pipeline story (Nov 12, 2026) and his 128 Burke Street video.
- New post /blog-penetanguishene-1100-new-homes in the current non-market format (economy post template): answer-first summary, key takeaways, steps, FAQPage, Article (speakable, citation to MidlandToday) and Breadcrumb schema.
- Card assets/img/blog-penetanguishene-1100-new-homes-card.jpg (Artlist render of townhomes under construction, styled after a construction photo Jonathan supplied, not identical, no watermark). Sits lower in the body, not as a header (DEC-20261012-01). No shadow or gradient.
- Added the sites the town's Active Developments page lists as approved (123 Robert Street East, Murray Road Maxson Subdivision, 2 Hope Street), plus under-construction and in-review files, and a matching FAQ, at Jonathan Wallace's request.
- Wording is "dwellings", not "homes", for the 1,100 count (Jonathan Wallace): the town's figure is dwelling units and many are apartments. Card headline re-rendered to 1,100 NEW DWELLINGS. URL slug kept.
- SEO and AEO pass: search title "Penetanguishene New Developments: 1,100+ Dwellings Planned", new FAQ "Is Penetanguishene growing?", link added to the Penetanguishene community hub's reading list and a cross-link from the cost-to-build post.
- Active development section now lists all 12 sites on the town's Active Developments page, grouped Approved / Under construction / In review (Jonathan Wallace).
- $680,000 build vs $650,000 sale is labelled as an example. The arena on the slate is from Jonathan Wallace.
- blog.html card first after the latest market update, ItemList rebuilt with the post at position 2; sitemap.xml, llms.txt and the .html redirect in netlify.toml added.

## 2026-11-20: 8 Pinecone Avenue REALTOR.ca link updated

Why: the relisting (S14196672) left the "View on REALTOR.ca" link pointing at the dead old listing. It now points to https://www.realtor.ca/real-estate/30530466/8-pinecone-avenue-tiny-rural-tiny (page, data file, _built.json).

## 2026-11-20: 8 Pinecone Avenue relisted on REALTOR.ca

Why: the Monday, Wednesday and Friday listing check found REALTOR.ca relisted 8 Pinecone Avenue, Tiny under a new MLS number at a lower price.
- MLS number S13870402 to S14196672 and price $699,000 to $674,900 on the listing page, its data file, _built.json, listings/index.html and llms.txt. Everything else unchanged. The page's REALTOR.ca link still points at the old listing URL (https://www.realtor.ca/real-estate/30530466/8-pinecone-avenue-tiny-rural-tiny is the new one); left for a decision.

## 2026-11-20: 38 Rue Eric comparable swap

Why: Jonathan Wallace approved a new set of comparables for the private page at /eval/38-rue-eric.
- Replaced the folder with the supplied files. Sold and for-sale cards are now 23 Rue Helene, 110 Rue Jules Leger, 436 Puddicombe, 153 Rue Eric, 41 Tall Pines, 30 Bellehumeur, 157 Desroches, 58 Wolfe, and 20 Rue Eric. The letter of opinion is the same file. Netlify rejected the supplied Chrome sold-comparables.pdf (the deploy died in about 30 seconds, the same way an earlier Chrome PDF did). That file was re-saved with pypdf, same page and the same extracted text, and the combined PDF was rebuilt as the letter plus that page. Noindex headers and redirects are unchanged. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-20: Final private page for 38 Rue Eric, Tiny

Why: Jonathan Wallace approved the final page at the client slug and retired the review URL.
- Added /eval/38-rue-eric from the supplied folder, unchanged. Opinion is $825,000 to $875,000. Removed /eval/review-38re-9f0afacd and its noindex and redirect rules. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-19: Private test review page for 38 Rue Eric, Tiny

Why: Jonathan Wallace asked for an unlisted review page at /eval/review-38re-9f0afacd. The page files were supplied already built.
- Copied the supplied folder in unchanged. Added the noindex header and the pretty-URL redirects. Not in the nav, sitemap.xml, or llms.txt.

## 2026-11-19: Private land page, 185 Park Street, Tay

Why: Jonathan Wallace asked for a breakdown page on 185 Park St, Tay (Victoria Harbour), MLS S12147670, to text to one buyer client. Not his listing.
- New listings/185-park-street-tay.html, modelled on the 2104 Newton Street page: noindex, follow; canonical /listings/185-park-street-tay; quick facts, price history, location, "What to check before an offer" (zoning and Official Plan read from Tay's public schedules, Victoria Harbour sewage plant capacity, EP, easements, survey) with source links. Listing brokerage shown; listing agent not named.
- Photos as WebP in assets/img/listings/185-park-street-tay/ plus an og JPG.
- netlify.toml redirects and _headers X-Robots-Tag added the same way as other listing pages. Not added to the listings index, sitemap.xml or llms.txt (private page).

## 2026-11-19: Internal links point at final URLs

Why: SEO audit. 403 internal links went through a 301 before landing (for example /weekly to /weekly.html, /join to /join.html, /listings to /listings/), costing a hop on every click and crawl.
- Every internal href that redirected on the live site now points straight at its final URL, across 258 files. /market-update-latest was left alone on purpose (it is a moving redirect). Same replacement applied to the page builders in scripts/ so new pages keep it.
- Page titles and meta descriptions over Google's display length were reviewed and left as written: they are Jonathan Wallace's headlines, Google shows the site name separately, and truncation does not affect ranking.
- scripts/check_site.py passes.

## 2026-11-19: Visible dates on Straight Answers pages

Why: SEO/AEO audit. The /ask pages carried an uploadDate in schema but showed no date, and AI engines weigh visible freshness.
- scripts/build_ask.py: byline now reads "Jonathan Wallace, REALTOR® · [length] video · [Month Day, Year]" with a <time datetime> tag, from each video's date in content/ask-videos.json. Rebuilt all 13 question pages. Note: the builder adds a blank line to llms.txt on each run; that change was discarded.
- scripts/check_site.py passes.

## 2026-11-19: Town snapshot YTD corrected, five-year table added

Why: The workbook's YTD row for past years is the full calendar year, so the earlier YTD line compared January to October 2026 with all of 2025. Now both years are summed from the monthly rows (January to October), with a sales-weighted average price.
- Corrected the year-to-date line on all five community pages.
- Added a January to October, 2021 to 2026 table (sales, average sale price) and a one-line read to each snapshot box.
- Faris Team market share data is never published on the site (Jonathan Wallace, 2026-11-19).
- scripts/check_site.py passes.

## 2026-11-19: Town snapshot adds year-over-year and year-to-date

Why: Jonathan Wallace supplied Jeff Barr's Market Update Stats workbook (monthly data by municipality back to 2021). Figures match the October email exactly.
- Each town snapshot box now adds an October 2025 comparison (sales, average price, months of inventory) and a January to October year-to-date line against the same months of 2025, with a note that YTD is the steadier read.
- Source line now reads "Faris Team Simcoe County market statistics, October 2026". scripts/check_site.py passes.

## 2026-11-19: Town market snapshot on the five community pages

Why: SEO/AEO audit. AI answer engines get town-level questions ("Midland home prices") and every market post on the site was county-level. Jeff Barr's monthly Simcoe County report breaks the numbers out by municipality.
- Added an October 2026 snapshot box directly under "What do homes in [town] cost right now?" on communities/midland, penetanguishene, tay-township, tiny-township and wasaga-beach: average price, sales, new and active listings, days on market, sale-to-list ratio, months of inventory, a one-line read, source line, and a link to the October monthly post. Midland and Penetanguishene share the board's combined figures, as do Tay and Tiny, and the box says so.
- Refresh monthly when Jeff's next Simcoe County monthly report arrives (November figures expected early December).
- sitemap.xml lastmod set to 2026-11-19 for the five pages. scripts/check_site.py passes.

## 2026-11-19: Career sales volume updated to $350M+

Why: Jonathan Wallace confirmed he is now at $350 million in career sales; 500+ families served is unchanged.
- Replaced $300M+ with $350M+ sitewide (proof blocks, stat tiles, community and town pages, llms.txt, assets/data/stats.json).
- Homepage volume stat label now reads "In career sales volume, as of November 2026" so the figure is dated.
- scripts/check_site.py passes.

## 2026-11-19: Readers' Choice award linked to its source

Why: SEO/AEO audit. The 2025 Readers' Choice award was stated with no source, which weakens AI citation confidence.
- Linked the award mention to the official Best Real Estate Agent winners page (https://best-businesses.thereaderschoice.ca/o/midland/readers-choice-2025-winners/services/best-real-estate-agent) on index, about, faq, the RateMyAgent blog post, and the Midland agent-interview page. Added the URL to the proof line in llms.txt.
- scripts/check_site.py passes.

## 2026-11-19: Full address and REALTOR.ca profile in schema

Why: SEO/AEO audit. Jonathan Wallace's RealEstateAgent schema had no street address or postal code, and his REALTOR.ca profile was not in sameAs.
- Agent schema on 74 pages now carries streetAddress 531 King St and postalCode L4R 3N6.
- Added his REALTOR.ca profile (https://www.realtor.ca/agent/2069266/jonathan-wallace-531-king-st-midland-ontario-l4r3n6) to sameAs on 81 pages.
- Removed the dead REW sameAs URL and the self founder/employee pointers sitewide, matching the 2026-11-11 about page fix.
- contact.html: the location line now shows the full office address.
- scripts/check_site.py passes.

## 2026-11-19: 19 Rugman Crescent letter and Sanford note

Why: Jonathan Wallace sent a revised letter and asked for a power-of-sale note on 58 Sanford Circ only.
- Replaced letter-of-opinion.pdf with the revised Word file, unchanged. Rebuilt the combined PDF from that letter plus the existing sold summary. sold-comparables.pdf was not changed.
- 58 Sanford Circ now has the line "Power of sale" in the same history style as the other card text.

## 2026-11-18: Private evaluation for 19 Rugman Crescent, Springwater

Why: Free ad-lead report for Carah Brown and Mackenzie Cughan. Jonathan has not visited the property. He asked for sold comparables only.
- New page at /eval/19-rugman-crescent, same section order as 188 Old Mill Road except there is no For sale section. Heading is "Your Personalized Home Value Report". Opinion $1,050,000 to $1,075,000 as of November 18, 2026. No suggested list price. The unvisited disclosure sits only under the downloads. Not in the nav, sitemap.xml, or llms.txt.
- Five sold comparables from the November 18 REALM pull, in the order Jonathan set. No waterfront field. The letter PDF is the approved Word file, published unchanged. The sold-comparables PDF is the portrait summary. The combined PDF is that letter followed by the sold summary. The unvisited disclosure is not in either PDF.

## 2026-11-18: 41 Brule Street combined PDF uses the new letter

Why: The combined download still opened on the previous letter, which said $585,000 to $635,000.
- Rebuilt letter-and-sold-comparables.pdf as the current letter-of-opinion.pdf followed by the existing sold-comparables.pdf. Those two files were not changed.

## 2026-11-18: 41 Brule Street opinion range starts at $595,000

Why: Jonathan Wallace raised the low end of the opinion from $585,000 to $595,000. The suggested list price stays $649,900.
- The hero and the meta, Open Graph, and Twitter descriptions now read $595,000 to $635,000. The 12 Richelieu Street history line is unchanged. Replaced letter-of-opinion.pdf with the revised Word file, unchanged.

## 2026-11-18: Private evaluation for 41 Brule Street, Penetanguishene

Why: Free ad-lead report for Susanne and Mark Walten. Jonathan has not visited the property.
- New page at /eval/41-brule-street, same section order as 188 Old Mill Road. Heading is "Your Personalized Home Value Report". Opinion $585,000 to $635,000 as of November 18, 2026, with a suggested list price not higher than $649,900. The unvisited disclosure sits only under the downloads. Not in the nav, sitemap.xml, or llms.txt.
- Six sold and one for-sale comparable from the November 18 REALM pull. No waterfront field. The letter PDF is the approved Word file, published unchanged. The sold-comparables PDF is the portrait summary. The combined PDF is that letter followed by the sold summary. The unvisited disclosure is not in either PDF.

## 2026-11-18: Private evaluation for 25 Maria Street, Penetanguishene

Why: Free ad-lead report for Clara Duguay. Jonathan has not visited the property.
- New page at /eval/25-maria-street, same section order as 188 Old Mill Road. Heading is "Your Personalized Home Value Report". Opinion $325,000 to $365,000 as of November 18, 2026, with a suggested list price not higher than $399,900. The unvisited disclosure sits only under the downloads. Not in the nav, sitemap.xml, or llms.txt.
- Five sold and six for-sale comparables from the November 18 REALM pull. No waterfront field. The letter PDF is the approved Word file, published unchanged. The sold-comparables PDF is the portrait summary. The combined PDF is that letter followed by the sold summary. The unvisited disclosure is not in either PDF.

## 2026-11-18: Private evaluation for 688 Victoria Street, Midland

Why: Free ad-lead report for Laurie and Joaquin DeLeon. Jonathan has not visited the property.
- New page at /eval/688-victoria-street, same section order as 188 Old Mill Road. Heading is "Your Personalized Home Value Report". Opinion $425,000 to $455,000 as of November 18, 2026. The unvisited disclosure sits only under the downloads. Not in the nav, sitemap.xml, or llms.txt.
- Six sold and two for-sale comparables from the November 18 REALM pull. No waterfront field. The letter PDF is the approved Word file, published unchanged. The sold-comparables PDF is the portrait summary. The combined PDF is that letter followed by the sold summary. The unvisited disclosure is not in either PDF.

## 2026-11-17: Weekly social images and 9:16 card readability

Why: Jonathan Wallace asked for more contrast on the 9:16 card arrows; the Facebook card needed a repeatable build.
- `scripts/weekly_market_reel.py`: up and down arrows are larger and brighter (gold up, light warm grey down), and the charcoal sky grade now runs to just above the treeline so the bottom grid row reads on dark sky. Constants set to the Nov 9 to 15 week.
- New `scripts/weekly_market_facebook.py`: 4:5 Facebook card from the 9:16 plate, matching `market-sep-21-27-2026-facebook.jpg`.
- Added `assets/img/social/market-update-nov-9-15-2026/ig-reel-9x16.jpg` and `facebook-4x5.jpg`.

## 2026-11-17: Weekly market update, November 9 to 15, and blog evaluation links

Why: Jonathan Wallace approved this week's post and asked for every blog evaluation link to use the two-step home value page.
- New post `/blog-market-update-nov-9-15-2026.html` built from last week's file: Jeff Barr's numbers including his week-over-week changes (DEC-20261117-01), Jonathan's "What I'm seeing on the ground" section, CREA October link, and a 7-question Q&A (HTML and FAQPage schema) written for search, with town names in the questions. Card `assets/img/market-nov-9-15-2026-card.jpg` (Artlist render, in-body).
- `blog.html`: new card in LATEST MARKET UPDATE, Nov 2 to 8 moved to the top of the archive, Blog ItemList rebuilt from visible card order. `sitemap.xml`, `llms.txt` and both `/market-update-latest` redirects updated.
- Every in-body `/home-value` and `home-value.html` link on blog pages now points to `/seller-valuation/` (the two-step page). Calendly in-home evaluation links, nav and footer are unchanged.

## 2026-11-14: Sold-sign video page gets the offer-to-keys checklist

Why: Jonathan Wallace asked for his Instagram caption checklist on the video page.
- `/ask/sold-sign-is-up-what-happens-before-closing` now has "Your checklist from offer to keys" between the answer and the transcript: deposit, lawyer, what's included, septic, buyer visits, upkeep, services, insurance, closing time, keys, plus his lawyer note. His wording, without emojis, hashtags or the contact block. The phone number stays only in the footer.
- `scripts/build_ask.py` renders an optional `checklist` field (title, items, note) on any video entry. Styles are in `assets/css/ask.css`. Other /ask pages are unchanged.

## 2026-11-14: Straight Answers video, what happens after the sold sign goes up

Why: Jonathan Wallace sent a new selfie video for the /ask library.
- New entry in `content/ask-videos.json` (slug `sold-sign-is-up-what-happens-before-closing`, Selling, 1:06): lawyer and photo ID, the first two pages of the offer, septic pump-out before the snow, utilities and insurance, the 10 a.m. to 5 p.m. closing window, keys and garage remotes. Transcript from the audio, lightly cleaned. Related link: How your home actually gets sold.
- Media: `assets/video/ask/<slug>.mp4` (H.264 720x1280, 30fps, faststart) and the poster `assets/img/ask/<slug>.jpg`, the opening smile frame.
- Rebuilt with `scripts/build_ask.py`: new /ask page, hub, homepage strip, related cards on the other /ask pages, sitemap.xml and llms.txt. `scripts/check_site.py` passes.

## 2026-11-13: Faris Team listings add one and drop one

Why: a second live REALTOR.ca listing at 301 Concession 4 Road E belongs on the Faris Team grid, and one listing page no longer exists.
- Added 301 Concession 4 Road E, Tiny. Price $2,599,900, bedrooms blank, 1 bathroom, type Retail, MLS S14175336, REALTOR.ca ID 30507623. The existing MLS S14170994 card at the same address stays. Both listings are live.
- Removed 7 Couchiching Crescent, Tiny, MLS S14097172 (REALTOR.ca ID 30422170). The REALTOR.ca page says the listing no longer exists, and MLS and address searches find nothing.
- Faris Team cards on /listings/ stay at 61. The file updated date is 2026-11-13. Jonathan Wallace's own featured listings are unchanged.

## 2026-11-12: Faris Team listings add two and drop one

Why: two new REALTOR.ca listings belong on the Faris Team grid, and one listing page no longer exists.
- Added 267 Robins Point Road, Tay (Victoria Harbour). Price $469,000, 3 bedrooms, 2 bathrooms, House, MLS S14171996, REALTOR.ca ID 30503987. Town uses the same Tay (Victoria Harbour) label as the other Victoria Harbour cards.
- Added 301 Concession 4 Road E, Tiny. Price $2,599,900, 4 bedrooms, 3 bathrooms, type Agriculture, MLS S14170994, REALTOR.ca ID 30503133. This is a new REALTOR.ca listing. It is not the pair removed in PR #237 (MLS S13641494 and S13641492). The type matches the agriculture card that pair used for this address.
- Removed Pt Lt 19 Line 8n, Oro-Medonte, MLS S13663050 (REALTOR.ca ID 30142026). The listing page returns 404 and no longer exists.
- Faris Team cards on /listings/ go from 60 to 61. The file updated date is 2026-11-12. Jonathan Wallace's own featured listings are unchanged.

## 2026-11-12

### Social: weekly market update, November 2 to 8, 2026
- Added the 8-slide Instagram carousel images and the 9:16 Instagram card to `assets/img/social/market-update-nov-2-8-2026/` for Buffer. Image files only, no page changes.
- Added `scripts/weekly_market_reel.py`: builds the approved weekly 9:16 Instagram card (the layout of `market-sep-21-27-2026-reel.jpg`: handle, gold kicker, GEORGIAN BAY MARKET UPDATE, rule, week and summary lines, dashed 2x4 stat grid, house at the bottom; no shadow). `scripts/weekly_market_card.py` is not the approved weekly layout.

## 2026-11-11: 73 Maple Street uses Michael Denholm

Why: Jonathan Wallace said the owner name is Michael Denholm and Vanessa West.
- The prepared-for line, meta description, and share tags now say Michael Denholm. Replaced letter-of-opinion.pdf with the revised Word file, unchanged. Rebuilt the combined PDF. The sold summary subject line now says Prepared for Michael Denholm and Vanessa West. Nothing else on the page changed.

## 2026-11-11: 73 Maple Street drops the next-steps section

Why: Jonathan Wallace said that advice moves to the email. The page should match 188 Old Mill.
- Removed the Recommended next steps section. The page is now hero, the three buttons, Sold, For sale, and Your Copies. The opinion of value stays $600,000 to $650,000. The PDFs are unchanged.

## 2026-11-11: 73 Maple Street hero shows only the opinion of value

Why: Jonathan Wallace said the header should match 188 Old Mill. The suggested list price, completion tiers, and materials note move to the email.
- Removed those lines from the hero. The opinion of value stays $600,000 to $650,000 as of November 11, 2026. Recommended next steps and the comparables are unchanged.
- Replaced letter-of-opinion.pdf with Jonathan's revised Word file, unchanged. It states the as-is value only, $600,000 to $650,000. Rebuilt the combined PDF from that letter plus the existing sold summary. sold-comparables.pdf was not regenerated.

## 2026-11-11: Private evaluation for 73 Maple Street, Victoria Harbour

Why: Visited evaluation for Michael Cory Denholm and Vanessa West. Jonathan viewed the home on November 10, 2026.
- New page at /eval/73-maple-street, same section order as 188 Old Mill Road, plus the recommended next steps Jonathan asked for. Opinion of value $600,000 to $650,000 as of November 11, 2026, with a suggested list price not higher than $650,000, and the three completion tiers. Not in the nav, sitemap.xml, or llms.txt. No unvisited disclosure.
- Nine sold and seven for-sale comparables from the November 11 REALM pull. No waterfront field. The letter PDF is the approved Word file, published unchanged. The sold-comparables PDF is the portrait summary of the nine solds. The combined PDF is that letter followed by the sold summary.

## 2026-11-11: Private seller update for 4 Charles Street, Penetanguishene

- New page at /seller-update/4-charles-street for Monica and Sterling (Kevin Smith is the family contact). Same look as the private eval pages: navy header "Prepared for Monica and Sterling", a "Just sold on your street" card for 13 Charles Street (sold firm November 11, 2026 at $580,000, conditional November 6, 76 days on market, listed August 27 at $685,000, reduced to $650,000 and $625,000) with a 25-photo 16:9 lightbox, a 13 Charles vs 4 Charles table, the recommendation to improve the price from $589,900 to $569,900, and call / email buttons.
- Photos: first 25 REALM photos of 13 Charles, resized to 1280 px, in `seller-update/4-charles-street/photos/13-charles/`. The Broker Full PDFs are not published.
- Private: robots meta noindex, `_headers` X-Robots-Tag noindex, not in the nav, sitemap.xml, llms.txt or the listings index. GTM container (Google and Meta tags) kept as on the eval pages.

## 2026-11-11: About page audit fixes

- `about.html`: fixed the stray `p>` after the Rotary sentence, and changed "recognised" to "recognized" to match the rest of the page (the site uses the z spelling).
- Removed "one of the leading agents" and "sells for more". The story now uses verifiable proof already on the site: 4.96 stars from 16 verified RateMyAgent reviews, number one rated in Midland and Penetanguishene, and families served since December 2018.
- "Best Realtor" is now "Best REALTOR®" in the story, emblem caption, alt, and schema. Brokerage name is "Faris Team Real Estate, Brokerage" throughout the page, matching the footer.
- Residence line now matches other live pages: lives in Tiny Township, works from Midland, and Wasaga Beach is in the communities list. Town names in the hero link to the area guides.
- Proof section links to RateMyAgent, Google reviews, the eight-year / 500-families post, and the RateMyAgent explainer. "How I work" links to the FAQ and the "what makes my approach different" post.
- Schema: removed the self founder/employee contradiction, removed the dead REW `sameAs` URL, and added email on the Person node. AggregateRating was not added on his own entity, because DEC-252 and `scripts/check_site.py` forbid a self-serving aggregateRating. The 4.96 / 16-review figures stay visible on the page and link to RateMyAgent. Meta description updated. Legal footer now includes 531 King St, Midland, ON L4R 3N6. Added a call/text line under the story CTAs.
- `sitemap.xml`: about.html lastmod set to 2026-11-11.
- No mention of his parents was added.

## 2026-11-11: Seller valuation asks when they would sell

- `/seller-valuation/` step 2 now asks "Are you planning to sell in the next year if the price makes sense?" (Yes or No, required). Yes reveals "Ideally, when would you sell?" with a date picker. The date is required only when Yes is chosen, and it hides again if they switch to No. Step 1 is unchanged.
- The step 2 details webhook payload adds `sell_next_year` (`Yes` or `No`) and `ideal_sell_date` (`YYYY-MM-DD`, or blank when the answer is No). Existing fields, hidden UTM fields, the Meta Lead event and the Google Ads conversion are unchanged.
- The Yes/No choice uses the same selected chip as the other answers: charcoal fill, ivory text. The colour changes at once, so the selected label stays readable.

## 2026-11-11: 2087 Rumney Road price and MLS® update

- `listings/2087-rumney-road-tay.html`: MLS® S13872218 to S14164054 and price $1,299,900 to $1,249,999 everywhere on the page (title, meta/og/twitter, visible price and MLS, data attributes, form, text-link bodies). Reason: REALTOR.ca shows the relisted S14164054 at $1,249,999 (scheduled listing check, pre-authorized fix).

## 2026-11-11: Fix date-dependent AI 30 build test

- `scripts/test_ai30.mjs`: the pace-lock check used fixed Nov 10 timestamps, so from Nov 11 the lock had expired, the test failed and every Netlify deploy failed (PR #237 deploy preview and its production deploy). The check now uses timestamps relative to the build time. No site behaviour changed. Reason: unblock deploys so the Faris Team listings removal from PR #237 goes live.

## Standing rules for anyone editing the site
- Blog sources (Jonathan Wallace, Dec 10, 2026): never use or name another real estate brokerage as a source in a blog post (REMAX, Royal LePage, Century 21 and so on: no reports, surveys, outlooks or agent quotes). National and local news are fine. If a topic depends on a brokerage's report, pick another topic. Brokerage attribution on listing pages stays.
- Blog writing (Jonathan Wallace, Dec 9 and 10, 2026): write for everyday people, not engineers. Story first, short sentences, common words, easy real-life examples. Avoid percentages; say it in dollars or plain words. No stats box in a regular post. This applies to the daily trending blog too. Full version: project SOP SOPs/blog-building-sop.md.
- Brand: Midnight Estate. Charcoal #1B1B1B, champagne gold #C9A96A (accent only), ivory #F7F3EC. No pure white (#fff); ivory is the lightest tone. Headlines in Playfair Display only (DEC-20261022-01), body and labels in Nunito Sans. No Source Serif or Inter.
- Blog card thumbnails are never a header at the top of an article (DEC-20261012-01). The article opens on kicker, title, byline and intro; the card can sit lower in the body.
- Byline is "Jonathan Wallace, REALTOR®" (DEC-20261022-02). No em dashes in headers or written copy (DEC-20261021-13). Footer column titles are p.footer__h, not h4, so page headings stay in order.
- Title is always "REALTOR®". Always write "Jonathan Wallace" in full. No em dashes. No cliches (nestled, turnkey, cozy, stunning, dream home, and similar).
- Proof line: $350M+ career sales, 500+ families served, 4.97 stars on RateMyAgent across 15 verified reviews, number one rated agent in Penetanguishene on RateMyAgent*, 2025 Midland Readers' Choice Award Best Realtor. The #1 claim always carries the asterisk and the dated footnote from the 2026-12-24 AEO entry, new posts included.
- Resources was removed from the top menu on purpose (Oct 30, Jonathan Wallace's request). It lives in the footer only. Do not restore it to the top menu.
- Listing pages must match REALTOR.ca. Listings that come off REALTOR.ca get disabled with a redirect to the homepage.
- Listing descriptions stay word for word as they appear on REALTOR.ca, including words the voice rules otherwise ban (stunning, cozy and similar). Do not rewrite them (Jonathan Wallace, Nov 3, DEC-20261103-listing-copy-matches-realtor-ca).
- Interview and town pages use the shared site header, footer and styles.css, not one-off templates.

## 2026-11-11

### 2 Oneida Crescent: town reads Tiny, Ontario
Why: Jonathan Wallace said the town line must say Tiny, Ontario, never Tiny, ON. Postal code L9M 0B2 stays.
- Replaced letter-of-opinion.pdf with the corrected Word file, unchanged. Its address line reads "2 Oneida Crescent, Tiny, Ontario L9M 0B2". Rebuilt the combined PDF from that letter plus the sold summary.
- Hero, meta, share text, and the sold-comparables header spell Ontario.
- Netlify rejected the first Chrome print of the sold summary, so that PDF and the combined file were rewritten with the same Ontario header. The letter file was not regenerated.

### Private evaluation for 2 Oneida Crescent, Tiny
Why: Free ad-lead report for Savannah Finnessey. Jonathan has not visited the property.
- New page at /eval/2-oneida-crescent, same section order as 188 Old Mill Road. Heading is "Your Personalized Home Value Report". Opinion $500,000 to $555,000 as of November 11, 2026. The unvisited disclosure sits only under the downloads. Not in the nav, sitemap.xml, or llms.txt.
- Sold and for-sale comparables from the November 11 REALM pull. No waterfront field. Sold-comparables PDF is the portrait summary. The letter PDF is the approved Word file, published unchanged. The combined PDF is that letter followed by the sold summary. The unvisited disclosure is not in either PDF.

### Blog: weekly market update, November 2 to 8, 2026
Why: Jeff Barr's weekly Simcoe County stats.
- New post `blog-market-update-nov-2-8-2026.html`, built on last week's post template (byline "Jonathan Wallace, REALTOR®", photo in the body, not as a header). Photo supplied by Jonathan Wallace: `assets/img/market-nov-2-8-2026.jpg`.
- `blog.html`: new card in the LATEST MARKET UPDATE slot; the October 2026 monthly recap moved to the top of the archive. Blog ItemList JSON-LD rebuilt to match the visible card order (77 items). `sitemap.xml` and `llms.txt` updated. `/market-update-latest` redirect in `netlify.toml` now points to this post.
- Revised same day: the raw photo was replaced with the standard branded card `assets/img/market-nov-2-8-2026-card.jpg` (16:9, 1200x675, Artlist render styled after Jonathan Wallace's photo, not identical, no house number; GEORGIAN BAY MARKET UPDATE in ivory Playfair caps, gold rule, week line; no shadow or gradient). Raw photo removed from the site. Week-over-week changes rebased on last week's published post (149 sales, $730,014, 39%, 8.4 months, 50 days, 95%) instead of Jeff Barr's revised prior-week figures. Process now in the Wallace Brain 2.0 SOP "Weekly Simcoe County Market Update".
- First commit was stopped by `scripts/check_site.py` (missing llms.txt entry, ItemList order, stale `/market-update-latest` redirect); fixed in a follow-up commit.
- Note: the bundled weekly-market script no longer finds the LATEST MARKET UPDATE marker (the marker comment now carries extra text) and its page template predates DEC-20261012-01 and DEC-20261022-02. This week was placed and built by hand.

### Faris Team listings: removed 301 Concession 4 Road E, Tiny
Why: delisted on REALTOR.ca, confirmed by MLS and address searches.
- Removed MLS S13641494 (REALTOR.ca ID 30118393) and MLS S13641492 (REALTOR.ca ID 30118392). Both were 301 Concession 4 Road E, Tiny. Faris Team cards on /listings/ go from 62 to 60. Jonathan Wallace's own featured listings are unchanged.

## 2026-11-10

### AI bootcamp: admin lesson review
Why: Jonathan wants to read every lesson the way a learner does, without changing anyone's progress.
- After the admin code, Admin includes Review lessons. The direct link is https://jonathanwallace.ca/ai-30-days/#review. It opens the sign-in page first when needed, then the lesson list. A preview uses the learner layout at iPhone width, with a desktop-width toggle. The completion button is shown and disabled. Previewing does not save, score, or start the lock. Learners never see this view.

### AI bootcamp: decision log setup and SOP interview
Why: Jonathan replaced the decision log lesson with the full setup, including the Google Sheet and the SOP interview.
- Set Up Your Decision Log now uses that setup prompt, the SOP prompt, and a closing prompt that saves each decision with its reason. The copy boxes keep the line breaks. Re-Engage Your Dead Leads now adds its decisions to the decision log, since the log already exists. The lesson id and its place before dead leads are unchanged.

### AI bootcamp: decision log comes before dead leads
Why: Jonathan wants the decision log set up before the dead-leads lesson.
- The course order is now pick-your-ai, writing-style, brand-guidelines, brain-dump, decision-log, dead-leads, then inbox. Lesson ids are unchanged. Finished lessons, points, and login streaks stay with the id, so a learner who already finished dead leads still has it finished.

### AI bootcamp: setup tutorials on the first lesson
Why: Jonathan wants a way through setup for people who get stuck on the first lesson.
- Under Install it on your phone and your computer, Pick Your AI offers two YouTube tutorials: Grok Bot setup, and Claude setup with a note to jump to Projects at 20:20 and phone and desktop at 25:29. The App Store links stay. The lesson id is unchanged.

### AI bootcamp: brain dump is an interview, not advice
Why: Jonathan replaced the ranking lesson with a gap interview, after a couple of days to think.
- Brain Dump the Tasks You Hate still connects Google Drive, then the learner dumps what has come up and answers 10 to 20 questions. The AI plays back the gaps and saves them. It does not give advice in this lesson. The lesson id, title, time, and example are unchanged.

### AI bootcamp: brain dump saves to Google Drive
Why: Jonathan wants the hated-task list connected to Google Drive before the ranking starts.
- Brain Dump the Tasks You Hate now starts by connecting Google Drive and moving the earlier files into a folder. The ranked list and strategy are saved there. The lesson id, title, why, time, and example are unchanged.

### AI bootcamp: brand guidelines interview
Why: Jonathan rewrote Build Your Brand Guidelines so the lesson starts from examples and ends with a saved file.
- The steps cover fonts and colours, Instagram posts, what to avoid, headshots and the Faris Team logo, a 10-question interview, then saving the guidelines and the decisions. The lesson id, title, why, time, and example are unchanged.

### AI bootcamp: writing style samples and pet peeves
Why: Jonathan rewrote the start of Teach It Your Writing Style so people can paste links and name what they do not want.
- The first step now asks for samples, including a blog or social link, and why you like it. The next step asks for pet peeves, such as em dashes, long paragraphs, and salesy words. The first prompt asks for what you like about each link, and the second prompt is "Save everything we set up today, so you remember it next time." The lesson id is unchanged.

### AI bootcamp: lesson 1 says Grok Bot
Why: Jonathan asked for the paid-plan name in the first lesson to say Grok Bot.
- Step 1 of Pick Your AI and Tell It About Your Business now says "Pick one AI and start on the paid plan: Grok Bot or Claude Pro. My pick for real estate agents is Grok Bot." Step 2 links to Grok Bot and Claude on the App Store. The lesson id is unchanged.

### AI bootcamp: permanent lesson ids and the approved lesson fixes
Why: Jonathan asked for every approved fix on the live course before the presentation, led by lesson ids that keep each person's progress if the course order changes.
- Finished lessons are stored by a permanent id. Existing day numbers are copied onto those ids once. Points, finished lessons, completion times, and login streaks stay the same. Removing a lesson later keeps its id, so those points stay. See ai-30-days/CURRICULUM_EDITING.md.
- The sign-in page says "Short lessons that turn AI into your assistant, one real task at a time." and "Enter your name and email. No password. Use the same name and email to come back on your phone or computer."
- Each lesson has its own public zip. The Download all button is gone. A locked lesson can add a calendar reminder at the unlock time.
- Prompt 2 on the first lesson, and the close prompt on lessons 3, 4, and 5, are the approved paste lines. The course uses SOP and decision log. The lesson ending is labelled Challenge.
- Time chips are "15 to 30 minutes, longer if you go deeper", except the writing-style and brand-guidelines lessons. Each lesson says "The more you teach it, the better it gets."
- The banner is one line. The third tab is Messages. Empty states and the Stuck tag are the approved lines. Lesson 1 step 1 names Grok Premium and Claude Pro.

### AI bootcamp: admin code
Why: Matching the admin email is not enough. Jonathan also wants a code before the admin tools open.
- Set AI30_ADMIN_PIN on Netlify. When the signed-in email is on AI30_ADMIN_EMAILS, the page shows an Admin code field. The server compares the code in constant time, then returns a signed token that marks that device as admin for 30 days. Five wrong codes for that email or that IP lock the check for 15 minutes. Learners never see the field. AI30_ADMIN_KEY still works on the admin page.

### AI bootcamp: admin activity scores nothing
Why: Jonathan needs to click through the lessons to test them, without those visits changing anyone's points.
- An admin email earns nothing for lessons, logins, streaks, posts, or replies, and a learner gets no answer points for replying to an admin. The 8-hour lock does not stop an admin. Selfies were already worth nothing.

### AI bootcamp: admin follows the signed-in email
Why: Jonathan asked for admin tools on his own sign-in, without typing a key, and without putting that email in the repo.
- Set AI30_ADMIN_EMAILS on Netlify to a comma-separated list. The server compares it with the email stored on the signed-in record. A match returns isAdmin and shows reset, CSV export, delete learner, and remove post. The server checks the stored email again before every admin action. Those accounts stay off the leaderboard. AI30_ADMIN_KEY still works on the admin page.

### AI bootcamp: sessions, names, and the pixel
Why: A second refresh was counting as a second visit, some controls had no accessible name, and the Facebook pixel was logging failed postMessage calls.
- A same-day visit point now needs two sessions at least 30 minutes apart, checked on the server. Icon-only and unlabeled controls have names. The pixel still loads, and a message aimed at Facebook no longer prints a console warning.

### AI bootcamp: lesson folders use the lesson title
Why: Jonathan asked for one folder per lesson, named the same as the lesson, with no number in front.
- The two-digit prefix is gone. Each lesson folder matches the title on the site, and the handout and prompts are inside it. The forms folder stays. Prompts by Area sits next to the read-me so it does not add an extra folder.

### AI bootcamp: zip folders follow the lessons
Why: A file manager was sorting the forms folder ahead of the lessons.
- Each lesson is a folder with a two-digit prefix and its title, so 01 comes first. Forms stay last. The Letter of Opinion kit is in the letter lesson, the Deal Card kit is in the deal card lesson, and Prompts by Area sorts first.

### AI bootcamp: selfie buttons side by side
Why: Retake and Upload were different sizes and did not line up on a phone.
- The two buttons now share one row, with the same height and the same width, on a phone and on a desktop. The preview still stays up while the photo is waiting to upload.

### AI bootcamp: first prompt and notes steps
Why: The first lesson's second prompt was a stage direction, and the notes lesson listed the same paste step twice.
- The paste line is now one plain ask: save what we set up today. The notes lesson keeps a single step for pasting the note when the CRM is not connected, and the handout numbers follow.

### AI bootcamp: leftover wording
Why: A few lines still described notes, day numbers, and a missing calendar, which is not how the lessons work now.
- Offline progress is no longer called notes. A locked lesson says finish this lesson. The sign-in line no longer says there is no shared calendar. The leaderboard countdown says 1 day, 1 hour, and 1 minute. The prompts file no longer mentions a bootcamp checklist.

### AI bootcamp: one title case rule
Why: Jonathan asked every lesson title and section name to follow the same rule, on the page and in the resources zip.
- Short words stay lowercase unless they are first, last, or right after a colon: a, an, the, and, or, but, for, to, in, on, of, at, by, with, then, into, as. AI, SOP, BrokerBay, Coles Notes, and Top 5 stay as they are. The day numbers that save progress are unchanged. The zip handouts use the new names.

### AI bootcamp: darker section labels
Why: The small gold labels were #b3945a, about 2.8:1 on the card, under the WCAG AA line.
- Section labels are now #886a3b, the nearest step from #8a6d3b that clears 4.5:1 on ivory and on the card. Gold buttons and gold lines stay #c9a96a.

### AI bootcamp: smaller download link after sign-in
Why: Jonathan asked the lesson title to sit higher on a phone. The big download button was pushing it down.
- After sign-in, Download all the resources is a small centred text link, and the space above the lesson is tighter. The sign-in page still has the big gold button.

### AI bootcamp: pick the reminder date
Why: Jonathan asked learners to choose both the date and the time for the next-lesson reminder.
- A date picker sits beside the time picker. It opens on tomorrow and will not go earlier than today. The calendar file uses that date and time as the learner's local time.

### AI bootcamp: tomorrow's lesson reminder
Why: Jonathan asked the calendar file to remind a learner to log in the next morning for the next lesson.
- After a lesson is finished, the reminder sits under the completion button. It is a one-time event the next morning, at 9:00 or the time they pick. The title is AI Bootcamp plus the next lesson. The note names that lesson, the one-line topic, and the login link.

### AI bootcamp: listing masters in the kit
Why: Jonathan approved sharing the scrubbed Form 200 and RECO Information Guide, with his name removed and Faris Team brokerage details kept.
- Both files are in the resources zip under forms/. The read-me lists them. Prep Your Listing Appointment Paperwork points to them as in your kit. The kit is rebuilt.

### AI bootcamp: replies keep what you typed
Why: Jonathan asked that a reply which fails say so clearly, and that typed comments not disappear when the page refreshes or the phone keyboard closes.
- An empty reply says "Type a reply first." A reply that does not post says "That didn't post. Check your connection and try again."
- Comment and reply drafts are kept for each thread until they post. The board does not redraw a box that still has text in it.

### AI bootcamp: the behind note waits for three lessons
Why: Jonathan asked that a new learner not be told they are behind until they have finished three lessons.
- No finished lesson still gets the welcome. One or two finished lessons get "You're off to a good start. Keep going." unless they are already ahead of their peers. From three lessons on, ahead, behind, and in step work as before.

### AI bootcamp: leaderboard shows points only
Why: Jonathan asked to take the completed-lesson count off the public leaderboard.
- Each row is rank, first name and last initial, and points. The same points share a rank. The admin CSV still includes lessons completed.

### AI bootcamp: tab names
Why: Jonathan asked for the tab names to match what is inside them.
- The Progress tab is now labelled Leaderboard. The Board tab is now labelled Message Board, including the heading on that page.

### AI bootcamp: name and work address on the letter and the forms
Why: Jonathan asked the Letter of Opinion lesson to collect a full name and brokerage office address, and the listing paperwork lesson to reuse those details on Form 200 and the RECO forms.
- Make the Letter of Opinion Yours now asks for the full name and the work address, and tells the AI to save both in the business summary and the decision log.
- Prep Your Listing Appointment Paperwork has a new step and a copy prompt that fill the agent name and the brokerage address from those saved details. The sample commission figures stay 5% total, 2.5% to the co-operating brokerage, and a 60-day holdover. The kit is rebuilt.

### AI bootcamp: realistic time on each lesson
Why: Jonathan asked for an honest time on every lesson for a beginner agent who is new to AI.
- The steps are the same. The time on the card now matches the work, from about 30 minutes up to 60 to 90 minutes for the long ones, including ten calls, the listing paperwork, the Letter of Opinion, reading an offer, and brand guidelines.
- The calendar reminder says your AI session and that lesson's time, instead of a 30-minute session for every lesson. The kit is rebuilt.

### AI bootcamp: save decisions before the log exists
Why: Jonathan asked the lessons before Set Up Your Decision Log to stop telling people to add rows to a log they have not built yet.
- Build Your Brand Guidelines, Brain Dump the Tasks You Hate, and Re-Engage Your Dead Leads now close with: ask your AI to save the decisions from the chat, and move them into the decision log once it is set up. The lesson order is unchanged. From Set Up Your Decision Log onward, the closing line is the same as before.

### AI bootcamp: the email has to match the name
Why: Jonathan asked that a name already in use can only be opened with the same email.
- Sign-in compares the email without looking at capitals or extra spaces. A different email stays on the gate: "That name is already taken with a different email. Use the email you signed up with." The stored email is never replaced. If a name has no email yet, the first valid one is saved.
- A selfie or a message board post needs that same name and email. Each learner can upload 3 selfies an hour.

### AI bootcamp: two lessons, then an 8 hour pause
Why: Jonathan asked that a learner finish at most two lessons in any 8 hour stretch.
- The server refuses a third completion until 8 hours after the earlier of the last two. Lessons already finished stay finished, and each one is still worth 3 points.
- The next lesson stays locked and says when it opens, in the learner's own local time, such as "Nice work. Your next lesson unlocks at 3:40 PM." The calendar reminder still works on that lesson.

### AI bootcamp: fixes before the talk
Why: Jonathan approved five fixes before tonight's talk.
- The Progress tab no longer refreshes while a selfie preview is on screen or an upload is in progress. Cancel or a finished upload lets the refresh resume.
- A learner with no finished lesson sees "Welcome in. Finish your first lesson to join the leaderboard." The ahead and behind lines start after the first finished lesson.
- Jonathan Wallace is left off the public leaderboard and out of the peer comparison. His practice post, and the Zztest Council and Zztest Selfie rows, are removed when the database migration runs.
- Learners no longer see Remove on the message board. Removing a post is on the admin page only.
- The resource zip now includes the Letter of Opinion kit, the client email template, the Deal Card kit, Prompts by Area, and a sample one-page Letter of Opinion. Names, phone, email, office address, and brokerage in those files are placeholders. The 30-day checklist is not in the zip.

### AI bootcamp: comments-style message board
Why: Jonathan asked for the live message board to read like an Instagram or Facebook comments section.
- Each note is a row with a round initials avatar, a bold first name and last initial, the note, then a grey line with the relative time, a Learned / Question / Stuck on pill, the lesson title, and Reply. Replies sit indented under the note, and a thread with more than two replies stays collapsed behind View N more replies.
- A sticky Add a comment bar with a compact tag picker and a Post button sits at the bottom of the board. Points, replies, and admin removal work the same way as before.

### AI bootcamp: lesson titles in Title Case
Why: Jonathan asked for every lesson title to use Title Case, including the kit handouts and calendar names.
- Major words are capitalized. Short words such as and, to, in, on, of, with, and then stay lowercase unless they are the first or last word. AI, BrokerBay, SOP, Coles Notes, and Top 5 stay as they are. The day numbers that save progress are unchanged.

## 2026-11-09

### AI bootcamp: download all the resources
Why: Jonathan asked for one clear download of the whole kit on the first page, before sign-in and after.
- A gold button, Download all the resources, sits under the pacing line. It saves ai-30-days/kit/ai-bootcamp-resources.zip, a handout and the prompts for each skill. Rebuild it with scripts/build_ai30_kit.py after a lesson change.

### AI bootcamp: buttons centred, and a Make selfie webhook
Why: Jonathan asked for every button to be easy to tap on a phone, and for selfies to be able to land in Google Drive through Make.com.
- Gold and outline buttons span the card and centre their label. Tap targets stay at least 44 pixels tall. On a phone the header stacks, the time chip sits under the lesson title, and reply buttons sit under the reply box.
- If AI30_SELFIE_WEBHOOK_URL is set, each selfie is posted to that webhook as a multipart file plus the filename, after the Blobs backup is saved. A Google service account remains the other way to reach Drive.

### AI bootcamp: private lesson notes removed
Why: Jonathan asked for the private notes box to come off the bottom of each lesson.
- The notes field is gone. The completion button and the group share box stay.

### AI bootcamp: print checklist removed
Why: Jonathan asked for the print checklist to come off the learning centre entirely.
- The button, the print view, and the code that built it are gone.

### AI bootcamp: points, live board, selfie unlock, and email
Why: Jonathan asked for a points contest through Friday, December 11 at 8 PM Eastern, a live group board, a private selfie that unlocks the points explainer, and an email on every sign-in.
- The All lessons tab and the progress bar stay off. A note says whether you are ahead of, in step with, or behind your peers, using points.
- Points: 3 per finished lesson, 2 for coming back the next day, 1 for a second visit the same day, 5 for one group note per lesson, and 3 for answering someone else's question once. The leaderboard closes Friday, December 11 at 8 PM. The winner gets 2 hours of one-on-one AI coaching with Jonathan. After that, the board freezes and names the winner. Lessons still work.
- The group board has Learned, Question, and Stuck on notes, one level of replies, and refreshes about every 20 seconds. Names that start with Zztest stay off the board and the leaderboard.
- A selfie unlocks how points work. The success line is "Got your learning selfie. Good job. Now you know how to stack the deck and win." Photos are not shown to the group. They are stored as a backup and sent to Google Drive when that connection is set.
- Sign-in asks for an email. It is kept private and is not on the leaderboard or the board. The admin page at /ai-30-days/export.html downloads a CSV and can reset Testy and Zztest rows. It uses the AI30_ADMIN_KEY environment variable.
- Five lessons were rewritten: calendar booking, client notes, past clients, listing descriptions, and the Letter of Opinion.

### AI bootcamp: no All lessons tab, no progress bar, peer note and leaderboard
Why: Jonathan asked for the All lessons tab and any personal progress meter to come off, and for agents to see how they compare with the others who are learning.
- The All lessons tab and the list it opened are gone. A finished lesson opened from a link stays on the current lesson.
- The progress bar, percentages, and any "X of Y" count are gone. Completed lessons stay saved on the server.
- After sign-in, a short note says whether you are ahead of, behind, or in step with the other learners, using the median of their completed lessons. It does not give a number.
- The Progress tab is a leaderboard: rank, first name and last initial, and lessons completed. Your row is highlighted. Names that start with Zztest are left out of the note and the board.
- The button at the end of every lesson reads "I've completed the lesson and the challenge." It still opens the next lesson.

### AI bootcamp: skill titles only, and an SOP reminder
Why: Jonathan asked that agents see the skill they are learning, not a lesson number or a total, and that each lesson after the first SOP reminds them to log the decision.
- Cards, the sign-in topic list, the lock line, the completion line, the printable checklist, and the calendar event name use the skill title only. Internal day numbers still gate progress.
- From Build your brand guidelines on, the assignment ends with "Before you finish: log every decision you made today in your SOP, or update the SOP it belongs to." The closing prompt asks which SOP each decision belongs in. Pick your AI and Teach it your writing style keep their own closing step.
- The print checklist stays off the sign-in page. A button style was overriding the hidden attribute.

### AI bootcamp: 31 lessons
Why: Jonathan approved two new social lessons and a lesson-by-lesson final review, and asked for the sign-in page to show the path instead of a printable checklist.
- Lesson 10 is Plan your social media strategy. Lesson 11 is Create your first three posts. The old "post, then schedule two more" lesson is gone. Later lessons move up by one. The last lesson is 31, Final review. Your list is Lessons 25 to 30.
- Saved progress from the 30-lesson plan is mapped once: lessons 1 to 9 stay, a finished old lesson 10 counts as the new lesson 11, and old lessons 11 and up move forward by one. New lesson 10 stays open so that plan is not skipped.
- The sign-in page lists what the bootcamp covers, then every lesson title under its section. The print checklist is not on that page.

### AI bootcamp name: Zero to Hero
Why: Jonathan set the program name to AI Bootcamp: Zero to Hero.
- Page title, heading, sign-in bar, and the print title use that name. Calendar events stay titled AI Bootcamp: Lesson N.

### AI bootcamp: lessons, and a copy button on every prompt
Why: the program has a new name, and agents need to paste each prompt without selecting the text by hand.
- Visible name is AI Bootcamp: Hiring Your First AI Agent. Cards say Lesson, not Day. The address stays /ai-30-days, and saved progress is still stored by the same numbers.
- Each prompt is its own box with a Copy button. A lesson with more than one prompt has a button on each.

### AI in 30 days: revised plan
Why: Jonathan reviewed the 30 days and rewrote the order, the lessons, and the assignments.
- ai-30-days/days.json now follows that plan. Every day has an assignment, which the calendar reminder uses. Days 1 to 5 end with a short save. Days 6 to 30 end with the decision-log line. Day 7 is optional. Days 24 to 29 are the provisional "your list" lessons.
- Progress is still stored by day number. No one's place was moved.

### AI in 30 days: one day at a time, and a calendar reminder
Why: agents were able to peek at a later day, and they asked for a reminder they can drop on the phone calendar.
- A later day stays locked until the current day is marked done. The progress grid, the day list, the address bar, and the keyboard all keep it shut, with "Finish Day N to unlock". Marking today done saves on the server and moves straight to the next card.
- Each open day has Add reminder to my calendar. It asks the phone to add a 30-minute event the next morning (9:00 a.m., or a time they pick) from /api/ai-30-days/ics.
- The check sign-ins used to prove the gate were removed. The progress API does not delete records.

### Private training portal: AI in 30 days
Why: brokerage agents at the November 10 AI talk need a private link they can keep using, with progress that follows them from phone to laptop.
- New page at /ai-30-days. Standalone: no site header, nav, or footer, and no links to the rest of the site. Not in sitemap.xml or llms.txt. noindex, nofollow, noarchive, plus an X-Robots-Tag and a robots.txt Disallow. Title bar: AI Getting Started: Your First 30 Days. Sign-off is plain text.
- Sign in with first and last name only. The same name, any spacing or capital letters, opens the same place. Progress is stored in Netlify Database (name, day statuses, notes, timestamps). A copy is cached on the device. "Not you?" forgets the device.
- The 30 days live in ai-30-days/days.json so the list can be edited in one file. Each day has a short example of what good looks like. Days 7, 16, and 24 are marked as a good spot to catch up. Day 1 starts when that person first signs in.

### Straight Answers: is now a good time to sell waterfront
- Added /ask/is-now-a-good-time-to-sell-waterfront (Selling). Poster from the opening smile.

### Monthly market update: October 2026
Why: Jonathan Wallace asked for the monthly blog from Jeff Barr's October Simcoe County numbers.
- New post blog-market-update-october-2026.html, "Simcoe County Sold 14 Percent Fewer Homes Than Last October. In Midland and Penetanguishene, Homes Sold a Month Faster." Built on the July monthly template. Article, FAQPage and Breadcrumb schema. September community figures for days on market (about 74 and 65) are worked back from the board percentages and labelled "roughly".
- Card assets/img/market-october-2026-card.jpg (16:9, 1200x675). Artlist, last week's market card as the layout reference, house styled after the brick bungalow Jonathan Wallace supplied but not identical, no house number. Brand pass: drop shadow removed (DEC-20261103-02), lettering set to ivory #F7F3EC, gold rule. Sits below the real read section, not as a header (DEC-20261012-01). Also the og:image.
- blog.html: new card in the LATEST MARKET UPDATE slot; the Oct 26 to Nov 1 card moved to the top of the MARKET UPDATES ARCHIVE; ItemList rebuilt from visible order (76 items).
- sitemap.xml, llms.txt, the .html redirect, and /market-update-latest now point to the October monthly.

### New headshots
Why: Jonathan Wallace sent three new professional photos to replace his headshot.
- jonathan-wallace-headshot.jpg replaced in place with a 1200 by 1200 head and shoulders crop of the new front-facing standing photo. This covers every byline avatar, the town pages, and the JSON-LD and social image references, with no path changes.
- Homepage intro photo is now jonathan-wallace-portrait-standing.jpg (leaning on the table). About page intro photo is now jonathan-wallace-portrait-seated.jpg. Both are 1200 by 1500, matching the 4:5 .split__media frame. jonathan-wallace-headshot-full.jpg is no longer referenced and was left in place.

### About page: Giving back section rewritten
Why: Jonathan Wallace wanted the section less focused on Wasaga Beach and more about his own interest in local service groups and international service missions.
- Heading changed from "Proud supporter of our community" to "Invested in the people who show up". Eyebrow unchanged.
- Intro paragraph rewritten around local service groups and international service missions. The Paul Harris Fellow link is replaced with his wording: recognised by Rotary for his contributions to the organization. The Person JSON-LD award field is unchanged. Cause cards below are unchanged.

### 610 Concession 14 West: subject facts card removed
Why: Jonathan Wallace said the subject-property card is not part of the approved 188 Old Mill page.
- Removed the "The property" section (heading, card, PIN, lot, frontage, and the rest). Section order is now hero, buttons, Sold, For sale, Expired listings, Your Copies. The suggested list price line stays. PDFs were already in the 188 shape and were left as they are.

### Private evaluation for 610 Concession 14 West, Tiny
Why: Jonathan Wallace met Gabrielle Osborne and Warren Milne at the property and asked for a private evaluation page, the same kind as 188 Old Mill Road.
- New page at /eval/610-concession-14-west. Opinion $975,000 to $1,075,000 as of November 9, 2026, with suggested list price not higher than $1,100,000. Not in the nav, sitemap.xml, or llms.txt. Noindex.
- Sold, for sale, and expired listings from the November 9 REALM pull. Expired listings use the same card and gallery as the others. Water frontage is omitted where the property is not really on the water.
- Letter of opinion, portrait sold-comparables summary, and the combined PDF.

### Listings: disabled 2554 Champlain Road, Tiny and 375 Champlain Road, Penetanguishene
Why: both listings (MLS® S13643484 and S13722636) are no longer on REALTOR.ca as of the 9 Nov 2026 check, and listing pages must match REALTOR.ca. Pre-authorized by Jonathan Wallace.
- Disabled reversibly in netlify.toml with 302 redirects to the homepage for /listings/<slug>, the trailing slash and the .html form, same pattern as 1016 Wright Drive and 775 Ontario Street. The HTML files are untouched. To undo, restore the 200 rewrite and 301s.
- Removed 375 Champlain Road from the listings index card and JSON-LD list (positions renumbered), sitemap.xml, and llms.txt. 2554 Champlain Road had no index, sitemap or llms.txt entry.

### Listing pages: spec taps and the mobile action bar
Why: Microsoft Clarity, Nov 6 2026. A Facebook in-app mobile visitor on /listings/20-rue-eric-tiny swiped the photo carousel 27 times, then tapped the bedroom and bathroom details and nothing happened (dead click), then left. The Book a showing, Call, and Text buttons sat on the hero photo. The cookie notice is unchanged. Marketing owns a separate sitewide cookie bar, waiting on Jonathan's approval.
- Bedrooms link to the room sizes. Bathrooms link to the listing description. The other spec cards link to the details section. On pages where the summary names bedrooms or bathrooms, that line links to the details too. A spec with nowhere to go keeps the default cursor and no hover, so it does not look tappable.
- On phones, the Book a showing, Call, and Text bar stays at the bottom. It stays hidden while the photos are on screen, and while it would cover the same buttons in the page. On a wide screen it also stays off the hero photo, then returns once the photo has scrolled away. The buttons stay at least 44px tall. The data-cta and data-ga4 attributes are unchanged.
- If the existing cookie notice overlaps that bar, the bar moves up enough to clear it. The notice's own styles and script are not edited.

## 2026-11-08

### Straight Answers: helping parents plan a move
- Added /ask/helping-aging-parents-plan-a-move (Selling). Poster from the opening smile.

## 2026-11-07

### Fix: offer clause viewer cut off on mobile
Why: Jonathan Wallace reported that on mobile the sample offer viewer was cut off along the edges.
- blog-conditions-warranties-ontario-offer.html: on screens 700px and narrower the viewer is full-screen and opens at zoom 1, so the whole page width fits (was zoom 1.4, wider than the phone). Page labels capped to screen width so nothing scrolls sideways. The + button still zooms in. Desktop is unchanged (zoom 1.4).

## 2026-11-06

### 479 Margaret Street: full photo galleries
Why: Each comparable had one photo. Jonathan Wallace sent the full REALM galleries.
- Sold cards: 255 Lindsay 25, 531 Seventh 17, 639 Dominion 25, 14 Wolfe 25, 15 Lucy 17, 317 Wardell 23, 680 Ontario 25, 320 Yonge 25.
- Active cards: 762 Ottawa 20, 7 Victory 20, 323 Bell 20, 154 Robert St W 20.
- Photos are 640px JPEGs, same idea as the 188 Old Mill Road galleries. The lightbox markup is unchanged. Hero spacing and the removed waterfront rows stay.

### 479 Margaret Street: hero spacing, and waterfront only when it applies
Why: The address sat on the heading, and the byline sat on the price. Comparables that are not on the water were showing Water frontage as No.
- Page-local CSS only. 26px under the street heading and under the price, so the descenders leave about 16px of clear space. Under 430px the taller line-height stays, with 18px of margin, which is the same clear gap.
- Removed the Water frontage row from every comparable on this page. None of them are waterfront.

### Oct 26 to Nov 1 market update: report button
Why: Jonathan Wallace asked for this week's newsletter-linked market post to use the two-step option. Top button is now "Get Your Personalized Home Value Report" to /seller-valuation/ (was the Calendly in-home booking).

### Conditions guide: warranty paragraph reordered
Why: Jonathan Wallace asked for a logical, easy order: the promise, what happens if it fails before closing (seller repairs or replaces at their own expense), then that it ends at closing and is not an extended warranty.

### Conditions guide: seller repairs at their own expense
Why: Jonathan Wallace. The chattels section now says a failed appliance before closing is repaired or replaced at the seller's own expense.

### Conditions guide: warranty explained as a closing-day promise
Why: Jonathan Wallace's correction. A working-order promise holds up until closing; it is not an extended warranty, so a dishwasher that breaks in March is on the buyer.

### Conditions guide: report button goes to /seller-valuation/
Why: Jonathan Wallace confirmed /seller-valuation/ is the two-step page for "Get Your Personalized Home Value Report" (not /home-value).

### Conditions guide: shorter-looking page
Why: Jonathan Wallace wants the post to look less long. On this post only: body line height 1.75 to 1.65, paragraph gap 18px to 14px, and the On this page list in two columns (one on phones).

### Conditions guide: tighter space above section headings
Why: Jonathan Wallace said there was too much room between the end of one section and the next heading. Space above section headings cut from 52px to 34px on this post.

### Conditions guide: clause buttons beside the headings
Why: Jonathan Wallace asked to save space down the page. Each View clause button now sits on the same line as its section heading, slightly smaller, and wraps under the heading when there is no room (phones, sections with several buttons).

### 479 Margaret Street: phone hero lines no longer collide
Why: On a phone, "479 Margaret Street" wraps and the g sits on "Street", and "$395,000 to $430,000" wraps through itself. The address under the title was also tight against that g.
- eval/479-margaret-street only. Under 430px the heading and the value range use a taller line-height, and the heading has a little more room above the address. Desktop, tablet, the cards, and 188 Old Mill Road are unchanged.

### Conditions guide: in-person valuation button removed
Why: Jonathan Wallace asked to take out "Book an in-person valuation". The top of the post now has one centred button, "Get Your Personalized Home Value Report", to the two-step /home-value page.

### Conditions guide: two centred evaluation buttons
Why: Jonathan Wallace asked for both options under the title, centred: "Book an in-person valuation" (Calendly, book_home_evaluation) and "Get Your Personalized Home Value Report" (the two-step /home-value page, post_top_home_value).

### Conditions guide: top evaluation button goes to /home-value
Why: Jonathan Wallace wants the blog's home evaluation button on the two-step /home-value page, not the Calendly in-home booking. Label is now "Get a free home evaluation"; GA4 event post_top_home_value. The other posts still use the Calendly link from the Nov 3 council batch.

### Conditions guide: rental highlight, duplicate button, bold
Why: Jonathan Wallace's review.
- Rental items highlight now covers the last line of section 6 ("The Buyer agrees to co-operate..."); the HST box starts at section 7 so the two no longer overlap.
- Removed the duplicate "View financing clause" button from the home inspection section; financing has its own section and button.
- Bold now only marks condition, representation, warranty and disclosure in the intro; chattel, fixture, escape clause and pause clause are plain text.

### Private evaluation for 479 Margaret Street
Why: Jonathan Wallace needs a private client page to review, same pattern as 188 Old Mill Road.
- Added eval/479-margaret-street/ (page, three PDFs, one photo per comparable). Not in the nav, sitemap.xml, or llms.txt.
- _headers: X-Robots-Tag noindex, nofollow for /eval/479-margaret-street and everything under it.
- netlify.toml: pretty URL rewrites to index.html with force, plus the trailing-slash and index.html redirects, same as 188.

### Conditions guide: condition comparison changed
Why: Jonathan Wallace pointed out buyers don't get to test drive a house. A condition is now compared to agreeing to buy a used car as long as your mechanic gives it a clean bill of health.

### Conditions guide: Sources in two columns
Why: Jonathan Wallace asked for a shorter Sources list. Two columns on desktop and tablet, one on phones.

### Conditions guide rewritten in plain language
Why: Jonathan Wallace said the clauses were over-explained and full of legal wording. Every section now explains the clause for someone with little real estate experience, with everyday comparisons (buying a used car subject to your mechanic, turn the house upside down, a building's report card). Same sections, clause buttons and sample offer. About 40 percent shorter; read time ~11 min.

### Conditions guide: card moved above the Fictional terms box
Why: Jonathan Wallace asked for the hero shot directly above the fictional sample terms. It stays in the body under the intro, not a header (DEC-20261012-01).

### Conditions guide: clause viewer opens closer, softer highlight
Why: Jonathan Wallace asked for the View clause pages to open larger and easier to read, and for the gold highlight to be more transparent so the words show through.
- Viewer opens at 1.4x (was 1x), zoom steps of 0.2 up to 2.4x; wide pages scroll sideways instead of clipping. Highlight fill opacity .38 to .14.

### Conditions guide: representation and warranty bolded
Why: Jonathan Wallace noticed condition and disclosure were bold in the intro but representation and warranty were not. All four key terms are now bold.

### New post: Coles Notes: Common Conditions and Warranties in an Ontario Offer
Why: Jonathan Wallace asked for the offer clauses explainer (drafted in Grok) to go live as this week's newsletter feature. He confirmed permission to show the sample form pages.
- New post blog-conditions-warranties-ontario-offer.html in the current non-market format (Winter / Wills template, Playfair and Nunito Sans, 720px column). Card assets/img/blog-offer-conditions-warranties-card.jpg sits lower in the body, after the first section (DEC-20261012-01), and is the og:image and blog card.
- Clickable sample offer: 21 "View clause" buttons open a modal with the five sample pages (assets/img/offer-sample/page-1 to 5.jpg) and a gold highlight on the clause. Sample PDF at assets/downloads/123-banana-street-sample-offer-schedule-a.pdf. All terms are fictional (123 Banana Street, Sample Buyer, Sample Seller).
- Inspection wording corrected at Jonathan Wallace's direction: the home inspection condition requires an inspection satisfactory to the buyer and does not require a certified inspector.
- blog.html card first after the latest market update, ItemList rebuilt with the post at position 2; sitemap.xml, llms.txt and the .html redirect in netlify.toml added.

## 2026-11-07

### Straight Answers: two new videos, new "Living here" topic
- Added /ask/crea-forecast-where-are-ontario-prices-headed (Market) and /ask/what-is-boating-like-in-midland-and-tiny (new Living here topic; CTA is the private home search). Posters from each video's opening smile.

## 2026-11-05

### Weekly market update: October 26 to November 1, 2026
- New post blog-market-update-oct-26-nov-1-2026.html, "Sellers Stepped Back for Winter. The Homes That Stayed On Still Sold.". Hero assets/img/market-blog-market-update-oct-26-nov-1-2026.jpg sits lower in the body (DEC-20261012-01). Citation: Global News, Nov 4, 2026 (Canadian Press, TRREB October figures; competitor broker quote not used).
- blog.html: new card in the LATEST MARKET UPDATE slot, moved to first position; ItemList rebuilt with the new post at position 1; the Oct 19 to 25 card moved to the top of the MARKET UPDATES ARCHIVE.
- index.html slot 1, weekly.html, /market-update-latest redirects, sitemap.xml and llms.txt point at the new post.

### Blog hero intro line removed
- blog.html: removed the hero paragraph "Buying, selling, and living in ... real numbers, no spin." at Jonathan Wallace's request. Title and meta description unchanged.

### Tighter vertical spacing sitewide
Why: Jonathan Wallace asked for tighter margins on every page.
- styles.css: .section padding clamp(40px,6vw,80px) to clamp(28px,4vw,52px); .page-hero, .hero__inner, .hero--compact and .ctaband padding cut by about a third. ask.css hero and question page to match. hero--fold and guide-hero were already tight and are unchanged.

### Client names removed from the bottom disclaimer
Why: Jonathan Wallace asked to remove "Prepared for Terry and Carol Jeffries." from the bottom of the 188 Old Mill Road evaluation. The line at the top of the page stays.

### Sold comparables PDF is portrait letter size
Why: Jonathan Wallace wants the summary on 8.5 by 11 inch paper, vertical. sold-comparables.pdf is one portrait page. letter-and-sold-comparables.pdf is the letter, then that summary, both portrait. Download both still points at the combined file.

### Gold top edge on every comparable card
Why: Jonathan Wallace liked the gold lip on the For sale card and asked for the same on each sold card. Card size is unchanged.

### Disclaimer sits under Your Copies
Why: Jonathan Wallace asked for the information-purposes line below the four buttons, not above them. It also says this is not an appraisal and that it was prepared for Terry and Carol Jeffries.

### Slightly tighter space between evaluation sections
Why: Jonathan Wallace said the gap between the opinion, the gold buttons, and Sold felt too open. Section padding and the space between cards are a little smaller. The opinion stays centered, and the three gold buttons stay centered.

### Sold comparables PDF is a one-page summary
Why: Jonathan Wallace does not want the full listing photos in the PDF. sold-comparables.pdf is the one-page thumbnail grid. letter-and-sold-comparables.pdf is the letter plus that summary. The web page still has the photo walkthroughs.

### Photos for 188 Lodge Road
Why: Jonathan Wallace asked for the active listing to use the same 20-photo walkthrough as the sales. It stays marked for sale. No MLS number on the card.

### Top buttons are three equal gold links
Why: Jonathan Wallace replaced the Letter of Opinion heading and the mixed buttons with Join Weekly Newsletter, Who is Jonathan Wallace, and Recent Blog Posts. They are the same size, gold, and centered. The opinion text is centered too.

### Opinion of value is centered
Why: Jonathan Wallace asked for the charcoal opinion block to be centered. The spacing and the rest of the page stay as they are.

### Phone number listed once in the footer
Why: Jonathan Wallace wants his number shown once, on the "Prefer to call?" button.
- On the 28 pages whose footer has the "Prefer to call?" button (contact, weekly, the eval page, 23 listing pages and the listings index), the number is removed from the "Get in touch" list. Same change in scripts/build_newsletter_listings.py so rebuilt pages keep it. Footers without the button still list the number once in "Get in touch".

### Evaluation page cut down to the facts
Why: Jonathan Wallace asked for a simple page. The extra sentences, photo instructions, and repeated notes are gone. The opinion, the sales, the photos, the for-sale home, and the buttons stay.

### Disclaimer and prose use the full content width
Why: The old "What this is" block was a narrow column, so it ran long. That measure came from the listing disclosure style. On this page the disclaimer and the other short text blocks now span the content width, with less padding, so they sit shorter.

### Your Copies moved to the bottom
Why: Jonathan Wallace asked for the three downloads and Share with a friend under Your Copies at the bottom. A small newsletter pill sits under the Letter of Opinion heading at the top.

### Download both is one combined PDF
Why: Jonathan Wallace asked for one file that is the letter of opinion followed by the sold comparables. The button is labeled "Download both". The two separate downloads stay.

### Opinion block sits tighter
Why: Jonathan Wallace asked for less padding and less space between the lines in the charcoal opinion block. The words stay as they are.

### Evaluation page tightened, and the share note has no CC
Why: Jonathan Wallace asked for a shorter full-width opinion, no MLS numbers on the comparables, a plain "for information purposes only" line, and a share email with the November 5, 2026 letter date, the page link, and his REALTOR® sign-off. The share link does not CC anyone.

### Listing photos on the sold comparables
Why: Jonathan Wallace asked for up to 25 photos per sold on /eval/188-old-mill-road, shown at 16:9 and clickable. The saved listing set, and the comparables PDF, has 20 photos per sale. REALM shared links did not return more media, so each card uses those 20 and says so. The subject-property facts block stays off the page.

### Subject property facts removed from the evaluation page
Why: Jonathan Wallace asked to take the beds, baths, lot, frontage, PIN, and the rest of that block off /eval/188-old-mill-road. The opinion of value, the six sales, the active listing, and the download and share buttons stay.

### Sold comparables PDF is the multi-page photo set
Why: Jonathan Wallace replaced the one-page table with a summary plus a page of the first 20 listing photos for each of the six solds. The file path is unchanged. The letter of opinion and the page are unchanged.

### Evaluation page note removed
Why: Jonathan Wallace asked to remove the explanatory line under the download and share buttons on /eval/188-old-mill-road. The buttons stay.

### Sold comparables PDF swapped for the one-page table
Why: Jonathan Wallace rejected the dense card layout. The download at /eval/188-old-mill-road/sold-comparables.pdf is now the one-page table with a small photo on each row. The letter of opinion and the page layout are unchanged. The file URL is the same. Netlify sends max-age=0, must-revalidate, so the href does not need a cache-bust.

### Private home evaluation for 188 Old Mill Road, Port Severn
Why: Jonathan Wallace asked for a private page on jonathanwallace.ca for Terry and Carol Jeffries, so he can open a real site URL. It is a guinea pig for client evaluations, not a public page.
- /eval/188-old-mill-road is noindex, nofollow, and is not in the nav, sitemap.xml, or llms.txt. Pretty URL redirects match the listing pages. X-Robots-Tag covers the page and the PDFs.
- The Faris letterhead Letter of Opinion and the one-page Sold Comparables PDF are hosted in that folder. The comparables file is the densified one-pager with exterior photos (about 630 KB), not the earlier long PDF or the first one-page draft. Download links are root-relative so they work on the live site and on a deploy preview.
- Share opens an email draft with the live page URL in the body and CCs jonathan@faristeam.ca. The site does not send that email.

### Newsletter consent wording simplified (CASL v3)
Why: Jonathan Wallace asked to simplify the disclaimer under the sign-up box.
- On 101 forms the checkbox now reads "Yes, send me Jonathan Wallace's weekly Georgian Bay email. Unsubscribe anytime." The sender ID CASL requires (name, brokerage, mailing address, email) and the privacy link sit underneath in small type (.consent__fine). Phone number dropped from the line; one contact method is enough.
- consent_version is now casl-v3-2026-11-05 and the hidden consent_text matches the new wording, so new sign-ups record what they agreed to. Google one-tap consent unchanged.

### Straight Answers thumbnails re-cut from the opening frames
Why: Jonathan Wallace wants each thumbnail to show him smiling in the first frames, not mid-sentence.
- All eight posters in assets/img/ask/ re-cut fresh from the original videos at the first frame (rate hike video at the second frame). Card and video poster URLs carry ?v=2 so the 7-day image cache does not serve the old ones.

### Straight Answers: new video
- /ask/should-i-take-my-house-off-the-market-for-winter added (Selling). Built by scripts/build_ask.py; hub, homepage strip, sitemap.xml and llms.txt updated.

## 2026-11-03

### Friday email link removed from the footer
Why: Jonathan Wallace asked for it. The Weekly market hub link and the footer sign-up already lead to the Friday email, so two footer links were selling the same thing.
- assets/js/main.js no longer adds the /join link to footers. The top menu link stays.

### Straight Answers video library, preview only (PR branch ask-video-library-preview, not merged)
Why: Jonathan Wallace asked for a library of his unscripted question videos on the site, mocked up so he can refine the design, and not public until there are enough videos.
- content/ask-videos.json holds each video (question, short answer in his words, transcript from the audio). scripts/build_ask.py renders /ask/ (hub with topic filters), /ask/<slug> (video, short answer, CTA, full transcript, related questions) and a homepage strip above Home Tours.
- Media: assets/video/ask/*.mp4 (H.264 720x1280, converted from the iPhone HEVC originals, which some browsers will not play) and assets/img/ask/*.jpg posters.
- Schema ready for launch: VideoObject with transcript, FAQPage and Breadcrumb per page; CollectionPage plus ItemList on the hub.
- While "live" is false: noindex, not in sitemap.xml or llms.txt, not in the menu, and a gold preview bar on each /ask page. Launch = set live to true, rerun the script, add the pages to sitemap.xml and llms.txt.
- Uses Midnight Estate tokens, Playfair headlines, no gradients or shadows on cards (DEC-20261103-02).

### Breadcrumb schema on listing pages
- 12 indexable listing pages now carry BreadcrumbList (Home, Listings, address), matching the rest of the site (DEC-253).

### Batches 2 to 4 from the website council (structure only, no new wording beyond button labels already in use)
Why: Jonathan Wallace said "finish the job" on the council plan. Wording changes that need his approval are listed at the end and not made.
- Lead flow: on 66 posts the first call to action is now "Thinking of selling? Book a home evaluation" (Calendly in-home link, data-ga4 book_home_evaluation) instead of the newsletter button. The mid and end newsletter options stay.
- Gold "Book a home evaluation" bar under the hero on all five town hubs.
- Proof band, Daniel Landry's seller review and a matching town case study link now sit above the form on sell.html, the five sell pages and home-value.html.
- "Text me" (sms:+17054332525) added to the homepage hero and the sell page heroes. Homepage "Book a listing chat" and the sell-page footer booking buttons now go straight to contact.html#book. Homepage reviews lead with the seller review.
- Site map: 17 town posts now end with links to their town's sell page, interview page and hub; the Midland, Penetanguishene and Tiny hubs list their best posts; the five interview pages link their sell page, hub and proof posts; the homepage has a "Selling in a specific town?" row.
- /home-value.html is now two steps, modelled on /seller-valuation/: step 1 asks only address, town, name, email, mobile and consent and posts to the existing Netlify form home-valuation (organic tagging through the main.js beacon unchanged, Ads tag only on paid UTMs); step 2 is optional detail on a new Netlify form home-valuation-details, then thank-you.html (Google Ads conversion unchanged). No default "ASAP" or "1 bedroom" any more, here or on the sell-page forms.
- Speed: homepage hero now a 218 KB WebP (was a 363 KB JPG) and preloaded; images under /assets/img/ cached for 7 days (_headers). New branded 404.html (noindex) with the shared header, footer and next steps.

### Batch 1 from the website council (structure only, no wording changes)
Why: Jonathan Wallace asked for a six-seat council review (execution, marketing, lead flow, site architecture, SEO, AEO). Batch 1 fixes what was broken.
- Removed the self-serving aggregateRating and review markup from Jonathan Wallace's own RealEstateAgent/Person schema on 75 pages (DEC-252). The visible proof is unchanged.
- Added the three missing October market updates (Sep 28 to Oct 4, Oct 5 to 11, Oct 12 to 18) to blog.html cards and its ItemList (rebuilt from visible order), and Oct 5 to 25 to llms.txt.
- New scripts/check_site.py runs as the Netlify build command and stops a deploy if a post is missing from the sitemap, llms.txt or blog.html, the ItemList drifts from the cards, /market-update-latest is stale, JSON-LD fails to parse, a sitemap URL is noindex, own-entity aggregateRating returns, an em dash appears in copy, a redirect is duplicated, or 705-733-2525 appears.
- /sell-your-home-in-[town]/ (trailing slash) now 301s to the canonical URL. It used to serve the page without its stylesheet.
- sitemap.xml now lists each post at its canonical URL (12 corrected), and the non-canonical .html form of 9 extensionless-canonical posts 301s to the canonical.
- GA4: every data-cta link and every Calendly, call, text and button link now carries data-ga4 (430 links). Booking events: book_home_evaluation (in-home), book_phone_call. The interview-page eval bar keeps its existing event name book_evaluation (PR #109's note of book_home_evaluation was wrong).
- Removed a duplicate redirect block for /blog-which-agent-penetanguishene added earlier today.

### Fresh social cards for the big six banks post (v2)
Why: Jonathan Wallace rejected the gradient and drop shadow (DEC-20261103-02-no-gradient-no-shadow) and asked for a fresh render rather than edits of edits, which had degraded the photo.
- assets/img/social/blog-boc-big-six-banks-november-2026-4x5-v2.jpg and -9x16-v2.jpg, used by the Instagram and Facebook drafts in Buffer.

### Brand and SEO/AEO fix pass (sitewide audit, highest priority items)
Why: Jonathan Wallace asked for every page to be audited against the brand guidelines and the decision log, through the lens of ranking in AI search, then fixed highest priority first.
- Headlines: Source Serif 4 and Inter (never loaded, so headlines fell back to Georgia and system sans) replaced on about 70 pages: headings now Playfair Display, body and labels Nunito Sans (DEC-20261022-01). The 13 one-off template posts now load Playfair for their headlines. scripts/build_post.py labels switched from Inter to Nunito Sans so future market posts stay on brand.
- Pure white replaced with ivory #F7F3EC in styles.css, listing.css and page CSS (Midnight Estate kit).
- Blog card thumbnail moved off the top of 43 articles to below the intro (DEC-20261012-01). Still used for the blog index, og:image and Article schema.
- Bylines and JSON-LD job titles now read REALTOR® (DEC-20261022-02), about 124 pages.
- Em dashes removed from written copy: weekly market hub strip on 17 posts, vendor headers, case study details (DEC-20261021-13). llms.txt title and REALTOR® mentions fixed.
- Full name in furniture: footer "Email Jonathan Wallace", "From Jonathan Wallace:" callouts, restaurant picks heading; "tell him I sent you" in body (DEC-20261001-11, DEC-20260903-03).
- "my buyer email list" replaced with "an email list of active buyers" on sell.html and the five sell pages. "Charming" removed from the Penetanguishene hub intro.
- Footer h4 changed to p.footer__h on 211 pages, so headings run h1, h2, h3 for search and AI parsers. Same look.
- /blog-which-agent-penetanguishene (noindex duplicate) now 301s to the Penetanguishene interview page.
- Deleted the empty, indexable test-restore-check.html.
- scripts/publish.py no longer hardcodes its Make webhook (it reads JW_PUBLISH_HOOK). The old URL is still in git history and must be rotated in Make (DEC-124).
- Listing description wording left as is: it matches REALTOR.ca, which Jonathan Wallace confirmed is correct.
- Not changed, waiting on Jonathan Wallace: town-page FAQ rewrites (Needs Jonathan #35, drafts to follow), review count 15 vs 16 (DEC-254).
- Election town and candidate pages (89) are now noindex, follow and out of sitemap.xml, since the Oct 26 vote is over (Jonathan Wallace's call). The hub post stays indexed. build_election_2026.py writes and checks for this.
- The 16 one-off posts (13 blog posts, the Farlain spill post, the election results post, farlain-lake-high-water) now use the shared site header, footer, styles.css and main.js (DEC-150). Their own styles are scoped under .post-scope so they no longer touch the shared chrome; the old footer text stays as .post-foot.
- The five interview pages no longer open on the card image; it now sits below the answer block (DEC-20261012-01).
- Homepage hero proof sentence removed at Jonathan Wallace's request; the same figures are in the stats band directly below it.
- Structural check (DEC-263): tag balance, image count and JSON-LD parse compared before and after on every changed file, zero differences.

### Social images for the big six banks post
Why: Buffer needs public image URLs for the social drafts.
- assets/img/social/blog-boc-big-six-banks-november-2026-{linkedin (16:9), google (1200x675), 4x5, 9x16}.jpg. Correction: the drop-shadow approval (DEC-20261103-01) was logged in error and is void. DEC-20261103-02-no-gradient-no-shadow governs: no gradient and no drop shadow on cards.

### New blog post: Did the Bank of Canada Raise Rates Too Soon? What Canada's Big Six Banks Are Saying
Why: Jonathan Wallace asked for a balanced article on how the big six banks see the October 28 rate hike.
- /blog-bank-of-canada-rate-hike-big-six-banks-november-2026 with answer-first summary, "where each bank stands" box, FAQPage, Article (speakable, citations, mentions) and Breadcrumb schema, and links to each bank's published commentary.
- Card image assets/img/blog-bank-of-canada-rate-hike-big-six-banks-november-2026-card.jpg (Artlist, house styled after 835 Dominion Ave but not identical). Used on the blog index and social only, not as a header on the article.
- Added to blog.html (first card and ItemList), sitemap.xml and llms.txt.

### 67da723: new blog post: Canada's Economy Is Losing Steam
Why: Jonathan Wallace asked for an economy-focused post from the weekly Edge report (data restated in his words; Edge and its author are not named, per the report's sharing terms).
- /blog-canada-economy-losing-steam-november-2026 with answer-first summary, key takeaways, FAQPage, Article (speakable) and Breadcrumb schema. Added to blog.html, sitemap.xml and llms.txt.

### Planned (handed to Chief Of Staff, from the October Google stats review)
Why: Search Console October showed 51 clicks and 2.36K impressions. Tiny content (waterfront selling blog +12 clicks, Tiny hub +3) is driving growth. Midland and Penetanguishene don't appear in the top searches. GA4 (Oct 6 to Nov 2) showed 270 users (+84%), but average engagement fell to 50s (-56%), mostly from election traffic that leaves after one page. Google Business Profile had 0 calls in September.
1. Google Business Profile: check the phone number and the mobile Call button, add Q&A, and post weekly Google Posts naming Midland, Penetanguishene and Tiny.
2. Add the gold "Book a home evaluation" bar to the Tiny pages that already get search clicks (/blog-selling-waterfront-tiny-township.html, /tiny-township-real-estate/). Add a stronger next-step CTA to the election pages where most visitors leave (Penetang candidates 65%, election results 74%, wills post 71%).
3. Strengthen the Midland and Penetanguishene pages with recent sales proof and FAQs with schema, to match the Tiny pattern.
4. Make the homepage and about/contact titles and meta clearly match searches for "Jonathan Wallace REALTOR", including the misspelling "johnathan wallace", so those visitors land on contact.

### PR #110 (80ac0e5): interview and town pages back on brand
Why: Jonathan Wallace said the interview pages no longer looked on brand.
- The six "which real estate agent should you interview" pages (Tiny, Midland, Penetanguishene, Tay, Wasaga Beach, plus the noindex duplicate blog-which-agent-penetanguishene.html) were on a separate template with Nunito headlines, their own colours and no shared header or footer. They now use the shared layout, styles.css and Playfair headlines. Facts, FAQs and schema are unchanged.
- Added the gold "Book a home evaluation" bar above the article on every interview page.
- Fixed "REALTOR" missing the ® (Midland FAQ, Wasaga body copy) and a missing Penetanguishene hero image.
- On the Tiny, Tay and Penetanguishene town pages, the off-brand ivory inline proof card is now white text with a gold rule on the photo hero.

### PR #109 (5933dc5): gold booking bar on the Tiny interview page
Why: the page ranks number one, so visitors arriving from search should see a booking action before the content.
- Full-width gold #C9A96A bar with charcoal text, "Book a home evaluation", linking to https://calendly.com/jonathan-faristeam/jonathan-wallace-in-home-evaluation-full-cma
- Tracking: id/data-cta "book-home-evaluation", GA4 event book_home_evaluation, visible to Clarity.

## 2026-11-02
- PR #108 (be27df1): homepage hero gets Price my home, Current listings and Contact buttons plus the proof line. Mid-article /join links added on election pages and top posts. Tiny, Tay and Penetanguishene intros now name Jonathan Wallace (schema and llms.txt updated). Duplicate waterfront blog URLs 301 to the canonical .html. Clarity blocked on deploy previews. Why: Clarity showed almost no one got past the homepage first screen and 0 newsletter taps; AEO checks showed AI answers citing him less often.
- PR #107 (71dd4b0): 775 Ontario Street (S13706024) is off REALTOR.ca, so its page now redirects to the homepage. 22 active listing pages.

## 2026-10-30
- 639b066: Resources removed from the top menu sitewide at Jonathan Wallace's request. The footer link stays.
- c1e1a98: homepage hero subtitle and weekly market strip removed, and the hero made shorter.
- PR #105 (7119eb5): 193 Gouett price is now $779,900. 993 Whitney relisted as S14123950 at $914,900. Why: matching REALTOR.ca.

## 2026-10-29
- PR #102 (9d66f1c): Clarity technical fixes. Why: 30-day Clarity showed 8% of sessions with dead clicks, 20% quick backs, 6.9% JS errors and 0 visits to /join. Made whole cards clickable, enlarged the CTA close button to 44px and the nav toggle to 48px, added a JS error shield, improved INP, fixed the blog mobile hero, and added /join to the menu and footer. By Nov 2, quick backs were down to 3% and JS errors to 1%.
- PR #101 (ae82a2c): leftover listing prices updated to match the live pages (Champlain $1,149,900, 1555 Baseline $1,499,900).
