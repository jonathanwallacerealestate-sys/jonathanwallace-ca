#!/usr/bin/env python3
"""Keep the homepage "Market updates and guides" cards in step with blog.html.

The homepage shows two cards:
  Slot 1: the newest market update  = the card inside blog.html's LATEST MARKET UPDATE markers.
  Slot 2: the newest published piece = the first card after the /LATEST MARKET UPDATE marker.

Both are copied from blog.html into index.html between the HOME SLOTS markers, so the
homepage can never fall behind the blog again. Runs in the Netlify build before
check_site.py, and can be run locally:  python3 scripts/sync_home_slots.py
Exits 0 when the homepage already matches or was updated; 1 if a marker is missing.
"""
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARD = re.compile(r"<a class='listing' href='[^']+'.*?</a>", re.S)
START = "<!-- HOME SLOTS (auto-synced from blog.html by scripts/sync_home_slots.py; do not edit by hand) -->"
END = "<!-- /HOME SLOTS -->"


def read(name):
    with open(os.path.join(ROOT, name), encoding="utf-8") as fh:
        return fh.read()


def home_slots():
    """Return the two homepage cards, built from blog.html."""
    blog = read("blog.html")
    latest = re.search(r"<!-- LATEST MARKET UPDATE.*?-->(.*?)<!-- /LATEST MARKET UPDATE -->", blog, re.S)
    if not latest:
        sys.exit("sync_home_slots: blog.html has no LATEST MARKET UPDATE markers")
    slot1 = CARD.search(latest.group(1))
    slot2 = CARD.search(blog, latest.end())
    if not slot1 or not slot2:
        sys.exit("sync_home_slots: could not find both cards in blog.html")
    return [slot1.group(0), slot2.group(0)]


def to_home(card):
    """Blog card markup -> homepage card markup (slightly larger type on the homepage)."""
    card = card.replace("font-size:1.05rem", "font-size:1.15rem").replace("font-size:.9rem", "font-size:.92rem")
    lines = [ln.strip() for ln in card.splitlines() if ln.strip()]
    return "\n".join("          " + ("  " if 0 < i < len(lines) - 1 else "") + ln for i, ln in enumerate(lines))


def build_block():
    s1, s2 = (to_home(c) for c in home_slots())
    return (
        f"{START}\n"
        f"          <!-- SLOT 1: NEWEST MARKET UPDATE -->\n{s1}\n"
        f"          <!-- SLOT 2: NEWEST PUBLISHED PIECE -->\n{s2}\n"
        f"          {END}"
    )


def sync_weekly():
    """/weekly.html "This week" card = the same newest market update."""
    card = home_slots()[0]
    slug = re.search(r"href='/?([^']+?)(?:\.html)?'", card).group(1)
    img = re.search(r'<img src="([^"]+)"', card).group(1).lstrip("/")
    eyebrow = re.search(r'<div class="eyebrow"[^>]*>(.*?)</div>', card, re.S).group(1)
    week = eyebrow.split("&middot;")[-1].strip()
    title = re.search(r"<h3[^>]*>(.*?)</h3>", card, re.S).group(1)
    blurb = re.search(r"<p[^>]*>(.*?)</p>", card, re.S).group(1)
    weekly = read("weekly.html")
    pattern = re.compile(r"(<!-- WEEKLY SLOT.*?-->\n).*?(    <!-- /WEEKLY SLOT -->)", re.S)
    if not pattern.search(weekly):
        print("sync_home_slots: weekly.html has no WEEKLY SLOT markers")
        return 1
    block = (
        f'    <h2 class="mb-0">{week}</h2>\n'
        '    <div style="margin-top:26px;">\n'
        f'      <a class="listing" href="/{slug}.html" style="text-decoration:none;color:inherit;display:block;text-align:left;">\n'
        f'        <div class="listing__img"><img src="{img}" alt="" width="1280" height="720" decoding="async"></div>\n'
        '        <div class="listing__body">\n'
        '          <div class="eyebrow" style="margin-bottom:8px;">Market update</div>\n'
        f'          <h3 style="font-size:1.4rem;line-height:1.3;margin:0 0 10px;">{title}</h3>\n'
        f'          <p style="margin:0;color:var(--muted);">{blurb}</p>\n'
        '        </div>\n      </a>\n    </div>\n'
    )
    updated = pattern.sub(lambda m: m.group(1) + block + m.group(2), weekly)
    updated = re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*', lambda m: m.group(1) + "https://jonathanwallace.ca/" + img, updated)
    if updated != weekly:
        with open(os.path.join(ROOT, "weekly.html"), "w", encoding="utf-8") as fh:
            fh.write(updated)
        print("sync_home_slots: weekly.html updated")
    return 0


def main():
    if sync_weekly():
        return 1
    index = read("index.html")
    pattern = re.compile(re.escape(START) + r".*?" + re.escape(END), re.S)
    if not pattern.search(index):
        print("sync_home_slots: index.html has no HOME SLOTS markers")
        return 1
    updated = pattern.sub(lambda _: build_block(), index)
    if updated == index:
        print("sync_home_slots: homepage already matches blog.html")
        return 0
    with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as fh:
        fh.write(updated)
    print("sync_home_slots: homepage cards updated from blog.html")
    return 0


if __name__ == "__main__":
    sys.exit(main())
