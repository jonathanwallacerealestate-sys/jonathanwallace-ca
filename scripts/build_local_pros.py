#!/usr/bin/env python3
"""Build the Georgian Bay Homeowner Resource Hub (/local-pros/).

Writes local-pros/index.html and one page per category. Header, footer, GTM snippet and
styles are taken from ask/septic-pump-out-before-listing.html so the pages match the site.
Partner slots are placeholders: no business is named, ranked or endorsed on these pages.

Run: python3 scripts/build_local_pros.py
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://jonathanwallace.ca"
EVAL = "https://calendly.com/jonathan-faristeam/jonathan-wallace-in-home-evaluation-full-cma"
DATE = "2026-12-24"
DATE_LONG = "December 24, 2026"
e = lambda s: html.escape(s, quote=True)

src = open(os.path.join(ROOT, "ask/septic-pump-out-before-listing.html"), encoding="utf-8").read()
GTM_HEAD = re.search(r"<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->", src, re.S).group(0)
GTM_BODY = re.search(r"<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->", src, re.S).group(0)
HEADER = re.search(r"<header class=\"site-header\">.*?</header>", src, re.S).group(0)
FOOTER = re.search(r"<footer class=\"footer\">.*?</footer>", src, re.S).group(0)

DISCLOSURE = ("These are introductions to local professionals, not endorsements or guarantees. "
              "Always do your own due diligence: ask for credentials, references and a written quote before you hire anyone.")

TOWNS = [("Midland", "/midland-real-estate/"), ("Penetanguishene", "/penetanguishene-real-estate/"),
         ("Tiny Township", "/tiny-township-real-estate/"), ("Tay Township", "/tay-township-real-estate/"),
         ("Wasaga Beach", "/wasaga-beach-real-estate/")]

PAGES = [
 {
  "slug": "real-estate-lawyers-midland-penetanguishene",
  "short": "Real estate lawyers",
  "h1": "Real estate lawyers in Midland and Penetanguishene",
  "title": "Real Estate Lawyers in Midland and Penetanguishene",
  "desc": "What a real estate lawyer does on a Midland or Penetanguishene sale or purchase, what to ask, what it costs and when to call one. Plain answers.",
  "card": "Closing day, title, mortgage payout and the questions to ask before you hire.",
  "answer": "Call a real estate lawyer before you sign anything, or at the latest the day your offer is accepted. Your lawyer moves the money on closing day, pays off your mortgage, and checks that the title is clean. On a sale, plan on about $1,000 to $2,000 as a typical range. Always ask for a written quote.",
  "sections": [
   ("What a real estate lawyer does for you", [
    "On a sale, your lawyer pays off your mortgage on closing day and sends the sale money on to you. On a purchase, your lawyer collects your mortgage money and savings and sends them to the seller's lawyer by bank draft, certified cheque or a secure bank-to-bank wire. No personal cheques.",
    "Your lawyer also checks the title, the legal record of who owns the property and what is registered against it. On waterfront that matters more than most people expect: whether the shore road allowance in front of a lot is owned, leased or open can affect what you can build near the water and whether the structures already there are properly permitted.",
   ]),
   ("When you need one", [
    "Before you list is a good time. Have the lawyer's name ready so you can put it on the paperwork the day an offer is accepted. Buyers should call before they waive conditions, since your lawyer can review the offer, the septic and well wording and any dock or boathouse approvals.",
    "Condo buyers need a lawyer to look at the status certificate. That is the building's report card: its finances, its savings for future repairs, any special fees coming up and its rules.",
   ]),
   ("What it costs", [
    "On a sale, a lawyer is often about $1,000 to $2,000, and your lender's mortgage discharge fee is often $200 to $400. These are typical ranges from my cost-to-sell guide, not quotes. You do not pay land transfer tax when you sell. The buyer does. On a $512,568 home, the Ontario land transfer tax is about $6,726.",
    "Ask for the fee in writing, and ask what is extra, such as title insurance and disbursements.",
   ]),
   ("Local timing: what happens before closing", [
    "Closing can happen any time between 10 a.m. and 5 p.m., so plan movers around a late closing. Bring photo ID to your first meeting with the lawyer, keep your home insurance until the lawyer says it has closed, and if you are on septic and the offer asks for a pump-out and inspection, get it done before the snow.",
    "As of November 2026, board MLS® figures show Midland and Penetanguishene homes averaging $512,568 from 28 sales, selling at 95.1% of asking in 51 days on average. Deals are taking time, so a lawyer who answers quickly helps when a condition deadline is tight.",
   ]),
  ],
  "ask": [
   "Is this a flat fee, and what is extra (title insurance, disbursements, courier, registration)?",
   "Have you handled a sale or purchase with a septic, a well or a waterfront lot in this area?",
   "How will you keep me updated, and who do I call if you are away on closing day?",
   "Can you review my agreement before I waive conditions?",
   "What do you need from me, and by when?",
  ],
  "faq": [
   ("Do I need a lawyer to sell my house in Ontario?",
    "In practice, yes. Your lawyer pays off your mortgage, registers the transfer and sends the money on closing day. Choose one before you list so the paperwork is ready when an offer is accepted."),
   ("How much does a real estate lawyer cost on a sale?",
    "Often about $1,000 to $2,000 as a typical range, plus your lender's discharge fee, often $200 to $400. Ask for a written quote, because it depends on the file."),
   ("Who pays land transfer tax?",
    "The buyer pays it. A seller pays $0 in land transfer tax."),
   ("What do I bring to the first meeting with my lawyer?",
    "Photo ID. Ask the lawyer's office whether they need anything else for your file."),
  ],
  "related": [("/ask/sold-sign-is-up-what-happens-before-closing", "Your sold sign is up. Here's what's next"),
              ("/cost-to-sell-a-home-midland.html", "What it costs to sell a home in Midland"),
              ("/blog-conditions-warranties-ontario-offer.html", "Conditions and warranties in an Ontario offer")],
  "towns": [0, 1],
  "slots": 2,
  "notes": ["Cost ranges are typical ranges from the site's cost-to-sell guide, not quotes. This is general information, not legal advice."],
 },
 {
  "slug": "septic-well-inspectors-tiny-tay",
  "short": "Septic and well inspectors",
  "h1": "Septic and well inspectors in Tiny Township and Tay Township",
  "title": "Septic and Well Inspectors in Tiny and Tay Township",
  "desc": "When a Tiny or Tay home needs a septic or well inspection, what a real inspection covers, what it costs, and what to ask. Local answers from Jonathan Wallace.",
  "card": "Septic pump-outs, flow tests, well and water checks, and what failure costs up here.",
  "answer": "Most homes in Tiny and Tay run on a private well and septic system. Sellers should pump and inspect the septic before listing, which costs about $500, so a bad surprise does not land after an offer. Buyers should get their own inspection with a flow test, plus a water test on the well.",
  "sections": [
   ("What the septic inspector does", [
    "A pump-out empties the tank. An inspection tells you whether the system has years left. A true inspection includes a flow test on the leaching bed, run before the tank is pumped so the inspector sees real operating conditions, plus a visual check of the concrete for decay.",
    "A standard pump-and-inspect is pump-out plus a visual check, with no flow test. It is the right service for routine maintenance and for meeting the seller's promise in an offer, but it is not the same as a full inspection.",
   ]),
   ("When you need one", [
    "Sellers: before you list. Most offers on a septic property include a promise that the system is in good working order and will be pumped and inspected on or before closing. If it fails, fixing it is on the seller. Locally, concrete tanks from the late 1980s through the 1990s are the age band to watch. Replacement averages about $22,000, and a tank on its own runs about $12,000, with $20,000 to $26,000 for a full tank and leaching bed. Pumping and inspecting before you list costs about $500.",
    "Buyers: the offer usually carries two protections. The seller's warranty is one. The other is your own condition, usually about seven banking days to arrange an independent inspection and walk away with your full deposit if you are not satisfied. If you only have time for one call, make it the deeper inspection.",
   ]),
   ("The well side", [
    "If the house runs on a well, there are two separate questions: is there enough water, and is it safe to drink? Before you commit, ask for a water potability test and a well record check, and ask the age of the system and where the septic bed sits in relation to the well and the water.",
    "Many buyers from the Greater Toronto Area have never owned a well or a septic system. Budget for inspections, and know the age of both before you waive conditions.",
   ]),
   ("Local context", [
    "As of November 2026, Tiny and Tay homes averaged $558,407 from 26 sales and took 87 days on average, so there is time to do this before you list instead of during a deal. Winter matters too. If you are closing a cottage, talk to your septic contractor before you leave, since some advice says to pump before winter and some local inspectors warn that an empty tank can cause problems of its own.",
    "Small money buys time on an older tank. A hydraulic cement parging repair runs about $500 to $700, and swapping a concrete lid for plastic risers prevents the most avoidable failure. Get three quotes on anything bigger.",
   ]),
  ],
  "ask": [
   "Does your inspection include a flow test on the leaching bed before the pump-out?",
   "Will you give me a written report I can hand to a buyer or my lawyer?",
   "Can you tell me the age and type of the tank, and where the bed sits?",
   "For a well: do you test water quality and flow, or only look at the equipment?",
   "If something fails, what are my options, and do you also do repairs? (Ask for a second opinion before any large repair.)",
  ],
  "faq": [
   ("Should I pump and inspect my septic before I list?",
    "Yes. It costs about $500, and you find out where you stand while you still have time and choices. Waiting until an offer forces the timing can put a $22,000 replacement on your closing day."),
   ("What is the difference between a pump-out and a septic inspection?",
    "A pump-out empties the tank. A true inspection adds a flow test on the leaching bed, run before pump-out, and a visual check for decay. Ask which one you are getting."),
   ("What does a septic replacement cost around Georgian Bay?",
    "Locally, a tank alone runs about $12,000 and a full tank and leaching bed $20,000 to $26,000, with $22,000 as a typical average. Get three quotes."),
   ("How do I check a well before buying?",
    "Ask for a water potability test and a well record check, and ask the age of the system. Enough water and safe water are two different questions."),
  ],
  "related": [("/ask/septic-pump-out-before-listing", "Pump and inspect your septic before you list"),
              ("/blog-septic-clauses-real-estate-offers.html", "Septic clauses in Ontario offers"),
              ("/blog-is-tiny-township-a-good-place-to-live.html", "Is Tiny Township a good place to live?")],
  "towns": [2, 3],
  "slots": 2,
  "notes": ["Costs are local figures from Jonathan's septic guide and video. They are not quotes."],
 },
 {
  "slug": "home-inspectors-midland-penetanguishene-north-simcoe",
  "short": "Home inspectors",
  "h1": "Home inspectors in Midland, Penetanguishene and North Simcoe",
  "title": "Home Inspectors in Midland, Penetanguishene, North Simcoe",
  "desc": "How a home inspection works in an Ontario offer around Midland and Penetanguishene, what to ask an inspector, and the extras to add on older or rural homes.",
  "card": "The inspection condition, what to ask, and the extra checks rural and waterfront homes need.",
  "answer": "A home inspection is your chance to look at the house before you are locked in. In your offer, the inspection condition lets you have the home inspected and walk away if you are not happy with what you learn. On a rural or waterfront home, add the septic, the well and the shoreline to the list.",
  "sections": [
   ("What a home inspector does", [
    "A home inspector looks at the visible parts of the house, from the roof, structure and heating to plumbing, electrical and drainage, and writes up what they find. It is the condition in your offer that gives you time to do this before you are committed.",
    "Home inspection and insurance usually travel together in an offer. Both give you time to check the house before you are locked in, so line up your insurer at the same time you book the inspector.",
   ]),
   ("When you need one", [
    "Buyers: after your offer is accepted and while your inspection condition is running. Book an inspector before you write the offer if you can, because good inspectors fill up. Sellers: if you want to know what a buyer's inspector will find, ask me whether an early look makes sense for your home. ",
   ]),
   ("Extras for rural and waterfront homes", [
    "A home inspector does not replace a septic inspector or a water test. Most Georgian Bay waterfront runs on a private well and septic system. Before you commit: a septic inspection with tank pump-out and locate, a water potability test and a well record check.",
    "For waterfront, also ask what approvals exist for any dock, boathouse or breakwall, and have your lawyer review the answers. Water levels on Georgian Bay swing through multi-year cycles, so look at where the water has been, not only where it is.",
   ]),
   ("Local context", [
    "As of November 2026, Midland and Penetanguishene homes averaged $512,568 from 28 sales and sold at 95.1% of asking, with 7.3 months of inventory. In a market where buyers have choices, a clear inspection report is also a negotiating tool. Winter inspections have their own limits: snow can hide the roof, grading and foundation, so ask the inspector what they could not see.",
    "Safety basics worth checking on any older home: since January 1, 2026, the Ontario Fire Code requires carbon monoxide alarms on every storey.",
   ]),
  ],
  "ask": [
   "How long will the inspection take, and can I come with you?",
   "Do I get a written report, with photos, and how soon?",
   "What is outside your scope (septic, well, mould, radon, WETT for wood stoves)?",
   "Have you inspected older homes, cottages or waterfront properties around Georgian Bay?",
   "What could you not see because of snow, furnishings or access?",
  ],
  "faq": [
   ("Do I need a home inspection when I buy in Ontario?",
    "It is a condition you choose to put in your offer. It lets you have the home inspected and walk away if you are not happy with what you learn. Your REALTOR® can explain the wording in your actual offer."),
   ("Does a home inspector check the septic and the well?",
    "Usually not in full. Book a septic inspection with a flow test and a water potability test separately on a rural or waterfront home."),
   ("When should I book the inspector?",
    "As early as you can. Line up an inspector and your insurer before you write the offer so your condition period is not wasted waiting for a booking."),
   ("What if the inspection finds a problem?",
    "You can ask the seller to fix it, negotiate the price, or walk away if you used the condition. Talk it through with your REALTOR® and lawyer before the deadline."),
  ],
  "related": [("/blog-conditions-warranties-ontario-offer.html", "Conditions and warranties in an Ontario offer"),
              ("/blog-buying-waterfront-georgian-bay.html", "What to know before buying waterfront on Georgian Bay"),
              ("/blog-get-home-ready-for-winter-georgian-bay.html", "Getting your Georgian Bay home ready for winter")],
  "towns": [0, 1, 2, 3],
  "slots": 2,
  "notes": ["Sellers' pre-listing inspection advice is stated as 'ask Jonathan'. Jonathan to confirm his position."],
 },
 {
  "slug": "home-stagers-midland-penetanguishene",
  "short": "Home stagers",
  "h1": "Home stagers in Midland and Penetanguishene",
  "title": "Home Stagers in Midland and Penetanguishene",
  "desc": "When staging is worth it before you list in Midland or Penetanguishene, what a stager does, what to ask, and how it fits with photos and pricing.",
  "card": "When staging pays off before you list, and how it fits with photos and price.",
  "answer": "Staging is worth a look if your home competes above $500,000, because buyers at that price expect a well-presented home and take it off their offer when it is not. A staging consultation is part of my listing, not a bill at the end, so start there before you hire anyone.",
  "sections": [
   ("What a stager does", [
    "A stager arranges furniture, art and lighting, and edits what is already in your home, so photos and showings show buyers how the rooms work. Some stagers advise while you do the work, and some bring in furniture. Ask which service you are getting.",
   ]),
   ("When you need one", [
    "Budget realistically for paint, minor repairs, staging and curb appeal if your home competes above $500,000. Buyers at that price expect a well-presented property, and they mentally deduct from their offer when it is not. The right cosmetic investments, backed by professional photography, routinely return their cost.",
    "Photography, video, floor plans, 3D tour and a staging consultation are part of my listing. Start with that consultation, then decide how much more you want to do.",
   ]),
   ("Timing before you list", [
    "Plan staging before the photos, not after. Photos are what most buyers see first. Pump-out and small repairs belong on the same list, and so does the question of pricing for today's buyer, not last year's.",
   ]),
   ("Local context", [
    "As of November 2026, Midland and Penetanguishene homes averaged $512,568 from 28 sales, selling at 95.1% of asking in 51 days on average, with 7.3 months of inventory. Buyers have choices, and presentation helps a home stand out.",
    "Seasonal and waterfront homes need their own thinking. A cottage that is wonderful in July looks different in a winter photo, so ask your stager how they handle a home with a three-season layout.",
   ]),
  ],
  "ask": [
   "Do you give advice for me to do, or do you bring furniture and set it up?",
   "What is the total cost, including delivery, pickup and how long the furniture stays?",
   "Can I see before and after photos of homes in the area?",
   "How soon can you be ready before the photographer comes?",
   "What would you do first if my budget was small?",
  ],
  "faq": [
   ("Is staging worth it in Midland and Penetanguishene?",
    "Often, if the home competes above $500,000. Buyers at that price expect a well-presented home and deduct from their offer when it is not."),
   ("Does your listing include staging help?",
    "A staging consultation is part of my listing, along with photography, video, floor plans and a 3D tour. You are not billed for it at the end."),
   ("When should I stage?",
    "Before the photographer comes. Photos are the first showing."),
   ("Should I stage before or after the photos?",
    "Before. Plan staging, paint and small repairs ahead of the photographer, then decide on price."),
  ],
  "related": [("/ask/price-for-todays-buyer", "Price for today's buyer"),
              ("/cost-to-sell-a-home-midland.html", "What it costs to sell a home in Midland"),
              ("/blog-selling-your-home-in-midland.html", "Selling your home in Midland")],
  "towns": [0, 1],
  "slots": 2,
  "notes": ["No staging prices are quoted because none are verified on the site. Jonathan to add typical ranges if he wants them."],
 },
 {
  "slug": "contractors-dock-builders-georgian-bay",
  "short": "Contractors and dock builders",
  "h1": "Contractors and dock builders around Georgian Bay",
  "title": "Contractors and Dock Builders Around Georgian Bay",
  "desc": "Dock permits, shoreline rules in Tiny Township and what to ask a contractor or dock builder on Georgian Bay before you list or buy. Local rules, plain words.",
  "card": "Provincial dock permits, Tiny's shoreline freeze, and what to ask a builder.",
  "answer": "Before you hire a dock builder or a shoreline contractor, check the rules first. A provincial work permit is needed when a structure touches more than 15 square metres of shore lands, and Tiny Township still prohibits new structures near the shoreline. Do the paperwork before the work, not after an offer.",
  "sections": [
   ("What the provincial rules say", [
    "A dock or boathouse needs a provincial work permit when the structure, or several structures together, is in physical contact with more than 15 square metres of shore lands that are Crown land or close to Crown land. Shore lands are the lands below the high-water mark. Parts floating on the water do not count as contact, so design matters: posts and cribs touch the bottom, a floating section does not.",
    "The permit itself is free, applications go through the Natural Resources Information Portal, and Ontario asks you to apply well before your start date. Permits can come with timing limits to protect fish spawning. The set fine for building on public land, or placing a structure over 15 square metres on shore lands, without a permit is $500. Your municipality still controls zoning and building permits.",
   ]),
   ("Tiny Township and the shoreline", [
    "Tiny Council passed Interim Control By-law 23-044 on May 29, 2023. Tiny's 2025 shoreline by-laws were appealed, so the Township says the interim by-law stays in effect until the appeals finish. New structures, fences, boathouses, retaining walls, patios, decks, landscaping and site alteration near the 178-metre contour are prohibited. The Township asks owners to email interimcontrol@tiny.ca before starting any shoreline work. Check the Township's current wording before you hire anyone, since this can change.",
    "In Midland, Penetanguishene and Tay, the same provincial 15 square metre rule and federal fish habitat rules apply, with each municipality's zoning on top. In Wasaga Beach, check with the Nottawasaga Valley Conservation Authority as well.",
   ]),
   ("When you need a contractor, and when to call me first", [
    "If you plan to list, call me before you start shoreline or big renovation work. Some projects return their cost and some do not, and some trigger approvals that take longer than the listing window. Gather any work permits, federal notifications, municipal permits and surveys showing the dock and shoreline, because a buyer's lawyer will ask for them.",
    "Buyers: ask what approvals exist before you firm up. Which permits or notifications were filed for the dock, boathouse or breakwall? When was it built, and in Tiny, was it before the May 2023 freeze? Is it floating, on posts or on cribs?",
   ]),
   ("Local context", [
    "Georgian Bay water levels swing through multi-year cycles, so a dock that works at today's level may sit dry or underwater at another point in the cycle. Many Ontario waterfront properties also have a 66-foot shore road allowance between the lot line and the water, and whether it is owned, leased or open affects what you can build.",
    "For general building trades, I keep a short, named list on my verified vendors page. This hub's partner slots are for the other trades and are still being filled.",
   ]),
  ],
  "ask": [
   "Which permits or notifications does this job need, and who files them?",
   "Is the design floating, on posts or on cribs, and does it stay under 15 square metres of contact?",
   "Have you worked on this stretch of shoreline, and with this township?",
   "What is the written quote, the schedule, and what happens if water levels or permits delay it?",
   "Are you insured, and can I see proof?",
  ],
  "faq": [
   ("Do I need a permit to build a dock on Georgian Bay?",
    "A provincial work permit is needed when the structure, or several together, touch more than 15 square metres of shore lands that are Crown land or close to it. The permit is free. Your municipality's zoning and building rules apply on top."),
   ("Can I build a new dock or boathouse in Tiny Township?",
    "Not near the shoreline for now. Interim Control By-law 23-044 prohibits new structures near the 178-metre contour until the appeals on Tiny's 2025 shoreline by-laws finish. Email interimcontrol@tiny.ca before starting any shoreline work."),
   ("What should a seller gather for a waterfront listing?",
    "Any work permits, federal notifications, municipal permits and surveys showing the dock and shoreline."),
   ("What happens if a dock was built without a permit?",
    "The set fine is $500 for building on public land, or placing a structure over 15 square metres on shore lands, without a permit. Ask your lawyer to review the approvals before you buy."),
  ],
  "related": [("/blog-dock-permit-georgian-bay-north-simcoe.html", "Dock permits on Georgian Bay"),
              ("/blog-buying-waterfront-georgian-bay.html", "What to know before buying waterfront"),
              ("/blog-who-owns-the-beach-tiny-township.html", "Who owns the beach in Tiny Township"),
              ("/vendors", "My verified vendors")],
  "towns": [0, 1, 2, 3, 4],
  "slots": 2,
  "notes": ["Rule summaries come from Jonathan's December 15, 2026 dock permit post. Confirm current Township wording before publishing."],
 },
]


def head(title, desc, path, extra_ld):
    url = SITE + path
    return f"""<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="UTF-8">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="viewport" content="width=device-width, initial-scale=1">
{GTM_HEAD}
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="stylesheet" href="/assets/css/styles.css">
<link rel="stylesheet" href="/assets/css/ask.css">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:image" content="{SITE}/assets/img/og-card.png">
<meta property="og:locale" content="en_CA">
<meta property="og:site_name" content="Jonathan Wallace, Your Georgian Bay Specialist">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{e(title)}">
<meta name="twitter:description" content="{e(desc)}">
<meta name="twitter:image" content="{SITE}/assets/img/og-card.png">
<script type="application/ld+json">
{json.dumps({"@context": "https://schema.org", "@graph": extra_ld}, indent=2, ensure_ascii=False)}
</script>
</head>
<body class="ask-page">
{GTM_BODY}
{HEADER}
"""


def crumbs_ld(items):
    return {"@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + p} for i, (n, p) in enumerate(items)]}


AUTHOR = {"@type": "Person", "@id": SITE + "/#jonathan", "name": "Jonathan Wallace"}

CTA = f"""<div class="ask-cta">
      <p class="ask-cta__lead">Thinking of selling? I will tell you what to do first, and who to call.</p>
      <div class="ask-cta__row"><a class="btn btn--primary btn--lg" href="{EVAL}" data-ga4="book_home_evaluation" target="_blank" rel="noopener">Book a home evaluation</a><a class="btn btn--ghost btn--lg" href="sms:+17054332525" data-ga4="cta_text">Text 705-433-2525</a></div>
    </div>"""

PROOF = """<section class="proof hv-hero__stats">
  <div class="wrap">
    <div class="proof__grid">
      <div><div class="stat__num" data-stat="volume">$350M+</div><div class="stat__label">In career sales volume, as of November 2026</div></div>
      <div><div class="stat__num" data-stat="families">500+</div><div class="stat__label">Families served</div></div>
      <div><div class="stat__num" data-stat="rating">4.97★</div><div class="stat__label">Rated on RateMyAgent</div></div>
      <div><div class="stat__num" data-stat="rank">#1</div><div class="stat__label">Agent in Midland &amp; Penetanguishene, as rated on RateMyAgent*</div></div>
    </div><p class="jw-fn">*Based on RateMyAgent's Midland agent ranking, through November 7, 2026. Rankings update regularly.</p>
  </div>
