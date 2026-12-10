// The download page: language, the viewfinder HUD, a shutter per section,
// clips that play only while on screen, the app monitor, the camera roll.
// Still for people who ask for less motion; no clip downloads on data saver.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const AR = '٠١٢٣٤٥٦٧٨٩';
  let lang = 'ar';
  const digits = (s) => (lang === 'ar' ? String(s).replace(/\d/g, (d) => AR[d]) : String(s));
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ---- language: [F8] becomes a key, | a line break ----
  function put(el, text) {
    el.innerHTML = esc(text).replace(/\[([A-Z0-9]+)\]/g, '<span class="key">$1</span>').replace(/\|/g, '<br>');
  }
  const btn = $('#lang');
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.title = l === 'ar' ? 'لقطة' : 'Laqta';
    $$('[data-ar]').forEach((e) => put(e, e.dataset[l]));
    $$('[data-aria-ar]').forEach((e) => e.setAttribute('aria-label', l === 'ar' ? e.dataset.ariaAr : e.dataset.ariaEn));
    const tab = $('.tabs [aria-selected=true]');
    if (tab) $('#monImg').alt = l === 'ar' ? tab.dataset.altAr : tab.dataset.altEn;
    btn.textContent = l === 'ar' ? 'English' : 'العربية';
    counter();
    slide();
    try { localStorage.setItem('laqta-lang', l); } catch (e) { /* private window */ }
  }
  btn.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

  // ---- the HUD: a running REC clock, the buffer filling to five minutes ----
  const t0 = performance.now();
  const clock = $('#clock'), memb = $('#memb'), memt = $('#memt');
  function tick() {
    const s = Math.floor((performance.now() - t0) / 1000);
    clock.textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':');
    // the bar runs ten times faster than the clock, then stays full: it keeps the last 5:00
    const held = Math.min(300, s * 10);
    memb.style.width = `${(held / 300) * 100}%`;
    memt.textContent = `${Math.floor(held / 60)}:${String(held % 60).padStart(2, '0')}`;
  }
  tick();
  setInterval(tick, 1000);

  // ---- shots: the shutter closes, flashes, opens; the brackets lock on the title ----
  const shots = $$('[data-shot]');
  const shotn = $('#shotn');
  let current = 0;
  function counter() {
    const pad = (n) => String(n).padStart(2, '0');
    shotn.textContent = `${lang === 'ar' ? 'لقطة' : 'shot'} ${digits(pad(current + 1))} / ${digits(pad(shots.length))}`;
  }
  // the counter follows whichever section crosses the middle of the screen,
  // however tall it is; the shutter fires once most of a shot is in view
  const mid = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    current = shots.indexOf(e.target);
    counter();
  }), { rootMargin: '-50% 0px -50% 0px' });
  shots.forEach((s) => mid.observe(s));
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const el = e.target;
    if (!e.isIntersecting || el.classList.contains('on')) return;
    if (still) { el.classList.add('on'); return; }
    el.classList.add('snap');
    setTimeout(() => { el.classList.remove('snap'); el.classList.add('flashed', 'on'); }, 170);
  }), { threshold: 0.45 });
  $$('.shot-s').forEach((s) => io.observe(s));

  // ---- clips load when near and play only while on screen ----
  const hero = $('.hero video');
  if (saveData || still) { hero.removeAttribute('autoplay'); hero.pause(); hero.removeAttribute('src'); hero.load(); }
  const vids = $$('video[data-src]');
  if (!saveData && !still) {
    const vio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else if (v.src) v.pause();
    }), { rootMargin: '200px 0px' });
    vids.forEach((v) => vio.observe(v));
  }

  // ---- the app monitor: pick a screen; it moves on by itself until you pick ----
  const tabs = $$('.tabs button');
  const monImg = $('#monImg');
  function pick(b) {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t === b)));
    monImg.classList.add('swap');
    setTimeout(() => {
      monImg.src = b.dataset.img;
      monImg.alt = lang === 'ar' ? b.dataset.altAr : b.dataset.altEn;
      monImg.classList.remove('swap');
    }, still ? 0 : 200);
  }
  let auto = null;
  tabs.forEach((b) => b.addEventListener('click', () => { clearInterval(auto); auto = null; pick(b); }));
  if (!still) {
    new IntersectionObserver((es, obs) => {
      if (!es[0].isIntersecting) return;
      obs.disconnect();
      auto = setInterval(() => {
        const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
        pick(tabs[(i + 1) % tabs.length]);
      }, 4500);
    }, { threshold: 0.4 }).observe($('#app'));
  }

  // ---- the camera roll slides sideways while the page scrolls down ----
  const roll = $('#roll'), strip = $('#strip');
  function slide() {
    const r = roll.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
    const max = Math.max(0, strip.scrollWidth - innerWidth);
    strip.style.transform = `translateX(${(lang === 'ar' ? 1 : -1) * p * max}px)`;
  }
  let ticking = false;
  addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { slide(); ticking = false; });
  }, { passive: true });
  addEventListener('resize', slide);

  // ---- the big shutter: a white flash as the download starts ----
  if (!still) {
    $('#snapDl').addEventListener('click', () => {
      const w = $('#white');
      w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
    });
  }

  let saved = null;
  try { saved = localStorage.getItem('laqta-lang'); } catch (e) { /* private window */ }
  if (saved === 'en') setLang('en');
  else { counter(); slide(); }
})();
