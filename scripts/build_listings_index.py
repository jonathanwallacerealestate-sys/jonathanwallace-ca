#!/usr/bin/env python3
"""Build the grouped listing cards on /listings/ (listings/index.html).

Sources:
  assets/data/own-listings.json         Jonathan's own listings (hand-written entries)
  assets/data/faris-team-listings.json  Faris Team listings from REALTOR.ca (daily sync)

Every card is placed in a town group and, for Tiny, Tay and the nearby towns, a
neighbourhood group. Where the listing says it:
  1. the entry's own "neighbourhood" field (own listings and the Faris file both have it);
  2. else the bracket in "town", for example "Tiny (Wyevale)";
  3. else the community in the REALTOR.ca url, for example ...-tiny-rural-tiny is Rural Tiny.
If none of those say, a Tiny or Tay card goes under "Elsewhere in Tiny" (or Tay). Never guess.

The script rewrites the region between the LISTING GROUPS markers and the ItemList
JSON-LD in listings/index.html, so the page reads in full with no JavaScript.
assets/js/listings-filter.js only adds the filter buttons.

Runs in the Netlify build before check_site.py. Run locally:
  python3 scripts/build_listings_index.py          write the page
  python3 scripts/build_listings_index.py --check  exit 1 if the page is out of date
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(ROOT, "listings", "index.html")
START = "<!-- LISTING GROUPS (built by scripts/build_listings_index.py from assets/data/own-listings.json and faris-team-listings.json; do not edit by hand) -->"
END = "<!-- /LISTING GROUPS -->"
SITE = "https://jonathanwallace.ca"

# Top-level groups, in page order: (id, heading, has neighbourhood sub-groups)
TOWNS = [
    ("midland", "Midland", False),
    ("penetanguishene", "Penetanguishene", False),
    ("tiny", "Tiny", True),
    ("tay", "Tay", True),
    ("wasaga-beach", "Wasaga Beach", False),
]
NEARBY = ("nearby", "Nearby areas")
TOWN_IDS = {t[1].lower(): t[0] for t in TOWNS}
EYEBROW_TOWN = {"Tiny": "Tiny Township", "Tay": "Tay Township"}


def e(s):
    return html.escape(str(s if s is not None else ""), quote=True)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def load(name):
    with open(os.path.join(ROOT, "assets", "data", name), encoding="utf-8") as fh:
        return json.load(fh)


def split_town(raw):
    m = re.match(r"^\s*([^()]+?)\s*(?:\(([^)]*)\))?\s*$", raw or "")
    return (m.group(1), (m.group(2) or "").strip()) if m else (raw or "", "")


def url_community(item, base):
    """Community from a REALTOR.ca url slug that ends -<town>-<community>."""
    tail = (item.get("url") or "").rstrip("/").split("/")[-1]
    t = slug(base)
    if tail.endswith("-" + t + "-rural-" + t):
        return "Rural " + base
    return ""


def place_of(item):
    """(base town, neighbourhood) for one entry."""
    base, bracket = split_town(item.get("town", ""))
    if "neighbourhood" in item:
        hood = (item.get("neighbourhood") or "").strip()
    else:
        hood = bracket or url_community(item, base)
    return base, hood


def group_of(base, hood):
    """(top id, top heading, sub id, sub heading) for a base town and neighbourhood."""
    top = TOWN_IDS.get(base.lower())
    if top:
        heading = [t[1] for t in TOWNS if t[0] == top][0]
        if [t for t in TOWNS if t[0] == top][0][2]:
            if hood:
                return top, heading, slug(hood), hood
            return top, heading, top + "-other", "Elsewhere in " + heading
        return top, heading, "", ""
    return NEARBY[0], NEARBY[1], slug(base), base


def card_label(base, hood):
    if not hood:
        return base
    if hood.lower().startswith("rural"):
        return hood
    return hood + ", " + EYEBROW_TOWN.get(base, base)


def money(n):
    try:
        return "${:,}".format(int(float(n)))
    except (TypeError, ValueError):
        return str(n or "")


def faris_summary(item, where):
    if item.get("beds") and item.get("baths"):
        return "%s bedrooms, %s bathrooms in %s. See the full listing on REALTOR.ca." % (item["beds"], item["baths"], where)
    return "%s in %s. See the full listing on REALTOR.ca." % (item.get("type") or "Listing", where)


def own_card(o, top, sub):
    return (
        '<a class="listing-card" href="/listings/%s" data-source="own">\n'
        '  <img src="%s" alt="%s" width="%d" height="%d" loading="lazy" decoding="async">\n'
        '  <div class="listing-card__body">\n'
        '    <p class="eyebrow">%s</p>\n'
        '    <h2>%s</h2>\n'
        '    <p class="listing-card__place">%s</p>\n'
        '    <p class="listing-card__price">%s</p>\n'
        '    <p class="listing-card__meta">%s</p>\n'
        '    <p>%s</p>\n'
        '    <span class="btn btn--primary">View this home</span>\n'
        '  </div>\n</a>'
    ) % (e(o["slug"]), e(o["image"]), e(o["alt"]), o["width"], o["height"], e(o["eyebrow"]), e(o["name"]),
         e(o["place"]), e(o["price"]), e(o["meta"]), e(o["summary"]))


def faris_card(item, base, hood):
    meta = " · ".join(x for x in (
        (item["beds"] + " bd") if item.get("beds") else "",
        (item["baths"] + " ba") if item.get("baths") else "") if x)
    where = hood if hood and not hood.lower().startswith("rural") else base
    place = where + ", Ontario"
    img = ""
    if item.get("imageUrl"):
        img = ('  <img src="%s" alt="%s" width="1600" height="1067" loading="lazy" decoding="async" '
               'onerror="this.removeAttribute(\'src\'); this.alt=\'Photo unavailable\';">\n') % (
            e(item["imageUrl"]), e("Photo of " + (item.get("address") or "listing")))
    return (
        '<a class="listing-card" href="%s" target="_blank" rel="noopener noreferrer" data-source="faris" data-mls="%s">\n'
        '%s'
        '  <div class="listing-card__body">\n'
        '    <p class="eyebrow">%s</p>\n'
        '    <h2>%s</h2>\n'
        '    <p class="listing-card__place">%s</p>\n'
        '    <p class="listing-card__price">%s</p>\n'
        '%s'
        '    <p>%s</p>\n'
        '    <span class="btn btn--primary">View this home</span>\n'
        '  </div>\n</a>'
    ) % (e(item["url"]), e(item.get("mls", "")), img, e(card_label(base, hood)), e(item["address"]), e(place),
         e(money(item["price"])), ('    <p class="listing-card__meta">%s</p>\n' % e(meta)) if meta else "",
         e(faris_summary(item, where)))


def collect():
    """Return ordered groups: [{id, heading, subs: [{id, heading, cards, count}], cards}]"""
    entries = []
    for o in load("own-listings.json")["listings"]:
        base, hood = place_of(o)
        entries.append((group_of(base, hood), own_card(o, None, None), o))
    for f in load("faris-team-listings.json")["listings"]:
        base, hood = place_of(f)
        entries.append((group_of(base, hood), faris_card(f, base, hood), f))
    order = [t[0] for t in TOWNS] + [NEARBY[0]]
    groups = {}
    for (top, th, sub, sh), card, item in entries:
        g = groups.setdefault(top, {"id": top, "heading": th, "subs": {}, "cards": []})
        if sub:
            s = g["subs"].setdefault(sub, {"id": sub, "heading": sh, "cards": []})
            s["cards"].append(card)
        else:
            g["cards"].append(card)
    out = []
    for top in order:
        g = groups.get(top)
        if not g:
            continue
        subs = list(g["subs"].values())
        if top == NEARBY[0]:
            subs.sort(key=lambda s: (-len(s["cards"]), s["heading"]))
        else:
            def rank(s):
                h = s["heading"]
                return (2 if s["id"].endswith("-other") else 1 if h.lower().startswith("rural") else 0, h)
            subs.sort(key=rank)
        g["subs"] = subs
        g["count"] = len(g["cards"]) + sum(len(s["cards"]) for s in subs)
        out.append(g)
    return out


def grid(cards, indent):
    pad = " " * indent
    body = "\n".join(c for c in cards)
    return pad + '<div class="listing-grid">\n' + body + "\n" + pad + "</div>"


def render(groups):
    total = sum(g["count"] for g in groups)
    jump = ['<nav class="listing-jump" aria-label="Jump to a town or neighbourhood"><ul>']
    for g in groups:
        jump.append('<li><a href="#%s">%s <span>%d</span></a></li>' % (g["id"], e(g["heading"]), g["count"]))
        for s in g["subs"]:
            jump.append('<li class="listing-jump__sub"><a href="#%s">%s <span>%d</span></a></li>' % (s["id"], e(s["heading"]), len(s["cards"])))
    jump.append("</ul></nav>")
    parts = ['<div class="listing-filters-slot" data-listing-filters data-total="%d"></div>' % total, "\n".join(jump),
             '<p class="listing-note" data-listing-status role="status" aria-live="polite"></p>']
    for g in groups:
        p = ['<section class="listing-group" id="%s" data-group="%s" aria-labelledby="%s-h">' % (g["id"], g["id"], g["id"]),
             '  <h2 id="%s-h">%s <span class="listing-group__count">%d</span></h2>' % (g["id"], e(g["heading"]), g["count"])]
        if g["cards"]:
            p.append(grid(g["cards"], 2))
        for s in g["subs"]:
            p.append('  <div class="listing-subgroup" id="%s" data-group="%s" data-sub="%s" aria-labelledby="%s-h">' % (s["id"], g["id"], s["id"], s["id"]))
            p.append('    <h3 id="%s-h">%s <span class="listing-group__count">%d</span></h3>' % (s["id"], e(s["heading"]), len(s["cards"])))
            p.append(grid(s["cards"], 4))
            p.append("  </div>")
        p.append("</section>")
        parts.append("\n".join(p))
    parts.append('<p class="listing-courtesy">Listed by Faris Team Real Estate Brokerage</p>')
    return "\n".join(parts)


def itemlist():
    items = []
    for i, o in enumerate(load("own-listings.json")["listings"], 1):
        items.append('      {\n        "@type": "ListItem",\n        "position": %d,\n        "url": "%s/listings/%s",\n        "name": %s\n      }' % (
            i, SITE, o["slug"], json.dumps(o["name"], ensure_ascii=False)))
    return ",\n".join(items)


def build():
    with open(PAGE, encoding="utf-8") as fh:
        page = fh.read()
    s, t = page.find(START), page.find(END)
    if s < 0 or t < 0:
        sys.exit("build_listings_index: LISTING GROUPS markers missing in listings/index.html")
    page = page[:s + len(START)] + "\n" + render(collect()) + "\n" + page[t:]
    page, n = re.subn(r'("itemListElement": \[\n)(.*?)(\n    \]\n)', lambda m: m.group(1) + itemlist() + m.group(3), page, count=1, flags=re.S)
    if n != 1:
        sys.exit("build_listings_index: ItemList JSON-LD not found")
    return page


def main():
    new = build()
    with open(PAGE, encoding="utf-8") as fh:
        old = fh.read()
    if "--check" in sys.argv:
        if new != old:
            print("listings/index.html is out of date. Run: python3 scripts/build_listings_index.py")
            return 1
        print("build_listings_index: OK")
        return 0
    if new != old:
        with open(PAGE, "w", encoding="utf-8") as fh:
            fh.write(new)
        print("build_listings_index: listings/index.html updated")
    else:
        print("build_listings_index: no change")
    return 0


if __name__ == "__main__":
    sys.exit(main())
