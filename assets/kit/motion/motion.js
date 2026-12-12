/* Antler motion helpers, v2. No dependencies. Include with <script src="motion.js" defer></script>. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css = getComputedStyle(document.documentElement);
  function ms(name, fallback) { var v = css.getPropertyValue(name).trim(); return v.endsWith('ms') ? parseFloat(v) : v.endsWith('s') ? parseFloat(v) * 1000 : fallback; }

  /* 1. Scroll reveal */
  function initReveal() {
    document.querySelectorAll('[data-stagger]').forEach(function (g) {
      Array.prototype.slice.call(g.querySelectorAll('.reveal')).forEach(function (el, i) { el.style.setProperty('--i', Math.min(i, 4)); });
    });
    var els = document.querySelectorAll('.reveal');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (el) { el.classList.add('is-in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (el) { io.observe(el); });
  }

  /* 2. AI console steps: AntlerMotion.runSteps(container, {onDone}) */
  function runSteps(box, opts) {
    opts = opts || {};
    var steps = Array.prototype.slice.call(box.querySelectorAll('.ai-step'));
    var gap = ms('--m-step-interval', 900);
    steps.forEach(function (s) { s.setAttribute('data-state', 'todo'); });
    if (reduce) { steps.forEach(function (s) { s.setAttribute('data-state', 'done'); }); if (opts.onDone) opts.onDone(); return; }
    var i = 0;
    (function next() {
      if (i > 0) steps[i - 1].setAttribute('data-state', 'done');
      if (i >= steps.length) { if (opts.onDone) opts.onDone(); return; }
      steps[i].setAttribute('data-state', 'active');
      i++;
      setTimeout(next, gap);
    })();
  }

  /* 3. Chat answer typing: AntlerMotion.typeAnswer(el, text, {dots, onDone}).
     el is the text container; dots is the .typing-dots element (optional). */
  function typeAnswer(el, text, opts) {
    opts = opts || {};
    var per = ms('--m-typing-char', 22), cap = ms('--m-typing-max', 2400), wait = ms('--m-typing-dots-delay', 300);
    if (text.length * per > cap) per = cap / text.length;
    if (reduce) { if (opts.dots) opts.dots.hidden = true; el.textContent = text; if (opts.onDone) opts.onDone(); return; }
    if (opts.dots) opts.dots.hidden = false;
    el.textContent = '';
    setTimeout(function () {
      if (opts.dots) opts.dots.hidden = true;
      var caret = document.createElement('span'); caret.className = 'caret'; caret.setAttribute('aria-hidden', 'true');
      var span = document.createElement('span');
      el.appendChild(span); el.appendChild(caret);
      var n = 0;
      (function tick() {
        span.textContent = text.slice(0, ++n);
        if (n < text.length) setTimeout(tick, per);
        else { caret.classList.add('is-done'); if (opts.onDone) opts.onDone(); }
      })();
    }, wait);
  }

  window.AntlerMotion = { runSteps: runSteps, typeAnswer: typeAnswer, reduced: reduce };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initReveal); else initReveal();
})();
