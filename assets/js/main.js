/* jonathanwallace.ca site JS */
(function (w) {
  function shield() {
    var current = w.postMessage;
    if (typeof current !== 'function' || current.__jwShield) return;
    var wrapped = function () {
      try { return current.apply(w, arguments); }
      catch (e) { /* Android WebView throws once its Java bridge is gone. */ }
    };
    wrapped.__jwShield = 1;
    w.postMessage = wrapped;
  }
  shield();
  w.addEventListener('pagehide', shield);
})(window);

(function () {
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  function setOpen(open) {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (toggle && links) {
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', 'navLinks');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', function (e) {
      e.preventDefault();
      setOpen(!links.classList.contains('open'));
    });
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setOpen(false); });
    });
  }
  document.querySelectorAll('#year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();

/* Single-source stats. Fills any [data-stat="key"] from assets/data/stats.json.
   Inline values stay as fallback if the fetch fails. */
(function () {
  var nodes = document.querySelectorAll('[data-stat]');
  if (!nodes.length) return;
  fetch('assets/data/stats.json', { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (s) {
      if (!s) return;
      nodes.forEach(function (el) {
        var key = el.getAttribute('data-stat');
        if (s[key] != null) el.textContent = s[key];
      });
    })
    .catch(function () {});
})();

/* Latest YouTube uploads. Resilient: cached last-good shows instantly, a hard
   timeout prevents a stuck spinner, and it always ends on real videos or a
   clean Watch on YouTube fallback. Deferred so it does not compete with the first tap. */
jwOnIdle(function () {
  var box = document.getElementById('latestVideos');
  if (!box) return;
  var channel = box.getAttribute('data-yt-channel') || '';
  var endpoint = '/.netlify/functions/latest-videos' + (channel ? ('?channel=' + encodeURIComponent(channel)) : '');
  var CACHE_KEY = 'jw_latest_videos_v1';
  var settled = false;

  function esc(t) { return (t || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function fmtDate(iso) { try { return new Date(iso).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' }); } catch (e) { return ''; } }
  function node(html) { var t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; }

  function card(v) {
    var thumb = v.thumbnail || ('https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg');
    var art = node('<article class="video"><button class="video__thumb" style="background-image:url(\'' + esc(thumb) + '\');" aria-label="Play: ' + esc(v.title) + '"><span class="video__play">&#9658;</span></button><div class="video__body"><h4>' + esc(v.title) + '</h4><div class="video__meta">YouTube &middot; ' + fmtDate(v.published) + '</div></div></article>');
    var btn = art.querySelector('.video__thumb');
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
      f.setAttribute('allowfullscreen', '');
      f.setAttribute('title', v.title || 'YouTube video');
      f.src = 'https://www.youtube-nocookie.com/embed/' + v.id + '?autoplay=1&rel=0';
      btn.replaceWith(f);
    });
    return art;
  }
  function render(vids) { box.innerHTML = ''; vids.slice(0, 3).forEach(function (v) { box.appendChild(card(v)); }); }
  function fallback() {
    box.innerHTML = '<div class="video" style="grid-column:1/-1;text-align:center;padding:28px;"><p style="margin:0 0 14px;">See the latest Georgian Bay home tours on YouTube.</p><a class="btn btn--primary" href="https://youtube.com/@jonathanwallaceRE" target="_blank" rel="noopener">&#9658; Watch on YouTube</a></div>';
  }

  try {
    var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached && cached.videos && cached.videos.length) { render(cached.videos); settled = true; }
  } catch (e) {}

  var timer = setTimeout(function () { if (!settled) { settled = true; fallback(); } }, 6000);

  fetch(endpoint, { headers: { 'Accept': 'application/json' } })
    .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(function (data) {
      var vids = (data && data.videos) || [];
      clearTimeout(timer);
      if (vids.length) {
        render(vids); settled = true;
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), videos: vids })); } catch (e) {}
      } else if (!settled) { settled = true; fallback(); }
    })
    .catch(function () { clearTimeout(timer); if (!settled) { settled = true; fallback(); } });
});

/* Lead beacon + interaction tracking. Mirrors every Netlify form submission to
   the Make.com Website Leads webhook (Make -> Follow Up Boss), tagging it by what
   the visitor actually did (which form, which guide, which page, buyer vs seller
   intent), and logs PDF/guide downloads for known leads. Netlify Forms stays the
   system of record; this adds real-time CRM delivery. Fire-and-forget: never
   blocks or breaks the normal form POST. */
