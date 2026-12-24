#!/usr/bin/env python3
"""Build the Answer-First written Straight Answers pages from content/ask-answers.json.

Template (one page per entry):
  1. Quick Answer card above the fold (about 40 to 60 words, names Jonathan Wallace,
     Faris Team Real Estate Brokerage and the town)
  2. Dated local stats strip with source line
  3. Question-matched call to action (seller: home evaluation; buyer: private home search)
  4. Up / sideways links (town hub, related /ask/ and blog pages)
  5. Full answer sections, Common questions (matches FAQPage JSON-LD), source line
  6. Four-card proof band with the static RateMyAgent footnote

Also keeps netlify.toml pretty-URL rules in step (idempotent). The /ask/ hub, sitemap.xml
and llms.txt are written by scripts/build_ask.py, which reads the same JSON.

Run: python3 scripts/build_ask_answers.py   (then python3 scripts/build_ask.py)
"""
import html
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://jonathanwallace.ca"
EVAL = "https://calendly.com/jonathan-faristeam/jonathan-wallace-in-home-evaluation-full-cma"
DATA = json.load(open(os.path.join(ROOT, "content/ask-answers.json"), encoding="utf-8"))
PAGES = DATA["pages"]
BY_SLUG = {p["slug"]: p for p in PAGES}


def esc(s):
    return html.escape(s, quote=True)


def read(path):
    return open(os.path.join(ROOT, path), encoding="utf-8").read()


def md(s):
    """Escape text, then turn [text](url) into links."""
    s = esc(s)
    return re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: f'<a href="{m.group(2)}">{m.group(1)}</a>', s)


def long_date(iso):
    import datetime
    d = datetime.date.fromisoformat(iso)
    return f"{d.strftime('%B')} {d.day}, {d.year}"


faq_src = read("faq.html")
GTM_HEAD = re.search(r"<!-- Google Tag Manager -->.*?<!-- End Google Tag Manager -->", faq_src, re.S).group(0)
GTM_BODY = re.search(r"<!-- Google Tag Manager \(noscript\) -->.*?<!-- End Google Tag Manager \(noscript\) -->", faq_src, re.S).group(0)


def absolutize(chunk):
    return re.sub(r'href="(?!https?:|mailto:|tel:|/|#)([^"]+)"', r'href="/\1"', chunk)


HEADER = absolutize(re.search(r'<header class="site-header">.*?</header>', faq_src, re.S).group(0))
FOOTER = absolutize(re.search(r'<footer class="footer">.*?</footer>', faq_src, re.S).group(0))

JONATHAN = {
    "@type": "Person",
    "@id": f"{SITE}/#jonathan",
    "name": "Jonathan Wallace",
    "jobTitle": "REALTOR®",
    "url": f"{SITE}/about.html",
    "worksFor": {"@type": "RealEstateAgent", "name": "Faris Team Real Estate, Brokerage", "url": "https://faristeam.ca/"},
}


def cta(p):
    c = p["cta"]
    if c["kind"] == "buyer":
        primary = '<a class="btn btn--primary btn--lg" href="/find-your-home.html" data-ga4="cta_private_search">Start a private home search</a>'
    else:
        primary = f'<a class="btn btn--primary btn--lg" href="{EVAL}" data-ga4="book_home_evaluation" target="_blank" rel="noopener">Book a home evaluation</a>'
    extra = ""
    if c["kind"] == "seller":
        extra = '\n      <p class="ask-cta__more">Want a number first? <a href="/seller-valuation/" data-ga4="cta_seller_valuation">Ask for a free valuation</a>.</p>'
    return f"""<div class="ask-cta">
        <p class="ask-cta__lead">{esc(c['lead'])}</p>
        <div class="ask-cta__row">{primary}<a class="btn btn--ghost btn--lg" href="sms:+17054332525" data-ga4="cta_text">Text 705-433-2525</a></div>{extra}
      </div>"""


def text_card(w, heading="h3"):
    return f"""<a class="ask-card ask-card--text" href="/ask/{w['slug']}" data-cat="{w['category']}" data-ga4="ask_card_{w['slug']}">
  <span class="ask-card__frame"><span class="ask-card__label">Written answer</span></span>
  <span class="ask-card__cat">{w['category']}</span>
  <{heading} class="ask-card__q">{esc(w['card'])}</{heading}>
</a>"""


