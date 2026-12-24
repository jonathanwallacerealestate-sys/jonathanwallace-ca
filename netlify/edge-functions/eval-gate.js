// Locks the private client pages, photos and PDFs under /eval/.
// A private link (?k=...) opens the page. Older links ask for a short code.
// Runs on every path because Netlify serves /eval files under several spellings of the path.
import { EVAL_PAGES } from "../eval-pages.js";
import {
  PAGE_COOKIE, OWNER_COOKIE, evalPath, linkKey, ownerKey, readCookies, sameText,
  cookie, redirect, lockedPage, closedPage, ownerPage,
} from "../eval-access.js";

function imageSource(url) {
  try { return new URL(url.searchParams.get("url") || "", url.origin).pathname; } catch (e) { return ""; }
}

export async function gate(request, context, secret) {
  const url = new URL(request.url);
  const viaImages = url.pathname.toLowerCase().startsWith("/.netlify/images");
  const target = evalPath(viaImages ? imageSource(url) : url.pathname);
  if (!target) return;
  if (!secret) return closedPage();

  const owner = await ownerKey(secret);
  const isOwner = readCookies(request, OWNER_COOKIE).some((v) => sameText(v, owner));
  if (!target.slug) {
    if (sameText(url.searchParams.get("owner"), owner)) return redirect("/eval", cookie(OWNER_COOKIE, owner, "/eval"));
    return isOwner ? ownerPage(secret, EVAL_PAGES) : lockedPage("", false);
  }

  const { slug } = target;
  const key = await linkKey(secret, slug);
  if (!viaImages && sameText(url.searchParams.get("k"), key)) {
    return redirect("/eval/" + encodeURIComponent(slug), cookie(PAGE_COOKIE, key, "/eval/" + encodeURIComponent(slug)));
  }
  if (!isOwner && !readCookies(request, PAGE_COOKIE).some((v) => sameText(v, key))) {
    return lockedPage(slug, url.searchParams.get("code") === "wrong");
  }

  const response = await context.next();
  const headers = new Headers(response.headers);
  headers.set("Cache-Control", "private, no-cache");
  headers.set("X-Robots-Tag", "noindex, nofollow");
  if (!(headers.get("content-type") || "").includes("text/html") || request.method === "HEAD") {
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  }
  // "Share with a friend" emails the page address, so it has to carry the private link.
  const address = encodeURIComponent("https://jonathanwallace.ca/eval/" + slug);
  const html = (await response.text()).replaceAll(address, address + encodeURIComponent("?k=" + key));
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  return new Response(html, { status: response.status, statusText: response.statusText, headers });
}

export default (request, context) => gate(request, context, Netlify.env.get("EVAL_SECRET"));

// If this function ever breaks, the request fails instead of showing a private page.
export const config = { path: "/*", onError: "fail" };