(function () {
  var HOOK = 'https://hook.us2.make.com/tcs6ih6kkol4mpni1umeh2v59i2krlg9';
  /* Last visitor who identified themselves on THIS page (from a form submit).
     Lets us attribute a subsequent PDF download to a real person. */
  window.__jwLead = window.__jwLead || null;

  function cleanPath() {
    try {
      var p = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '');
      return p === '' ? '/home' : p;
    } catch (e) { return ''; }
  }
  function intentTag(hay) {
    if (/(seller|home-valuation|home_value|selling|\bsell\b)/i.test(hay)) return 'Intent: Seller';
    if (/(buyer|buying|\bbuy\b)/i.test(hay)) return 'Intent: Buyer';
    return '';
  }
  /* 2026-12-24 fix: do not use navigator.sendBeacon for these webhooks. A beacon always
     sends credentials, and Make answers with Access-Control-Allow-Origin: *, so browsers
     block the JSON preflight and the lead never leaves the page. A keepalive fetch without
     credentials is allowed, and still finishes if the page navigates away. */
  function postJson(url, payload) {
    try {
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: payload,
        credentials: 'omit',
        keepalive: true
      }).catch(function () {});
    } catch (e) {}
  }
  function send(obj) {
    postJson(HOOK, JSON.stringify(obj));
  }
  window.__jwSend = send;

  /* GA4 mirror. Every lead the beacon sends to Follow Up Boss is also pushed to
     GA4 as generate_lead so the two systems count the same thing. The push goes
     to the dataLayer, which queues safely whether or not gtag.js has loaded yet
     (GA4 runs in Consent Mode: tag on every page, cookies only after Accept). */
  function ga4Event(name, params) {
    try {
      if (typeof window.gtag === 'function') { window.gtag('event', name, params || {}); return; }
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push((function () { return arguments; })('event', name, params || {}));
    } catch (e) {}
  }
  window.__jwGa4Event = ga4Event;

  /* Internal link attribution. Any element carrying data-ga4="name" reports a
     GA4 event on click (Enhanced Measurement only tracks outbound clicks). First
     use: the blog proof exit block, data-ga4="post_proof_cta". */
  document.addEventListener('click', function (e) {
    try {
      var el = e.target && e.target.closest ? e.target.closest('[data-ga4]') : null;
      if (!el) return;
      var params = { link_url: el.getAttribute('href') || '', page_path: cleanPath() };
      var listingAddress = el.getAttribute('data-listing-address');
      var listingMls = el.getAttribute('data-listing-mls');
      if (listingAddress) params.listing_address = listingAddress;
      if (listingMls) params.listing_mls = listingMls;
      ga4Event(el.getAttribute('data-ga4'), params);
    } catch (err) {}
  }, true);

  /* Vendor-intro conduit alert: SMS + email to Jonathan Wallace so he can make the
     introduction personally. Routes through the dedicated Vendor Intro Alert relay
     (never the raw Infobip or Outlook gateways directly: those accept an arbitrary
     destination and would let anyone reachable to this page send SMS/email through
     Jonathan Wallace's own accounts). The relay hardcodes the destinations; only the
     message CONTENT is client-composed, and it is JSON-escaped here before transport
     so a quote or apostrophe typed into the form can never break the relay's request
     body, the same class of fragility already documented for the Infobip proxy. */
  var VENDOR_ALERT_HOOK = 'https://hook.us2.make.com/k1kjmt1jxe3ntx5ab4m9rfc52tk124by';
  function jsonEscapeFragment(s) {
    return JSON.stringify(String(s == null ? '' : s)).slice(1, -1);
  }
  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function sendVendorIntroAlert(data, fullName) {
    try {
      var vendor = data.vendor || '';
      var smsText = (fullName + ' is looking for an intro to ' + vendor + '.' +
        (data.phone ? ' ' + data.phone : '') + (data.email ? ' ' + data.email : '')).trim();
      var subject = 'Vendor intro: ' + fullName + ' \u2192 ' + vendor;
      var body = '<p><strong>' + escapeHtml(fullName) + '</strong> would like an introduction to <strong>' +
        escapeHtml(vendor) + '</strong> (' + escapeHtml(data.trade || '') + ').</p>' +
        '<p>Email: ' + escapeHtml(data.email || '') + '<br>Phone: ' + escapeHtml(data.phone || '') +
        '<br>Community: ' + escapeHtml(data.community || '') + '<br>Timing: ' + escapeHtml(data.timeframe || '') +
        '<br>Prefers: ' + escapeHtml(data.visit || '') + '</p>' +
        '<p>What they said: ' + escapeHtml(data.message || '') + '</p>';
      var payload = JSON.stringify({
        sms_text_escaped: jsonEscapeFragment(smsText),
        email_subject_escaped: jsonEscapeFragment(subject),
        email_body_escaped: jsonEscapeFragment(body)
      });
      postJson(VENDOR_ALERT_HOOK, payload);
    } catch (e) {}
  }


  /* Paid attribution: read UTMs and click ids from the landing URL, persist for the session
     so a submit on a later page still carries them. Used by the lead beacon payload. */
  function readAttribution() {
    var keys = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid'];
    var out = {};
    try {
      var stored = JSON.parse(sessionStorage.getItem('jw_attr') || '{}');
      var q = new URLSearchParams(location.search);
      var fresh = false;
      keys.forEach(function (k) { var v = q.get(k); if (v) { stored[k] = v; fresh = true; } });
      if (fresh) { stored.landing_path = location.pathname; sessionStorage.setItem('jw_attr', JSON.stringify(stored)); }
      out = stored;
    } catch (e) {}
    return out;
  }
  /* 2026-09-23: persist UTMs/click ids on landing, not only at submit, so a visitor who
     lands from Facebook and signs up on a later page (or via Google one-tap) keeps attribution. */
  window.__jwReadAttr = readAttribution;
  readAttribution();
  /* Form submissions -> tagged lead event */
  document.addEventListener('submit', function (e) {
    var form = e.target;
    /* 2026-09-07 fix: Netlify strips data-netlify at build time and leaves the hidden
       form-name input, so the old attribute guard never matched on the live site and no
       lead beacon ever fired. Detect the Netlify form by the hidden input instead. */
    if (!form || form.tagName !== 'FORM') return;
    var isNetlifyForm = form.hasAttribute('data-netlify') || !!form.querySelector('input[name="form-name"]');
    if (!isNetlifyForm) return;
    if (form.getAttribute('data-beacon') === 'off') return; /* form sends its own beacon */
    try {
      var fd = new FormData(form);
      if (fd.get('bot-field')) return; /* honeypot tripped: skip */
      var data = {};
      fd.forEach(function (v, k) { if (k !== 'bot-field') data[k] = v; });
      var formName = form.getAttribute('name') || data['form-name'] || 'unknown';
      var name = ((data.first_name || '') + ' ' + (data.last_name || '')).trim();
      if (!name && data.name) name = String(data.name).trim();
      var tags = ['Website Lead', 'Website: ' + formName, 'Page: ' + cleanPath()];
      var attr = readAttribution();
      if (attr.utm_medium === 'cpc' || attr.utm_medium === 'paid_social' || attr.utm_medium === 'paid') {
        /* Paid attribution tag, rolls monthly. Same rule lives in Make scenario 5888704 for Calendly bookings. */
        tags.push('Ads:' + new Date().toISOString().slice(0, 7));
        var adSrc = String(attr.utm_source || '').toLowerCase();
        if (adSrc === 'meta' || adSrc === 'facebook' || adSrc === 'fb') tags.push('Ads:Meta');
      }
      if (formName === 'home-valuation') tags.push('Seller Valuation');
      if (formName === 'newsletter') tags.push('Newsletter: Weekly');
      if (formName === 'mg-homes-interest') { tags.push('MG Homes'); if (data.homes) tags.push('MG Home: ' + String(fd.getAll('homes').join(', ')).slice(0, 120)); }
      if (data.listing_alert) tags.push('Listing alert: ' + String(data.listing_alert).slice(0, 80));
      if (String(data.out_of_area || '') === 'yes') tags.push('out_of_area');
      if (data.loc) tags.push('Poster: ' + data.loc);
      if (data.guide) tags.push('Guide: ' + data.guide);
      if (formName === 'vendor-intro') {
        /* Trades and preferred-vendor conduit. Per 02-playbooks/trusted-trades-bench-and-vendor-content.md
           section 7: Website:trades-intro, Trade, Community, Intent: Homeowner-Improvement, Visit.
           Intent: Seller is deliberately absent so these contacts enter the Past Client Service
           Program seasonal calendar, never buyer or seller nurture. */
        tags.push('Website:trades-intro');
        tags.push('Intent: Homeowner-Improvement');
        if (data.vendor) tags.push('Vendor: ' + data.vendor);
        if (data.trade) tags.push('Trade: ' + data.trade);
        if (data.community) tags.push('Community: ' + data.community);
        if (data.visit) tags.push('Visit: ' + data.visit);
        sendVendorIntroAlert(data, name || 'Someone');
      } else {
        var it = intentTag(formName + ' ' + (data.topic || '') + ' ' + (data.source_page || ''));
        if (it) tags.push(it);
      }
      if (data.mls) tags.push('MLS: ' + data.mls);
      if (data.email) window.__jwLead = { email: data.email, name: name };
      var leadParams = {
        form_name: formName,
        lead_intent: (tags.filter(function (t) { return t.indexOf('Intent:') === 0; })[0] || '').replace('Intent: ', ''),
        guide: data.guide || '',
        page_path: cleanPath(),
        utm_medium: attr.utm_medium || ''
      };
      if (data.mls) {
        leadParams.listing_mls = data.mls;
        if (data.address) leadParams.listing_address = data.address;
      }
      ga4Event('generate_lead', leadParams);
      send({
        form_name: formName,
        email: data.email || '',
        name: name,
        site_url: 'https://jonathanwallace.ca',
        attribution_json: JSON.stringify(attr),
        utm_source: attr.utm_source || '', utm_medium: attr.utm_medium || '', utm_campaign: attr.utm_campaign || '',
        utm_content: attr.utm_content || '', utm_term: attr.utm_term || '',
        gclid: attr.gclid || '', fbclid: attr.fbclid || '', landing_path: attr.landing_path || '',
        tags_json: JSON.stringify(tags),
        data: data
      });
    } catch (err) { /* never interfere with the real submission */ }
  }, true);

  /* PDF / guide downloads -> explicit "Downloaded" event for a known lead.
     Anonymous downloads are left to the Follow Up Boss Pixel, since a CRM event
     needs an email; without one it cannot attach to a person. */
  document.addEventListener('click', function (e) {
    try {
      var a = e.target && e.target.closest ? e.target.closest('a') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      var isDl = a.hasAttribute('download') || /\.pdf($|\?|#)/i.test(href);
      if (!isDl) return;
      var lead = window.__jwLead;
      if (!lead || !lead.email) return; /* unknown visitor: pixel handles it */
      var file = (href.split('/').pop() || 'file').split('?')[0].split('#')[0];
      var label = (a.textContent || file).replace(/\s+/g, ' ').trim().slice(0, 80);
      ga4Event('guide_download_known_lead', { file: file, page_path: cleanPath() });
      send({
        form_name: 'download',
        email: lead.email,
        name: lead.name || '',
        site_url: 'https://jonathanwallace.ca',
        tags_json: JSON.stringify(['Website Lead', 'Downloaded PDF', 'File: ' + file, 'Page: ' + cleanPath()]),
        data: { method: 'download', topic: 'PDF download: ' + label, file: file, label: label, email: lead.email, first_name: (lead.name || '').split(' ')[0] || '' }
      });
    } catch (err) {}
  }, true);
})();

