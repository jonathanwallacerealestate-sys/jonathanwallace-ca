// Address lookup for /home-value.html. The browser key is never sent to the page.
// Uses GOOGLE_PLACES_API_KEY when that variable is set for Functions. If it is
// missing, the page keeps the plain address box.
//
// GET ?action=autocomplete&q=
// GET ?action=details&place_id=
// GET ?action=geocode&q=

const MAX_Q = 180;

const json = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

function env(name) {
  try {
    if (typeof Netlify !== "undefined" && Netlify.env && typeof Netlify.env.get === "function") {
      const v = Netlify.env.get(name);
      if (v) return v;
    }
  } catch (e) {}
  return process.env[name] || "";
}

function allowed(req) {
  const origin = req.headers.get("origin") || "";
  const ok =
    origin === "https://jonathanwallace.ca" ||
    origin === "https://www.jonathanwallace.ca" ||
    /^https:\/\/deploy-preview-\d+--jonathanwallace-ca\.netlify\.app$/.test(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
  if (ok) return true;
  if (!origin || origin === "null") {
    if ((req.headers.get("sec-fetch-site") || "") === "same-origin") return true;
  }
  return false;
}

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 60000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 40;
}

function component(list, type) {
  const row = (list || []).find((c) => (c.types || []).indexOf(type) !== -1);
  return row ? row.long_name : "";
}

function pack(result) {
  const comps = result.address_components || [];
  const loc = (result.geometry && result.geometry.location) || {};
  const municipality =
    component(comps, "locality") ||
    component(comps, "administrative_area_level_3") ||
    component(comps, "postal_town") ||
    component(comps, "sublocality") ||
    "";
  return {
    formatted_address: result.formatted_address || "",
    lat: typeof loc.lat === "number" ? String(loc.lat) : "",
    lng: typeof loc.lng === "number" ? String(loc.lng) : "",
    postal_code: component(comps, "postal_code"),
    municipality,
  };
}

export default async (req, context) => {
  if (req.method !== "GET") return json(405, { ok: false });
  if (!allowed(req)) return json(403, { ok: false });

  const key = env("GOOGLE_PLACES_API_KEY");
  if (!key) return json(200, { configured: false });

  const ip = (context && context.ip) || req.headers.get("x-nf-client-connection-ip") || "";
  if (limited(ip)) return json(429, { ok: false });

  const url = new URL(req.url);
  const action = url.searchParams.get("action") || "";
  const q = (url.searchParams.get("q") || "").trim().slice(0, MAX_Q);
  const placeId = url.searchParams.get("place_id") || "";

  try {
    if (action === "autocomplete") {
      if (q.length < 3) return json(200, { configured: true, predictions: [] });
      const endpoint =
        "https://maps.googleapis.com/maps/api/place/autocomplete/json?input=" +
        encodeURIComponent(q) +
        "&components=country:ca&location=44.7501,-79.8829&radius=80000&origin=44.7501,-79.8829&language=en&types=address&key=" +
        encodeURIComponent(key);
      const data = await (await fetch(endpoint)).json();
      const predictions = (data.predictions || []).slice(0, 5).map((p) => ({
        place_id: p.place_id,
        description: p.description,
      }));
      const body = { configured: true, predictions };
      if (data.status && data.status !== "OK" && data.status !== "ZERO_RESULTS") body.lookup = data.status;
      return json(200, body);
    }

    if (action === "details") {
      if (!/^[A-Za-z0-9_-]{8,256}$/.test(placeId)) return json(400, { ok: false });
      const endpoint =
        "https://maps.googleapis.com/maps/api/place/details/json?place_id=" +
        encodeURIComponent(placeId) +
        "&fields=formatted_address,geometry,address_component&key=" +
        encodeURIComponent(key);
      const data = await (await fetch(endpoint)).json();
      if (!data.result) {
        const body = { configured: true, result: null };
        if (data.status && data.status !== "OK" && data.status !== "ZERO_RESULTS") body.lookup = data.status;
        return json(200, body);
      }
      return json(200, { configured: true, result: pack(data.result) });
    }

    if (action === "geocode") {
      if (q.length < 5) return json(200, { configured: true, result: null });
      const endpoint =
        "https://maps.googleapis.com/maps/api/geocode/json?address=" +
        encodeURIComponent(q) +
        "&components=country:CA&region=ca&bounds=44.20,-80.40|45.15,-79.15&language=en&key=" +
        encodeURIComponent(key);
      const data = await (await fetch(endpoint)).json();
      const first = (data.results || [])[0];
      if (!first) {
        const body = { configured: true, result: null };
        if (data.status && data.status !== "OK" && data.status !== "ZERO_RESULTS") body.lookup = data.status;
        return json(200, body);
      }
      return json(200, { configured: true, result: pack(first) });
    }

    return json(400, { ok: false });
  } catch (e) {
    return json(200, { configured: true, error: "lookup_failed" });
  }
};
