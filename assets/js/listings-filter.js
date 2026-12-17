/* Filter buttons for /listings/. The page is built with every group in plain HTML
   (scripts/build_listings_index.py), so it reads fine without this file.
   This adds: All, one button per town (with a count), and neighbourhood buttons for
   the town you pick. Real buttons with aria-pressed. #lafontaine style links open
   straight to that group. */
(function () {
  var slot = document.querySelector('[data-listing-filters]');
  if (!slot) return;
  var status = document.querySelector('[data-listing-status]');
  var jump = document.querySelector('.listing-jump');
  var groups = [].slice.call(document.querySelectorAll('.listing-group'));
  if (!groups.length) return;

  var model = groups.map(function (g) {
    var subs = [].slice.call(g.querySelectorAll('.listing-subgroup'));
    return {
      id: g.id,
      el: g,
      name: g.querySelector('h2').firstChild.textContent.trim(),
      count: g.querySelectorAll('.listing-card').length,
      subs: subs.map(function (s) {
        return {
          id: s.id,
          el: s,
          name: s.querySelector('h3').firstChild.textContent.trim(),
          count: s.querySelectorAll('.listing-card').length
        };
      })
    };
  });
  var total = model.reduce(function (n, g) { return n + g.count; }, 0);

  var bar = document.createElement('div');
  bar.className = 'listing-filters';
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', 'Filter homes by town or neighbourhood');
  var rowTop = document.createElement('div');
  rowTop.className = 'listing-filters__row';
  var rowSub = document.createElement('div');
  rowSub.className = 'listing-filters__row listing-filters__row--sub';
  rowSub.setAttribute('role', 'group');
  rowSub.hidden = true;
  bar.appendChild(rowTop);
  bar.appendChild(rowSub);
  slot.appendChild(bar);
  if (jump) jump.hidden = true;

  function chip(label, count, key) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'listing-chip';
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('data-filter', key);
    b.appendChild(document.createTextNode(label + ' '));
    var c = document.createElement('span');
    c.className = 'listing-chip__count';
    c.textContent = count;
    b.appendChild(c);
    b.addEventListener('click', function () { select(key, true); });
    return b;
  }

  rowTop.appendChild(chip('All', total, 'all'));
  model.forEach(function (g) { rowTop.appendChild(chip(g.name, g.count, g.id)); });

  function find(key) {
    for (var i = 0; i < model.length; i++) {
      if (model[i].id === key) return { group: model[i], sub: null };
      for (var j = 0; j < model[i].subs.length; j++) {
        if (model[i].subs[j].id === key) return { group: model[i], sub: model[i].subs[j] };
      }
    }
    return null;
  }

  function select(key, writeHash) {
    var hit = key === 'all' ? null : find(key);
    if (key !== 'all' && !hit) { key = 'all'; }
    var shown = 0;
    model.forEach(function (g) {
      var on = !hit || hit.group === g;
      g.el.hidden = !on;
      g.subs.forEach(function (s) {
        var subOn = on && (!hit || !hit.sub || hit.sub === s);
        s.el.hidden = !subOn;
        if (subOn) shown += s.count;
      });
      if (on && !g.subs.length) shown += g.count;
      if (on && g.subs.length) {
        var own = g.count - g.subs.reduce(function (n, s) { return n + s.count; }, 0);
        if (own && (!hit || !hit.sub)) shown += own;
      }
    });

    [].forEach.call(rowTop.children, function (b) {
      var k = b.getAttribute('data-filter');
      var pressed = k === 'all' ? !hit : !!hit && hit.group.id === k;
      b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    });

    rowSub.innerHTML = '';
    var label = 'All homes';
    if (hit && hit.group.subs.length) {
      rowSub.hidden = false;
      rowSub.setAttribute('aria-label', hit.group.name + ' neighbourhoods');
      rowSub.appendChild(chip('All ' + hit.group.name, hit.group.count, hit.group.id));
      hit.group.subs.forEach(function (s) { rowSub.appendChild(chip(s.name, s.count, s.id)); });
      [].forEach.call(rowSub.children, function (b) {
        var k = b.getAttribute('data-filter');
        var pressed = hit.sub ? hit.sub.id === k : hit.group.id === k;
        b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
      });
    } else {
      rowSub.hidden = true;
    }
    if (hit) label = hit.sub ? hit.sub.name + ', ' + hit.group.name : hit.group.name;
    if (status) status.textContent = 'Showing ' + shown + (shown === 1 ? ' home' : ' homes') + (hit ? ' in ' + label : '') + '.';

    if (writeHash && window.history && history.replaceState) {
      history.replaceState(null, '', key === 'all' ? location.pathname + location.search : '#' + key);
    }
  }

  function fromHash() {
    var key = decodeURIComponent((location.hash || '').replace(/^#/, ''));
    if (key && find(key)) {
      select(key, false);
      var el = document.getElementById(key);
      if (el && el.scrollIntoView) el.scrollIntoView();
    } else {
      select('all', false);
    }
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