/* Follow Up Boss Pixel + cookie-consent notice.
   The pixel does return-visit / page tracking for anonymous visitors. Per CASL
   and PIPEDA it sets a tracking cookie, so it never loads until the visitor
   accepts. A site-wide consent notice (Midnight Estate styling) is injected on
   every page from this one file. The choice is remembered so the notice shows
   once, not on every page. Storage is best-effort: if it is blocked, the choice
   holds for the current visit and the notice returns next time, which is safe.

   The pixel is the Follow Up Boss Widget Tracker (FUB Admin -> Integrations ->
   Pixel). It activates through the one FUB_PIXEL_CODE constant below. While the
   code is empty no pixel loads, but the consent notice still behaves normally.
   The site-wide lead beacon above is independent of this and is unaffected
   either way. */
(function () {
  var FUB_PIXEL_CODE = 'WT-APBFKUQQ'; /* Follow Up Boss Widget Tracker code */
  var GA4_MEASUREMENT_ID = 'G-VR80KZH0EX'; /* Google Analytics 4 */
  var GOOGLE_ADS_ID = 'AW-18358697571'; /* Google Ads conversion measurement, thank-you page only */
  var STORE_KEY = 'jw_cookie_consent_v1';
  var pixelLoaded = false;
  var mem = null; /* in-memory fallback if storage is unavailable */

  function readConsent() {
    try { var v = localStorage.getItem(STORE_KEY); if (v) return v; } catch (e) {}
    return mem;
  }
  function saveConsent(v) {
    mem = v;
    try { localStorage.setItem(STORE_KEY, v); } catch (e) {}
  }

  function loadPixel() {
    if (pixelLoaded || !FUB_PIXEL_CODE) return;
    pixelLoaded = true;
    /* Official Follow Up Boss Widget Tracker bootstrap, run only after consent. */
    (function (w, i, d, g, e, t) {
      w['WidgetTrackerObject'] = g;
      (w[g] = w[g] || function () { (w[g].q = w[g].q || []).push(arguments); }), (w[g].ds = 1 * new Date());
      (e = 'script'), (t = d.createElement(e)), (e = d.getElementsByTagName(e)[0]);
      t.async = 1; t.crossOrigin = 'anonymous'; t.onerror = function () {}; t.src = i; e.parentNode.insertBefore(t, e);
    })(window, 'https://widgetbe.com/agent', document, 'widgetTracker');
    window.widgetTracker('create', FUB_PIXEL_CODE);
    window.widgetTracker('send', 'pageview');
  }

  /* Google Analytics 4, Consent Mode v2. Changed 2026-09-08.
     Previously GA4 loaded only after Accept, so it counted consenters, not
     visitors (13 users in four weeks). Now the tag loads on every page with
     every consent signal defaulted to DENIED. In that state GA4 sets no cookies
     and sends only cookieless, anonymous pings, which stays inside the PIPEDA
     posture chosen for the FUB Pixel in DEC-057 (the Pixel itself is unchanged
     and still never loads before Accept). Accept upgrades analytics_storage to
     granted; Decline records the choice and leaves everything denied. */
  var ga4Loaded = false;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  function loadGA4() {
    if (ga4Loaded || !GA4_MEASUREMENT_ID) return;
    ga4Loaded = true;
    gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'denied',
      functionality_storage: 'denied',
      personalization_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500
    });
    gtag('set', 'url_passthrough', true);
    gtag('set', 'ads_data_redaction', true);
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.onerror = function () { ga4Loaded = false; };
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA4_MEASUREMENT_ID;
    document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', GA4_MEASUREMENT_ID, { send_page_view: true });
    if (GOOGLE_ADS_ID) gtag('config', GOOGLE_ADS_ID); /* same gtag.js; conversions modeled until Accept */
  }
  /* Fire a Google Ads conversion. Runs under Consent Mode: cookieless ping when
     ads storage is denied, full conversion after Accept. Used on thank-you.html. */
  window.jwFireAdsConversion = function (sendTo) {
    if (typeof window.gtag !== 'function' || !GOOGLE_ADS_ID) return;
    window.gtag('event', 'conversion', {
      send_to: sendTo || (GOOGLE_ADS_ID + '/3m8SCJPwpfEcEOP8jbJE'),
      value: 1.0,
      currency: 'CAD'
    });
  };
  function grantGA4Consent() {
    /* Accept grants analytics plus Google Ads conversion measurement.
       ad_personalization stays denied: no remarketing on this site. Changed 2026-09-08. */
    gtag('consent', 'update', {
      analytics_storage: 'granted',
      functionality_storage: 'granted',
      ad_storage: 'granted',
      ad_user_data: 'granted'
    });
    gtag('event', 'consent_granted', { consent_version: STORE_KEY });
  }
  function denyGA4Consent() {
    gtag('event', 'consent_denied', { consent_version: STORE_KEY });
  }

  function showBanner() {
    if (document.getElementById('jwConsent')) return;
    var bar = document.createElement('div');
    bar.id = 'jwConsent';
    bar.className = 'jw-consent';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie notice');
    bar.style.cssText = 'opacity:0;transform:translateY(8px);transition:opacity .35s ease,transform .35s ease;';
    bar.innerHTML =
      '<div class="jw-consent__row">'
      + '<p>This site uses cookies to see what visitors find useful and to improve the experience. '
      + 'You can accept or decline. Read the <a href="/privacy.html">privacy policy</a> for details.</p>'
      + '<div class="jw-consent__actions">'
      + '<button type="button" class="jw-consent__no" id="jwConsentDecline">Decline</button>'
      + '<button type="button" class="jw-consent__yes" id="jwConsentAccept">Accept</button>'
      + '</div></div>';
    var header = document.querySelector('.site-header');
    if (header && header.parentNode) header.parentNode.insertBefore(bar, header.nextSibling);
    else document.body.appendChild(bar);
    requestAnimationFrame(function () { bar.style.opacity = '1'; bar.style.transform = 'translateY(0)'; });

    function close() {
      bar.style.opacity = '0';
      bar.style.transform = 'translateY(8px)';
      setTimeout(function () { if (bar.parentNode) bar.parentNode.removeChild(bar); }, 350);
    }
    document.getElementById('jwConsentAccept').addEventListener('click', function () {
      saveConsent('granted'); loadPixel(); grantGA4Consent();
      try { document.dispatchEvent(new CustomEvent('jw:consent:granted')); } catch (e) {}
      close();
    });
    document.getElementById('jwConsentDecline').addEventListener('click', function () {
      saveConsent('denied'); denyGA4Consent(); close();
    });
  }

  function start() {
    var choice = readConsent();
    loadGA4(); /* always: cookieless until consent is granted */
    if (choice === 'granted') {
      loadPixel(); grantGA4Consent();
      try { document.dispatchEvent(new CustomEvent('jw:consent:granted')); } catch (e) {}
      return;
    }
    if (choice === 'denied') { return; }
    showBanner();
  }

  if (document.body) { start(); }
  else { document.addEventListener('DOMContentLoaded', start); }
})();

