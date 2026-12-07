#!/usr/bin/env python3
"""Rewrite the town-week boxes from data/town-market.json.

Weekly update: edit that file (only numbers you actually have), then run
  python3 scripts/render_town_week.py
The boxes sit between <!-- TOWN WEEK:id --> and <!-- /TOWN WEEK -->.
A month of data is labelled with that month. Set cadence to "week" and the
heading becomes "This week in [town]". Median is omitted unless the file
includes a stat with that label. Do not invent a figure to fill a gap.
"""
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data", "town-market.json")
PAGES = {
    "midland": "communities/midland.html",
    "penetanguishene": "communities/penetanguishene.html",
    "tiny": "communities/tiny-township.html",
    "tay": "communities/tay-township.html",
    "wasaga": "communities/wasaga-beach.html",
}


def box(town_id, town):
    name = town["name"]
    period = town["period"]
    if town.get("cadence") == "week":
        title = "This week in " + name
    else:
        title = period + " in " + name
    stats = "\n".join(
        '      <li><span class="town-week__val">{value}</span>'
        '<span class="town-week__lab">{label}</span></li>'.format(**stat)
        for stat in town["stats"]
    )
    return (
        "<!-- TOWN WEEK:{tid} -->\n"
        '<section class="town-week" aria-labelledby="town-week-{tid}">\n'
        '  <div class="wrap">\n'
        '    <h2 id="town-week-{tid}">{title}</h2>\n'
        '    <p class="town-week__asof">As of {asof}</p>\n'
        '    <ul class="town-week__grid">\n'
        "{stats}\n"
        "    </ul>\n"
        '    <p class="town-week__more"><a href="/market-update-latest">Read this week\'s market update →</a></p>\n'
        "  </div>\n"
        "</section>\n"
        "<!-- /TOWN WEEK -->"
    ).format(tid=town_id, title=title, asof=town["asOf"], stats=stats)


def data_note(town):
    parts = ["Market figures are monthly board data for the period shown."]
    coverage = (town.get("coverage") or "").strip()
    if coverage:
        if not coverage.endswith("."):
            coverage += "."
        parts.append(coverage)
    parts.append("They are averages, not medians.")
    source = town["source"].strip().rstrip(".")
    parts.append("Source: " + source + ".")
    return " ".join(parts)


def main():
    data = json.load(open(DATA, encoding="utf-8"))
    missing = []
    for town_id, rel in PAGES.items():
        path = os.path.join(ROOT, rel)
        text = open(path, encoding="utf-8").read()
        pattern = re.compile(
            r"<!-- TOWN WEEK:{tid} -->.*?<!-- /TOWN WEEK -->".format(tid=re.escape(town_id)),
            re.S,
        )
        town = data["towns"][town_id]
        html = box(town_id, town)
        if not pattern.search(text):
            missing.append(rel)
            continue
        new = pattern.sub(html, text, count=1)
        note_pattern = re.compile(
            r"<!-- TOWN DATA NOTE -->.*?<!-- /TOWN DATA NOTE -->",
            re.S,
        )
        note_html = (
            "<!-- TOWN DATA NOTE -->\n"
            "    <p>" + data_note(town) + "</p>\n"
            "    <!-- /TOWN DATA NOTE -->"
        )
        if note_pattern.search(new):
            new = note_pattern.sub(note_html, new, count=1)
        if new != text:
            open(path, "w", encoding="utf-8").write(new)
            print("updated", rel)
        else:
            print("unchanged", rel)
    if missing:
        print("missing markers:", ", ".join(missing), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
