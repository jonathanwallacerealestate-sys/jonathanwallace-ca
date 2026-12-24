#!/usr/bin/env python3
"""Writes netlify/eval-pages.js, the list of client pages shown on Jonathan's private /eval page."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
slugs = sorted(p.parent.name for p in (ROOT / "eval").glob("*/index.html"))
(ROOT / "netlify" / "eval-pages.js").write_text(
    "// Written by scripts/build_eval_pages.py on every deploy.\nexport const EVAL_PAGES = " + json.dumps(slugs, indent=2) + ";\n"
)
print(f"eval pages: {len(slugs)}")
