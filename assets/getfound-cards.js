/* Six job cards (#does) on service-high-converting-website.html.
   1. Pagination dots for the mobile swipe row.
   2. Safety net: if the page's own .agx-sc observer did not pick these cards up, run the same play / loop / reset logic here. */
(function () {
  var grid = document.querySelector('.agx.gfc');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.querySelectorAll('.agx-sc'));
  if (!cards.length) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---- dots ---- */
  var dots = document.createElement('div');
  dots.className = 'gfc-dots';
  dots.setAttribute('role', 'group');
  dots.setAttribute('aria-label', 'Choose a card');
  var btns = cards.map(function (card, i) {
    var b = document.createElement('button');
    var h = card.querySelector('.agx-cap h3');
    b.type = 'button';
    b.setAttribute('aria-label', 'Card ' + (i + 1) + ' of ' + cards.length + (h ? ': ' + h.textContent.trim() : ''));
    b.addEventListener('click', function () {
      var left = card.offsetLeft - grid.offsetLeft - (grid.clientWidth - card.offsetWidth) / 2;
      grid.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
    });
    dots.appendChild(b);
    return b;
  });
  grid.insertAdjacentElement('afterend', dots);

  var current = -1;
  function mark() {
    var mid = grid.scrollLeft + grid.clientWidth / 2, best = 0, gap = Infinity;
    cards.forEach(function (card, i) {
      var c = card.offsetLeft - grid.offsetLeft + card.offsetWidth / 2, d = Math.abs(c - mid);
      if (d < gap) { gap = d; best = i; }
    });
    if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2) best = cards.length - 1;
    if (grid.scrollLeft <= 2) best = 0;
    if (best === current) return;
    current = best;
    btns.forEach(function (b, i) { b.setAttribute('aria-current', i === best ? 'true' : 'false'); });
  }
  var tick = 0;
  grid.addEventListener('scroll', function () {
    if (tick) return;
    tick = requestAnimationFrame(function () { tick = 0; mark(); });
  }, { passive: true });
  window.addEventListener('resize', mark);
  mark();

  /* ---- play on view, loop every 9s, reset on leave (only if the page script missed these cards) ---- */
  function fallback() {
    if (reduce || !('IntersectionObserver' in window)) {
      cards.forEach(function (s) { s.classList.add('on'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var s = e.target;
        if (e.isIntersecting) {
          if (!s._t) {
            s.classList.add('on');
            s._t = setInterval(function () { s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); }, 9000);
          }
        } else { clearInterval(s._t); s._t = 0; s.classList.remove('on'); }
      });
    }, { threshold: 0.35 });
    cards.forEach(function (s) { io.observe(s); });
  }
  var pageHandles = Array.prototype.some.call(document.scripts, function (s) {
    return !s.src && /querySelectorAll\(['"]\.agx-sc['"]\)/.test(s.textContent) && /IntersectionObserver/.test(s.textContent);
  });
  if (!pageHandles) fallback();
})();