</section>"""
# Keep the proof band byte-for-byte in step with the homepage.
_home = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
_m = re.search(r'<section class="proof hv-hero__stats">.*?</section>', _home, re.S)
if _m:
    PROOF = _m.group(0)

CARD = "background:#F7F3EC;border:1px solid #EAE4D8;border-radius:16px;padding:26px;"


def slot_card(label, n):
    return f"""<div style="{CARD}">
        <p class="eyebrow" style="margin-bottom:8px;">Partner slot {n}</p>
        <h3 style="margin:0 0 8px;">Trusted local partner: coming soon</h3>
        <p style="margin:0 0 16px;">I am still choosing who I would send my own clients to for {e(label.lower())}. Ask me for a vetted introduction and I will tell you who I would call today.</p>
        <a class="btn btn--ghost" href="sms:+17054332525" data-ga4="cta_vetted_introduction">Ask Jonathan for a vetted introduction</a>
      </div>"""


def related_links(rel):
    return " &middot; ".join(f'<a href="{h}">{e(t)}</a>' for h, t in rel)


def category_page(p, idx):
    path = f"/local-pros/{p['slug']}"
    ld = [
        {"@type": "WebPage", "@id": SITE + path + "#webpage", "url": SITE + path, "name": p["h1"],
         "description": p["desc"], "inLanguage": "en-CA", "datePublished": DATE, "dateModified": DATE, "author": AUTHOR,
         "isPartOf": {"@type": "WebSite", "url": SITE + "/"}},
        {"@type": "FAQPage", "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a, "author": {"@id": SITE + "/#jonathan"}}}
            for q, a in p["faq"]]},
        crumbs_ld([("Home", "/"), ("Homeowner Resource Hub", "/local-pros/"), (p["short"], path)]),
    ]
    out = head(p["title"] + " | Jonathan Wallace" if len(p["title"]) + 18 <= 65 else p["title"], p["desc"], path, ld)
    secs = ""
    for h, paras in p["sections"]:
        secs += f"""    <section class="section" style="padding-top:0;"><h2>{e(h)}</h2>\n""" + "\n".join(f"      <p>{e(t)}</p>" for t in paras) + "\n    </section>\n"
    asks = "\n".join(f"        <li>{e(a)}</li>" for a in p["ask"])
    faq = "\n".join(f'      <div class="faq__item"><h3>{e(q)}</h3><p>{e(a)}</p></div>' for q, a in p["faq"])
    slots = "\n      ".join(slot_card(p["short"], i + 1) for i in range(p["slots"]))
    towns = " &middot; ".join(f'<a href="{TOWNS[i][1]}">{TOWNS[i][0]}</a>' for i in p["towns"])
    others = " &middot; ".join(f'<a href="/local-pros/{o["slug"]}">{e(o["short"])}</a>' for o in PAGES if o is not p)
    notes = " ".join(p["notes"])
    out += f"""
