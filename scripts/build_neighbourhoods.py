#!/usr/bin/env python3
"""Build the micro-neighbourhood and condo guide pages (AEO phase 2, 2026-12-24).

Writes communities/<slug>.html for each page in PAGES. Every fact comes from pages
already on jonathanwallace.ca (town hubs, waterfront guide, case studies, FAQ, market
history). Nothing is invented; anything not on the site is left out.

Run: python3 scripts/build_neighbourhoods.py
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://jonathanwallace.ca"
CAL = "https://calendly.com/jonathan-faristeam/jonathan-wallace-in-home-evaluation-full-cma"
PUBLISHED = "2026-12-24"
FN = "*Based on RateMyAgent's Midland agent ranking, through November 7, 2026. Rankings update regularly."

HUBS = {
    "midland": ("Midland", "/midland-real-estate/", "community-midland"),
    "tiny": ("Tiny Township", "/tiny-township-real-estate/", "community-tiny"),
    "tay": ("Tay Township", "/tay-township-real-estate/", "community-tay"),
    "penetang": ("Penetanguishene", "/penetanguishene-real-estate/", "community-penetanguishene"),
}

MARKET = {
    "midland": dict(
        label="Midland and Penetanguishene, November 2026",
        prev="October 2026",
        lines=[
            "Average sale price: $512,568 (down 5.7%)",
            "Sales: 28 (down 15.2%)",
            "Average days on market: 51 (up 7 days)",
            "Sale-to-list price ratio: 95.1%",
            "Months of inventory: 7.3",
        ],
        ytd="Year to date, January to November 2026: 342 sales at an average of $559,700, against 367 sales at $580,871 over the same months of 2025.",
        note="The board reports Midland and Penetanguishene together, so these are not figures for this neighbourhood alone. They are averages for all property types, not medians. One month can swing on a handful of sales.",
        links=[("/market-history-midland-penetanguishene.html", "Midland and Penetanguishene market history, 2021 to 2026"), ("/blog-market-update-november-2026.html", "November 2026 market review")],
    ),
    "tay-tiny": dict(
        label="Tay and Tiny Township, November 2026",
        prev="October 2026",
        lines=[
            "Average sale price: $558,407 (down 15.6%)",
            "Sales: 26 (down 31.6%)",
            "Average days on market: 87 (up 41 days)",
            "Sale-to-list price ratio: 93.9%",
            "Months of inventory: 14.3",
        ],
        ytd="Year to date, January to November 2026: 397 sales at an average of $689,841, against 389 sales at $745,823 over the same months of 2025.",
        note="The board reports Tay Township and Tiny Township together, so these are not figures for this neighbourhood alone. They are averages for all property types, not medians. With only 26 sales in the month, the average swings easily.",
        links=[("/market-history-tay-tiny.html", "Tay Township and Tiny Township market history, 2021 to 2026"), ("/blog-market-update-november-2026.html", "November 2026 market review")],
    ),
}

PAGES = []


def page(**kw):
    PAGES.append(kw)


# ---------------------------------------------------------------- Balm Beach
page(
    slug="balm-beach",
    hub="tiny",
    market="tay-tiny",
    pretty="/tiny-township-real-estate/balm-beach",
    title="Balm Beach, Tiny Township: Homes, Beach and Buyer Guide",
    desc="Balm Beach in Tiny Township: waterfront ranges, septic and water, shore road allowance and beach access, from a local REALTOR®. Updated December 2026.",
    h1="Balm Beach, Tiny Township: A Local's Guide to Buying and Selling",
    eyebrow="Tiny Township neighbourhoods",
    lede="The commercial heart of Tiny's west shore, with a township-owned beach and one of the township's higher waterfront price ranges.",
    short=(
        "Balm Beach is a Georgian Bay beach community in Tiny Township and the commercial heart of the township's west shore. "
        "Waterfront here has run about $1,300,000 to $2,500,000 in Jonathan Wallace's waterfront guide. Almost every home is on a private septic "
        "system, there is no municipal sewer in Tiny, and the 66-foot shore road allowance and the Township's shoreline controls matter before you buy or build. "
        "Services, the hospital and the high school are in Midland or Penetanguishene."
    ),
    sections=[
        ("Where is Balm Beach and what is it like?", [
            "Balm Beach sits on the Georgian Bay shore of Tiny Township, in the stretch of sand beaches the township is known for. In Tiny, locals often name beaches by concession, and Balm Beach is the one people simply call the concession. It is the commercial heart of the west shore: a small commercial strip that comes alive in summer, with shoulder seasons that empty out to a quiet year-round residents value.",
            "The history is short and local. Robert Finley of Barrie bought the land around 1920 and subdivided it in 1922. His surveyor, Ardagh, bought the adjoining land to the north, and Ardmore Beach carries both names to this day, Ardagh plus Moreau, the vendor.",
        ]),
        ("What kinds of homes are at Balm Beach?", [
            "Across Tiny's beaches, homes run from original cottages to four-season houses, and inland homes sit on the concessions a few minutes back from the sand. Value in Tiny is measured in steps to the sand, so two homes a few hundred metres apart can price very differently depending on beach access, exposure and whether the home is seasonal or four-season.",
            "Jonathan's Tiny waterfront guide puts Balm Beach waterfront at about $1,300,000 to $2,500,000. That is a working range from selling here, not a quote for a home. Get recent sales for the exact stretch of shore you are considering.",
        ]),
        ("Septic, water and servicing at Balm Beach", [
            "There is no municipal sewer anywhere in Tiny Township, so plan on a private septic system. Sixteen small municipal water systems cover named subdivisions, including Lafontaine, Perkinsfield, Wyevale and Woodland Beach; confirm with the Township whether a specific Balm Beach address is on one. Otherwise the water is a private well.",
            "Make a water potability test and a septic inspection with a pump-out conditions of your offer. Tiny also inspects private septic systems on a cycle that covers the township in about six years, so ask whether the property has been inspected and whether any deficiencies were noted. Bacterial well-water testing is free through Public Health Ontario; the Tiny FAQ explains where to pick up a bottle.",
        ]),
        ("Beach access, shore road allowance and shoreline rules", [
            "The beach itself matters here. Stretches of Balm Beach and other Tiny beaches are township-owned, which is covered in the guide on who owns the beach. For a lot on the water, ask whether the 66-foot shore road allowance in front of it has been purchased, leased or is still public. That decides what you can build near the water and whether the sand is private.",
            "According to the Township of Tiny, Interim Control By-law 23-044 stays in effect until the Ontario Land Tribunal appeal of Zoning By-law 25-039 is complete. New structures and site alteration near the 178-metre Georgian Bay contour are prohibited while that is the case. Email interimcontrol@tiny.ca before any shoreline work, and check the current status before you rely on this page.",
            "If rental income is part of your plan, Tiny requires a licence before you list a stay of 28 days or less, and licences are capped at 300 under By-law 22-017, as amended. Confirm the address and licence status before you buy.",
        ]),
        ("Living at Balm Beach: schools, roads and commuting", [
            "Tiny has local elementary schools, including Wyevale Central Public School, but no public high school. Students are zoned to Georgian Bay District Secondary School in Midland. The hospital is Georgian Bay General Hospital in Midland. Confirm the school for an exact address on the board locators.",
            "Services in Midland or Penetanguishene are roughly 15 to 25 minutes away, and Barrie is about an hour, so this is a place for remote workers, retirees and families who want the beach more than a downtown. Check internet and cell service at the specific property, because they vary by concession. Before buying a home for winter, confirm the road is municipally maintained.",
            "Tiny has the lowest 2026 total residential tax rate of the five southern Georgian Bay municipalities, 0.918813%, or about $919 on $100,000 of assessed value. Your bill depends on the MPAC assessment.",
        ]),
    ],
    glance=[
        ("Municipality", "Township of Tiny, Simcoe County"),
        ("Water and sewer", "Private septic. Municipal water on some named subdivisions only; otherwise a private well."),
        ("Beach", "Township-owned stretches of beach. Confirm shore road allowance for any lot on the water."),
        ("Waterfront range", "About $1.3M to $2.5M, per Jonathan's Tiny waterfront guide (a working range)."),
        ("Schools", "Wyevale Central PS (JK to 8). High school: Georgian Bay District Secondary School, Midland."),
        ("2026 tax rate", "0.918813% (Tiny, By-law 26-025)"),
        ("Hospital", "Georgian Bay General Hospital, Midland"),
    ],
    faq=[
        ("Where is Balm Beach?", "Balm Beach is a Georgian Bay beach community in Tiny Township, Simcoe County, on the township's west shore. It is the commercial heart of that shore, with services in Midland and Penetanguishene about 15 to 25 minutes away."),
        ("Is Balm Beach on septic and well?", "Plan on septic. Tiny has no municipal sewer. Sixteen small municipal water systems serve named subdivisions, so confirm with the Township whether a specific address is on one; otherwise it is a private well. Test the water and inspect and pump the septic as conditions of an offer."),
        ("How much is waterfront at Balm Beach?", "In Jonathan Wallace's Tiny waterfront guide, Balm Beach waterfront runs about $1,300,000 to $2,500,000. It is a working range, not a quote. Ask for recent sales on the specific stretch of shore."),
        ("Can I build or alter the shoreline at Balm Beach?", "Check first. According to the Township of Tiny, Interim Control By-law 23-044 prohibits new structures and site alteration near the 178-metre Georgian Bay contour until the Ontario Land Tribunal appeal of Zoning By-law 25-039 is complete. Email interimcontrol@tiny.ca before any shoreline work."),
        ("Can I rent out a home at Balm Beach short term?", "Only with a licence. Tiny requires one for stays of 28 days or less and caps licences at 300 under By-law 22-017, as amended. Confirm the address and licence status before you buy for rental income."),
    ],
    asks=[("/ask/what-is-boating-like-in-midland-and-tiny", "What is boating like in Midland and Tiny Township?"), ("/ask/septic-pump-out-before-listing", "Pump and inspect your septic before you list"), ("/ask/is-now-a-good-time-to-sell-waterfront", "Is now a good time to sell my waterfront home?")],
    reads=[("/blog-who-owns-the-beach-tiny-township.html", "Who owns the beach? Shoreline ownership in Tiny Township"), ("/blog-selling-waterfront-tiny-township.html", "Selling waterfront property in Tiny Township"), ("/blog-septic-clauses-real-estate-offers.html", "Septic clauses in real estate offers"), ("/blog-dock-permit-georgian-bay-north-simcoe.html", "Dock permits on Georgian Bay"), ("/blog-is-tiny-township-a-good-place-to-live.html", "Is Tiny Township a good place to live?"), ("/sell-your-home-in-tiny-township", "Selling your home in Tiny Township")],
    faq_links=[("/faq.html#faq-shore-road-allowance", "Shore road allowance, with official sources"), ("/faq.html#faq-tiny-interim-control", "Tiny interim control by-law"), ("/faq.html#faq-well-water-testing", "How to test well water"), ("/faq.html#faq-tiny-septic-reinspection", "Tiny septic re-inspection")],
    places=dict(name="Balm Beach", parent="Tiny Township"),
    cta="sell",
)

# ------------------------------------------------------------ Midland Point
page(
    slug="midland-point",
    hub="midland",
    market="midland",
    pretty="/midland-real-estate/midland-point",
    title="Midland Point Real Estate: Waterfront Homes and Buyer Guide",
    desc="Midland Point, Midland: waterfront homes, shore road allowance, septic and water checks, estate sales and market context from a local REALTOR®. December 2026.",
    h1="Midland Point: A Local's Guide to Waterfront Living in Midland",
    eyebrow="Midland neighbourhoods",
    lede="The peninsula north of town, where Midland's waterfront and its highest prices sit together.",
    short=(
        "Midland Point is a waterfront peninsula in the Town of Midland, on Georgian Bay, north of downtown. It is part of the smaller, separate "
        "waterfront market that runs along Aberdeen, parts of Bayport and out toward Midland Point and Lakewood. Waterfront homes here reach and pass a million dollars. "
        "On the water, confirm the shore road allowance and high-water history, and do not assume a house is on town water and sewer: check the address."
    ),
    image=("/assets/img/blog-case-study-midland-point-waterfront-estate-trustee.jpg", 1920, 1080, "Dusk on the Midland Point shoreline, Georgian Bay"),
    sections=[
        ("Where is Midland Point?", [
            "Midland Point is the peninsula on the north side of Midland, inside the town. In the way Jonathan describes Midland, the water and the top of the market are the Bayport, Aberdeen and Midland Point waterfront, on both sides of King Street. Midland Point is the part that reaches north.",
            "You are inside the town, so the hospital, the high schools and the big-box shopping are close, and Midland is the hub that Penetanguishene, Tay and Tiny residents use for those services.",
        ]),
        ("What kinds of homes are at Midland Point?", [
            "The published case study on this site is a good picture of one end of it: a 1950s, one-generation waterfront house sold as an estate trustee file. Older waterfront homes like that often need prep, and the lot and the shoreline are a large part of the value.",
            "Midland waterfront overall is a smaller market and, because supply is limited, tends to run $1.2 to $1.6 million, with true waterfront on Aberdeen at $1.2 to $1.7 million. Homes away from the water trade at lower, comparable prices on both sides of King Street. These are working numbers from selling here, not a quote for a home, and Midland Point prices by the street and the shoreline.",
        ]),
        ("Servicing: do not assume town water and sewer", [
            "Most homes inside Midland are on municipal water and sewer, which is one of the real differences from Tiny and rural Tay. On the Point, confirm each address with the Town rather than assuming. The estate sale published on this site involved a septic pump-out ahead of listing and a water sample, which is the kind of paperwork buyers ask for when a property is not on full services.",
            "If a home is on septic, ask for pump-out records and consider your own inspection. The septic clause in an offer is where problems turn into money; read the guide on septic clauses before you write one.",
        ]),
        ("Shoreline, shore road allowance and docks", [
            "On any Midland waterfront, confirm the shore road allowance, the high-water history and any shoreline work before conditions come off. The allowance is the strip, typically 66 feet, reserved in the original Crown surveys between many waterfront lots and the bay. Whether it was purchased, leased or is still public decides what you can treat as private.",
            "Docks need their own check. Dock permits and what you can build into Georgian Bay are covered in the dock permit guide.",
        ]),
        ("Selling at Midland Point", [
            "Waterfront at Midland Point draws a different buyer than a home near downtown: boaters, remote workers who want water without giving up services, and downsizers. When a Midland Point home is an estate sale, the first step is clean title with the right local lawyer, then proof for the buyer: documents for the septic, the water and any old outbuildings so nothing can be invented as leverage.",
            "Jonathan's anonymized Midland Point case study walks through exactly that file. It is one listing, not a guarantee of price, days on market or terms for another home.",
        ]),
    ],
    glance=[
        ("Municipality", "Town of Midland, Simcoe County"),
        ("Water and sewer", "Most Midland homes are on town water and sewer. Confirm each address."),
        ("Waterfront range", "Midland waterfront generally $1.2M to $1.6M, Aberdeen $1.2M to $1.7M (working ranges); Midland Point reaches and passes $1M."),
        ("Schools", "Midland's public and Catholic schools; see the Midland guide for French Immersion sites."),
        ("2026 tax rate", "1.770017% (Midland, By-law 2026-29, Schedule A)"),
        ("Hospital", "Georgian Bay General Hospital, Midland"),
    ],
    faq=[
        ("Where is Midland Point?", "Midland Point is a waterfront peninsula on the north side of the Town of Midland, on Georgian Bay. It is part of Midland's waterfront market, alongside Aberdeen, parts of Bayport and Lakewood."),
        ("What do Midland Point waterfront homes cost?", "Midland's highest prices are waterfront and Midland Point, where homes reach and pass a million dollars. Midland waterfront overall generally runs $1.2 to $1.6 million. Those are working numbers, not a quote for a home. Ask for recent sales on the specific street."),
        ("Is Midland Point on town water and sewer?", "Most homes inside Midland are on municipal water and sewer, but do not assume it for a waterfront address. Confirm with the Town, and if the home has septic, ask for pump-out records and inspect it."),
        ("What should I check before buying waterfront at Midland Point?", "The shore road allowance, the high-water history, any shoreline work or dock, septic or sewer, water source and, for older homes, any old outbuildings. Ask your insurer early."),
        ("How is Midland Point different from Bayport?", "Bayport is built around a marina with in-and-out service, a dry stack, a pool and a gas dock, with detached homes, semis and townhomes. Midland Point is a waterfront peninsula where the draw is the shoreline and the lot."),
    ],
    asks=[("/ask/is-now-a-good-time-to-sell-waterfront", "Is now a good time to sell my waterfront home?"), ("/ask/septic-pump-out-before-listing", "Pump and inspect your septic before you list"), ("/ask/should-i-sell-as-is-where-is", "Should I sell as is, where is?")],
    reads=[("/blog-case-study-midland-point-waterfront-estate-trustee.html", "Case study: Midland Point waterfront, estate trustee sale"), ("/blog-west-end-vs-east-end-midland.html", "West End vs East End Midland"), ("/blog-buying-waterfront-georgian-bay.html", "Buying waterfront on Georgian Bay"), ("/blog-dock-permit-georgian-bay-north-simcoe.html", "Dock permits on Georgian Bay"), ("/blog-septic-clauses-real-estate-offers.html", "Septic clauses in real estate offers"), ("/sell-your-home-in-midland", "Selling your home in Midland")],
    faq_links=[("/faq.html#faq-shore-road-allowance", "Shore road allowance, with official sources"), ("/faq.html#faq-georgian-bay-water-levels", "Georgian Bay water levels")],
    places=dict(name="Midland Point", parent="Midland"),
    cta="sell",
)

# ------------------------------------------------------------------ Bayport
page(
    slug="bayport",
    hub="midland",
    market="midland",
    pretty="/midland-real-estate/bayport",
    title="Bayport, Midland: Marina Homes, Townhomes and Prices",
    desc="Bayport in Midland: a marina community with detached homes, semis and townhomes. Prices, what the marina offers and what to check before you buy.",
    h1="Bayport, Midland: A Local's Guide to the Marina Community",
    eyebrow="Midland neighbourhoods",
    lede="A marina community on the west side of Midland with detached homes, semis and townhomes on the same streets.",
    short=(
        "Bayport is a community in Midland built around a marina with in-and-out service, a dry stack for indoor storage, a pool, a gas dock and full maintenance. "
        "Detached homes there have generally run about $900,000 to $1.1 million, and semis and townhomes closer to $600,000. It is part of Midland's waterfront, "
        "so you get town services and the hospital close by."
    ),
    sections=[
        ("Where is Bayport?", [
            "Bayport is on the west side of King Street in the Town of Midland, part of the waterfront pocket Jonathan describes as the Bayport community to the west and Aberdeen to the east. It sits inside town, so you are close to the shopping, the hospital and the schools that Midland is known for as a service town.",
        ]),
        ("What does the marina mean for buyers?", [
            "Two areas of Midland draw boaters, and Bayport is one of them. The marina offers in-and-out service, a dry stack for indoor storage, a pool, a gas dock and full maintenance. For a boater, that means you can buy a home near the water without carrying all the storage and upkeep yourself.",
            "Before you buy for the boat, confirm what comes with a particular home and what is a separate arrangement with the marina. Slips, storage and membership are agreements to read, not features to assume. The Straight Answers video on boating in Midland and Tiny is a good starting point.",
        ]),
        ("What homes and prices does Bayport have?", [
            "Bayport is a mix. Detached homes have generally run about $900,000 to $1.1 million, and semis and townhomes closer to $600,000. These are working numbers from selling here, not a quote for a home. Compare detached homes only with detached homes, and townhomes with townhomes; the pocket mixes types on the same marina.",
            "Midland entry-level homes generally start around $375,000 to $425,000, so Bayport sits well above the town's entry point, and below true Midland waterfront at $1.2 to $1.7 million.",
        ]),
        ("Townhome or condo? Ask which one it is", [
            "A townhome on a freehold street and a condo are not the same legal object. A freehold townhome includes the land. A condo includes a unit, shared common elements and a board, with a fee. Some townhome communities have a small corporation for shared land such as a road or green space. Ask the lawyer which regime the exact address is in; do not guess from the word townhome in a listing.",
            "If it has a corporation, read the status certificate, including the reserve fund and any special assessments, before you waive conditions. The condo communities guide explains what a status certificate shows.",
        ]),
        ("Services, schools and taxes", [
            "Most homes inside Midland are on municipal water and sewer; confirm the address with the Town. Midland's 2026 total residential tax rate is 1.770017% (By-law 2026-29, Schedule A), the highest of the five southern Georgian Bay municipalities, so run your own number on the MPAC assessment. The Midland guide lists the public, Catholic and French-language schools; confirm the catchment for the address on the board locators.",
        ]),
    ],
    glance=[
        ("Municipality", "Town of Midland, Simcoe County"),
        ("Draw", "Marina with in-and-out service, dry stack, pool, gas dock and full maintenance"),
        ("Home types", "Detached homes, semis and townhomes"),
        ("Prices (working ranges)", "Detached about $900K to $1.1M; semis and townhomes closer to $600K"),
        ("Water and sewer", "Most Midland homes are on town water and sewer. Confirm the address."),
        ("2026 tax rate", "1.770017% (Midland, By-law 2026-29, Schedule A)"),
    ],
    faq=[
        ("What is Bayport in Midland known for?", "Bayport is a community in Midland built around a marina with in-and-out service, a dry stack for indoor storage, a pool, a gas dock and full maintenance. It has detached homes, semis and townhomes."),
        ("How much do homes in Bayport cost?", "Detached homes in Bayport have generally run about $900,000 to $1.1 million, with semis and townhomes closer to $600,000. They are working numbers from selling in Midland, not a quote. Ask for recent sales of the same home type."),
        ("Is a Bayport townhome a condo?", "Not necessarily. A freehold townhome includes the land, while a condo includes a unit, common elements and a board. Some townhome communities have a corporation for shared land. Have your lawyer confirm which one the exact address is, and read the status certificate if there is a corporation."),
        ("Does Bayport have a marina?", "Yes. The marina offers in-and-out service, a dry stack for indoor storage, a pool, a gas dock and full maintenance. Confirm slip, storage and membership terms directly; they are not automatic with a home."),
    ],
    asks=[("/ask/what-is-boating-like-in-midland-and-tiny", "What is boating like in Midland and Tiny Township?"), ("/ask/helping-aging-parents-plan-a-move", "Helping aging parents plan a move"), ("/ask/buy-before-you-sell", "Should I buy before I sell?")],
    reads=[("/blog-what-boat-for-georgian-bay.html", "What boat for Georgian Bay?"), ("/blog-west-end-vs-east-end-midland.html", "West End vs East End Midland"), ("/blog-downsizing-midland-north-simcoe.html", "Downsizing in Midland and North Simcoe"), ("/blog-selling-your-home-in-midland.html", "Selling your home in Midland"), ("/sell-your-home-in-midland", "How I sell homes in Midland")],
    faq_links=[("/faq.html#faq-schools", "Which school does a home go to?")],
    places=dict(name="Bayport", parent="Midland"),
    cta="both",
)

# ----------------------------------------------------------------- Lafontaine
page(
    slug="lafontaine",
    hub="tiny",
    market="tay-tiny",
    pretty="/tiny-township-real-estate/lafontaine",
    title="Lafontaine, Tiny Township: Homes, Beach and French Heritage",
    desc="Lafontaine in Tiny Township: village cottages to waterfront, the French-language school, municipal water pockets, Township-owned beach and buyer checks.",
    h1="Lafontaine, Tiny Township: A Local's Guide to Buying Here",
    eyebrow="Tiny Township neighbourhoods",
    lede="The heart of Tiny's French Canadian heritage, with the widest spread of homes of any Tiny beach community.",
    short=(
        "Lafontaine is a Francophone hamlet on Georgian Bay in Tiny Township, originally called Sainte-Croix and renamed for Louis-Hippolyte Lafontaine. "
        "It has the township's widest price spread: village cottages from about $450,000, newer builds up to about $1,100,000, and waterfront at about $1,200,000 to $2,000,000. "
        "Parts of the hamlet are on a small municipal water system, but there is no municipal sewer in Tiny, so plan on septic."
    ),
    sections=[
        ("What is Lafontaine?", [
            "Lafontaine is the heart of the township's French Canadian heritage. It was originally Sainte-Croix and was renamed for Louis-Hippolyte Lafontaine. Each year it celebrates Le Festival du Loup, which marks the 19th century wolf legend tied to the Théophile Brunelle homestead. Tiny's roots run deeper still: the Drummond Island families, Métis and French-Canadian, helped shape Penetanguishene, Lafontaine and the Tiny shoreline.",
            "Lafontaine is one of the places people mean when they talk about Tiny's beaches, from Balm Beach to Lafontaine. It is also a place where the community, and not only the shoreline, is the draw.",
        ]),
        ("What homes and prices does Lafontaine have?", [
            "In Jonathan's Tiny waterfront guide, Lafontaine has the widest spread in the township: village cottages from about $450,000 to $650,000, newer builds from $650,000 to about $1,100,000, and waterfront at about $1,200,000 to $2,000,000. These are working ranges from selling here, not a quote for any home.",
            "That spread means a Lafontaine buyer can start in the village and still be in the same community as the beach. Waterfront is a different purchase, with different checks.",
        ]),
        ("Schools and French-language options", [
            "École élémentaire catholique Sainte-Croix, at 351 Chemin Lafontaine Ouest, is physically in Lafontaine. It is a MonAvenir school; secondary students attend École secondaire catholique Nouvelle-Alliance in Barrie. There is no Viamonde school in Tiny; the nearest are in Penetanguishene. English public students in Tiny are zoned to Georgian Bay District Secondary School in Midland. Always confirm the exact catchment on the board locators.",
        ]),
        ("Water, septic and servicing", [
            "Lafontaine is one of the named subdivisions on Tiny's municipal drinking-water list, and parts of the hamlet are on a small municipal water system. Outside those pockets, the water is a private well. There is no municipal sewer anywhere in Tiny, so septic is the rule.",
            "Confirm the water source for the exact address, then test the water and inspect and pump the septic as conditions of the offer. Tiny's septic re-inspection program may also apply to the area.",
        ]),
        ("Beach, shoreline and winter", [
            "Lafontaine Beach is township-owned land, as covered in the guide to who owns the beach. For a lot on the water, confirm the 66-foot shore road allowance and check the Township's shoreline controls; Interim Control By-law 23-044 limits new structures and site alteration near the 178-metre Georgian Bay contour according to the Township, so email interimcontrol@tiny.ca before any shoreline work.",
            "Further north, past Lafontaine Road into what locals call Section 16 and around Cedar Point, the snow drifts more. County Road 6 is the first road plowed, so a commute from the village is usually fine. Confirm winter road access and winterization for any property, and check internet and cell service at the address.",
        ]),
    ],
    glance=[
        ("Municipality", "Township of Tiny, Simcoe County"),
        ("Heritage", "Francophone hamlet, originally Sainte-Croix. Le Festival du Loup each year."),
        ("Price ranges (working)", "Village cottages from about $450K; newer builds to about $1.1M; waterfront about $1.2M to $2M"),
        ("Water and sewer", "Parts of the hamlet on a small municipal water system. No municipal sewer in Tiny; septic."),
        ("French-language school", "École élémentaire catholique Sainte-Croix, 351 Chemin Lafontaine Ouest"),
        ("2026 tax rate", "0.918813% (Tiny, By-law 26-025)"),
    ],
    faq=[
        ("What is Lafontaine in Tiny Township?", "Lafontaine is a Francophone hamlet on Georgian Bay in Tiny Township, originally Sainte-Croix and renamed for Louis-Hippolyte Lafontaine. It is the heart of the township's French Canadian heritage and holds Le Festival du Loup each year."),
        ("How much do homes in Lafontaine cost?", "Jonathan Wallace's Tiny waterfront guide puts village cottages from about $450,000, newer builds up to about $1,100,000, and waterfront at about $1,200,000 to $2,000,000. They are working ranges, not a quote for a home."),
        ("Is there a French school in Lafontaine?", "Yes. École élémentaire catholique Sainte-Croix, at 351 Chemin Lafontaine Ouest, is in Lafontaine. Secondary students attend École secondaire catholique Nouvelle-Alliance in Barrie. Confirm the catchment for an address on the board locators."),
        ("Is Lafontaine on municipal water?", "Parts of it are. Lafontaine is on Tiny's list of small municipal water systems, but outside those pockets the water is a private well. There is no municipal sewer in Tiny, so plan on septic."),
        ("Is the beach at Lafontaine public?", "Lafontaine Beach is among the township-owned beaches covered in Jonathan's guide to beach ownership in Tiny. For a waterfront lot, confirm the shore road allowance with the deed, a survey and the Township."),
    ],
    asks=[("/ask/what-is-boating-like-in-midland-and-tiny", "What is boating like in Midland and Tiny Township?"), ("/ask/septic-pump-out-before-listing", "Pump and inspect your septic before you list"), ("/ask/should-i-take-my-house-off-the-market-for-winter", "Should I take my house off the market for winter?")],
    reads=[("/blog-who-owns-the-beach-tiny-township.html", "Who owns the beach? Shoreline ownership in Tiny Township"), ("/blog-selling-waterfront-tiny-township.html", "Selling waterfront property in Tiny Township"), ("/blog-is-tiny-township-a-good-place-to-live.html", "Is Tiny Township a good place to live?"), ("/blog-septic-clauses-real-estate-offers.html", "Septic clauses in real estate offers"), ("/blog-labatte-house-crossing-georgian-bay.html", "Labatte House crossing Georgian Bay")],
    faq_links=[("/faq.html#faq-schools", "Which school does a home go to?"), ("/faq.html#faq-shore-road-allowance", "Shore road allowance"), ("/faq.html#faq-tiny-winter-roads", "Which Tiny roads close in winter?")],
    places=dict(name="Lafontaine", parent="Tiny Township"),
    cta="both",
)

# --------------------------------------------------------------- Wahnekewening
page(
    slug="wahnekewening-beach",
    hub="tiny",
    market="tay-tiny",
    pretty="/tiny-township-real-estate/wahnekewening-beach",
    title="Wahnekewening Beach: Three-Season Cottages and Buyer Guide",
    desc="Wahnekewening Beach on Georgian Bay: what to check on a three-season cottage, shoreline rules, septic and water, and how a local sale was planned.",
    h1="Wahnekewening Beach: Buying and Selling a Georgian Bay Cottage",
    eyebrow="Tiny Township neighbourhoods",
    lede="A Georgian Bay beach where many homes are three-season cottages, so winterization and timing matter as much as price.",
    short=(
        "Wahnekewening Beach is a Georgian Bay shoreline that jonathanwallace.ca places in Tiny Township. Homes there include three-season cottages as well as places used through more of the year. "
        "For a three-season cottage, check winterization, heating, road access and insurance before you check the view. "
        "Tiny has no municipal sewer, so expect septic, and shoreline work is limited by the Township's current controls."
    ),
    image=("/assets/img/blog-case-study-wahnekewening.jpg", 1280, 720, "Wahnekewening Beach cottage on Georgian Bay"),
    sections=[
        ("What is Wahnekewening Beach?", [
            "Wahnekewening Beach is a shoreline on Georgian Bay, described on the Tiny Township guide as a place where homes include three-season cottages as well as places used through more of the year. That is the useful fact for a buyer. A cottage here may be blissful in July and impractical in February, and the difference is in the building, the road and the insurance.",
            "Jonathan Wallace has sold here. His published case study is the sale of a three-season cottage at Wahnekewening Beach, listed after a year of valuation and planning with an owner who was not yet ready to sell. It is one anonymized sale, not a promise of results for another property.",
        ]),
        ("Buying a three-season cottage: the checklist", [
            "Ask first whether the cottage is winterized, how it is heated and whether the water lines can be drained or kept from freezing. Ask whether the road is municipally maintained in winter or only seasonally. Ask the insurer early. Insurance is rarely an issue in Tiny unless a home still has knob-and-tube wiring or comes in under about 700 square feet, which can also complicate financing.",
            "Visit in more than one season. The township's rhythm follows the water: summers are busy, and the shoulder seasons are quiet. Buying here means buying into that cadence.",
        ]),
        ("Septic, water and servicing", [
            "There is no municipal sewer in Tiny Township. Sixteen small municipal water systems cover named subdivisions, and everything else is a private well. Confirm the water source for the address, and make a water potability test and a septic inspection with a pump-out conditions of the offer. Tiny also runs a septic re-inspection program that covers the township in about six years.",
        ]),
        ("Shoreline rules and the 66-foot shore road allowance", [
            "Many waterfront lots in Tiny have a 66-foot shore road allowance between the lot line and the water. Whether it was purchased, leased or is still public affects what you can build or treat as private. Confirm it with the deed, a survey and the Township.",
            "According to the Township of Tiny, Interim Control By-law 23-044 stays in effect until the Ontario Land Tribunal appeal of Zoning By-law 25-039 is complete, and new structures and site alteration near the 178-metre Georgian Bay contour are prohibited while that is the case. Email interimcontrol@tiny.ca before any shoreline work.",
            "If you plan to rent, Tiny requires a licence for stays of 28 days or less and caps licences at 300 under By-law 22-017, as amended.",
        ]),
        ("Selling a three-season cottage", [
            "The published case study shows the approach: valuation a year ahead, a listing date set for a soft three-season market, a price set so buyers would not reject it, and staging with full photography. The sale came in under two weeks and the owner chose the closing date. If you own a cottage here and are not sure when, a no-pressure valuation and a written plan is the usual first step.",
            "Pump and inspect the septic before listing, and have the water tested, so a buyer's conditions find nothing new.",
        ]),
    ],
    glance=[
        ("Municipality", "Township of Tiny, Simcoe County (per jonathanwallace.ca; confirm the address with the Township)"),
        ("Typical homes", "Three-season cottages and places used through more of the year"),
        ("Water and sewer", "Private septic. Municipal water only on some named subdivisions; otherwise a private well."),
        ("Shoreline", "66-foot shore road allowance on many lots. Interim Control By-law 23-044 near the 178-metre contour."),
        ("2026 tax rate", "0.918813% (Tiny, By-law 26-025)"),
        ("Services", "Midland or Penetanguishene, roughly 15 to 25 minutes"),
    ],
    faq=[
        ("Where is Wahnekewening Beach?", "Wahnekewening Beach is a shoreline on Georgian Bay that jonathanwallace.ca places in Tiny Township. Confirm the municipality for a specific address with the Township, as it decides the tax rate, by-laws and servicing."),
        ("Are the cottages at Wahnekewening Beach winterized?", "Some are, many are not. Homes there include three-season cottages as well as places used through more of the year. Confirm winterization, heating, road access and insurance for the exact property."),
        ("Is there municipal sewer at Wahnekewening Beach?", "There is no municipal sewer in Tiny Township, so plan on a private septic system. Water is a private well unless the address is on one of Tiny's small municipal water systems."),
        ("Can I build near the water at Wahnekewening Beach?", "Check first. According to the Township of Tiny, Interim Control By-law 23-044 prohibits new structures and site alteration near the 178-metre Georgian Bay contour until the Ontario Land Tribunal appeal of Zoning By-law 25-039 is complete. Email interimcontrol@tiny.ca before any shoreline work."),
        ("What is the best time to sell a three-season cottage?", "In the published local case study, the listing was timed for a soft three-season market and priced to be accepted, and it sold in under two weeks. Timing depends on the cottage and the market, so get a valuation before you decide."),
    ],
    asks=[("/ask/should-i-take-my-house-off-the-market-for-winter", "Should I take my house off the market for winter?"), ("/ask/septic-pump-out-before-listing", "Pump and inspect your septic before you list"), ("/ask/is-now-a-good-time-to-sell-waterfront", "Is now a good time to sell my waterfront home?")],
    reads=[("/blog-case-study-wahnekewening-beach-three-season-cottage.html", "Case study: three-season cottage at Wahnekewening Beach"), ("/blog-who-owns-the-beach-tiny-township.html", "Who owns the beach in Tiny Township?"), ("/blog-selling-waterfront-tiny-township.html", "Selling waterfront property in Tiny Township"), ("/blog-buying-waterfront-georgian-bay.html", "Buying waterfront on Georgian Bay"), ("/blog-septic-clauses-real-estate-offers.html", "Septic clauses in real estate offers")],
    faq_links=[("/faq.html#faq-shore-road-allowance", "Shore road allowance"), ("/faq.html#faq-tiny-interim-control", "Tiny interim control by-law")],
    places=dict(name="Wahnekewening Beach", parent="Tiny Township"),
    cta="sell",
)

# ------------------------------------------------------------ Victoria Harbour
page(
    slug="victoria-harbour",
    hub="tay",
    market="tay-tiny",
    pretty="/tay-township-real-estate/victoria-harbour",
    title="Victoria Harbour, Tay Township: Marina, Trail and Homes",
    desc="Victoria Harbour in Tay Township: marina, waterfront on Robbins Point Road, Hoyt and Bayside, servicing, schools and what to check. December 2026 guide.",
    h1="Victoria Harbour, Tay Township: A Local's Guide to Living and Buying",
    eyebrow="Tay Township neighbourhoods",
    lede="The established core of Tay Township, with a marina, a downtown and real Georgian Bay waterfront.",
    short=(
        "Victoria Harbour is the established core of Tay Township, with a marina and downtown, and genuine waterfront on Robbins Point Road, Hoyt and Bayside. "
        "Servicing varies street by street: the core generally has municipal water and sewer, some outskirts have municipal water but septic, and some pockets are well and septic. "
        "Tay's 2026 residential tax rate is 1.265389%, lower than Midland's."
    ),
    sections=[
        ("Where is Victoria Harbour and what is it like?", [
            "Victoria Harbour is one of Tay Township's small waterfront towns, east of Midland, alongside Port McNicoll, Waubaushene and Waverley. It is the established core: a marina, a downtown and the Tay Shore Trail, which runs for kilometres along the water and connects to the Trans Canada Trail.",
            "Life here is quiet and small in scale. There is little shopping or dining, so residents drive into Midland or Orillia, and Midland has the hospital. Victoria Harbour is also a popular summer-home area, because the Highway 400 access near Waubaushene shortens the drive from Toronto.",
        ]),
        ("Where is the waterfront?", [
            "Victoria Harbour has genuine waterfront on Robbins Point Road, Hoyt and Bayside, plus the marina. Tay is generally among the more attainable entry points onto the Georgian Bay shoreline, defined by attainable and mid-range housing rather than trophy estates. Waterfront still carries a premium, so confirm current figures for the specific street.",
        ]),
        ("Water, sewer and gas: check the street", [
            "Servicing differs across the town. The core generally has municipal water and sewer; some outskirts have municipal water but still run on septic; other pockets are on a well and septic entirely. The Tay Area Drinking Water System serves Victoria Harbour, Port McNicoll and Waubaushene, about 2,900 properties, and the Township bills municipal water and wastewater separately where those services exist.",
            "Enbridge Gas serves the township, though some outlying areas have historically lacked service, so check gas at the address. Electricity is Newmarket-Tay Power Distribution (NT Power), sold to Alectra, with the sale approved in March 2026.",
            "On any waterfront purchase, confirm the shore road allowance, high-water history and flood checks before conditions come off.",
        ]),
        ("Schools, rules and taxes", [
            "Tay Shores Public School in Victoria Harbour is an elementary school and a feeder into the Midland French Immersion program. St. Antoine Daniel Catholic School is the Catholic elementary school in Victoria Harbour. There is no secondary school in the township: students are bused to Georgian Bay District Secondary School or St. Theresa's Catholic High School in Midland. Confirm the school for the exact address on the board locators.",
            "Tay's 2026 total residential rate is 1.265389% (By-law 2026-19, Schedule A), about $1,265 on $100,000 of assessed value. If you are buying for short-term rental income, no dedicated licensing page was found on tay.ca as of November 27, 2026, so confirm permitted use with planning staff before you buy.",
        ]),
        ("Who Victoria Harbour suits", [
            "Boaters who want a marina in a small town, buyers priced out of Midland or Tiny waterfront, and commuters who need Highway 400 access a few days a week. Check internet at the address; broadband varies sharply between in-town and rural concessions.",
        ]),
    ],
    glance=[
        ("Municipality", "Township of Tay, Simcoe County"),
        ("Waterfront", "Robbins Point Road, Hoyt and Bayside, plus the marina"),
        ("Water and sewer", "Core generally municipal; some outskirts municipal water with septic; some pockets well and septic"),
        ("Trail", "Tay Shore Trail, connected to the Trans Canada Trail"),
        ("Schools", "Tay Shores PS (elementary, French Immersion feeder); St. Antoine Daniel Catholic School. Secondary in Midland."),
        ("2026 tax rate", "1.265389% (Tay, By-law 2026-19, Schedule A)"),
        ("Hospital", "Georgian Bay General Hospital, Midland"),
    ],
    faq=[
        ("Where is Victoria Harbour?", "Victoria Harbour is a small waterfront town in Tay Township, Simcoe County, east of Midland on Georgian Bay. It is the township's established core, with a marina and downtown."),
        ("Is Victoria Harbour on municipal water and sewer?", "It depends on the street. The core generally has municipal water and sewer, some outskirts have municipal water but still use septic, and other pockets are well and septic entirely. The Tay Area Drinking Water System serves the town. Confirm the address with the Township."),
        ("Where is the waterfront in Victoria Harbour?", "Victoria Harbour has genuine waterfront on Robbins Point Road, Hoyt and Bayside, plus a marina. Confirm shore road allowance and high-water history on any waterfront purchase."),
        ("What schools serve Victoria Harbour?", "Tay Shores Public School and St. Antoine Daniel Catholic School are elementary schools in Victoria Harbour. There is no secondary school in Tay, so students are bused to Midland. Confirm the school for an address on the board locators."),
        ("Is Victoria Harbour more affordable than Midland or Tiny?", "Tay is generally one of the more attainable ways onto Georgian Bay water, and its 2026 tax rate of 1.265389% is lower than Midland's 1.770017%. Waterfront still carries a premium; ask for recent sales on the specific street."),
    ],
    asks=[("/ask/what-is-boating-like-in-midland-and-tiny", "What is boating like in Midland and Tiny Township?"), ("/ask/is-now-a-good-time-to-sell-waterfront", "Is now a good time to sell my waterfront home?"), ("/ask/helping-aging-parents-plan-a-move", "Helping aging parents plan a move")],
    reads=[("/sell-your-home-in-tay-township", "Selling your home in Tay Township"), ("/which-real-estate-agent-should-you-interview-in-tay-township", "Which agent to interview in Tay Township"), ("/blog-buying-waterfront-georgian-bay.html", "Buying waterfront on Georgian Bay"), ("/blog-dock-permit-georgian-bay-north-simcoe.html", "Dock permits on Georgian Bay"), ("/blog-what-boat-for-georgian-bay.html", "What boat for Georgian Bay?")],
    faq_links=[("/faq.html#faq-schools", "Which school does a home go to?"), ("/faq.html#faq-internet", "How good is internet?"), ("/faq.html#faq-short-term-rentals", "Short-term rental rules by town")],
    places=dict(name="Victoria Harbour", parent="Tay Township"),
    cta="both",
)

# --------------------------------------------------------------- Port McNicoll
page(
    slug="port-mcnicoll",
    hub="tay",
    market="tay-tiny",
    pretty="/tay-township-real-estate/port-mcnicoll",
    title="Port McNicoll, Tay Township: Homes, Land and Building Holds",
    desc="Port McNicoll in Tay Township: railway and steamship history, Paradise Point cottages, building holds on land, new builds and what to check. December 2026.",
    h1="Port McNicoll, Tay Township: A Local's Guide to Buying Here",
    eyebrow="Tay Township neighbourhoods",
    lede="A former rail and steamship terminal on Georgian Bay, now the most affordable of Tay's waterfront towns.",
    short=(
        "Port McNicoll is a waterfront town in Tay Township with a Canadian Pacific rail and steamship history. It is usually the most affordable of Tay's towns because it has not been built up yet, "
        "with newer waterfront development, older town housing and cottages at Paradise Point. Much of the vacant land carries building holds until services reach it, "
        "so check any lot carefully before you buy."
    ),
    sections=[
        ("What is Port McNicoll?", [
            "Port McNicoll is one of Tay Township's small waterfront towns. It was a Canadian Pacific rail and steamship terminal and is the historic home port of the steamship SS Keewatin, which gives the town a distinct character. Today it pairs that railway heritage with newer waterfront development.",
            "It sits east of Midland. Like the rest of Tay it is quiet and small: there is little shopping or dining, so you drive to Midland or Orillia, which is part of why prices here have stayed more stable and affordable.",
        ]),
        ("What homes and land does Port McNicoll have?", [
            "Port McNicoll is usually the most affordable of Tay's towns. There are cottages down on Paradise Point, some three-season and some four-season, older town housing, and newer builds. Building age and systems differ widely from street to street, so inspect accordingly. Some lots close to Highway 400 carry road noise.",
            "One recent example of new building is a one-level bungalow on Swan Lane, built slab on grade with no basement, shown on this site's MG Homes page. It is a sign of the newer housing the town is attracting; it is not a price benchmark for any other home.",
        ]),
        ("Building holds on vacant land", [
            "Port McNicoll has a good amount of vacant land, and much of it carries building holds until municipal services reach it. A hold decides what a buyer can do and what the land is worth. Confirm the status of any lot with the Township before you make an offer, and make it a condition of the purchase.",
        ]),
        ("Services: water, sewer and gas", [
            "Municipal services run into the main area. The Tay Area Drinking Water System serves Port McNicoll, Victoria Harbour and Waubaushene, about 2,900 properties. Rural areas outside those systems are on a private well and septic. Enbridge Gas serves Tay, though some outlying areas such as Paradise Point and Forest Harbour have historically lacked service pending expansion, so check how a Paradise Point cottage is heated.",
            "On any waterfront purchase, confirm the shore road allowance and high-water history before conditions come off. Tay's 2026 residential tax rate is 1.265389% (By-law 2026-19, Schedule A).",
        ]),
        ("Who Port McNicoll suits", [
            "Buyers who want waterfront or a water view at a more attainable price than Midland or Tiny, people who like a build-your-own plan on a serviced lot, and buyers comfortable with a small town and a drive for shopping. It is a different choice from Victoria Harbour, which has more going on and a marina in town.",
        ]),
    ],
    glance=[
        ("Municipality", "Township of Tay, Simcoe County"),
        ("History", "Former Canadian Pacific rail and steamship terminal; historic home port of the SS Keewatin"),
        ("Cottages", "Paradise Point, some three-season and some four-season"),
        ("Land", "Much vacant land carries building holds until services reach it"),
        ("Water and sewer", "Municipal into the main area; Tay Area Drinking Water System. Rural areas on well and septic."),
        ("Gas", "Enbridge serves Tay; Paradise Point and Forest Harbour have historically lacked service"),
        ("2026 tax rate", "1.265389% (Tay, By-law 2026-19, Schedule A)"),
    ],
    faq=[
        ("Where is Port McNicoll?", "Port McNicoll is a waterfront town in Tay Township, Simcoe County, east of Midland on Georgian Bay. It was a Canadian Pacific rail and steamship terminal and is the historic home port of the SS Keewatin."),
        ("Is Port McNicoll more affordable than other Tay towns?", "Port McNicoll is usually the most affordable of Tay's towns because it has not been built up yet. Waterfront still carries a premium, so ask for recent sales on the specific street."),
        ("What is a building hold on land in Port McNicoll?", "Much of the vacant land around Port McNicoll carries a building hold until municipal services reach it. A lot may not be buildable until then. Confirm the status with the Township before you offer, and make it a condition."),
        ("Does Paradise Point have natural gas?", "Some outlying Tay areas, including Paradise Point and Forest Harbour, have historically lacked Enbridge Gas service pending expansion. Confirm how a specific cottage is heated, and whether gas is available at the address."),
        ("Are the cottages at Paradise Point year-round?", "Some are three-season and some are four-season. Confirm winterization, heating and road access for the exact property, and ask your insurer early."),
    ],
    asks=[("/ask/is-now-a-good-time-to-sell-waterfront", "Is now a good time to sell my waterfront home?"), ("/ask/septic-pump-out-before-listing", "Pump and inspect your septic before you list"), ("/ask/helping-aging-parents-plan-a-move", "Helping aging parents plan a move")],
    reads=[("/mg-homes.html", "New MG Homes builds, including Port McNicoll"), ("/blog-buying-new-build-home-simcoe-county.html", "Buying a new-build home in Simcoe County"), ("/blog-buying-vacant-land-simcoe-county.html", "Buying vacant land in Simcoe County"), ("/sell-your-home-in-tay-township", "Selling your home in Tay Township"), ("/which-real-estate-agent-should-you-interview-in-tay-township", "Which agent to interview in Tay Township")],
    faq_links=[("/faq.html#faq-shore-road-allowance", "Shore road allowance"), ("/faq.html#faq-internet", "How good is internet?")],
    places=dict(name="Port McNicoll", parent="Tay Township"),
    cta="both",
)

# ------------------------------------------------------------ Condo communities
page(
    slug="condo-communities-midland-penetanguishene",
    hub="midland",
    hub2="penetang",
    market="midland",
    pretty="/condo-communities-midland-penetanguishene",
    title="Condos in Midland and Penetanguishene: Buyer's Guide",
    desc="Condo communities in Midland and Penetanguishene: building types, what condo fees cover, status certificates, reserve funds and lifestyle. December 2026.",
    h1="Condo Communities in Midland and Penetanguishene: A Buyer's Guide",
    eyebrow="Midland and Penetanguishene guide",
    lede="How condo living works around Midland and Penetanguishene, and what to read before you waive conditions.",
    short=(
        "Condo living in Midland and Penetanguishene is a small, specific market, not a high-rise one: the Tiffin area in Midland has two condo buildings, and Bayport has semis and townhomes around a marina. "
        "Whatever the building, read the status certificate, the reserve fund study and the fee before you waive conditions. A low price with a thin reserve is not a bargain if the roof is due."
    ),
    sections=[
        ("What types of condo and townhome are there?", [
            "Not every townhome is a condo. In this area you will see four things, and the legal difference matters more than the word on the listing.",
            "A freehold townhome or semi includes the land, with no condo fee, though it may share a driveway or a party wall. A condo apartment or townhouse condo gives you a unit, a share of the common elements and a monthly fee. A common element condominium is a townhome where you own the land and the building, and the corporation owns shared land such as a road or green space. A vacant land condominium sells a lot with the corporation owning the shared areas.",
            "Have your lawyer tell you which regime the exact address is in. Do not guess from the listing headline.",
        ]),
        ("What do condo fees cover?", [
            "The fee pays for the corporation's budget: maintenance and repair of the common elements, building insurance, management, utilities that are shared, and contributions to the reserve fund. What is included differs by building. Some include heat or water, and some do not. Compare fees only when you know what each one covers, and compare the fee together with the price, not on its own.",
            "A fee that looks low may reflect a thin reserve fund. A higher fee with a healthy reserve and a recent study may be the better buy.",
        ]),
        ("What is a status certificate, and what should you read?", [
            "A status certificate is the corporation's statement of its finances and rules for a unit, which the buyer's lawyer reviews. It shows the unit's fee and any arrears, the reserve fund balance, any special assessments or planned increases, legal proceedings, insurance, and the corporation's budget. Condition your offer on a satisfactory review of it, and give your lawyer time.",
            "Also ask for the latest reserve fund study. Ontario corporations are required to study the reserve fund on a regular cycle, and the study estimates the repairs coming up and whether the fund will cover them. Read it for the big items: roof, windows, elevators, parking structure and the building envelope. Ask whether any are due soon, and whether the fee is likely to go up or a special assessment is likely.",
        ]),
        ("What is condo living like in Midland and Penetanguishene?", [
            "Midland is a full-service town, with the harbour, Georgian Bay General Hospital, schools and shopping, and most homes inside town are on municipal water and sewer. Penetanguishene is the historic waterfront town next door and is often the more affordable entry point. In either town, a condo or townhome trades a private septic field and some control over the building for sidewalks, town services and less maintenance.",
            "Bayport in Midland adds marina services to the picture: in-and-out service, a dry stack for indoor storage, a pool, a gas dock and full maintenance. It has semis and townhomes, generally closer to $600,000, alongside detached homes at about $900,000 to $1.1 million. That is a working range, not a quote for a unit.",
            "This guide does not name or rate individual buildings. If you are looking at a specific building, ask for its status certificate and the latest reserve fund study through your lawyer, and ask Jonathan for recent sales in it.",
        ]),
        ("Who condos suit here, and what are the alternatives?", [
            "Downsizers who want less maintenance, first-time buyers who want to own at a lower price, and owners who travel or spend winters away. If the goal is one-floor living with a yard, a bungalow may fit better than paying a fee for it. If the goal is the water, compare Bayport's marina community with Midland waterfront at $1.2 to $1.7 million.",
        ]),
    ],
    glance=[
        ("Where", "Midland (Tiffin area, Bayport) and Penetanguishene"),
        ("Midland condo stock", "Tiffin area has two condo buildings; Bayport has semis and townhomes around a marina"),
        ("Condo fee", "Covers common elements, insurance and reserve contributions; inclusions differ by building"),
        ("Read before you waive", "Status certificate, latest reserve fund study, budget, special assessments"),
        ("Bayport range (working)", "Semis and townhomes closer to $600K; detached about $900K to $1.1M"),
        ("Water and sewer", "Most in-town homes are on municipal water and sewer. Confirm the address."),
    ],
    faq=[
        ("Are there condos in Midland and Penetanguishene?", "Yes, but it is a small, specific market rather than a high-rise one. Midland's Tiffin area has two condo buildings, and Bayport has semis and townhomes around a marina. Ask for current options for the building you have in mind."),
        ("What does a condo fee cover?", "A condo fee pays for the corporation's budget: common elements maintenance and repair, building insurance, management and shared utilities, and contributions to the reserve fund. What else is included, such as heat or water, differs by building, so compare fees only with their inclusions."),
        ("What is a status certificate?", "A status certificate is the condo corporation's statement for a unit. It shows the fee and arrears, the reserve fund, special assessments or planned increases, legal proceedings, insurance and the budget. Your lawyer reviews it, and you should make your offer conditional on a satisfactory review."),
        ("What is a reserve fund study?", "It is the corporation's study of the common elements and the repairs coming up, and whether the reserve fund is enough to pay for them. Read it for large items like the roof, windows, elevators and parking structure, and ask whether a fee increase or special assessment is likely."),
        ("Is a townhome the same as a condo?", "Not always. A freehold townhome includes the land and has no condo fee, while a condo includes a unit, common elements and a monthly fee. Some townhome communities have a corporation for shared land. Ask your lawyer which one the exact address is."),
    ],
    asks=[("/ask/helping-aging-parents-plan-a-move", "Helping aging parents plan a move"), ("/ask/buy-before-you-sell", "Should I buy before I sell?"), ("/ask/price-for-todays-buyer", "Price for today's buyer")],
    reads=[("/blog-downsizing-midland-north-simcoe.html", "Downsizing in Midland and North Simcoe"), ("/blog-when-home-stops-working-retirement-living.html", "When your home stops working: retirement living"), ("/blog-midland-vs-penetanguishene.html", "Midland vs. Penetanguishene"), ("/blog-first-time-buyers-guide-penetanguishene.html", "First-time buyer's guide to Penetanguishene"), ("/blog-conditions-warranties-ontario-offer.html", "Conditions and warranties in an Ontario offer")],
    faq_links=[("/faq.html#faq-schools", "Which school does a home go to?")],
    places=dict(name="Midland and Penetanguishene", parent=None),
    cta="both",
)


def esc(s):
    return html.escape(s, quote=True)


def build(p):
    hub = p["hub"]
    hubname, hubpath, himg = HUBS[hub]
    canon = SITE + p["pretty"]
    mk = MARKET[p["market"]]
    assert len(p["title"]) <= 65, (p["slug"], len(p["title"]))
    assert len(p["desc"]) <= 165, (p["slug"], len(p["desc"]))
    assert "—" not in json.dumps(p, ensure_ascii=False), p["slug"]

    place = p["places"]
    short_name = p["h1"].split(":")[0]
    graph = [
        {"@type": "RealEstateAgent", "@id": SITE + "/#agent", "name": "Jonathan Wallace", "url": SITE + "/", "telephone": "+1-705-433-2525",
         "parentOrganization": {"@type": "RealEstateAgent", "@id": "https://faristeam.ca/#organization", "name": "Faris Team Real Estate, Brokerage", "url": "https://faristeam.ca/"}},
        {"@type": "WebPage", "@id": canon + "#webpage", "url": canon, "name": p["title"], "description": p["desc"], "inLanguage": "en-CA",
         "datePublished": PUBLISHED, "dateModified": PUBLISHED,
         "author": {"@id": SITE + "/#agent"}, "about": {"@id": canon + "#place"}, "breadcrumb": {"@id": canon + "#breadcrumb"}},
        {"@type": "Place", "@id": canon + "#place", "name": place["name"],
         "containedInPlace": {"@type": "AdministrativeArea", "name": (place["parent"] + ", " if place["parent"] else "") + "Simcoe County, Ontario"}},
    ]
    if p.get("hub2"):
        crumbs = [("Home", SITE + "/"), ("Communities", SITE + "/communities.html"), ("Condo communities in Midland and Penetanguishene", canon)]
    else:
        crumbs = [("Home", SITE + "/"), ("Communities", SITE + "/communities.html"), (hubname, SITE + hubpath), (short_name, canon)]
    graph.append({"@type": "BreadcrumbList", "@id": canon + "#breadcrumb", "itemListElement": [
        {"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(crumbs)]})
    graph.append({"@type": "FAQPage", "@id": canon + "#faq", "mainEntity": [
        {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in p["faq"]]})
    ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False, indent=2)

    crumb_html = '<a href="/">Home</a><span>/</span><a href="/communities.html">Communities</a><span>/</span>'
    if p.get("hub2"):
        crumb_html += "Condo communities"
    else:
        crumb_html += f'<a href="{hubpath}">{esc(hubname)}</a><span>/</span>{esc(short_name)}'

    secs = []
    for i, (h, paras) in enumerate(p["sections"]):
        cls = "section section--sand" if i % 2 == 0 else "section"
        inner = "".join(f"<p>{esc(t)}</p>" for t in paras)
        fig = ""
        if i == 0 and p.get("image"):
            src, w, hh, alt = p["image"]
            fig = f'<figure style="margin:0 0 22px;"><img src="{src}" width="{w}" height="{hh}" alt="{esc(alt)}" loading="lazy" decoding="async" style="width:100%;height:auto;border-radius:8px;"></figure>'
        secs.append(f'<section class="{cls}"><div class="wrap" style="max-width:820px;"><h2 style="margin-top:0;">{esc(h)}</h2>{fig}{inner}</div></section>')

    rows = "".join(f'<tr><td style="padding:8px 10px;border-bottom:1px solid #EAE4D8;font-weight:600;vertical-align:top;">{esc(a)}</td><td style="padding:8px 10px;border-bottom:1px solid #EAE4D8;">{esc(b)}</td></tr>' for a, b in p["glance"])
    glance = (f'<section class="section"><div class="wrap" style="max-width:820px;"><h2 style="margin-top:0;">{esc(place["name"])} at a glance</h2>'
              f'<div style="overflow-x:auto;"><table style="width:100%;border-collapse:collapse;font-size:.98rem;"><thead><tr><th scope="col" style="text-align:left;padding:9px 10px;border-bottom:2px solid #C9A96A;">Category</th><th scope="col" style="text-align:left;padding:9px 10px;border-bottom:2px solid #C9A96A;">Details</th></tr></thead><tbody>{rows}</tbody></table></div></div></section>')

    mlines = "".join(f"<li>{esc(l)}</li>" for l in mk["lines"])
    mlinks = " ".join(f'<a href="{u}">{esc(t)}</a>.' for u, t in mk["links"])
    market = (f'<section class="section section--sand"><div class="wrap" style="max-width:820px;"><h2 style="margin-top:0;">Market context</h2>'
              f'<div class="town-snapshot" style="border:1px solid var(--line);border-radius:8px;padding:20px 22px;margin:18px 0 8px;background:#fff;">'
              f'<p style="margin-top:0;"><strong>{esc(mk["label"])}</strong> (change from {esc(mk["prev"])})</p>'
              f'<ul style="margin:0 0 12px;padding-left:20px;line-height:1.8;">{mlines}</ul>'
              f'<p style="margin:0 0 12px;">{esc(mk["ytd"])}</p>'
              f'<p style="margin:0;font-size:.92rem;">{esc(mk["note"])} Source: Faris Team Simcoe County market statistics, November 2026. {mlinks}</p></div></div></section>')

    faq_html = "".join(f'<h3 style="margin-top:26px;">{esc(q)}</h3><p>{esc(a)}</p>' for q, a in p["faq"])
    fl = " · ".join(f'<a href="{u}">{esc(t)}</a>' for u, t in p["faq_links"])
    faq = (f'<section class="section"><div class="wrap" style="max-width:820px;"><h2 style="margin-top:0;">Frequently asked questions about {esc(place["name"])}</h2>{faq_html}'
           f'<p style="margin-top:22px;font-size:.95rem;">More with official sources: {fl}</p></div></section>')

    if p["cta"] == "sell":
        cta_h, cta_p = f"Own a home at {place['name']}?", "Book a home evaluation for a straight read on your property and recent sales nearby. Buying instead? Start a buyer search and ask about this area."
    else:
        near = place["name"] if place["parent"] else "Midland and Penetanguishene"
        cta_h, cta_p = f"Thinking of buying or selling in {near}?", "Book a home evaluation if you own, or start a buyer search if you are looking. Jonathan Wallace will give you a straight read and current numbers, not a township average."
    cta = (f'<section class="section"><div class="wrap"><div class="ctaband"><h2>{esc(cta_h)}</h2><p>{esc(cta_p)}</p>'
           f'<div class="stack-actions" style="justify-content:center;"><a class="btn btn--light btn--lg" href="{CAL}" data-ga4="book_home_evaluation" target="_blank" rel="noopener">Book a home evaluation</a>'
           f'<a class="btn btn--ghost-light btn--lg" href="/home-value.html" data-ga4="cta_price_my_home">Price my home</a>'
           f'<a class="btn btn--ghost-light btn--lg" href="/find-your-home" data-ga4="cta_buy">Start a buyer search</a></div>'
           f'<p style="margin-top:14px;font-size:.95rem;">Prefer to talk? Call or text <a href="tel:+17054332525" style="color:#F7F3EC;">705-433-2525</a>. Selling? Try the <a href="/seller-valuation/" style="color:#F7F3EC;">seller valuation</a>.</p></div></div></section>')

    hubs_links = f'<li><a href="{hubpath}" data-ga4="hub_post_link">{esc(hubname)} real estate guide</a></li>'
    if p.get("hub2"):
        hubs_links += f'<li><a href="{HUBS["penetang"][1]}" data-ga4="hub_post_link">Penetanguishene real estate guide</a></li>'
    hubs_links += '<li><a href="/communities.html" data-ga4="hub_post_link">All Georgian Bay communities</a></li>'
    asks = "".join(f'<li><a href="{u}" data-ga4="ask_link">{esc(t)}</a></li>' for u, t in p["asks"])
    reads = "".join(f'<li><a href="{u}" data-ga4="hub_post_link">{esc(t)}</a></li>' for u, t in p["reads"])
    if p.get("hub2"):
        sibs = [q for q in PAGES if q["hub"] == "midland" and not q.get("hub2")]
    else:
        sibs = [q for q in PAGES if q is not p and q["hub"] == hub and not q.get("hub2")]
    sib_html = "".join(f'<li><a href="{q["pretty"]}" data-ga4="hub_post_link">{esc(q["h1"].split(":")[0])}</a></li>' for q in sibs)
    if p["slug"] in ("midland-point", "bayport"):
        sib_html += '<li><a href="/condo-communities-midland-penetanguishene" data-ga4="hub_post_link">Condo communities in Midland and Penetanguishene</a></li>'
    related = (f'<section class="section section--sand"><div class="wrap" style="max-width:820px;"><h2 style="margin-top:0;">Keep reading</h2>'
               f'<h3>Town guides</h3><ul style="line-height:1.9;">{hubs_links}</ul>'
               + (f'<h3>Nearby neighbourhood guides</h3><ul style="line-height:1.9;">{sib_html}</ul>' if sib_html else "")
               + f'<h3>Straight Answers</h3><ul style="line-height:1.9;">{asks}</ul>'
               f'<h3>Guides and case studies</h3><ul style="line-height:1.9;">{reads}</ul></div></section>')

    proof = ('<section class="proof hv-hero__stats"><div class="wrap"><div class="proof__grid">'
             '<div><div class="stat__num" data-stat="volume">$350M+</div><div class="stat__label">In career sales volume, as of November 2026</div></div>'
             '<div><div class="stat__num" data-stat="families">500+</div><div class="stat__label">Families served</div></div>'
             '<div><div class="stat__num" data-stat="rating">4.97★</div><div class="stat__label">Rated on RateMyAgent</div></div>'
             '<div><div class="stat__num" data-stat="rank">#1</div><div class="stat__label">Agent in Midland &amp; Penetanguishene, as rated on RateMyAgent*</div></div>'
             f'</div><p class="jw-fn">{esc(FN)}</p></div></section>')

    hero = (f'<section class="page-hero page-hero--photo"><img class="page-hero__img" src="/assets/img/{himg}-800.webp" srcset="/assets/img/{himg}-800.webp 800w, /assets/img/{himg}-1600.webp 1600w" sizes="100vw" width="1600" height="893" alt="Georgian Bay shoreline near {esc(hubname)}" fetchpriority="high" decoding="async">'
            f'<div class="wrap"><p class="eyebrow">{esc(p["eyebrow"])}</p><h1>{esc(p["h1"])}</h1><p>{esc(p["lede"])}</p>'
            f'<div class="stack-actions"><a class="btn btn--primary btn--lg" href="{CAL}" data-ga4="book_home_evaluation" target="_blank" rel="noopener">Book a home evaluation</a>'
            f'<a class="btn btn--ghost-light btn--lg" href="/find-your-home" data-ga4="cta_buy">Start a buyer search</a></div></div></section>')

    answer = ('<section class="section"><div class="wrap" style="max-width:820px;">'
              f'<p class="byline" style="font-size:.85rem;letter-spacing:.08em;text-transform:uppercase;color:#8A8378;margin-bottom:18px;">By Jonathan Wallace, REALTOR®, Faris Team Real Estate Brokerage · Updated <time datetime="{PUBLISHED}">December 24, 2026</time></p>'
              f'<div class="ask-short"><p class="ask-short__label">The short answer</p><p>{esc(p["short"])}</p></div></div></section>')

    ref = open(os.path.join(ROOT, "ask/septic-pump-out-before-listing.html"), encoding="utf-8").read()
    gtm = re.search(r"<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->", ref, re.S).group(0)
    gtm_ns = re.search(r"<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->", ref, re.S).group(0)
    header = re.search(r'<header class="site-header">.*?</header>', ref, re.S).group(0)
    footer = re.search(r'<footer class="footer">.*?</footer>', ref, re.S).group(0)

    main = "\n".join([
        f'<nav class="ask-crumbs wrap" aria-label="Breadcrumb" style="padding-top:18px;">{crumb_html}</nav>',
        hero, proof, answer, secs[0], secs[1], glance, *secs[2:], market, faq, cta, related,
    ])
    out = f"""<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="UTF-8">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="preload" as="image" href="/assets/img/{himg}-800.webp" type="image/webp" fetchpriority="high">
{gtm}
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">
<title>{esc(p["title"])}</title>
<meta name="description" content="{esc(p["desc"])}">
<link rel="stylesheet" href="/assets/css/styles.css">
<link rel="stylesheet" href="/assets/css/ask.css">
<link rel="canonical" href="{canon}">
<meta property="og:type" content="website">
<meta property="og:url" content="{canon}">
<meta property="og:title" content="{esc(p["title"])}">
<meta property="og:description" content="{esc(p["desc"])}">
<meta property="og:image" content="{SITE}/assets/img/og-card.png">
<meta property="og:locale" content="en_CA">
<meta property="og:site_name" content="Jonathan Wallace, Your Georgian Bay Specialist">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(p["title"])}">
<meta name="twitter:description" content="{esc(p["desc"])}">
<meta name="twitter:image" content="{SITE}/assets/img/og-card.png">
<script type="application/ld+json">
{ld}
</script>
</head>
<body>
{gtm_ns}
{header}
<main>
{main}
</main>
{footer}
<script src="/assets/js/main.js" defer></script>
</body>
</html>
"""
    path = os.path.join(ROOT, "communities", p["slug"] + ".html")
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(out)
    return path


if __name__ == "__main__":
    for p in PAGES:
        print("wrote", os.path.relpath(build(p), ROOT))
