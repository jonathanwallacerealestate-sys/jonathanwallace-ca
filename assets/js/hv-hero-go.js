/* Hero address box. It never expands in the header. Tapping or clicking it (or pressing Enter / "Get my value")
   opens the full home value form: on /home-value.html it scrolls to the form section, elsewhere it goes there.
   The typed address travels in sessionStorage, not the URL. UTM and click ids ride along as a query. */
(function () {
  var f = document.getElementById("hvGo");
  if (!f) return;
  var input = f.querySelector('input[name="address"]');
  var KEY = "jw_hv_address";
  var local = document.getElementById("hvAddress");
  var CARRY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];

  function track(extra) {
    try { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: "hv_hero_go", hv_has_address: input.value.trim() ? "yes" : "no", hv_from: local ? "home-value" : (f.getAttribute("data-src") || "homepage") }); } catch (e) {}
  }
  function openHere(text) {
    var sec = document.getElementById("start");
    if (text) {
      local.value = text;
      local.dispatchEvent(new Event("input", { bubbles: true }));
    }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (sec) sec.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setTimeout(function () { local.focus({ preventScroll: true }); }, reduce ? 0 : 350);
  }
  function go() {
    var text = input.value.trim();
    track();
    if (local) { openHere(text); return; }
    try { sessionStorage.setItem(KEY, text); } catch (e) {}
    var cur = new URLSearchParams(location.search);
    var q = new URLSearchParams();
    q.set("src", f.getAttribute("data-src") || "homepage");
    CARRY.forEach(function (k) { if (cur.get(k)) q.set(k, cur.get(k)); });
    location.href = "/home-value.html?" + q.toString() + "#start";
  }
  f.addEventListener("submit", function (e) { e.preventDefault(); go(); });
  /* Mouse or touch on the box opens the form right away. Keyboard focus alone does not move anyone. */
  input.addEventListener("click", go);

  if (local) {
    var q = new URLSearchParams(location.search);
    if (q.get("src") || q.get("address")) {
      var pre = "";
      try { pre = sessionStorage.getItem(KEY) || ""; sessionStorage.removeItem(KEY); } catch (e) {}
      if (!pre) pre = q.get("address") || "";
      var run = function () { openHere(pre.trim()); };
      if (document.readyState === "complete") run(); else window.addEventListener("load", run);
    }
  }
})();