<main class="ask-q">
  <div class="wrap" style="max-width:860px;">
    <nav class="ask-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/local-pros/">Homeowner Resource Hub</a><span>/</span>{e(p['short'])}</nav>
    <p class="eyebrow">Georgian Bay Homeowner Resource Hub</p>
    <h1>{e(p['h1'])}</h1>
    <p class="ask-byline">Jonathan Wallace, REALTOR® · <time datetime="{DATE}">{DATE_LONG}</time></p>
    <div class="ask-short">
      <p class="ask-short__label">The short answer</p>
      <p>{e(p['answer'])}</p>
    </div>
    {CTA}
{secs}
    <section class="section" style="padding-top:0;">
      <h2>What to ask before you hire</h2>
      <ul>
{asks}
      </ul>
    </section>

    <section class="section" style="padding-top:0;">
      <h2>Trusted local partners</h2>
      <p>I do not publish a name until I have worked with the person and I am ready to stand behind them. These slots are open for now.</p>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;">
      {slots}
      </div>
      <p style="font-size:.95rem;color:var(--muted);margin-top:16px;">{e(DISCLOSURE)}</p>
    </section>

    <section class="section" style="padding-top:0;">
      <h2>Questions people ask</h2>
      <div class="faq">
{faq}
      </div>
    </section>

    <section class="section" style="padding-top:0;">
      <p class="ask-related-read">Read more: {related_links(p['related'])}</p>
      <p class="ask-related-read">Town guides: {towns} &middot; <a href="/communities">All communities</a></p>
      <p class="ask-related-read">More in the hub: {others}</p>
      <p class="ask-related-read">Know what your home is worth: <a href="/home-value">Home value</a> &middot; <a href="/seller-valuation/">Seller valuation</a></p>
      <p style="font-size:.9rem;color:var(--muted);">{e(notes)} This page is general information, not legal, tax or professional advice.</p>
    </section>
  </div>
