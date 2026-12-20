// Netlify's CDN strips trailing slashes before redirect rules run, so
// netlify.toml cannot 301 /path to /path/ or the reverse. This edge
// function sees the original path and consolidates each page onto the
// slash form declared in its canonical tag.

const FORCE_SLASH = new Set([
  "/midland-real-estate",
  "/penetanguishene-real-estate",
  "/tay-township-real-estate",
  "/tiny-township-real-estate",
  "/wasaga-beach-real-estate",
  "/ask",
  "/seller-valuation",
  "/blog/farlain-lake-suspected-spill-october-2026",
  "/blog/north-simcoe-election-results-2026",
  "/blog/north-simcoe-votes-2026",
]);

function canonicalHostRedirect(url) {
  const host = url.hostname.toLowerCase();
  const needsHost = host === "www.jonathanwallace.ca";
  const needsHttps = url.protocol === "http:";
  if (!needsHost && !needsHttps) return null;
  url.protocol = "https:";
  url.hostname = "jonathanwallace.ca";
  return Response.redirect(url.toString(), 301);
}

export default async function canonicalSlash(request, context) {
  const url = new URL(request.url);
  const hostRedirect = canonicalHostRedirect(url);
  if (hostRedirect) return hostRedirect;

  const path = url.pathname;
  if (path === "/" || path.startsWith("/.netlify/") || path.startsWith("/assets/")) {
    return context.next();
  }

  const last = path.split("/").pop() || "";
  const hasExtension = last.includes(".");

  if (hasExtension) {
    if (path.endsWith("/")) {
      url.pathname = path.slice(0, -1);
      return Response.redirect(url.toString(), 301);
    }
    return context.next();
  }

  const bare = path.endsWith("/") ? path.slice(0, -1) : path;
  if (FORCE_SLASH.has(bare)) {
    if (!path.endsWith("/")) {
      url.pathname = bare + "/";
      return Response.redirect(url.toString(), 301);
    }
    return context.next();
  }

  if (path.endsWith("/") && path !== "/") {
    url.pathname = bare;
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}

export const config = {
  path: "/*",
  onError: "bypass",
};
