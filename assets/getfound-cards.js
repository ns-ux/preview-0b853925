/* Six job cards (#does) on service-high-converting-website.html.
   1. Pagination dots for the mobile swipe row.
   2. Mobile auto-advance: when a card has finished playing, hold, then slide the row to the next card.
   3. Safety net: if the page's own .agx-sc observer did not pick these cards up, run the same play / loop / reset logic here. */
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
    b.addEventListener('click', function () { quiet(); goTo(i); });
    dots.appendChild(b);
    return b;
  });
  grid.insertAdjacentElement('afterend', dots);

  /* only ever scrolls the row sideways, never the page */
  function goTo(i) {
    var card = cards[i];
    var left = card.offsetLeft - grid.offsetLeft - (grid.clientWidth - card.offsetWidth) / 2;
    grid.scrollTo({ left: Math.max(0, left), behavior: reduce ? 'auto' : 'smooth' });
  }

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
    schedule();
  }
  var tick = 0;
  grid.addEventListener('scroll', function () {
    if (tick) return;
    tick = requestAnimationFrame(function () { tick = 0; mark(); });
  }, { passive: true });
  window.addEventListener('resize', mark);

  /* ---- auto-advance (900px and below, not under reduced motion) ---- */
  var HOLD = 1200, QUIET = 5000;
  var mq = window.matchMedia ? matchMedia('(max-width:900px)') : null;
  /* how long each card takes to finish: its last staggered delay plus the entrance itself */
  var done = cards.map(function (card) {
    var max = 0;
    Array.prototype.forEach.call(card.querySelectorAll('[style*="--d"]'), function (e) {
      var d = parseFloat(e.style.getPropertyValue('--d'));
      if (d > max) max = d;
    });
    return (max + 0.6) * 1000;
  });
  var advT = 0, quietT = 0, quietUntil = 0, half = false;
  function canRun() { return !reduce && !!mq && mq.matches && half && !document.hidden && Date.now() >= quietUntil; }
  function schedule(minWait) {
    clearTimeout(advT); advT = 0;
    if (current < 0 || !canRun()) return;
    var card = cards[current];
    if (!card.classList.contains('on') || !card._gfcOn) return; /* runs again when the card starts playing */
    var wait = Math.max(minWait || 0, card._gfcOn + done[current] + HOLD - Date.now());
    advT = setTimeout(function () {
      advT = 0;
      if (canRun()) goTo((current + 1) % cards.length);
    }, wait);
  }
  /* any touch, swipe, wheel or dot tap: stop, then pick up again after 5s of nothing */
  function quiet() {
    quietUntil = Date.now() + QUIET;
    clearTimeout(advT); advT = 0;
    clearTimeout(quietT);
    quietT = setTimeout(function () { schedule(HOLD); }, QUIET + 30);
  }
  if (!reduce && mq && 'MutationObserver' in window && 'IntersectionObserver' in window) {
    cards.forEach(function (card, i) {
      new MutationObserver(function () {
        card._gfcOn = card.classList.contains('on') ? Date.now() : 0;
        if (i === current) schedule();
      }).observe(card, { attributes: true, attributeFilter: ['class'] });
    });
    ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { grid.addEventListener(ev, quiet, { passive: true }); });
    new IntersectionObserver(function (es) {
      half = es[es.length - 1].intersectionRatio >= 0.5;
      schedule();
    }, { threshold: [0.5] }).observe(grid);
    document.addEventListener('visibilitychange', function () { schedule(); });
    if (mq.addEventListener) mq.addEventListener('change', function () { schedule(); });
    cards.forEach(function (card) { if (card.classList.contains('on')) card._gfcOn = Date.now(); });
  }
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