/* Google one-tap newsletter signup. The button is mounted only after cookie
   Accept. Until then, and if the visitor Declines, the email form is the only
   path: no "one tap" heading, no empty slot, and no Google script.
   One click sends the visitor's Google-verified name and email to the
   Make webhook (-> Follow Up Boss, tagged Newsletter: Weekly) and records the
   signup in Netlify Forms. */
(function () {
  var CLIENT_ID = '439239346088-n6pitcgg8uuin53uod0f79lfu7rqv6pp.apps.googleusercontent.com';
  var HOOK = 'https://hook.us2.make.com/tcs6ih6kkol4mpni1umeh2v59i2krlg9';
  /* Distinct from the checkbox wording (casl-v2-2026-09-29). This is the line under the button. */
  var ONETAP_CONSENT_VERSION = 'casl-v2-2026-09-29-google-onetap';
  var ONETAP_CONSENT_TEXT = 'One tap signs you up for the weekly Georgian Bay email. Unsubscribe anytime.';

  // Contact page: a "Continue with Google" button that PREFILLS the contact form
  // (name + email) so the visitor only adds their message. Takes priority so the
  // one initialize below uses the contact callback and never collides.
  var contactSlot = document.getElementById('googleContactSlot');
  var contactForm = document.querySelector('form[name="contact"]');
  var CONTACT_MODE = !!(contactSlot && contactForm);

  var slots = [];
  var chromeMounted = false;

  /* Build the Google chrome only after consent. Calling this earlier leaves
     empty slots on screen, which is what visitors saw before Accept. */
  function mountChrome() {
    if (chromeMounted) return slots.length > 0;
    chromeMounted = true;
    var signupBlock = document.getElementById('googleSignupBlock');
    if (signupBlock) signupBlock.hidden = false;
    var contactBlock = document.getElementById('googleContactBlock');
    if (contactBlock) contactBlock.hidden = false;
    if (CONTACT_MODE) {
      slots.push(contactSlot);
    } else {
      var slotEl = document.getElementById('googleSignupSlot');
      if (slotEl) slots.push(slotEl);
      var forms = document.querySelectorAll('form[name="newsletter"]');
      /* 2026-09-23: on posts with an in-article signup box, show one Google button (in the box), not two. */
      var postCtaForm = document.querySelector('.post-cta form[name="newsletter"]');
      if (postCtaForm) forms = [postCtaForm];
      for (var i = 0; i < forms.length; i++) {
        if (slotEl && slotEl.getAttribute('data-form') === 'inline') break;
        var wrap = document.createElement('div');
        wrap.className = 'g-signup';
        wrap.style.cssText = 'margin-top:12px;';
        wrap.innerHTML = '<div style="font-size:.8rem;opacity:.75;margin-bottom:6px;">or one tap with Google:</div><div class="g-btn"></div><div style="font-size:.72rem;opacity:.6;margin-top:6px;">' + ONETAP_CONSENT_TEXT + '</div>';
        forms[i].parentNode.insertBefore(wrap, forms[i].nextSibling);
        slots.push(wrap.querySelector('.g-btn'));
      }
    }
    return slots.length > 0;
  }

  function loc() {
    try { return new URLSearchParams(location.search).get('loc') || ''; } catch (e) { return ''; }
  }
  function decodeJwt(t) {
    var p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(atob(p).split('').map(function (c) {
      return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join('')));
  }
  function onCredential(resp) {
    var claims;
    try { claims = decodeJwt(resp.credential); } catch (e) { return; }
    if (!claims || !claims.email) return;
    var tags = ['Website Lead', 'Website: newsletter', 'Newsletter: Weekly', 'Signup: Google'];
    var pagePath = '';
    try { pagePath = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/home'; } catch (e) {}
    if (pagePath) tags.push('Page: ' + pagePath);
    var attr = {};
    try { attr = window.__jwReadAttr ? (window.__jwReadAttr() || {}) : JSON.parse(sessionStorage.getItem('jw_attr') || '{}'); } catch (e) { attr = {}; }
    if (attr.utm_medium === 'cpc' || attr.utm_medium === 'paid_social') tags.push('Ads:' + new Date().toISOString().slice(0, 7));
    if (loc()) tags.push('Poster: ' + loc());
    var guideEl = document.querySelector('input[name="guide"]');
    if (guideEl && guideEl.value) tags.push('Guide: ' + guideEl.value);
    var data = {
      email: claims.email,
      first_name: claims.given_name || '',
      last_name: claims.family_name || '',
      casl_consent: 'yes (Google one-tap signup)',
      consent_version: ONETAP_CONSENT_VERSION,
      consent_text: ONETAP_CONSENT_TEXT,
      method: 'google',
      loc: loc(),
      guide: guideEl ? guideEl.value : ''
    };
    fetch(HOOK, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        form_name: 'newsletter', email: claims.email,
        name: claims.name || '', site_url: 'https://jonathanwallace.ca',
        attribution_json: JSON.stringify(attr),
        utm_source: attr.utm_source || '', utm_medium: attr.utm_medium || '', utm_campaign: attr.utm_campaign || '',
        utm_content: attr.utm_content || '', utm_term: attr.utm_term || '',
        gclid: attr.gclid || '', fbclid: attr.fbclid || '', landing_path: attr.landing_path || '',
        tags_json: JSON.stringify(tags), data: data
      })
    }).catch(function () {});
    var record = new URLSearchParams();
    record.set('form-name', 'newsletter');
    record.set('email', claims.email);
    record.set('casl_consent', 'yes');
    record.set('consent_version', ONETAP_CONSENT_VERSION);
    record.set('consent_text', ONETAP_CONSENT_TEXT);
    fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: record.toString() }).catch(function () {});
    for (var j = 0; j < slots.length; j++) {
      var host = slots[j].closest ? (slots[j].closest('.g-signup') || slots[j]) : slots[j];
      host.innerHTML = '<div style="font-weight:600;">You are in, ' + (claims.given_name || 'neighbour') + '. Watch for Friday\'s issue.</div>';
    }
    try { document.dispatchEvent(new CustomEvent('jw:signup', { detail: claims })); } catch (e) {}
  }
  function onContact(resp) {
    var claims;
    try { claims = decodeJwt(resp.credential); } catch (e) { return; }
    if (!claims || !claims.email) return;
    function fill(name, val) {
      var el = contactForm.querySelector('[name="' + name + '"]');
      if (el && !el.value && val) el.value = val;
    }
    fill('first_name', claims.given_name || '');
    fill('last_name', claims.family_name || '');
    fill('email', claims.email);
    contactSlot.innerHTML = '<div style="font-weight:600;color:#1B1B1B;">Thanks, ' + (claims.given_name || 'there') + '. I filled in your name and email, just add your message below.</div>';
    var msg = contactForm.querySelector('[name="message"]');
    if (msg) { try { msg.focus(); } catch (e) {} }
  }
  function init() {
    if (!(window.google && google.accounts && google.accounts.id)) return;
    google.accounts.id.initialize({ client_id: CLIENT_ID, callback: CONTACT_MODE ? onContact : onCredential });
    for (var k = 0; k < slots.length; k++) {
      google.accounts.id.renderButton(slots[k], { theme: 'outline', size: 'large', text: CONTACT_MODE ? 'continue_with' : 'signup_with', shape: 'pill' });
    }
  }
  /* GSI makes a third-party connection to Google, so it respects the same
     cookie consent gate as the FUB Pixel. Chrome stays hidden, and this script
     is not requested, until Accept. Decline leaves the email form only. */
  var gsiStarted = false;
  function loadGSI() {
    if (gsiStarted) return;
    if (!mountChrome()) return;
    gsiStarted = true;
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true; s.defer = true; s.onload = init; s.onerror = function () {};
    document.head.appendChild(s);
  }
  var CONSENT_KEY = 'jw_cookie_consent_v1';
  var consent;
  try { consent = localStorage.getItem(CONSENT_KEY); } catch (e) {}
  if (consent === 'granted') {
    loadGSI();
  } else if (consent !== 'denied') {
    document.addEventListener('jw:consent:granted', function () { loadGSI(); }, { once: true });
  }
})();