def video_card(slug):
    v = next(x for x in VIDEOS if x["slug"] == slug)
    return f"""<a class="ask-card" href="/ask/{slug}" data-cat="{v['category']}" data-ga4="ask_card_{slug}">
  <span class="ask-card__frame"><img src="/assets/img/ask/{slug}.jpg?v=2" alt="Jonathan Wallace answering: {esc(v['question'])}" loading="lazy" width="720" height="1280"><span class="ask-card__play" aria-hidden="true"></span><span class="ask-card__time">{v['duration'] // 60}:{v['duration'] % 60:02d}</span></span>
  <span class="ask-card__cat">{v['category']}</span>
  <h3 class="ask-card__q">{esc(v['card'])}</h3>
</a>"""


_ask = json.load(open(os.path.join(ROOT, "content/ask-videos.json"), encoding="utf-8"))
VIDEOS = _ask["videos"]
VIDEO_SLUGS = {v["slug"] for v in VIDEOS}
# Written pages already in PR #414 / build_ask.py WRITTEN.
EXISTING_WRITTEN = {
    "selling-waterfront-cottage-tiny-township": ("Selling", "Selling a Tiny Township waterfront cottage"),
    "how-long-homes-take-to-sell-penetanguishene": ("Market", "How long homes take to sell in Penetang"),
    "midland-vs-penetanguishene-real-estate": ("Living here", "Midland or Penetanguishene?"),
    "downsizing-north-simcoe-tay-township": ("Selling", "Downsizing in Tay and North Simcoe"),
    "buying-selling-springwater-orillia": ("Buying", "Buying or selling in Springwater or Orillia"),
}


def more_card(slug):
    if slug in BY_SLUG:
        return text_card(BY_SLUG[slug])
    if slug in VIDEO_SLUGS:
        return video_card(slug)
    cat, card = EXISTING_WRITTEN[slug]
    return text_card({"slug": slug, "category": cat, "card": card})


