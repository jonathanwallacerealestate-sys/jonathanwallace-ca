/* /home-value.html wizard. Posts the existing Netlify forms. Details stay optional. */
(function () {
  var lead = document.getElementById("hvLead");
  var details = document.getElementById("hvDetails");
  if (!lead || !details) return;

  var step1 = document.getElementById("hvStep1");
  var step2 = document.getElementById("hvStep2");
  var step3 = document.getElementById("hvStep3");
  var finish = document.getElementById("hvFinish");
  var townWrap = document.getElementById("hvTownWrap");
  var townSelect = document.getElementById("hvTown");
  var address = document.getElementById("hvAddress");
  var suggest = document.getElementById("hvSuggest");
  var addrErr = document.getElementById("hvAddrErr");
  var outsideNote = document.getElementById("hvOutside");
  var callout = document.getElementById("hvCallout");
  var meter = document.getElementById("hvMeter");
  var placesOn = true;
  var placeId = "";
  var leadSent = false;
  var activeSug = -1;
  var sugTimer = 0;

  var ATTR = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid", "landing_page", "referrer"];
  var SERVICE = ["midland", "penetanguishene", "tiny", "tay", "wasaga", "oro medonte", "severn", "springwater", "orillia"];

  function track(name, extra) {
    try {
      window.dataLayer = window.dataLayer || [];
      var payload = { event: name };
      if (extra) {
        Object.keys(extra).forEach(function (k) { payload[k] = extra[k]; });
      }
      window.dataLayer.push(payload);
    } catch (e) {}
  }

  /* Meta Lead event on a successful lead post (mirrors the seller page). The pixel itself loads through GTM. */
  function whenFbq(fn) {
    if (typeof window.fbq === "function") { fn(); return; }
    var tries = 0;
    var timer = window.setInterval(function () {
      tries += 1;
      if (typeof window.fbq === "function") { window.clearInterval(timer); fn(); }
      else if (tries >= 20) window.clearInterval(timer);
    }, 250);
  }

  function fireLead() {
    var eventId = "hv-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
    whenFbq(function () {
      try { window.fbq("track", "Lead", { content_name: "Home Value" }, { eventID: eventId }); } catch (e) {}
    });
  }

  function norm(text) {
    return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function hasWord(text, word) {
    return (" " + norm(text) + " ").indexOf(" " + word + " ") !== -1;
  }

  function inService(text) {
    return SERVICE.some(function (word) { return hasWord(text, word); });
  }

  function townFrom(text) {
    if (hasWord(text, "midland")) return "Midland";
    if (hasWord(text, "penetanguishene")) return "Penetanguishene";
    if (hasWord(text, "wasaga")) return "Wasaga Beach";
    if (hasWord(text, "tiny")) return "Tiny Township";
    if (hasWord(text, "tay")) return "Tay Township";
    return "";
  }

  function field(form, name) {
    return form.querySelector('[name="' + name + '"]');
  }

  function setHidden(name, value) {
    var nodes = lead.querySelectorAll('[name="' + name + '"]');
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].type === "hidden" || nodes[i].type === "text") nodes[i].value = value || "";
    }
    var copy = details.querySelector('[name="' + name + '"]');
    if (copy && (copy.type === "hidden" || copy.type === "text" || copy.tagName === "TEXTAREA")) copy.value = value || "";
  }

  function readAttr() {
    var stored = {};
    try { stored = JSON.parse(sessionStorage.getItem("jw_hv_attr") || "{}"); } catch (e) {}
    try {
      var shared = JSON.parse(sessionStorage.getItem("jw_attr") || "{}");
      Object.keys(shared).forEach(function (k) { if (shared[k] && !stored[k]) stored[k] = shared[k]; });
    } catch (e) {}
    var q = new URLSearchParams(location.search);
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach(function (k) {
      var v = q.get(k);
      if (v) stored[k] = v;
    });
    if (!stored.landing_page) stored.landing_page = location.pathname + location.search;
    if (!stored.referrer) stored.referrer = document.referrer || "";
    try { sessionStorage.setItem("jw_hv_attr", JSON.stringify(stored)); } catch (e) {}
    ATTR.forEach(function (k) { setHidden(k, stored[k] || ""); });
  }

  function show(panel) {
    [step1, step2, step3].forEach(function (el) { el.classList.remove("is-on"); });
    panel.classList.add("is-on");
    var n = panel === step1 ? 1 : panel === step2 ? 2 : 3;
    [1, 2, 3].forEach(function (i) {
      var pip = document.getElementById("hvPip" + i);
      pip.classList.toggle("is-current", i === n);
      pip.classList.toggle("is-done", i < n);
      if (i === n) pip.setAttribute("aria-current", "step");
      else pip.removeAttribute("aria-current");
    });
    var head = panel.querySelector("h2");
    if (head) head.focus();
    panel.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function applyResult(result) {
    if (!result) return;
    setHidden("normalized_address", result.formatted_address || "");
    setHidden("lat", result.lat || "");
    setHidden("lng", result.lng || "");
    setHidden("postal_code", result.postal_code || "");
    setHidden("municipality", result.municipality || "");
    var blob = (result.municipality || "") + " " + (result.formatted_address || "");
    var town = townFrom(blob);
    if (town) {
      townSelect.value = town;
      townWrap.hidden = true;
      townSelect.required = false;
    } else if (result.municipality) {
      townSelect.value = "Other";
      townWrap.hidden = true;
      townSelect.required = false;
    } else {
      townWrap.hidden = false;
      townSelect.required = true;
    }
    var known = !!(result.municipality || result.formatted_address);
    var outside = known && !inService(blob);
    setHidden("out_of_area", known ? (outside ? "yes" : "no") : "");
    outsideNote.hidden = !outside;
  }

  function lookup(action, query) {
    if (!placesOn) return Promise.resolve(null);
    var url = "/.netlify/functions/places-address?action=" + action + "&" + query;
    return fetch(url).then(function (r) {
      if (r.status === 404) { placesOn = false; return null; }
      return r.ok ? r.json() : null;
    }).then(function (data) {
      if (data && (data.configured === false || data.lookup)) placesOn = false;
      return data;
    }).catch(function () { return null; });
  }

  function clearSuggest() {
    suggest.innerHTML = "";
    suggest.hidden = true;
    address.setAttribute("aria-expanded", "false");
    activeSug = -1;
  }

  function renderSuggest(list) {
    suggest.innerHTML = "";
    if (!list || !list.length) { clearSuggest(); return; }
    list.forEach(function (item, i) {
      var li = document.createElement("li");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("role", "option");
      btn.id = "hvSug" + i;
      btn.textContent = item.description;
      btn.addEventListener("mousedown", function (e) { e.preventDefault(); });
      btn.addEventListener("click", function () { choose(item); });
      li.appendChild(btn);
      suggest.appendChild(li);
    });
    suggest.hidden = false;
    address.setAttribute("aria-expanded", "true");
  }

  function choose(item) {
    address.value = item.description;
    placeId = item.place_id || "";
    clearSuggest();
    if (!placeId) return;
    lookup("details", "place_id=" + encodeURIComponent(placeId)).then(function (data) {
      if (data && data.result) applyResult(data.result);
    });
  }

  address.addEventListener("input", function () {
    placeId = "";
    window.clearTimeout(sugTimer);
    var q = address.value.trim();
    if (q.length < 3 || !placesOn) { clearSuggest(); return; }
    sugTimer = window.setTimeout(function () {
      lookup("autocomplete", "q=" + encodeURIComponent(q)).then(function (data) {
        if (!data || data.configured === false) { clearSuggest(); return; }
        renderSuggest(data.predictions || []);
      });
    }, 250);
  });

  address.addEventListener("keydown", function (e) {
    var buttons = suggest.querySelectorAll("button");
    if (e.key === "ArrowDown" && buttons.length) {
      e.preventDefault();
      activeSug = Math.min(buttons.length - 1, activeSug + 1);
      buttons[activeSug].setAttribute("aria-selected", "true");
      buttons[activeSug].focus();
    } else if (e.key === "Escape") {
      clearSuggest();
    } else if (e.key === "Enter" && suggest.hidden) {
      e.preventDefault();
      document.getElementById("hvAddressNext").click();
    }
  });

  document.addEventListener("click", function (e) {
    if (!suggest.contains(e.target) && e.target !== address) clearSuggest();
  });

  function ensurePlace() {
    addrErr.hidden = true;
    if (!address.value.trim()) {
      addrErr.hidden = false;
      addrErr.textContent = "Enter the property address.";
      address.focus();
      return Promise.resolve(false);
    }
    var pending = placeId
      ? lookup("details", "place_id=" + encodeURIComponent(placeId))
      : lookup("geocode", "q=" + encodeURIComponent(address.value.trim()));
    return pending.then(function (data) {
      if (data && data.result) applyResult(data.result);
      else if (!field(lead, "normalized_address").value) {
        /* Typed address only. Do not invent a municipality. */
        if (!townSelect.value) {
          var guessed = townFrom(address.value);
          if (guessed) townSelect.value = guessed;
        }
        if (!townSelect.value) {
          townWrap.hidden = false;
          townSelect.required = true;
        }
      }
      if (!townSelect.value) {
        addrErr.hidden = false;
        addrErr.textContent = "Choose the town so I know where the home is.";
        townWrap.hidden = false;
        townSelect.required = true;
        townSelect.focus();
        return false;
      }
      return true;
    });
  }

  document.getElementById("hvAddressNext").addEventListener("click", function () {
    ensurePlace().then(function (ok) {
      if (!ok) return;
      track("hv_address", { out_of_area: field(lead, "out_of_area").value || "" });
      if (field(lead, "out_of_area").value === "yes") track("hv_out_of_area");
      show(step2);
    });
  });

  function post(form) {
    return fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    });
  }

  lead.addEventListener("submit", function (e) {
    if (!lead.checkValidity()) return;
    e.preventDefault();
    var btn = document.getElementById("hvContactNext");
    if (leadSent) { show(step3); track("hv_details_step"); return; }
    btn.disabled = true;
    readAttr();
    post(lead).then(function (r) {
      if (!r.ok) throw new Error("post");
      leadSent = true;
      fireLead();
      btn.disabled = false;
      lead.setAttribute("data-beacon", "off"); /* already in the CRM: going Back must not send it twice */
      track("hv_contact_submit", { out_of_area: field(lead, "out_of_area").value || "" });
      show(step3);
      track("hv_details_step");
    }).catch(function () {
      btn.disabled = false;
      lead.submit();
    });
  });

  function checked(name) {
    var node = lead.querySelector('[name="' + name + '"]:checked');
    return node ? node.value : "";
  }

  function refreshExtra() {
    var groups = step3.querySelectorAll("fieldset");
    var n = 0;
    groups.forEach(function (fs) { if (fs.querySelector("input:checked")) n += 1; });
    if (meter) { meter.max = groups.length; meter.value = n; }
    var water = checked("waterfront");
    var lot = checked("lot_size");
    var size = checked("sqft");
    var premium = water === "Yes" || water === "Lake access or view" || lot === "5+ ac" || size === "3,000 to 5,000" || size === "5,000+";
    callout.hidden = !premium;
  }
  step3.addEventListener("change", refreshExtra);

  function copyDetails() {
    var names = ["email", "first_name", "last_name", "address", "property_type", "sqft", "beds", "baths", "timeline", "features", "waterfront", "lot_size", "year_built", "water_source", "sewer", "garage", "kitchen_year", "bathroom_year", "roof_year", "windows_year", "furnace_year", "condition", "reason", "normalized_address", "lat", "lng", "postal_code", "municipality", "out_of_area"];
    ATTR.forEach(function (k) { names.push(k); });
    names.forEach(function (name) {
      var dest = details.querySelector('[name="' + name + '"]');
      if (!dest) return;
      if (dest.type === "radio") return;
      var chosen = lead.querySelector('[name="' + name + '"]:checked');
      if (chosen) dest.value = chosen.value;
      else {
        var src = lead.querySelector('[name="' + name + '"]');
        dest.value = src ? src.value : "";
      }
    });
  }

  document.getElementById("hvDetailsDone").addEventListener("click", function () {
    var btn = document.getElementById("hvDetailsDone");
    btn.disabled = true;
    copyDetails();
    var old = document.getElementById("hvDetailsErr");
    if (old) old.remove();
    post(details).then(function (r) {
      if (!r.ok) throw new Error("post");
      track("hv_details_complete");
      openFinish();
    }).catch(function () {
      btn.disabled = false;
      var err = document.createElement("p");
      err.id = "hvDetailsErr";
      err.setAttribute("role", "alert");
      err.textContent = "Those details didn't send. Please try again, or press \"Not sure, skip\". Your request itself is already in.";
      btn.parentNode.parentNode.insertBefore(err, btn.parentNode);
    });
  });

  document.getElementById("hvSkip").addEventListener("click", function () { openFinish(); });
  document.getElementById("hvBack").addEventListener("click", function () { show(step2); });

  function openFinish() {
    var first = (field(lead, "first_name").value || "").trim();
    var outside = field(lead, "out_of_area").value === "yes";
    document.getElementById("hvFinishTitle").textContent = "We received your request.";
    document.getElementById("hvFinishIn").hidden = outside;
    document.getElementById("hvFinishOut").hidden = !outside;
    var frame = document.getElementById("hvCal");
    if (!outside && frame && !frame.getAttribute("src")) {
      frame.src = "https://calendly.com/jonathan-faristeam/jonathan-wallace-in-home-evaluation-full-cma?hide_event_type_details=1&hide_gdpr_banner=1&background_color=f7f3ec&primary_color=1b1b1b";
    }
    var newsEmail = document.getElementById("hvNewsEmail");
    if (newsEmail && !newsEmail.value) newsEmail.value = field(lead, "email").value || "";
    finish.hidden = false;
    step3.classList.remove("is-on");
    document.getElementById("hvPip3").classList.add("is-done");
    document.getElementById("hvPip3").classList.remove("is-current");
    finish.scrollIntoView({ behavior: "smooth", block: "start" });
    document.getElementById("hvFinishTitle").focus();
  }

  document.querySelectorAll("[data-hv-book]").forEach(function (el) {
    el.addEventListener("click", function () { track("hv_book_click"); });
  });

  var news = document.getElementById("hvNews");
  if (news) {
    news.addEventListener("submit", function (e) {
      if (!news.checkValidity()) return;
      e.preventDefault();
      var btn = news.querySelector("button");
      btn.disabled = true;
      post(news).then(function (r) {
        if (!r.ok) throw new Error("post");
        document.getElementById("hvNewsThanks").hidden = false;
      }).catch(function () { btn.disabled = false; });
    });
  }

  readAttr();
  townWrap.hidden = true;
  townSelect.required = false;
})();