/* Live Google reviews. Rendered only when the Places function returns reviews
   from Jonathan's Google Business Profile. The G and the profile link are
   never used on a RateMyAgent card. */
jwOnIdle(function () {
  var host = document.getElementById('googleReviews');
  if (!host) return;
  function esc(t){ var d=document.createElement('div'); d.textContent=t||''; return d.innerHTML; }
  function stars(n){
    n = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
    var s = '';
    for (var i = 0; i < 5; i++) s += '<span class="' + (i < n ? 'is-on' : 'is-off') + '" aria-hidden="true">\u2605</span>';
    return '<span class="review-card__stars" role="img" aria-label="Rated ' + n + ' out of 5">' + s + '</span>';
  }
  var palette = ['#2C4A6E', '#6B3E4A', '#3D5C48', '#5C4A2E', '#3E3A55'];
  function color(name){
    var n = 0;
    name = name || '';
    for (var i = 0; i < name.length; i++) n += name.charCodeAt(i);
    return palette[n % palette.length];
  }
  var gMark = '<svg class="review-card__g" viewBox="0 0 18 18" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.3-.2-1.8H9v3.5h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.6z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8l3-2.3z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6z"/></svg>';
  fetch('/.netlify/functions/google-reviews').then(function (r) { return r.json(); }).then(function (d) {
    if (!d || !d.reviews || !d.reviews.length) return;
    var profile = d.maps_url || 'https://g.page/r/CfQzrFkvJUg4EBM';
    var cards = d.reviews.slice(0, 3).map(function (rv) {
      var t = rv.text.length > 320 ? rv.text.slice(0, 317).replace(/\s+\S*$/, '') + '\u2026' : rv.text;
      var initial = (rv.author || '?').trim().charAt(0).toUpperCase() || '?';
      var when = rv.relative_time ? '<time>' + esc(rv.relative_time) + '</time>' : '';
      return '<article class="review-card">'
        + '<a class="review-card__source review-card__source--google" href="' + esc(profile) + '" target="_blank" rel="noopener">' + gMark + '<span>Google</span></a>'
        + '<div class="review-card__who"><span class="review-card__avatar" style="background:' + color(rv.author) + '" aria-hidden="true">' + esc(initial) + '</span>'
        + '<div><p class="review-card__name">' + esc(rv.author) + '</p>'
        + '<p class="review-card__meta">' + stars(rv.rating) + (when ? ' ' + when : '') + '</p></div></div>'
        + '<p class="review-card__text">' + esc(t) + '</p></article>';
    }).join('');
    var agg = (d.rating && d.total)
      ? '<p class="lead" style="margin-top:6px;">Rated <strong>' + (Math.round(d.rating * 10) / 10).toFixed(1) + ' \u2605</strong> from <strong>' + d.total + ' Google reviews</strong>, separate from the RateMyAgent reviews above.</p>'
      : '';
    host.innerHTML = '<p class="eyebrow" style="margin-top:44px;">Fresh from Google</p>' + agg
      + '<div class="review-row">' + cards + '</div>'
      + '<div style="margin-top:16px;"><a class="btn btn--ghost" href="' + esc(profile) + '" target="_blank" rel="noopener">See all Google reviews \u2192</a></div>';
    host.style.display = '';
  }).catch(function () {});
});