</main>

{PROOF}

{FOOTER}
<script src="/assets/js/main.js"></script>
</body>
</html>
"""
    return path, out


def hub_page():
    path = "/local-pros/"
    title = "Georgian Bay Homeowner Resource Hub | Jonathan Wallace"
    desc = ("Local guides for Midland, Penetanguishene, Tiny and Tay homeowners: lawyers, septic and well inspectors, "
            "home inspectors, stagers and dock builders.")
    ld = [
        {"@type": "CollectionPage", "@id": SITE + path + "#webpage", "url": SITE + path,
         "name": "Georgian Bay Homeowner Resource Hub", "description": desc, "inLanguage": "en-CA",
         "datePublished": DATE, "dateModified": DATE, "author": AUTHOR,
         "mainEntity": {"@type": "ItemList", "itemListElement": [
             {"@type": "ListItem", "position": i + 1, "name": p["h1"], "url": f"{SITE}/local-pros/{p['slug']}"}
             for i, p in enumerate(PAGES)]}},
        crumbs_ld([("Home", "/"), ("Homeowner Resource Hub", path)]),
    ]
    out = head(title, desc, path, ld)
    cards = ""
    for p in PAGES:
        cards += f"""      <a class="card" href="/local-pros/{p['slug']}" style="text-decoration:none;color:inherit;display:block;" data-ga4="local_pros_card_{p['slug']}">
        <p class="eyebrow" style="margin-bottom:8px;">Guide</p>
        <h3 style="margin:0 0 8px;">{e(p['h1'])}</h3>
        <p style="margin:0;">{e(p['card'])}</p>
      </a>
