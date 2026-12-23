// Laqta's mark, the save notice drawn from it, and the two languages. Shared by every page.
(() => {
  const CORNERS = ["M13 -66V-106H52C81.8 -106 106 -81.8 106 -52V-13H66V-46C66 -57 57 -66 46 -66H13Z", "M-66 13V46C-66 57 -57 66 -46 66H-13V106H-52C-81.8 106 -106 81.8 -106 52V13Z", "M13 66H46C57 66 66 57 66 46V13H106V52C106 81.8 81.8 106 52 106H13Z", "M-52 -106H-13V-66H-46C-57 -66 -66 -57 -66 -46V-13H-106V-52C-106 -81.8 -81.8 -106 -52 -106Z"];
  const DOT = 'M-36 0a36 36 0 1 0 72 0a36 36 0 1 0 -72 0Z';
  const WORD = { ar: { d: 'M149 -448Q127 -448 114 -463Q101 -478 101 -501V-508Q101 -531 114 -546Q127 -561 149 -561Q171 -561 185 -546Q199 -531 199 -508V-501Q198 -478 184.5 -463Q171 -448 149 -448ZM270 -448Q248 -448 235 -463Q222 -478 222 -501V-508Q222 -531 235 -546Q248 -561 270 -561Q292 -561 306 -546Q320 -531 320 -508V-501Q319 -478 305.5 -463Q292 -448 270 -448ZM467 -105V0H453Q411 0 379.5 -11.5Q348 -23 325 -41Q302 -19 271.5 -8Q241 3 210 3Q172 3 133.5 -14.5Q95 -32 70 -70.5Q45 -109 45 -171V-226Q45 -288 70 -326.5Q95 -365 133.5 -382.5Q172 -400 210 -400Q249 -400 287 -382.5Q325 -365 350 -326.5Q375 -288 375 -226V-180Q375 -146 394 -125.5Q413 -105 461 -105ZM264 -173V-223Q264 -251 255.5 -266.5Q247 -282 235 -288.5Q223 -295 210 -295Q198 -295 185.5 -288.5Q173 -282 165 -267Q157 -252 157 -223V-173Q157 -145 165 -129.5Q173 -114 185.5 -108Q198 -102 211 -102Q223 -102 235 -108Q247 -114 255.5 -129.5Q264 -145 264 -173ZM1157 -105V0H1144Q1101 0 1067.5 -12.5Q1034 -25 1010 -48Q988 -25 954.5 -12.5Q921 0 879 0H658V37Q658 64 641.5 82Q625 100 601 100Q578 100 562 82Q546 64 546 37V0H455V-105H546V-568Q546 -595 562 -613Q578 -631 601 -631Q625 -631 641.5 -613Q658 -595 658 -568V-379Q673 -386 692 -390Q711 -394 732 -394H879Q941 -394 982.5 -369.5Q1024 -345 1045.5 -304.5Q1067 -264 1067 -215V-179Q1067 -146 1085.5 -125.5Q1104 -105 1153 -105ZM658 -105H878Q905 -105 922 -114.5Q939 -124 947 -141Q955 -158 955 -180V-213Q955 -236 947 -253Q939 -270 922 -279.5Q905 -289 878 -289H735Q709 -289 691.5 -279.5Q674 -270 666 -253Q658 -236 658 -213ZM1337 -448Q1315 -448 1302 -463Q1289 -478 1289 -501V-508Q1289 -531 1302 -546Q1315 -561 1337 -561Q1358 -561 1372 -546Q1386 -531 1386 -508V-501Q1386 -478 1372 -463Q1358 -448 1337 -448ZM1458 -448Q1436 -448 1423 -463Q1410 -478 1409 -501V-508Q1410 -531 1423 -546Q1436 -561 1458 -561Q1479 -561 1493 -546Q1507 -531 1507 -508V-501Q1507 -478 1493 -463Q1479 -448 1458 -448ZM1145 0V-105H1271Q1260 -121 1250.5 -140.5Q1241 -160 1235.5 -182.5Q1230 -205 1230 -229Q1230 -275 1246 -307Q1262 -339 1287 -359.5Q1312 -380 1341.5 -390Q1371 -400 1398 -400Q1426 -400 1455 -390Q1484 -380 1509.5 -359.5Q1535 -339 1550.5 -307Q1566 -275 1566 -229Q1567 -205 1561 -182.5Q1555 -160 1546 -140.5Q1537 -121 1525 -105H1651V0H1481Q1446 0 1428.5 -5.5Q1411 -11 1398 -21Q1386 -11 1368 -5.5Q1350 0 1315 0ZM1398 -124Q1413 -127 1425.5 -141Q1438 -155 1445 -176Q1452 -197 1452 -221Q1452 -248 1444 -264Q1436 -280 1423.5 -287.5Q1411 -295 1398 -295Q1386 -295 1373 -287.5Q1360 -280 1352 -264Q1344 -248 1344 -221Q1344 -197 1351.5 -176Q1359 -155 1371.5 -141Q1384 -127 1398 -124ZM1639 0V-105H1643Q1692 -105 1711 -125.5Q1730 -146 1730 -180V-568Q1730 -595 1746.5 -613Q1763 -631 1786 -631Q1809 -631 1825 -613Q1841 -595 1841 -568V-179Q1841 -130 1820 -89.5Q1799 -49 1757 -24.5Q1715 0 1652 0Z', b: [45, -631, 1841, 100] }, en: { d: 'M189 -107V-532Q189 -567 173 -586.5Q157 -606 128 -606Q99 -606 83 -586.5Q67 -567 67 -532V-77Q67 -46 81 -23Q95 0 132 0H365Q395 0 412.5 -14Q430 -28 430 -53Q430 -79 412.5 -93Q395 -107 365 -107ZM701 -252Q681 -253 671 -253Q661 -253 656.5 -253Q652 -253 647 -253Q596 -253 560 -246Q524 -239 502 -224Q454 -191 454 -115Q454 -53 489 -21Q524 11 590 11Q633 11 662 -0.5Q691 -12 713 -38Q718 -11 730 -0.5Q742 10 762 10Q788 10 803 -3.5Q818 -17 818 -40V-225Q818 -281 814.5 -306Q811 -331 798 -349Q779 -378 741.5 -391.5Q704 -405 647 -405Q602 -405 563 -395.5Q524 -386 503 -369Q489 -358 489 -336Q489 -318 502 -304.5Q515 -291 532 -291Q540 -291 549 -296Q567 -305 589.5 -310.5Q612 -316 633 -316Q670 -316 685 -303.5Q700 -291 701 -259ZM703 -183V-147Q703 -127 691 -112Q679 -97 661 -89Q643 -81 623 -81Q595 -81 580.5 -92Q566 -103 566 -129Q566 -154 581.5 -165.5Q597 -177 621.5 -180.5Q646 -184 674 -184Q681 -184 687.5 -184Q694 -184 703 -183ZM1159 -22V140Q1159 173 1174 191.5Q1189 210 1216 210Q1244 210 1259 191.5Q1274 173 1274 140V-346Q1274 -369 1263.5 -386.5Q1253 -404 1226 -404Q1201 -404 1190 -394.5Q1179 -385 1173 -359Q1136 -405 1064 -405Q987 -405 945 -355Q903 -305 903 -214V-181Q903 -88 941.5 -39Q980 10 1054 10Q1087 10 1113 2.5Q1139 -5 1159 -22ZM1020 -185V-207Q1020 -258 1036 -281Q1052 -304 1089 -304Q1127 -304 1143 -280Q1151 -269 1154.5 -252.5Q1158 -236 1158 -209L1159 -185Q1159 -135 1142.5 -113Q1126 -91 1088 -91Q1052 -91 1036 -113Q1020 -135 1020 -185ZM1402 -293V-163Q1402 -119 1406.5 -88Q1411 -57 1421 -40Q1450 11 1530 11Q1575 11 1606 3Q1637 -5 1653 -19.5Q1669 -34 1669 -54Q1669 -75 1655.5 -90.5Q1642 -106 1621 -106Q1619 -106 1617.5 -106Q1616 -106 1614 -105Q1595 -100 1586 -98Q1577 -96 1566 -96Q1538 -96 1527.5 -112.5Q1517 -129 1517 -173V-293H1602Q1631 -293 1647 -306.5Q1663 -320 1663 -343Q1663 -368 1647 -381Q1631 -394 1602 -394H1517V-462Q1517 -493 1502.5 -510.5Q1488 -528 1463 -528Q1413 -528 1407 -466L1402 -394H1377Q1354 -394 1338.5 -379.5Q1323 -365 1323 -343Q1323 -321 1338.5 -307Q1354 -293 1377 -293ZM1943 -252Q1923 -253 1913 -253Q1903 -253 1898.5 -253Q1894 -253 1889 -253Q1838 -253 1802 -246Q1766 -239 1744 -224Q1696 -191 1696 -115Q1696 -53 1731 -21Q1766 11 1832 11Q1875 11 1904 -0.5Q1933 -12 1955 -38Q1960 -11 1972 -0.5Q1984 10 2004 10Q2030 10 2045 -3.5Q2060 -17 2060 -40V-225Q2060 -281 2056.5 -306Q2053 -331 2040 -349Q2021 -378 1983.5 -391.5Q1946 -405 1889 -405Q1844 -405 1805 -395.5Q1766 -386 1745 -369Q1731 -358 1731 -336Q1731 -318 1744 -304.5Q1757 -291 1774 -291Q1782 -291 1791 -296Q1809 -305 1831.5 -310.5Q1854 -316 1875 -316Q1912 -316 1927 -303.5Q1942 -291 1943 -259ZM1945 -183V-147Q1945 -127 1933 -112Q1921 -97 1903 -89Q1885 -81 1865 -81Q1837 -81 1822.5 -92Q1808 -103 1808 -129Q1808 -154 1823.5 -165.5Q1839 -177 1863.5 -180.5Q1888 -184 1916 -184Q1923 -184 1929.5 -184Q1936 -184 1945 -183Z', b: [67, -606, 2060, 210] } };
  const $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const mark = (cls = '') => `<svg class="mk ${cls}" viewBox="-106 -106 212 212" aria-hidden="true">${CORNERS.map((d, i) => `<path class="q q${i}" d="${d}"/>`).join('')}<path class="dot" d="${DOT}"/></svg>`;
  const word = (l) => { const { d, b } = WORD[l]; return `<svg class="wd" viewBox="${b[0]} ${b[1]} ${b[2] - b[0]} ${b[3] - b[1]}" aria-hidden="true"><path d="${d}"/></svg>`; };

  // ---- the notice: the same timing as the app's own (crates/engine/src/notice_card.rs) ----
  const T = { lock: 260, open: 200, still: 560, out: 2300, closed: 2600, fade: 2640, end: 2800 };
  const part = (t, a, n) => Math.min(1, Math.max(0, t - a) / n);
  const ease = (x) => (x < .5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);
  const settle = (x) => 1 + 2.25 * (x - 1) ** 3 + 1.25 * (x - 1) ** 2;
  const pose = (t) => ({
    alpha: t >= T.fade ? 1 - part(t, T.fade, T.end - T.fade) : part(t, 0, 110),
    spread: 1 - settle(part(t, 0, T.lock)),
    open: ease(part(t, T.open, T.still - T.open)) * (1 - ease(part(t, T.out, T.closed - T.out))),
    words: part(t, 430, T.still - 430) * (1 - part(t, T.out, 130)),
    dot: Math.max(0, settle(part(t, 90, 220))),
  });
  class Notice {
    /** `host` is an empty box; the notice stands in its middle. */
    constructor(host, scale = 1) {
      this.k = scale;
      host.classList.add('nt');
      host.innerHTML = `<i class="nt-plate"></i>${[0, 2, 1, 3].map((r) => `<svg class="nt-c" viewBox="13 -106 93 93" data-c="${r}"><path d="${CORNERS[0]}"/></svg>`).join('')}<i class="nt-dot"></i><span class="nt-w"></span>`;
      this.host = host; this.plate = host.children[0]; this.cs = $$('.nt-c', host); this.dot = host.querySelector('.nt-dot'); this.w = host.querySelector('.nt-w');
      host.style.setProperty('--k', scale);
    }
    say(lead, strong, tone = '') {
      this.w.innerHTML = `${lead} <b>${strong}</b>`; this.host.dataset.tone = tone;
      const r = this.w.getBoundingClientRect(); this.ww = r.width; this.wh = r.height;
      return this;
    }
    at(t) {
      const p = pose(t), k = this.k, rtl = document.documentElement.dir === 'rtl' ? 1 : -1;
      const shut = 34 * k, pad = 15 * k, gap = 22 * k, mix = (a, b) => a + (b - a) * p.open;
      const W = mix(shut, this.ww + gap + 36 * k), H = mix(shut, 34 * k), far = p.spread * 16 * k, c = mix(shut * 93 / 212, 11 * k);
      const set = (e, x, y, s = '') => { e.style.transform = `translate(-50%,-50%) translate(${x}px,${y}px) ${s}`; };
      this.host.style.opacity = p.alpha;
      this.plate.style.width = `${W + pad * 2}px`; this.plate.style.height = `${H + pad * 2}px`;
      this.cs.forEach((e) => {
        const r = +e.dataset.c, x = r === 0 || r === 1 ? 1 : -1, y = r === 1 || r === 2 ? 1 : -1;
        e.style.width = e.style.height = `${c}px`;
        set(e, x * (W / 2 - c / 2 + far), y * (H / 2 - c / 2 + far), `rotate(${r * 90}deg)`);
      });
      this.dot.style.width = this.dot.style.height = `${mix(shut * 72 / 212, 9 * k)}px`;
      set(this.dot, rtl * mix(0, W / 2 - 22 * k), 0, `scale(${p.dot})`);
      set(this.w, -rtl * (gap / 2), 0); this.w.style.opacity = p.words;
    }
    play(done) {
      cancelAnimationFrame(this.raf); const t0 = performance.now();
      const step = (now) => { const t = Math.max(0, now - t0); this.at(Math.min(t, T.end)); if (t < T.end) this.raf = requestAnimationFrame(step); else done?.(); };
      this.raf = requestAnimationFrame(step);
    }
    hold() { cancelAnimationFrame(this.raf); this.at(1400); }
  }

  // ---- Arabic is what the page is written in; data-en carries the English ----
  let lang = 'ar'; const after = [];
  const texts = $$('[data-en]'); texts.forEach((e) => { e._ar = e.innerHTML; });
  const attrs = $$('[data-en-label]'); attrs.forEach((e) => { e._ar_label = e.getAttribute('aria-label') || e.alt || ''; });
  const srcs = $$('[data-en-src]'); srcs.forEach((e) => { e._ar_src = e.getAttribute('src'); });
  const title = document.title;
  function setLang(l) {
    lang = l; const h = document.documentElement; h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr';
    texts.forEach((e) => { e.innerHTML = l === 'ar' ? e._ar : e.dataset.en; });
    attrs.forEach((e) => { const v = l === 'ar' ? e._ar_label : e.dataset.enLabel; if (e.tagName === 'IMG') e.alt = v; else e.setAttribute('aria-label', v); });
    srcs.forEach((e) => { e.src = l === 'ar' ? e._ar_src : e.dataset.enSrc; });
    document.title = l === 'ar' ? title : (document.body.dataset.enTitle || title);
    $$('[data-word]').forEach((e) => { e.innerHTML = word(l); });
    $$('.lang').forEach((e) => { e.textContent = l === 'ar' ? 'English' : 'العربية'; e.lang = l === 'ar' ? 'en' : 'ar'; });
    try { localStorage.setItem('laqta-lang', l); } catch { /* private window */ }
    after.forEach((f) => f(l));
  }
  $$('[data-mark]').forEach((e) => { e.innerHTML = mark(); });
  $$('.lang').forEach((e) => e.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar')));
  let first = new URLSearchParams(location.search).get('lang');
  if (!first) try { first = localStorage.getItem('laqta-lang'); } catch { /* private window */ }
  window.Laqta = { CORNERS, DOT, mark, word, Notice, pose, T, still: matchMedia('(prefers-reduced-motion: reduce)').matches, get lang() { return lang; }, onLang(f) { after.push(f); f(lang); }, start() { setLang(first === 'en' ? 'en' : 'ar'); } };
})();