function jwOnIdle(fn) {
  if (window.requestIdleCallback) window.requestIdleCallback(function () { try { fn(); } catch (e) {} }, { timeout: 2500 });
  else window.setTimeout(function () { try { fn(); } catch (e) {} }, 200);
}

/* Friday email lives at /join. Linked from the top menu (it drew no clicks when it was absent). */
(function () {
  var path = '';
  try { path = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/'; } catch (e) { path = ''; }
  if (path === '/join') return;

  var nav = document.getElementById('navLinks');
  if (nav && !nav.querySelector('a[href="/join"]')) {
    var li = document.createElement('li');
    li.className = 'nav__join';
    var a = document.createElement('a');
    a.href = '/join';
    a.textContent = 'Friday email';
    li.appendChild(a);
    var cta = nav.querySelector('.nav__cta');
    if (cta) nav.insertBefore(li, cta);
    else nav.appendChild(li);
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      var toggle = document.getElementById('navToggle');
      if (toggle) toggle.setAttribute('aria-expanded', 'false');
    });
  }

  /* Footer link removed Nov 3 at Jonathan Wallace's request: the weekly market hub and the footer sign-up already lead to the Friday email. */
})();

/* Keep off-screen card photos from downloading with the first screen. */
(function () {
  var nodes = document.querySelectorAll('.listing__img');
  if (!nodes.length) return;
  var vh = window.innerHeight || 800;
  var pending = [];
  for (var i = 0; i < nodes.length; i++) {
    var el = nodes[i];
    if (el.querySelector('img')) continue;
    var bg = el.style.backgroundImage;
    if (!bg || bg === 'none') continue;
    var rect = el.getBoundingClientRect();
    if (rect.bottom > 0 && rect.top < vh + 240) continue;
    el.setAttribute('data-bg', bg);
    el.style.backgroundImage = 'none';
    pending.push(el);
  }
  if (!pending.length) return;
  if (!('IntersectionObserver' in window)) {
    pending.forEach(function (el) { el.style.backgroundImage = el.getAttribute('data-bg'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var node = en.target;
      var stored = node.getAttribute('data-bg');
      if (stored) node.style.backgroundImage = stored;
      io.unobserve(node);
    });
  }, { rootMargin: '400px 0px' });
  pending.forEach(function (el) { io.observe(el); });
})();

