#!/usr/bin/env python3
"""Last step of the Netlify build. Runs after check_site.py, on the build copy only,
so source files stay simple and every new page gets this automatically.

1. Links: every internal <a href> goes straight to its canonical URL. Before this,
   nav links went through a 301 on nearly every click.
2. Photos: adds srcset through Netlify Image CDN, so a phone downloads a phone-sized
   WebP. src keeps the original, so galleries and the error fallback still work.
3. Form labels: connects unlabelled inputs to their label for screen readers and taps.

4. Skip link for keyboard visitors, and sitemap lastmod from each page's dateModified.

Private pages (eval, seller-update and so on) are left exactly as they are.
Do not run this before committing: it rewrites pages in place. To test it, use --check,
which reports counts and writes nothing.
"""
import glob
import html
import os
import re
import sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://jonathanwallace.ca"
SKIP = ("assets/", "ai-30-days/", "eval/", "seller-update/", "seller-valuation/", "jacqui-oauth/",
        "elections-2026/", "social/", "netlify/", "node_modules/", "listings/_template")
WIDTHS = (400, 640, 960, 1280)
MIN_BYTES = 40_000
# Pages whose first card photo is the largest thing on the first screen.
FIRST_PHOTO = {"blog.html", "listings/index.html"}


def read(path):
    with open(os.path.join(ROOT, path), encoding="utf-8") as fh:
        return fh.read()


def bare(path):
    return path.rstrip("/") or "/"


def link_map(pages):
    """Every known internal path -> canonical path."""
    out = {}
    toml = re.sub(r"(?m)^\s*#.*$", "", read("netlify.toml"))
    for block in re.split(r"(?m)^\[\[redirects\]\]", toml)[1:]:
        block = re.split(r"(?m)^\[", block)[0]
        val = dict(re.findall(r'(?m)^\s*(from|to|status)\s*=\s*"?([^"\n]+)"?', block))
        src, to = val.get("from", ""), val.get("to", "")
        if val.get("status", "301").strip() == "301" and "*" not in src and ":" not in src and to.startswith("/") and "#" not in to and "?" not in to:
            out.setdefault(src, to)
    for p in pages:
        m = re.search(r'<link rel=["\']canonical["\'] href=["\']https://jonathanwallace\.ca([^"\']*)["\']', read(p))
        if not m:
            continue
        canon = m.group(1) or "/"
        file_path = "/" + p
        no_ext = file_path[:-5]
        # Only trust a canonical that is this page under another spelling.
        if bare(canon) not in (file_path, no_ext, bare(re.sub(r"index\.html$", "", file_path))):
            continue
        for alias in {file_path, no_ext, no_ext + "/"}:
            if alias != canon and not alias.endswith("/index") and not alias.endswith("/index/"):
                out.setdefault(alias, canon)
    for k in list(out):
        seen, v = {k}, out[k]
        while v in out and v not in seen:
            seen.add(v)
            v = out[v]
        if v in seen:  # loop: leave this link alone
            del out[k]
        else:
            out[k] = v
    return out


A_HREF = re.compile(r'(<a\b[^>]*?\bhref=)(["\'])(.*?)\2', re.S | re.I)
IMG = re.compile(r"<img\b[^>]*>", re.S | re.I)


def fix_links(page, text, lmap):
    n = 0

    def sub(m):
        nonlocal n
        href = m.group(3)
        cut = re.search(r"[?#]", href)
        path, tail = (href[:cut.start()], href[cut.start():]) if cut else (href, "")
        key = path[len(SITE):] if path.startswith(SITE + "/") else path
        if not key.startswith("/"):
            if "/" in page or not re.fullmatch(r"[a-z0-9-]+\.html", key):
                return m.group(0)
            key = "/" + key
        to = lmap.get(key, key)
        if to == path:
            return m.group(0)
        n += 1
        return m.group(1) + m.group(2) + to + tail + m.group(2)

    return A_HREF.sub(sub, text), n


def attr(tag, name):
    m = re.search(r'\s%s=(["\'])(.*?)\1' % name, tag, re.S)
    return html.unescape(m.group(2)) if m else None


