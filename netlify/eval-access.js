// Shared rules for the private client pages under /eval/.
//
// Every page gets its own link key and its own short code. Both are derived from the
// EVAL_SECRET environment variable in Netlify, so nothing secret is stored in this repo
// and a new page is protected as soon as it is published. Changing EVAL_SECRET replaces
// every link and code at once.

const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const SITE = "https://jonathanwallace.ca";
const COOKIE_DAYS = 180;

export const PAGE_COOKIE = "jw_eval";
export const OWNER_COOKIE = "jw_eval_owner";

async function hmac(secret, text) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(text)));
}

function base64url(bytes) {
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export async function linkKey(secret, slug) {
  return base64url((await hmac(secret, "link:" + slug)).slice(0, 16));
}

export async function ownerKey(secret) {
  return base64url((await hmac(secret, "owner")).slice(0, 24));
}

export async function shortCode(secret, slug) {
  const bytes = await hmac(secret, "code:" + slug);
  let n = 0n;
  for (const b of bytes) n = n * 256n + BigInt(b);
  let out = "";
  for (let i = 0; i < 6; i++) {
    out += CODE_ALPHABET[Number(n % 31n)];
    n /= 31n;
  }
  return out;
}

export function tidyCode(text) {
  return String(text || "").toUpperCase().replace(/[^0-9A-Z]/g, "");
}

export function sameText(a, b) {
  a = String(a || "");
  b = String(b || "");
  if (!a || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Netlify serves the same file for /eval/x, /EVAL/x, //eval/x and /%65val/x, so the path is
// reduced to one form before it is checked. Returns null when it is not under /eval.
export function evalPath(pathname) {
  let path = pathname;
  for (let i = 0; i < 3; i++) {
    let decoded;
    try { decoded = decodeURIComponent(path); } catch (e) { break; }
    if (decoded === path) break;
    path = decoded;
  }
  const parts = [];
  for (const part of path.replace(/\\/g, "/").toLowerCase().split("/")) {
    if (part === "..") parts.pop();
    else if (part && part !== ".") parts.push(part);
  }
  if (parts[0] === "eval.html") return { slug: "" };
  if (parts[0] !== "eval") return null;
  const slug = (parts[1] || "").replace(/\.html$/, "");
  return { slug: slug === "index" ? "" : slug };
}

export function readCookies(request, name) {
  return (request.headers.get("cookie") || "").split(";").map((c) => c.trim())
    .filter((c) => c.startsWith(name + "=")).map((c) => c.slice(name.length + 1));
}

export function cookie(name, value, path) {
  return `${name}=${value}; Path=${path}; Max-Age=${COOKIE_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`;
}

export function redirect(location, setCookie) {
  const headers = new Headers({ Location: location, "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" });
  if (setCookie) headers.append("Set-Cookie", setCookie);
  return new Response(null, { status: 303, headers });
}

export function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function page(title, body, status) {
  return new Response(`<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${title}</title>
<link rel="icon" href="/favicon.svg">
<style>
*{box-sizing:border-box}
body{margin:0;background:#f7f5f0;color:#22262b;font:17px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:460px;margin:0 auto;padding:56px 20px}
main.wide{max-width:900px}
h1{font-size:28px;line-height:1.2;margin:0 0 12px}
p{margin:0 0 18px}
label{display:block;font-weight:600;margin:0 0 6px}
input{width:100%;font:600 24px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.14em;text-transform:uppercase;padding:13px 14px;border:1px solid #8a8f96;border-radius:8px;background:#fff;color:inherit}
button,.call{display:inline-block;font:600 17px/1 system-ui,-apple-system,"Segoe UI",sans-serif;padding:15px 20px;border:0;border-radius:8px;background:#22262b;color:#fff;cursor:pointer}
form button{width:100%;margin-top:14px}
a{color:#22262b}
:focus-visible{outline:3px solid #b08a3c;outline-offset:2px}
.error{color:#9b1c1c;font-weight:600}
li{display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;justify-content:space-between;padding:14px 0;border-top:1px solid #d9d5ca}
ul{list-style:none;margin:24px 0 0;padding:0}
li a{font-weight:600}
code{font:600 18px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.08em}
li button{padding:11px 14px;font-size:15px}
.actions{display:flex;gap:14px;align-items:center;flex-wrap:wrap}
</style>
</head>
<body>${body}</body>
</html>`, {
    status,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "X-Frame-Options": "DENY" },
  });
}

export function lockedPage(slug, wrongCode) {
  return page("Private page | Jonathan Wallace", `<main>
<h1>This page is private</h1>
<p>Enter the 6-character code Jonathan gave you to open it.</p>
<form method="post" action="/eval-code">
<input type="hidden" name="page" value="${escapeHtml(slug)}">
<label for="code">Your code</label>
<input id="code" name="code" required autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="9"${wrongCode ? ' aria-describedby="error" aria-invalid="true"' : ""}>
${wrongCode ? '<p class="error" id="error" role="alert" style="margin:10px 0 0">That code doesn\'t match this page. Check it and try again.</p>' : ""}
<button type="submit">Open the page</button>
</form>
<p style="margin-top:28px">No code? Call or text Jonathan at <a href="tel:+17054332525" style="white-space:nowrap">705-433-2525</a>.</p>
</main>`, wrongCode ? 403 : 401);
}

export function closedPage() {
  return page("Private page | Jonathan Wallace", `<main><h1>This page is private</h1>
<p>It can't be opened right now. Call or text Jonathan at <a href="tel:+17054332525" style="white-space:nowrap">705-433-2525</a>.</p></main>`, 503);
}

export async function ownerPage(secret, slugs) {
  const rows = [];
  for (const slug of slugs) {
    const link = `${SITE}/eval/${slug}?k=${await linkKey(secret, slug)}`;
    const code = await shortCode(secret, slug);
    const name = slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
    rows.push(`<li><a href="/eval/${escapeHtml(slug)}">${escapeHtml(name)}</a><span class="actions"><code>${code.slice(0, 3)}-${code.slice(3)}</code><button type="button" data-link="${escapeHtml(link)}">Copy private link</button></span></li>`);
  }
  return page("Client page links | Jonathan Wallace", `<main class="wide">
<h1>Client page links</h1>
<p>Put the private link in new emails. If a client has an older link, give them the code beside their address.</p>
<ul>${rows.join("\n")}</ul>
<script>document.addEventListener("click",function(e){var b=e.target.closest("[data-link]");if(!b)return;navigator.clipboard.writeText(b.dataset.link).then(function(){b.textContent="Copied";setTimeout(function(){b.textContent="Copy private link"},1800)},function(){window.prompt("Copy this link",b.dataset.link)})});</script>
</main>`, 200);
}
