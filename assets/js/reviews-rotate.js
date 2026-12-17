/* Rotating review cards. On load, picks 3 reviews at random from this page's pool in
   assets/data/reviews.json and swaps them into the existing review row. The static HTML
   already shows 3 reviews, so no-JS users and crawlers still see reviews. The row height is
   locked before the swap so the page does not shift. */
(function () {
  var rows = document.querySelectorAll('[data-review-pool]');
  if (!rows.length || !window.fetch) return;
  var G_MARK = '<svg class="review-card__g" viewBox="0 0 18 18" width="16" height="16" aria-hidden="true"><path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.3-.2-1.8H9v3.5h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.6z"/><path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.6-1.9.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18z"/><path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8l3-2.3z"/><path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6z"/></svg>';
  var PALETTE = ['#2C4A6E', '#6B3E4A', '#3D5C48', '#5C4A2E', '#3E3A55'];
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }
  function color(name) { var n = 0; name = name || ''; for (var i = 0; i < name.length; i++) n += name.charCodeAt(i); return PALETTE[n % PALETTE.length]; }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var STARS = '<span class="review-card__stars" role="img" aria-label="Rated 5 out of 5">\u2605\u2605\u2605\u2605\u2605</span>';

  function card(r) {
    var google = r.source === 'google';
    var source = '<a class="review-card__source' + (google ? ' review-card__source--google' : '') + '" href="' + esc(r.source_url) + '" target="_blank" rel="noopener">'
      + (google ? G_MARK + '<span>Google</span>' : '<span class="review-card__mark" aria-hidden="true">R</span>RateMyAgent')
      + '<span class="u-clip">, ' + esc(r.name) + '\'s review</span></a>';
    var when = r.date ? ' <time datetime="' + esc(r.date) + '">' + esc(r.date_label) + '</time>' : '';
    var text = esc(r.text).replace(/\n/g, '<br>');
    return '<article class="review-card">' + source
      + '<div class="review-card__who"><span class="review-card__avatar" style="background:' + color(r.name) + '" aria-hidden="true">' + esc(r.name.trim().charAt(0).toUpperCase()) + '</span>'
      + '<div><p class="review-card__name">' + esc(r.name) + '</p><p class="review-card__meta">' + STARS + when + '</p></div></div>'
      + '<p class="review-card__text">' + text + '</p>'
      + (r.role ? '<p class="review-card__role">' + esc(r.role) + '</p>' : '')
      + '</article>';
  }

  fetch('/assets/data/reviews.json', { credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.reviews) return;
    Array.prototype.forEach.call(rows, function (row) {
      var pools = (row.getAttribute('data-review-pool') || '').split(/\s+/);
      var pool = d.reviews.filter(function (r) { return pools.indexOf(r.pool) !== -1; });
      var n = d.show || 3;
      if (pool.length < n) return;
      var pick = shuffle(pool.slice()).slice(0, n);
      var h = row.getBoundingClientRect().height;
      if (h > 0) row.style.minHeight = h + 'px';
      row.innerHTML = pick.map(card).join('');
    });
  }).catch(function () {});
})();
