// Checks the short code typed on a locked /eval/ page. Limited per visitor so codes can't be guessed.
import { PAGE_COOKIE, evalPath, linkKey, shortCode, tidyCode, sameText, cookie, redirect, closedPage } from "../eval-access.js";

export async function checkCode(request, secret) {
  if (request.method !== "POST") return redirect("/eval");
  if (!secret) return closedPage();
  const form = await request.formData();
  const target = evalPath("/eval/" + String(form.get("page") || ""));
  const slug = target && target.slug;
  if (!slug) return redirect("/eval");
  const path = "/eval/" + encodeURIComponent(slug);
  if (!sameText(tidyCode(form.get("code")), await shortCode(secret, slug))) return redirect(path + "?code=wrong");
  return redirect(path, cookie(PAGE_COOKIE, await linkKey(secret, slug), path));
}

export default (request) => checkCode(request, Netlify.env.get("EVAL_SECRET"));

export const config = {
  path: "/eval-code",
  onError: "fail",
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ["ip", "domain"] },
};
