/* Hero demo on service-high-converting-website.html (see getfound-hero.css).
   - splits the URL and the headline into characters so they can type in with opacity only
   - measures where each flying copy starts (on the Google listing) and lands (in the browser)
   - runs the loop: play, hold, crossfade, restart; paused while the hero is off screen or the tab is hidden
   - Replay button, form submit and the name input (typing a name updates the URL) */
(function () {
  var st = document.getElementById('shw-stage');
  if (!st) return;
  var url = document.getElementById('shw-url'),
      nameIn = document.getElementById('name'),
      form = document.getElementById('shw-run'),
      replay = document.getElementById('shw-replay'),
      head = st.querySelector('.shw-shero strong'),
      gl = st.querySelector('.gfh-gl'),
      br = st.querySelector('.shw-br'),
      clock = st.querySelector('.gfh-clock'),
      flyers = Array.prototype.slice.call(st.querySelectorAll('.gfh-fly'));
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var DEFAULT = 'mairamediterraneangrill';
  var domain = DEFAULT + '.com';

  function split(el, text) {
    var i = 0;
    el.textContent = '';
    text.split(' ').forEach(function (word, w, all) {
      var ws = document.createElement('i');
      ws.className = 'gfh-w';
      word.split('').forEach(function (ch) {
        var c = document.createElement('i');
        c.className = 'gfh-c';
        c.style.setProperty('--i', i++);
        c.textContent = ch;
        ws.appendChild(c);
      });
      el.appendChild(ws);
      if (w < all.length - 1) { el.appendChild(document.createTextNode(' ')); i++; }
    });
  }

  if (nameIn && url) {
    nameIn.addEventListener('input', function () {
      domain = (nameIn.value.toLowerCase().replace(/[^a-z0-9]+/g, '') || DEFAULT) + '.com';
      url.textContent = domain; /* plain text now; it types in again on the next loop */
    });
  }
  if (reduce || !gl || !br || !clock) return; /* static finished frame */

  /* position relative to the stage, ignoring any transform in flight */
  function rect(el) {
    var x = 0, y = 0, e = el;
    while (e && e !== st) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight };
  }
  function find(kind, key) { return st.querySelector('[data-gfh-' + kind + '="' + key + '"]'); }

  function layout() {
    var b = rect(br), g = rect(gl);
    if (getComputedStyle(gl).position === 'absolute') {
      st.style.setProperty('--cx', Math.round(b.x + b.w / 2 - (g.x + g.w / 2)) + 'px');
      st.style.setProperty('--cy', Math.round(b.y + b.h / 2 - (g.y + g.h / 2)) + 'px');
    } else { st.style.setProperty('--cx', '0px'); st.style.setProperty('--cy', '0px'); }
    flyers.forEach(function (f) {
      var from = find('src', f.getAttribute('data-from')), to = find('to', f.getAttribute('data-to'));
      if (!from || !to) return;
      var a = rect(from), z = rect(to), text = f.classList.contains('gfh-flyt');
      var s = text ? 1 : a.w / z.w;
      f.style.left = z.x + 'px';
      f.style.top = z.y + 'px';
      f.style.height = z.h + 'px';
      if (!text) f.style.width = z.w + 'px';
      f.style.setProperty('--s', s.toFixed(4));
      f.style.setProperty('--dx', Math.round(a.x - z.x) + 'px');
      f.style.setProperty('--dy', Math.round(a.y + a.h / 2 - (z.h * s) / 2 - z.y) + 'px');
    });
  }

  var timer = 0, started = false;
  function start() {
    clearTimeout(timer); timer = 0;
    started = true;
    layout();
    if (url) split(url, domain);
    st.classList.remove('gfh-run');
    st.classList.remove('gfh-out');
    st.classList.remove('gfh-live');
    void st.offsetWidth;
    st.classList.add('gfh-run');
  }
  function again(wait) {
    if (timer) return;
    st.classList.add('gfh-out');
    timer = setTimeout(start, wait);
  }

  if (head) split(head, head.textContent.trim());
  /* the Live pill popping is the moment the cloche icon turns from thinking to done */
  var live = st.querySelector('.shw-live');
  if (live) live.addEventListener('animationstart', function (e) { if (e.animationName === 'gfh-pop') st.classList.add('gfh-live'); });
  clock.addEventListener('animationend', function (e) { if (e.animationName === 'gfh-clock') again(540); });
  if (replay) replay.addEventListener('click', function () { started ? again(320) : start(); });
  if (form) form.addEventListener('submit', function () { started ? again(320) : start(); });

  var inView = true;
  function pause() { st.classList.toggle('gfh-paused', !inView || document.hidden); }
  if ('IntersectionObserver' in window) {
    inView = false;
    new IntersectionObserver(function (es) {
      inView = es[es.length - 1].isIntersecting;
      pause();
      if (inView && !started) start();
    }, { threshold: 0.15 }).observe(st);
  } else start();
  document.addEventListener('visibilitychange', pause);

  var rz = 0;
  window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(layout, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (started) layout(); });
})();