"""
    out += f"""
<section class="ask-hero">
  <div class="wrap">
    <p class="eyebrow" style="color:#C9A96A;">Homeowner Resource Hub</p>
    <h1>Who to call before you sell, in plain words.</h1>
    <p>A selling or buying plan on Georgian Bay depends on a few local professionals. Here is what each one does, when you need them, and what to ask. When you are ready, I will introduce you to people I would call myself.</p>
  </div>
</section>

<main class="section">
  <div class="wrap" style="max-width:1000px;">
    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;">
{cards}    </div>
  </div>
</main>

<section class="section section--sand">
  <div class="wrap" style="max-width:820px;">
    <h2>How I help you choose</h2>
    <p>I have helped 500+ families buy and sell around Georgian Bay, and the same questions come up every time: do I need a lawyer yet, what happens if the septic fails, should I stage. These guides answer them with local facts, the same way I would across the kitchen table.</p>
    <p>If you want a name, ask me. I give vetted introductions, one at a time, to people I have worked with. I do not take a directory approach and I do not publish a name before I am ready to stand behind it. Today the partner slots in each guide are open.</p>
    <p style="font-size:.95rem;color:var(--muted);">{e(DISCLOSURE)}</p>
    {CTA}
    <p class="ask-related-read">Town guides: {" &middot; ".join(f'<a href="{h}">{n}</a>' for n, h in TOWNS)} &middot; <a href="/communities">All communities</a></p>
    <p class="ask-related-read">More: <a href="/ask/">Straight Answers</a> &middot; <a href="/vendors">My verified vendors</a> &middot; <a href="/home-value">Home value</a> &middot; <a href="/seller-valuation/">Seller valuation</a></p>
  </div>
</section>

{PROOF}

{FOOTER}
<script src="/assets/js/main.js"></script>
</body>
</html>
"""
    return path, out


def main():
    os.makedirs(os.path.join(ROOT, "local-pros"), exist_ok=True)
    outs = [hub_page()] + [category_page(p, i) for i, p in enumerate(PAGES)]
    for path, content in outs:
        fn = os.path.join(ROOT, path.strip("/") + ("/index.html" if path.endswith("/") else ".html"))
        with open(fn, "w", encoding="utf-8") as fh:
            fh.write(content)
        print("wrote", os.path.relpath(fn, ROOT))


if __name__ == "__main__":
    main()
