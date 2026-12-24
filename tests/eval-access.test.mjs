import assert from "node:assert/strict";
globalThis.Netlify = { env: { get: () => undefined } };
const { gate } = await import("../netlify/edge-functions/eval-gate.js");
const { checkCode } = await import("../netlify/edge-functions/eval-code.js");
const { linkKey, shortCode, ownerKey } = await import("../netlify/eval-access.js");

const SECRET = "test-secret";
const SITE = "https://jonathanwallace.ca";
const SLUG = "11-mackenzie-court";
const key = await linkKey(SECRET, SLUG);
const code = await shortCode(SECRET, SLUG);
const owner = await ownerKey(SECRET);
const share = "body=" + encodeURIComponent(`${SITE}/eval/${SLUG}`);

const context = (type, body) => ({ next: async () => new Response(body, { headers: { "content-type": type } }) });
const pdf = context("application/pdf", "PDF");
const html = context("text/html; charset=utf-8", `<a href="mailto:?${share}">`);
const get = (path, cookie, ctx = pdf, secret = SECRET) =>
  gate(new Request(SITE + path, { headers: cookie ? { cookie } : {} }), ctx, secret);

// The rest of the site is untouched.
for (const path of ["/", "/evaluation", "/blog/eval/x", "/home-value", "/.netlify/images?url=/assets/img/a.jpg", "/%E0%A4%A"]) {
  assert.equal(await get(path), undefined, path);
}

// Every spelling Netlify would serve is locked, for pages, photos and PDFs.
for (const path of [
  `/eval/${SLUG}`, `/eval/${SLUG}/letter-of-opinion.pdf`, `/EVAL/${SLUG}/letter-of-opinion.pdf`,
  `//eval/${SLUG}/letter-of-opinion.pdf`, `/%65val/${SLUG}/letter-of-opinion.pdf`, `/%2565val/${SLUG}/a.pdf`,
  `/eval%2F${SLUG}/letter-of-opinion.pdf`, `/eval/%31%31-mackenzie-court/a.pdf`, `/x/%2e%2e/eval/${SLUG}/a.pdf`,
  `/eval/${SLUG}/photos/1/1.jpg`, `/.netlify/images?url=/eval/${SLUG}/photos/1/1.jpg`,
  `/.netlify/images?url=${encodeURIComponent(`${SITE}/%65val/${SLUG}/photos/1/1.jpg`)}`,
]) {
  assert.equal((await get(path)).status, 401, path);
}
assert.equal((await get("/eval")).status, 401);

// A private link sets the cookie and drops the key from the address.
const opened = await get(`/eval/${SLUG}?k=${key}`);
assert.equal(opened.status, 303);
assert.equal(opened.headers.get("location"), `/eval/${SLUG}`);
const cookie = opened.headers.get("set-cookie").split(";")[0];
assert.match(opened.headers.get("set-cookie"), /HttpOnly; Secure; SameSite=Lax/);
assert.equal((await get(`/eval/${SLUG}?k=wrong`)).status, 401);

// The cookie opens that client's files and nobody else's.
const file = await get(`/eval/${SLUG}/letter-of-opinion.pdf`, cookie);
assert.equal(file.status, 200);
assert.match(file.headers.get("cache-control"), /private/);
assert.equal((await get("/eval/188-old-mill-road/letter-of-opinion.pdf", cookie)).status, 401);
assert.equal((await get("/eval", cookie)).status, 401);

// "Share with a friend" carries the private link.
assert.ok((await (await get(`/eval/${SLUG}`, cookie, html)).text()).includes(share + encodeURIComponent("?k=" + key)));

// Codes work however they are typed; wrong ones don't.
const post = (page, typed) => checkCode(new Request(SITE + "/eval-code", { method: "POST", body: new URLSearchParams({ page, code: typed }) }), SECRET);
assert.match(code, /^[2-9A-HJ-NP-Z]{6}$/);
const typed = await post(SLUG, ` ${code.slice(0, 3).toLowerCase()}-${code.slice(3)} `);
assert.equal(typed.headers.get("location"), `/eval/${SLUG}`);
assert.equal(typed.headers.get("set-cookie").split(";")[0], cookie);
for (const [page, attempt] of [[SLUG, "AAAAAA"], [SLUG, ""], ["188-old-mill-road", code]]) {
  const res = await post(page, attempt);
  assert.equal(res.headers.get("set-cookie"), null);
  assert.match(res.headers.get("location"), /\?code=wrong$/);
}
assert.equal((await post("//evil.example", code)).headers.get("location").startsWith("/eval/"), true);

// Jonathan's list shows every page and opens all of them.
const ownerCookie = (await get(`/eval?owner=${owner}`)).headers.get("set-cookie").split(";")[0];
const list = await get("/eval", ownerCookie);
assert.equal(list.status, 200);
assert.ok((await list.text()).includes(`/eval/${SLUG}?k=${key}`));
assert.equal((await get(`/eval/${SLUG}/letter-of-opinion.pdf`, ownerCookie)).status, 200);

// Without the secret, everything stays shut.
assert.equal((await get(`/eval/${SLUG}`, cookie, pdf, "")).status, 503);
console.log("eval access: ok");