def build(p):
    url = f"{SITE}/ask/{p['slug']}"
    date = DATA["date"]
    schema = {
        "@context": "https://schema.org",
        "@graph": [
            JONATHAN,
            {
                "@type": "FAQPage",
                "@id": url + "#faq",
                "mainEntity": [
                    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a, "author": {"@id": f"{SITE}/#jonathan"}}}
                    for q, a in [(p["question"], p["quick"])] + p["faq"]
                ],
            },
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
                    {"@type": "ListItem", "position": 2, "name": "Straight Answers", "item": SITE + "/ask/"},
                    {"@type": "ListItem", "position": 3, "name": p["question"], "item": url},
                ],
            },
        ],
    }
    stats = "\n".join(
        f'          <div class="ask-stat"><div class="ask-stat__num">{esc(n)}</div><div class="ask-stat__label">{esc(l)}</div></div>'
        for n, l in p["stats"]
    )
    sections = "\n".join(
        f"      <h2>{esc(s['h'])}</h2>\n" + "\n".join(f"      <p>{md(t)}</p>" for t in s["p"]) for s in p["sections"]
    )
    faq = "\n".join(f"      <h3>{esc(q)}</h3>\n      <p>{esc(a)}</p>" for q, a in p["faq"])
    hub_href, hub_label = p["hub"]
    links = [f'<a href="{hub_href}">{esc(hub_label)}</a>'] + [f'<a href="{h}">{esc(l)}</a>' for h, l in p["related_links"]]
    links.append('<a href="/seller-valuation/">Free home valuation</a>' if p["cta"]["kind"] == "seller" else '<a href="/find-your-home.html">Private home search</a>')
    more = "\n".join(more_card(s) for s in p["more"])
    title = p["title"]
    desc = p["description"]
    assert len(title) <= 65, (p["slug"], len(title))
    assert len(desc) <= 165, (p["slug"], len(desc))
    n = len(p["quick"].split())
    assert 40 <= n <= 60, (p["slug"], n)
    for need in ("Jonathan Wallace", "Faris Team Real Estate Brokerage", p["town"]):
        assert need in p["quick"], (p["slug"], need)
    page = f"""<!DOCTYPE html>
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
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="stylesheet" href="/assets/css/styles.css">
<link rel="stylesheet" href="/assets/css/ask.css">
<link rel="canonical" href="{url}">
<meta property="og:type" content="article">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:image" content="{SITE}/assets/img/og-card.png">
<meta property="og:locale" content="en_CA">
<meta property="og:site_name" content="Jonathan Wallace, Your Georgian Bay Specialist">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
{json.dumps(schema, indent=2, ensure_ascii=False)}
</script>
</head>
<body class="ask-page">
{GTM_BODY}
{HEADER}

<main class="ask-q ask-q--text ask-q--answer">
  <div class="wrap">
    <nav class="ask-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/ask/">Straight Answers</a><span>/</span>{p['category']}</nav>
    <div class="ask-q__body">
      <p class="eyebrow">Straight Answers · {p['category']} · {esc(p['town'])}</p>
      <h1>{esc(p['question'])}</h1>
      <p class="ask-byline">Jonathan Wallace, REALTOR® · Written answer · <time datetime="{date}">{long_date(date)}</time></p>
      <div class="ask-quick" data-quick-answer>
        <p class="ask-quick__label">Quick answer</p>
        <p>{esc(p['quick'])}</p>
      </div>
      <div class="ask-stats" aria-label="Local numbers">
        <div class="ask-stats__grid">
{stats}
        </div>
        <p class="ask-stats__note">{esc(p['stats_note'])} Source: board data, <a href="{p['stats_link'][0]}">{esc(p['stats_link'][1])}</a>.</p>
      </div>
      {cta(p)}
      <p class="ask-related-read">{' · '.join(links)}</p>
    </div>

    <section class="ask-transcript">
      <h2>The full answer</h2>
{sections}
      <h2>Common questions</h2>
{faq}
      <p class="ask-cite">Source: Jonathan Wallace, REALTOR®, {esc(p['sources'])} Dated {long_date(date)}.</p>
    </section>

    <aside class="post-proof ask-proof" aria-label="About Jonathan Wallace">
      <div class="post-proof__grid">
        <div><div class="post-proof__num" data-stat="volume">$350M+</div><div class="post-proof__label">In career sales volume, as of November 2026</div></div>
        <div><div class="post-proof__num" data-stat="families">500+</div><div class="post-proof__label">Families served</div></div>
        <div><div class="post-proof__num">2025</div><div class="post-proof__label">Midland Readers' Choice Award, Best Realtor</div></div>
        <div><div class="post-proof__num">#1</div><div class="post-proof__label">Number one rated agent for Midland and Penetanguishene on RateMyAgent*</div></div>
      </div>
      <p class="jw-fn">*Based on RateMyAgent's Midland agent ranking, through November 7, 2026. Rankings update regularly.</p>
    </aside>
  </div>
</main>

<section class="section section--sand">
  <div class="wrap">
    <div class="ask-more__head"><h2>More straight answers</h2><a class="ask-all" href="/ask/">See every question</a></div>
    <div class="ask-grid ask-grid--three">
{more}
    </div>
  </div>
</section>

{FOOTER}
<script src="/assets/js/main.js"></script>
</body>
</html>
"""
    with open(os.path.join(ROOT, "ask", p["slug"] + ".html"), "w", encoding="utf-8") as fh:
        fh.write(page)


def netlify():
    path = os.path.join(ROOT, "netlify.toml")
    text = read("netlify.toml")
    add = ""
    for p in PAGES:
        if f'from = "/ask/{p["slug"]}"' in text:
            continue
        s = p["slug"]
        add += f"""
[[redirects]]
  from = "/ask/{s}"
  to = "/ask/{s}.html"
  status = 200

[[redirects]]
  from = "/ask/{s}.html"
  to = "/ask/{s}"
  status = 301
  force = true
"""
    if add:
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(text.rstrip("\n") + "\n" + add)


for p in PAGES:
    for s in p["more"]:
        if s not in BY_SLUG and s not in VIDEO_SLUGS and s not in EXISTING_WRITTEN:
            sys.exit(f"unknown related slug {s} in {p['slug']}")
    build(p)
netlify()
print(f"Built {len(PAGES)} Answer-First pages.")
