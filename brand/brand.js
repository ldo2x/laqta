// The identity page: the mark you can open, the colours you can copy, the notice you can scrub.
(() => {
  const L = window.Laqta, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const t = (ar, en) => (L.lang === 'ar' ? ar : en);
  const top = $('.top'), solid = () => top.classList.toggle('on', scrollY > innerHeight * .9);
  addEventListener('scroll', solid, { passive: true }); solid();

  // the cover locks once, as the app's opening does
  const cover = $('#cover');
  if (!L.still) { cover.classList.add('out'); setTimeout(() => cover.classList.remove('out'), 350); }

  const aim = $('#aim'), idea = $('.idea-m');
  function open() {
    const far = 1 - aim.value / 100, s = Math.max(0, 1 - far * 1.15);
    idea.querySelectorAll('.q').forEach((q, i) => { const box = q.getBBox(), x = Math.sign(box.x + box.width / 2), y = Math.sign(box.y + box.height / 2); q.setAttribute('transform', `translate(${x * far * 34} ${y * far * 34})`); });
    idea.querySelector('.dot').setAttribute('transform', `scale(${s})`);
  }
  aim.addEventListener('input', open); open();
  $('#plan-m').innerHTML = L.CORNERS.map((d) => `<path class="q" d="${d}"/>`).join('') + `<path class="dot" d="${L.DOT}"/>`;

  const said = $('#copied');
  $$('.strips button').forEach((b) => b.addEventListener('click', async () => {
    const s = b.querySelector('span'), hex = b.dataset.hex;
    try { await navigator.clipboard.writeText(hex); } catch { return; }
    s.textContent = t('انتسخ', 'Copied'); said.textContent = `${t('انتسخ', 'Copied')} ${hex}`;
    clearTimeout(b._t); b._t = setTimeout(() => { s.textContent = hex; }, 1300);
  }));

  const wght = $('#wght');
  wght.addEventListener('input', () => { $('#spec').style.fontWeight = wght.value; $('#wghtn').textContent = wght.value; });

  const KINDS = [[['انحفظت آخر', '5 دقائق'], ['Saved the last', '5 minutes'], ''], [['', 'انحفظت الصورة'], ['', 'Screenshot saved'], ''], [['', 'بدأ التسجيل'], ['', 'Recording started'], 'rec'], [['', 'ما انحفظت الصورة'], ['', 'Screenshot not saved'], 'bad']];
  const n = new L.Notice($('#note'), innerWidth < 700 ? 1.15 : 1.9), time = $('#time'); let kind = 0, run = 0;
  const say = () => { const k = KINDS[kind]; n.say(...k[L.lang === 'ar' ? 0 : 1], k[2]); n.at(+time.value); };
  function play() {
    cancelAnimationFrame(run); const t0 = performance.now();
    const step = (now) => { const x = Math.min(L.T.end, Math.max(0, now - t0)); time.value = x; n.at(x); if (x < L.T.end) run = requestAnimationFrame(step); else run = setTimeout(() => { time.value = 1400; n.at(1400); }, 500); };
    run = requestAnimationFrame(step);
  }
  time.addEventListener('input', () => { cancelAnimationFrame(run); clearTimeout(run); n.at(+time.value); });
  $('#play').addEventListener('click', () => { clearTimeout(run); play(); });
  $$('#kinds button').forEach((b) => b.addEventListener('click', () => { kind = +b.dataset.k; $$('#kinds button').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); say(); if (!L.still) { clearTimeout(run); play(); } }));
  let once = L.still; new IntersectionObserver((e) => { if (e[0].isIntersecting && !once) { once = true; play(); } }, { threshold: .5 }).observe($('.stage'));

  const FILES = [['laqta-logo-ar-dark', 'الشعار بالعربي، للغامق', 'Arabic logo, for dark'], ['laqta-logo-ar-light', 'الشعار بالعربي، للفاتح', 'Arabic logo, for light'], ['laqta-logo-en-dark', 'الشعار بالإنجليزي، للغامق', 'English logo, for dark'], ['laqta-logo-en-light', 'الشعار بالإنجليزي، للفاتح', 'English logo, for light'], ['laqta-mark-gold', 'الرمز، ذهبي', 'Mark, gold'], ['laqta-mark-ink', 'الرمز، حبر', 'Mark, ink'], ['laqta-mark-white', 'الرمز، أبيض', 'Mark, white'], ['laqta-icon', 'أيقونة البرنامج', 'App icon']];
  L.onLang((l) => {
    $$('[data-src-ar]').forEach((i) => { i.src = l === 'ar' ? i.dataset.srcAr : i.dataset.srcEn; });
    $('#list').innerHTML = FILES.map(([f, ar, en]) => `<li><span>${l === 'ar' ? ar : en}</span><a href="kit/${f}.svg" download aria-label="${l === 'ar' ? ar : en} SVG">SVG</a><a href="kit/${f}.png" download aria-label="${l === 'ar' ? ar : en} PNG">PNG</a></li>`).join('');
    document.fonts.ready.then(say);
  });
  L.start();
})();
