/* Sell pages: "My promise to you" cards open a detail pop-up (native <dialog>). */
(function () {
  var cards = document.querySelectorAll('.promise-card');
  if (!cards.length) return;
  Array.prototype.forEach.call(cards, function (c) {
    var d = document.getElementById('promise-' + c.getAttribute('data-promise'));
    if (!d || typeof d.showModal !== 'function') return;
    c.addEventListener('click', function () {
      d.showModal();
      try { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: 'promise_open', promise: c.getAttribute('data-promise') }); } catch (e) {}
    });
    d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.promise-dlg__x')) d.close(); });
    var cta = d.querySelector('a[href="#valuation"]');
    if (cta) cta.addEventListener('click', function () { d.close(); });
    d.addEventListener('close', function () { c.focus({ preventScroll: true }); });
  });
})();