/* Sticky Call / Text / Book bar, phones only. Listing pages already have their own bar. */
(function () {
  if (!document.querySelector('.site-header')) return;
  if (document.querySelector('.listing-bar') || document.getElementById('jwMobileBar')) return;
  var nav = document.createElement('nav');
  nav.id = 'jwMobileBar';
  nav.className = 'mobile-bar';
  nav.setAttribute('aria-label', 'Call, text, or book Jonathan Wallace');
  nav.innerHTML =
    '<a href="tel:+17054332525" data-ga4="mobile_bar_call" aria-label="Call 705-433-2525">Call</a>'
    + '<a href="sms:7054332525" data-ga4="mobile_bar_text" aria-label="Text 705-433-2525">Text</a>'
    + '<a class="mobile-bar__book" href="https://calendly.com/jonathan-faristeam/jonathan-wallace-in-home-evaluation-full-cma" data-ga4="mobile_bar_book" aria-label="Book a home evaluation">Book</a>';
  document.body.appendChild(nav);

  function place() {
    var mobile = window.matchMedia('(max-width: 720px)').matches;
    nav.hidden = !mobile;
    if (!mobile) {
      nav.style.bottom = '';
      return;
    }
    var barH = nav.offsetHeight || 64;
    var lift = 0;
    var consent = document.getElementById('jwConsent');
    if (consent) {
      var box = consent.getBoundingClientRect();
      var barTop = window.innerHeight - barH;
      if (box.height > 8 && box.width > 8 && box.bottom > barTop + 1 && box.top < window.innerHeight - 4) {
        lift = Math.ceil(Math.min(box.height, box.bottom - barTop));
      }
    }
    nav.style.bottom = lift ? lift + 'px' : '0px';
    if (typeof window.__jwSyncChromePadding === 'function') window.__jwSyncChromePadding();
  }
  window.__jwPlaceMobileBar = place;
  place();
  window.addEventListener('resize', place);
  window.addEventListener('scroll', place, { passive: true });
  document.addEventListener('jw:consent:granted', place);
})();

