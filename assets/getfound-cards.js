/* Swipe rows on service-high-converting-website.html: the six job cards (#does) and the What you get cards (#included).
   One shared initialiser, swipeRow(), called once per row with its own timings:
   1. Pagination dots, synced to the scroll position.
   2. Mobile auto-advance: hold, then slide the row to the next card and loop. Pauses on touch or a dot tap,
      resumes after 5s of nothing, runs only while at least half in view with the tab visible, never under reduced motion.
   3. Six job cards only, safety net: if the page's own .agx-sc observer did not pick them up, run the same play / loop / reset logic here. */
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var QUIET = 5000;

  /* o.grid, o.cards: selectors. o.media: where the row is a swipe row. o.align: 'center' or 'start' (matches scroll-snap-align).
     o.hold: ms to wait before sliding on. o.playTime(card, i): optional, ms a card's own demo takes; when given, the hold
     starts once the card (class "on") has finished playing, otherwise it starts when the card arrives. */
  function swipeRow(o) {
    var grid = document.querySelector(o.grid);
    if (!grid) return null;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(o.cards));
    if (!cards.length) return null;
    var timed = typeof o.playTime === 'function';

    /* ---- dots ---- */
    var dots = document.createElement('div');
    dots.className = o.dots || 'gfc-dots';
    dots.setAttribute('role', 'group');
    dots.setAttribute('aria-label', 'Choose a card');
    var btns = cards.map(function (card, i) {
      var b = document.createElement('button');
      var h = card.querySelector('h3');
      b.type = 'button';
      b.setAttribute('aria-label', 'Card ' + (i + 1) + ' of ' + cards.length + (h ? ': ' + h.textContent.trim() : ''));
      b.addEventListener('click', function () { quiet(); goTo(i); });
      dots.appendChild(b);
      return b;
    });
    grid.insertAdjacentElement('afterend', dots);

    /* where the row has to be scrolled for card i to sit in its snap position */
    function target(i) {
      var card = cards[i], x = card.offsetLeft - grid.offsetLeft;
      if (o.align === 'start') return x - (parseFloat(getComputedStyle(grid).scrollPaddingLeft) || 0);
      return x - (grid.clientWidth - card.offsetWidth) / 2;
    }
    /* only ever scrolls the row sideways, never the page */
    function goTo(i) {
      grid.scrollTo({ left: Math.max(0, target(i)), behavior: reduce ? 'auto' : 'smooth' });
    }

    var current = -1, arrived = 0;
    function mark() {
      var best = 0, gap = Infinity;
      cards.forEach(function (card, i) {
        var d = Math.abs(target(i) - grid.scrollLeft);
        if (d < gap) { gap = d; best = i; }
      });
      if (grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2) best = cards.length - 1;
      if (grid.scrollLeft <= 2) best = 0;
      if (best === current) return;
      current = best;
      arrived = Date.now();
      btns.forEach(function (b, i) { b.setAttribute('aria-current', i === best ? 'true' : 'false'); });
      schedule();
    }
    var tick = 0;
    grid.addEventListener('scroll', function () {
      if (tick) return;
      tick = requestAnimationFrame(function () { tick = 0; mark(); });
    }, { passive: true });
    window.addEventListener('resize', mark);

    /* ---- auto-advance ---- */
    var mq = window.matchMedia ? matchMedia(o.media) : null;
    var done = timed ? cards.map(o.playTime) : null;
    var advT = 0, quietT = 0, quietUntil = 0, half = false;
    function canRun() { return !reduce && !!mq && mq.matches && half && !document.hidden && Date.now() >= quietUntil; }
    function schedule(minWait) {
      clearTimeout(advT); advT = 0;
      if (current < 0 || !canRun()) return;
      var from = arrived;
      if (timed) {
        var card = cards[current];
        if (!card.classList.contains('on') || !card._gfcOn) return; /* runs again when the card starts playing */
        from = card._gfcOn + done[current];
      }
      advT = setTimeout(function () {
        advT = 0;
        if (canRun()) goTo((current + 1) % cards.length);
      }, Math.max(minWait || 0, from + o.hold - Date.now()));
    }
    /* any touch, swipe, wheel or dot tap: stop, then pick up again after 5s of nothing */
    function quiet() {
      quietUntil = Date.now() + QUIET;
      clearTimeout(advT); advT = 0;
      clearTimeout(quietT);
      quietT = setTimeout(function () { schedule(Math.min(o.hold, 600)); }, QUIET + 30);
    }
    if (!reduce && mq && 'IntersectionObserver' in window) {
      if (timed && 'MutationObserver' in window) {
        cards.forEach(function (card, i) {
          new MutationObserver(function () {
            card._gfcOn = card.classList.contains('on') ? Date.now() : 0;
            if (i === current) schedule();
          }).observe(card, { attributes: true, attributeFilter: ['class'] });
          if (card.classList.contains('on')) card._gfcOn = Date.now();
        });
      }
      ['touchstart', 'pointerdown', 'wheel'].forEach(function (ev) { grid.addEventListener(ev, quiet, { passive: true }); });
      /* "half in view": half of the row, or half of the screen when the row is taller than the screen */
      new IntersectionObserver(function (es) {
        var e = es[es.length - 1];
        var need = Math.min(e.boundingClientRect.height, window.innerHeight) * 0.5;
        var was = half;
        half = e.isIntersecting && e.intersectionRect.height >= need - 1;
        if (half && !was) arrived = Date.now();
        if (half !== was) schedule();
      }, { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] }).observe(grid);
      document.addEventListener('visibilitychange', function () { if (!document.hidden) arrived = Date.now(); schedule(); });
      if (mq.addEventListener) mq.addEventListener('change', function () { arrived = Date.now(); schedule(); });
    }
    mark();
    return cards;
  }

  /* six job cards: wait for the card's own demo to finish (its last staggered delay plus the entrance), hold 0.5s, slide on */
  var jobs = swipeRow({
    grid: '.agx.gfc', cards: '.agx-sc', media: '(max-width:900px)', align: 'center', hold: 500,
    playTime: function (card) {
      var max = 0;
      Array.prototype.forEach.call(card.querySelectorAll('[style*="--d"]'), function (e) {
        var d = parseFloat(e.style.getPropertyValue('--d'));
        if (d > max) max = d;
      });
      return (max + 0.4) * 1000;
    }
  });

  /* What you get cards: each holds 2s, then the row slides on */
  swipeRow({ grid: '#included .agb', cards: '.agb-c', media: '(max-width:767px)', align: 'start', hold: 2000, dots: 'gfc-dots gfi-dots' });

  /* ---- job cards: play on view, loop, reset on leave (only if the page script missed these cards) ---- */
  if (!jobs) return;
  function fallback() {
    if (reduce || !('IntersectionObserver' in window)) {
      jobs.forEach(function (s) { s.classList.add('on'); });
      return;
    }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var s = e.target;
        if (e.isIntersecting) {
          if (!s._t) {
            s.classList.add('on');
            s._t = setInterval(function () { s.classList.remove('on'); void s.offsetWidth; s.classList.add('on'); }, 6000);
          }
        } else { clearInterval(s._t); s._t = 0; s.classList.remove('on'); }
      });
    }, { threshold: 0.35 });
    jobs.forEach(function (s) { io.observe(s); });
  }
  var pageHandles = Array.prototype.some.call(document.scripts, function (s) {
    return !s.src && /querySelectorAll\(['"]\.agx-sc['"]\)/.test(s.textContent) && /IntersectionObserver/.test(s.textContent);
  });
  if (!pageHandles) fallback();
})();