def fix_images(page, text):
    n = 0

    def sub(m):
        nonlocal n
        tag = m.group(0)
        src = attr(tag, "src")
        if not src or "srcset=" in tag or not re.search(r"\.(jpe?g|png)(\?|$)", src, re.I):
            return tag
        if src.startswith("https://cdn.realtor.ca/"):
            url = src
        else:
            if src.startswith("assets/img/") and "/" not in page:
                url = "/" + src
            elif src.startswith("/assets/img/"):
                url = src
            else:
                return tag
            local = os.path.join(ROOT, url.split("?")[0].lstrip("/"))
            if not os.path.exists(local) or os.path.getsize(local) < MIN_BYTES:
                return tag
        width = attr(tag, "width")
        top = int(width) if width and width.isdigit() and int(width) > 640 else 1280
        sizes = "(max-width:720px) 100vw, 640px"
        if attr(tag, "loading") == "lazy":
            sizes = "auto, " + sizes
        enc = quote(url, safe="/")
        srcset = ", ".join("/.netlify/images?url=%s&amp;w=%d&amp;q=72 %dw" % (enc, w, w) for w in WIDTHS if w <= max(top, 640))
        drop = "if(this.srcset){this.removeAttribute(&#39;srcset&#39;);this.removeAttribute(&#39;sizes&#39;);return;}"
        old = re.search(r'\sonerror="([^"]*)"', tag)
        if old:
            tag = tag.replace(old.group(0), ' onerror="%s%s"' % (drop, old.group(1)))
            extra = ""
        else:
            extra = ' onerror="%s"' % drop
        n += 1
        return tag[:4] + ' srcset="%s" sizes="%s"%s' % (srcset, sizes, extra) + tag[4:]

    return IMG.sub(sub, text), n


def first_photo_eager(text):
    at = re.search(r"class=[\"'](?:listing__img|listing-card)[\"']", text)
    if not at:
        return text
    head, body = text[:at.start()], text[at.start():]
    return head + body.replace('loading="lazy"', 'loading="eager" fetchpriority="high"', 1)


LABEL = re.compile(r"<label>((?:(?!</?label|<input|<select|<textarea).)*)</label>(\s*)<(input|select|textarea)\b([^>]*)>", re.S | re.I)
EMAIL = re.compile(r'<input\b(?=[^>]*type=["\']email["\'])[^>]*>', re.I)


def fix_labels(text, start):
    n = start

    def lab(m):
        nonlocal n
        if re.search(r"\sid=", m.group(4)):
            return m.group(0)
        n += 1
        fid = "jwf-%d" % n
        return '<label for="%s">%s</label>%s<%s id="%s"%s>' % (fid, m.group(1), m.group(2), m.group(3), fid, m.group(4))

    def mail(m):
        nonlocal n
        tag = m.group(0)
        if re.search(r"\s(id|aria-label|aria-labelledby)=", tag):
            return tag
        n += 1
        return tag[:6] + ' aria-label="Email address"' + tag[6:]

    return EMAIL.sub(mail, LABEL.sub(lab, text)), n - start


def skip_link(text):
    if 'class="skip-link"' in text or "</header>" not in text:
        return text
    text = re.sub(r"(<body\b[^>]*>)", r'\1<a class="skip-link" href="#content">Skip to content</a>', text, count=1)
    return text.replace("</header>", '</header><span id="content" tabindex="-1"></span>', 1)


def sitemap_dates(pages, lmap):
    """Sitemap lastmod = the newest dateModified in the page's own schema, never moved backwards."""
    dates = {}
    for p in pages:
        found = re.findall(r'"dateModified"\s*:\s*"(\d{4}-\d{2}-\d{2})', read(p))
        if found:
            own = "/" + p
            dates[lmap.get(own, own)] = max(found)
    xml = read("sitemap.xml")

    def sub(m):
        path = m.group(2)[len(SITE):]
        return m.group(1) + m.group(2) + m.group(3) + max(m.group(4), dates.get(lmap.get(path, path), "")) + m.group(5)

    return re.sub(r"(<loc>)([^<]+)(</loc>\s*<lastmod>)(\d{4}-\d{2}-\d{2})(</lastmod>)", sub, xml)


def main():
    check = "--check" in sys.argv
    pages = sorted(p for p in glob.glob("**/*.html", root_dir=ROOT, recursive=True) if not p.startswith(SKIP))
    lmap = link_map(pages)
    totals = [0, 0, 0]
    for p in pages:
        src = read(p)
        # Leave scripts and comments untouched; only visible markup is rewritten.
        parts = re.split(r"(<script\b.*?</script>|<!--.*?-->)", src, flags=re.S | re.I)
        counts = [0, 0, 0]
        for i in range(0, len(parts), 2):
            parts[i], a = fix_links(p, parts[i], lmap)
            parts[i], b = fix_images(p, parts[i])
            parts[i], c = fix_labels(parts[i], counts[2])
            counts = [counts[0] + a, counts[1] + b, counts[2] + c]
        out = "".join(parts)
        out = skip_link(out)
        if p in FIRST_PHOTO:
            out = first_photo_eager(out)
        totals = [x + y for x, y in zip(totals, counts)]
        if out != src and not check:
            with open(os.path.join(ROOT, p), "w", encoding="utf-8") as fh:
                fh.write(out)
    xml = sitemap_dates(pages, lmap)
    if not check:
        with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as fh:
            fh.write(xml)
    print("finalize_build: %d pages, %d links, %d photos, %d form fields%s" % (len(pages), *totals, " (check only)" if check else ""))


if __name__ == "__main__":
    main()