/* The Follow Up Boss card is a same-origin iframe named widgetCta.
   Its close control is a 14px div, and clicks on the inner svg were missing it.
   Enlarge that target, and if the widget does not shrink itself, shrink the frame. */
(function () {
  function syncChromePadding() {
    var pad = 0;
    var bar = document.getElementById('jwConsent');
    if (bar && getComputedStyle(bar).position === 'fixed') pad = Math.max(pad, Math.ceil(bar.getBoundingClientRect().height) + 28);
    var frame = document.querySelector('iframe[name="widgetCta"]');
    if (frame && frame.offsetHeight > 60 && frame.offsetWidth > 120) pad = Math.max(pad, frame.offsetHeight + 8);
    var mobileBar = document.getElementById('jwMobileBar');
    if (mobileBar && !mobileBar.hidden && window.matchMedia('(max-width: 720px)').matches) {
      var lift = parseInt(mobileBar.style.bottom, 10) || 0;
      pad = Math.max(pad, (mobileBar.offsetHeight || 64) + lift);
    }
    document.body.style.paddingBottom = pad ? pad + 'px' : '';
  }
  window.__jwSyncChromePadding = syncChromePadding;
  function arm(frame) {
    if (!frame || frame.getAttribute('data-jw-cta') === '1') return;
    var doc;
    try { doc = frame.contentDocument; } catch (e) { return; }
    if (!doc || !doc.getElementById) return;
    var close = doc.getElementById('ctaDesktopBodyClose') || doc.getElementById('ctaMobileClose');
    if (!close) return;
    frame.setAttribute('data-jw-cta', '1');
    var style = doc.createElement('style');
    style.textContent = '#ctaDesktopBodyClose,#ctaMobileClose,#ctaDesktopPropertyListViewClose{min-width:44px;min-height:44px;display:flex;align-items:center;justify-content:center;touch-action:manipulation;}#ctaDesktopBodyClose svg,#ctaMobileClose svg,#ctaDesktopPropertyListViewClose svg{pointer-events:none;}';
    (doc.head || doc.documentElement).appendChild(style);
    doc.addEventListener('click', function (e) {
      var node = e.target && e.target.closest ? e.target.closest('#ctaDesktopBodyClose, #ctaMobileClose, #ctaDesktopPropertyListViewClose') : null;
      if (!node) return;
      window.setTimeout(function () {
        if (frame.offsetWidth > 100 && frame.offsetHeight > 100 && typeof node.onclick === 'function') {
          try { node.onclick(); } catch (err) {}
        }
        if (frame.offsetWidth > 100 && frame.offsetHeight > 100) {
          frame.style.cssText = 'width:70px;height:70px;overflow:hidden;position:fixed;bottom:5px;right:5px;z-index:2147483647;border:0;display:block;';
        }
        syncChromePadding();
      }, 80);
    }, true);
    syncChromePadding();
  }
  function scan() {
    var frame = document.querySelector('iframe[name="widgetCta"]');
    if (frame) arm(frame);
    syncChromePadding();
  }
  scan();
  var tries = 0;
  var timer = window.setInterval(function () {
    scan();
    tries += 1;
    var frame = document.querySelector('iframe[name="widgetCta"]');
    if (tries > 30 || (frame && frame.getAttribute('data-jw-cta') === '1')) window.clearInterval(timer);
  }, 500);
  window.addEventListener('resize', syncChromePadding);
})();
