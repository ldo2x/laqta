// Laqta's page: the save demo, the sixty bars, the app's screens, the sound lanes.
(() => {
  const L = window.Laqta, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const still = L.still, saver = !!navigator.connection?.saveData;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const seen = (el, f, o) => new IntersectionObserver((es) => es.forEach((e) => f(e.isIntersecting, e)), o).observe(el);

  // ---- the header turns solid once the page moves ----
  const top = $('.top'), solid = () => top.classList.toggle('on', scrollY > 40);
  addEventListener('scroll', solid, { passive: true }); solid();

  // ---- press F8: the notice locks, the last five minutes turn gold, so does the word ----
  const hero = $('#hero'), film = $('#film'), note = new L.Notice($('#note'), 1.1), agot = $('#agot');
  let busy = false, touched = false;
  async function save() {
    if (busy) return; busy = true;
    note.say(...(L.lang === 'ar' ? ['انحفظت آخر', '5 دقائق'] : ['Saved the last', '5 minutes']));
    hero.classList.remove('gone'); hero.classList.add('busy', 'saved');
    if (still) { note.hold(); await wait(2400); note.host.style.opacity = 0; } else await new Promise((r) => note.play(r));
    hero.classList.add('gone'); hero.classList.remove('busy');
    await wait(500); hero.classList.remove('saved'); busy = false;
  }
  $('#press').addEventListener('click', () => { touched = true; save(); });
  addEventListener('keydown', (e) => { if (e.key === 'F8' && !e.repeat) { e.preventDefault(); touched = true; save(); } });
  if (!still && !saver) {
    film.src = innerWidth < 900 ? 'media/hero-s.mp4' : 'media/hero.mp4';
    let on = true; seen(hero, (v) => { on = v; if (v) film.play().catch(() => {}); else film.pause(); });
    // the big hit lands 5.3 s in: once a round, until you press it yourself, the page does it for you
    let last = 0;
    film.addEventListener('timeupdate', () => { const t = film.currentTime; if (on && !touched && last < 5.5 && t >= 5.5 && t < 6.2) save(); last = t; });
  }

  // ---- sixty minutes, a bar each ----
  const len = $('#len'), bars = $('#bars'), mins = $('#mins'), unit = $('#unit');
  bars.innerHTML = '<i></i>'.repeat(60); const bs = [...bars.children];
  let was = 0;
  function dial() {
    const n = 61 - len.value; if (n === was) return; const from = was; was = n;
    mins.textContent = n;
    unit.textContent = L.lang === 'ar' ? (n >= 3 && n <= 10 ? 'دقائق' : 'دقيقة') : n === 1 ? 'minute' : 'minutes';
    len.setAttribute('aria-valuetext', `${n} ${unit.textContent}`);
    bs.forEach((b, i) => { const k = 60 - i; b.style.setProperty('--d', Math.min(40, Math.abs(k - from))); b.classList.toggle('in', k <= n); b.classList.toggle('edge', k === n); });
  }
  len.addEventListener('input', dial);
  L.onLang(() => { was = 0; dial(); });

  // ---- one window, four screens ----
  const steps = $$('.steps article'), pane = $('.pane'), imgs = [...pane.children];
  steps.forEach((s, i) => seen(s, (v) => { if (v) { steps.forEach((x, k) => x.classList.toggle('on', k === i)); imgs.forEach((x, k) => x.classList.toggle('on', k === i)); } }, { rootMargin: '-50% 0px -50% 0px' }));
  addEventListener('pointermove', (e) => { const r = pane.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; pane.style.setProperty('--x', `${e.clientX - r.left}px`); pane.style.setProperty('--y', `${e.clientY - r.top}px`); }, { passive: true });

  // ---- the lanes: talk comes in words, the game in hits; each fades on its own ----
  const N = 460, rnd = (s) => () => ((s = (s * 16807) % 2147483647) / 2147483647);
  function talk(seed, on, off) { const r = rnd(seed), o = []; let live = false, left = 0, w = 0, k = 0; while (o.length < N) { if (left-- <= 0) { live = !live; left = (live ? on : off) * (.5 + r()); } if (k-- <= 0) { k = 2 + r() * 5; w = .3 + r() * .7; } const v = live ? w * (.4 + .6 * r()) : 0; o.push(o.length ? o.at(-1) * .3 + v * .7 : v); } return o; }
  function hits(seed) { const r = rnd(seed), o = []; let h = 0; for (let i = 0; i < N; i++) { if (r() < .05) h = .5 + r() * .5; h *= .86; o.push(Math.min(1, .1 + .1 * r() + h * (.55 + .45 * r()))); } return o; }
  const wave = [talk(11, 26, 30), talk(52, 30, 24), hits(97)], fuzz = Array.from({ length: N }, rnd(5));
  const lanes = $$('.lane').map((el, i) => ({ el, i, c: el.querySelector('canvas'), b: el.querySelector('button'), col: getComputedStyle(el).getPropertyValue('--c'), level: 1, to: 1 }));
  let noise = 1, noiseTo = 1, on = false, t = 0, prev = 0, raf = 0;
  function size() { lanes.forEach((l) => { const d = Math.min(2, devicePixelRatio || 1); l.w = l.c.clientWidth; l.h = l.c.clientHeight; l.c.width = l.w * d; l.c.height = l.h * d; l.g = l.c.getContext('2d'); l.g.setTransform(d, 0, 0, d, 0, 0); }); }
  function draw() {
    lanes.forEach((l) => {
      const { g, w, h } = l, step = w < 700 ? 5 : 7, bw = w < 700 ? 2.5 : 3.5, head = w * .5, off = t * 46;
      g.clearRect(0, 0, w, h); g.fillStyle = l.col;
      const first = Math.floor(off / step), n = Math.ceil(w / step) + 2;
      for (let k = 0; k < n; k++) {
        const x = k * step - (off % step), j = (first + k) % N, v = Math.max(wave[l.i][j], l.i === 0 ? noise * (.13 + .13 * fuzz[j]) : 0) * l.level, bh = Math.max(2.5, v * h * .92);
        g.globalAlpha = x < head ? 1 : .3; g.beginPath(); g.roundRect(x, (h - bh) / 2, bw, bh, bw / 2); g.fill();
      }
      g.globalAlpha = 1; g.fillStyle = '#F3F5F6'; g.fillRect(head - 1, -4, 2, h + 8);
    });
  }
  function loop(now) { const dt = Math.min(.05, (now - prev) / 1000); prev = now; if (!still) t += dt; const go = (a, b) => a + (b - a) * Math.min(1, dt * 11); lanes.forEach((l) => { l.level = go(l.level, l.to); }); noise = go(noise, noiseTo); draw(); if (on) raf = requestAnimationFrame(loop); }
  lanes.forEach((l) => l.b.addEventListener('click', () => { l.to = l.to ? 0 : 1; l.b.setAttribute('aria-pressed', String(!!l.to)); }));
  $('#clean').addEventListener('click', (e) => { noiseTo = noiseTo ? 0 : 1; e.currentTarget.setAttribute('aria-pressed', String(!noiseTo)); });
  size(); draw(); addEventListener('resize', () => { size(); draw(); });
  seen($('.lanes'), (v) => { on = v; cancelAnimationFrame(raf); if (v) { prev = performance.now(); raf = requestAnimationFrame(loop); } });

  // ---- films further down load when near and rest when out of sight ----
  if (!still && !saver) $$('video[data-src]').forEach((v) => seen(v, (y) => { if (y) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }, { rootMargin: '300px 0px' }));

  // ---- a download was pressed: what comes next, and the way to the server ----
  const got = $('#got'), win = /Windows/.test(navigator.userAgent);
  got.classList.toggle('other', !win);
  if (!win) got.setAttribute('aria-labelledby', 'got-n');
  if (got.showModal) $$('[data-dl]').forEach((a) => a.addEventListener('click', (e) => { if (!win) e.preventDefault(); if (!got.open) got.showModal(); }));
  got.addEventListener('click', (e) => { if (e.target === got) got.close(); });

  // ---- the mark closes on the last word ----
  seen($('.end'), (v) => $('.end').classList.toggle('shut', v), { threshold: .35 });
  L.start();
})();
