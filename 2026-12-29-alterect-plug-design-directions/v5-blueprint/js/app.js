/* Blueprint: shell + pages. Data from AP_DATA, logic from AP* globals. */
(function () {
  'use strict';
  var D = window.AP_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.getAttribute('data-page');
  var IC = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>'
  };
  var cars = function (sel) { return APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === sel ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join(''); };
  var fill = function (r) { r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); };
  var mmss = function (s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; };
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* ---------- shell ---------- */
  function shell() {
    var cur = function (p) { return page === p ? ' aria-current="page"' : ''; };
    var sheetNo = { home: 'A-01', stations: 'S-02', charger: 'C-03', quote: 'Q-04' }[page] || 'A-01';
    var h = document.createElement('header'); h.className = 'hdr';
    h.innerHTML = '<div class="wrap hdr-in"><a class="brand" href="index.html" aria-label="Alterect Plug, home"><img class="mark" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="30" height="30"><img class="word" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="136" height="10"><span class="sheet" aria-hidden="true">SHEET ' + sheetNo + ' · REV C</span></a>' +
      '<nav class="nav" id="nav" aria-label="Main"><a href="stations.html"' + cur('stations') + '><span class="n">01</span>Find a charger</a><a href="index.html#chargers"' + cur('charger') + '><span class="n">02</span>Chargers</a><a href="index.html#install"><span class="n">03</span>Install</a><a href="index.html#about"><span class="n">04</span>About</a></nav>' +
      '<a class="holdchip" href="stations.html" hidden data-holdchip></a>' +
      '<a class="qbadge" href="quote.html"' + cur('quote') + '><span>Quote</span><b data-qcount>0</b></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">' + IC.menu + '</button></div>';
    document.body.insertBefore(h, document.body.firstChild);
    var sk = document.createElement('a'); sk.className = 'skip'; sk.href = '#main'; sk.textContent = 'Skip to content'; document.body.insertBefore(sk, h);
    var btn = $('.menu-btn', h), nav = $('#nav', h);
    btn.addEventListener('click', function () { var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o); btn.innerHTML = o ? IC.x : IC.menu; });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.innerHTML = IC.menu; }); });

    var f = document.createElement('footer'); f.className = 'ftr';
    f.innerHTML = '<div class="wrap" style="border-left:1px solid var(--cyan-f)"><div class="ftr-grid">' +
      '<div><a class="brand" href="index.html" aria-label="Alterect Plug, home" style="margin-bottom:10px"><img class="mark" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="30" height="30" loading="lazy"><img class="word" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="136" height="10" loading="lazy"></a><p style="margin:0;max-width:36ch">' + esc(D.brand.tagline) + '</p></div>' +
      '<div><h4>Drivers</h4><ul><li><a href="stations.html">Find a charger</a></li><li><a href="index.html#faq">FAQ</a></li></ul></div>' +
      '<div><h4>Hardware</h4><ul>' + D.products.map(function (p) { return '<li><a href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a></li>'; }).join('') + '<li><a href="quote.html">Request install</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul><li><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></li><li style="padding:8px 0">' + esc(D.brand.city) + '</li><li class="mono" style="font-size:12px;padding:8px 0">' + D.brand.standards.join(' / ') + '</li></ul></div>' +
      '</div><div class="ftr-base"><span>&copy; 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div></div>';
    document.body.appendChild(f);
    var mb = document.createElement('nav'); mb.className = 'mbar'; mb.setAttribute('aria-label', 'Quick actions');
    mb.innerHTML = '<a href="stations.html">Find a charger</a><a class="r" href="quote.html#request">Request install</a>'; document.body.appendChild(mb);
    var qc = function () { var n = APQuote.count(); $$('[data-qcount]').forEach(function (e) { e.textContent = n; e.parentNode.classList.toggle('has', n > 0); e.parentNode.setAttribute('aria-label', 'Quote, ' + n + ' item' + (n === 1 ? '' : 's')); }); };
    APQuote.onChange(qc); qc();
    tick(); setInterval(tick, 1000);
  }
  var holdFns = [];
  function tick() {
    var h = APHold.current(), c = $('[data-holdchip]');
    if (c) { if (h) { c.hidden = false; c.textContent = 'HOLD ' + mmss(APHold.remaining()); c.href = 'stations.html?station=' + h.stationId; } else c.hidden = true; }
    holdFns.forEach(function (f) { f(h); });
  }
  function reveal() {
    var els = $$('.rv');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- drawings ---------- */
  var dl = 0;
  function L(tag, attrs, cls, delay) { return '<' + tag + ' class="' + (cls || 'ln') + '" pathLength="1" style="--d:' + (delay != null ? delay : (dl += 0.08)).toFixed(2) + 's" ' + attrs + '/>'; }
  function T(x, y, txt, cls, delay, anchor) { return '<text class="dimt ' + (cls || '') + '" x="' + x + '" y="' + y + '" style="--d:' + delay + 's"' + (anchor ? ' text-anchor="' + anchor + '"' : '') + '>' + esc(txt) + '</text>'; }
  function heroDrawing() {
    dl = 0;
    var s = '<svg viewBox="0 0 760 450" role="img" aria-label="Line drawing of an Alterect charger connected to an electric car, with callouts for Plug and Charge, OCPP and the CCS2 connector"><g class="' + (reduce ? '' : 'draw') + '">';
    // ground + hatch
    s += L('path', 'd="M20 400 H740"', 'ln hv', 0);
    var hatch = ''; for (var x = 30; x < 740; x += 16) hatch += 'M' + x + ' 400 l-10 12 ';
    s += L('path', 'd="' + hatch + '"', 'ln th', 0.1);
    // charger pedestal
    s += L('rect', 'x="90" y="130" width="80" height="270" rx="6"', 'ln', 0.2);
    s += L('rect', 'x="102" y="150" width="56" height="40" rx="2"', 'ln', 0.35);
    s += L('path', 'd="M110 205 H150"', 'ln red', 0.45);
    s += L('circle', 'cx="130" cy="250" r="13"', 'ln', 0.5);
    s += L('circle', 'cx="130" cy="250" r="5"', 'ln th', 0.55);
    s += L('rect', 'x="78" y="400" width="104" height="8"', 'ln th', 0.3);
    // car
    s += L('path', 'd="M250 360 L250 330 Q255 300 300 292 L380 285 Q430 232 500 222 L600 222 Q662 226 702 280 L740 292 Q758 300 758 330 L758 360 L690 360 A50 50 0 0 0 590 360 L380 360 A50 50 0 0 0 280 360 Z"', 'ln hv', 0.6);
    s += L('path', 'd="M398 286 Q440 242 500 234 L545 234 L545 286 Z"', 'ln', 0.9);
    s += L('path', 'd="M556 234 L598 234 Q640 238 672 280 L672 286 L556 286 Z"', 'ln', 0.95);
    s += L('path', 'd="M550 292 V352 M470 300 H492 M625 300 H647"', 'ln th', 1.0);
    s += L('circle', 'cx="330" cy="360" r="40"', 'ln hv', 1.05);
    s += L('circle', 'cx="330" cy="360" r="22"', 'ln', 1.1);
    s += L('circle', 'cx="640" cy="360" r="40"', 'ln hv', 1.1);
    s += L('circle', 'cx="640" cy="360" r="22"', 'ln', 1.15);
    s += L('path', 'd="M256 318 H284"', 'ln red', 1.2);
    // cable
    s += L('path', 'd="M130 263 C130 330 150 392 210 392 C268 392 292 350 300 312"', 'ln red', 1.3);
    s += L('circle', 'cx="300" cy="306" r="6"', 'ln', 1.5);
    // plug & charge handshake arc
    s += L('path', 'd="M132 140 Q 220 40 300 290"', 'dim', 1.7);
    s += '<path d="M132 140 Q 220 40 300 290" fill="none" stroke="#7FD1FF" stroke-width="1" stroke-dasharray="3 5" class="fadein" style="--d:1.9s"/>';
    // callouts
    s += L('path', 'd="M158 160 L210 110 H330"', 'dim', 1.8) + T(214, 104, 'OCPP 2.0.1 · LIVE STATUS', 'c', 2.0);
    s += L('path', 'd="M306 300 L360 168 H470"', 'dim', 1.9) + T(364, 162, 'CCS2 / TYPE 2 PORT', '', 2.1);
    s += T(186, 66, 'ISO 15118 PLUG & CHARGE', 'r', 2.2);
    // dimension: kW range
    s += L('path', 'd="M90 425 V438 M170 425 V438 M90 432 H170"', 'dim', 2.0) + T(130, 448, '7.4 TO 360 kW', '', 2.2, 'middle');
    s += L('path', 'd="M250 425 V438 M758 425 V438 M250 432 H758"', 'dim', 2.1) + T(504, 448, 'ANY EV · ANY NETWORK · ONE WALLET', 'c', 2.3, 'middle');
    s += T(24, 30, 'ELEVATION A · NOT TO SCALE', '', 0.2);
    s += '</g></svg>';
    return s;
  }

  // charger elevation with numbered parts
  var PARTS = ['Output', 'Type', 'Voltage', 'Amperage', 'Cable', 'Warranty'];
  function chargerDrawing(p) {
    dl = 0;
    var G = { 'home-pro': { x: 160, y: 120, w: 120, h: 170, r: 14, n: 1, base: false }, 'commercial-dual': { x: 160, y: 70, w: 120, h: 330, r: 8, n: 2, base: true }, 'ultra-dc': { x: 140, y: 40, w: 160, h: 360, r: 6, n: 2, base: true, thick: true } }[p.id] || { x: 160, y: 120, w: 120, h: 170, r: 14, n: 1 };
    var x = G.x, y = G.y, w = G.w, h = G.h, cx = x + w / 2, fy = 420;
    var part = function (k, inner, mx, my) { var i = PARTS.indexOf(k) + 1; return '<g class="part" data-part="' + k + '">' + inner + '<g class="fadein" style="--d:1.6s"><circle cx="' + mx + '" cy="' + my + '" r="10" fill="#0C1222" stroke="#7FD1FF" class="mkr"/><text x="' + mx + '" y="' + (my + 4) + '" text-anchor="middle" class="dimt c" style="font-size:10px;opacity:1">' + i + '</text></g></g>'; };
    var s = '<svg viewBox="0 0 440 470" role="img" aria-label="Front elevation drawing of the ' + esc(p.name) + ' with its parts numbered"><g class="' + (reduce ? '' : 'draw') + '">';
    var hatch = ''; for (var hx = 30; hx < 420; hx += 14) hatch += 'M' + hx + ' ' + fy + ' l-9 11 ';
    s += L('path', 'd="M20 ' + fy + ' H420"', 'ln hv', 0) + L('path', 'd="' + hatch + '"', 'ln th', 0.05);
    if (p.id === 'home-pro') { var wh = ''; for (var wy = 60; wy < fy; wy += 14) wh += 'M60 ' + wy + ' l-10 10 '; s += L('path', 'd="M60 40 V' + fy + '"', 'ln hv', 0.05) + L('path', 'd="' + wh + '"', 'ln th', 0.1) + T(66, 36, 'WALL', '', 0.4); }
    // enclosure (warranty)
    s += part('Warranty', L('rect', 'x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + G.r + '"', 'ln hv', 0.15) + (G.base ? L('rect', 'x="' + (x - 12) + '" y="' + (y + h) + '" width="' + (w + 24) + '" height="' + (fy - y - h) + '"', 'ln', 0.25) : ''), x + w - 6, y + 8);
    // display (type)
    var dw = w - 40, dh = G.thick ? 70 : 44;
    s += part('Type', L('rect', 'x="' + (x + 20) + '" y="' + (y + 22) + '" width="' + dw + '" height="' + dh + '" rx="2"', 'ln', 0.3) + T(cx, y + 22 + dh / 2 + 4, p.type + ' ' + p.outputLabel.replace(' to ', '-'), 'c', 1.2, 'middle') + L('path', 'd="M' + (x + 30) + ' ' + (y + dh + 38) + ' H' + (x + w - 30) + '"', 'ln red', 0.4), x + 8, y + 22 + dh / 2);
    // connectors (output) + cables
    var holsters = G.n === 1 ? [[cx, y + h - 42]] : [[x + 28, y + h * 0.5], [x + w - 28, y + h * 0.5]];
    var hs = '', cs = '';
    holsters.forEach(function (o, i) {
      hs += L('circle', 'cx="' + o[0] + '" cy="' + o[1] + '" r="15"', 'ln', 0.45 + i * 0.05) + L('circle', 'cx="' + o[0] + '" cy="' + (o[1] - 4) + '" r="3"', 'ln th', 0.5) + L('circle', 'cx="' + (o[0] - 5) + '" cy="' + (o[1] + 4) + '" r="2.5"', 'ln th', 0.5) + L('circle', 'cx="' + (o[0] + 5) + '" cy="' + (o[1] + 4) + '" r="2.5"', 'ln th', 0.5);
      var dir = G.n === 1 ? 1 : (i ? 1 : -1), ex = G.n === 1 ? x + w + 80 : (i ? x + w + 66 : x - 66);
      cs += L('path', 'd="M' + o[0] + ' ' + (o[1] + 15) + ' C' + o[0] + ' ' + (fy - 20) + ' ' + (ex - dir * 40) + ' ' + (fy - 6) + ' ' + ex + ' ' + (fy - 40) + '"', G.thick ? 'ln hv' : 'ln', 0.7 + i * 0.1) +
        L('rect', 'x="' + (ex - 9) + '" y="' + (fy - 70) + '" width="18" height="32" rx="4"', 'ln', 0.85 + i * 0.1);
    });
    s += part('Output', hs, holsters[0][0] - 24, holsters[0][1] - 20);
    s += part('Cable', cs, G.n === 1 ? x + w + 80 : x + w + 66, fy - 86);
    // supply (voltage) + breaker (amperage)
    var sx = p.id === 'home-pro' ? x + 20 : cx, bx = p.id === 'home-pro' ? 70 : 34;
    var by = p.id === 'home-pro' ? 300 : 250;
    var supply = p.id === 'home-pro' ? 'M' + sx + ' ' + (y + h) + ' V' + (by + 24) + ' H' + (bx + 50) : 'M' + (x - 12) + ' ' + (fy - 30) + ' H' + (bx + 50);
    s += part('Voltage', L('path', 'd="' + supply + '"', 'ln', 1.0) + L('path', 'd="M' + (bx + 52) + ' ' + (p.id === 'home-pro' ? by + 24 : fy - 30) + ' m6 0 q4 -6 8 0 t8 0"', 'ln', 1.05), bx + 70, (p.id === 'home-pro' ? by + 24 : fy - 30) + 18);
    var bby = p.id === 'home-pro' ? by : fy - 80;
    s += part('Amperage', L('rect', 'x="' + bx + '" y="' + bby + '" width="50" height="60" rx="2"', 'ln', 1.1) + L('path', 'd="M' + (bx + 18) + ' ' + (bby + 20) + ' V' + (bby + 40) + ' M' + (bx + 32) + ' ' + (bby + 20) + ' L' + (bx + 26) + ' ' + (bby + 40) + '"', 'ln', 1.15) + (p.id === 'home-pro' ? '' : L('path', 'd="M' + (bx + 25) + ' ' + (bby + 60) + ' V' + fy + '"', 'ln th', 1.15)), bx + 25, bby - 14);
    // width dim
    s += L('path', 'd="M' + x + ' ' + (y - 22) + ' V' + (y - 10) + ' M' + (x + w) + ' ' + (y - 22) + ' V' + (y - 10) + ' M' + x + ' ' + (y - 16) + ' H' + (x + w) + '"', 'dim', 1.3);
    s += T(cx, y - 26, p.segment.toUpperCase(), '', 1.5, 'middle');
    s += '</g></svg>';
    return s;
  }

  /* ---------- HOME ---------- */
  function home() {
    $('#heroDraw').innerHTML = heroDrawing();
    $('#revs').innerHTML = D.problems.map(function (p) {
      return '<div class="revrow rv"><div class="no">R' + p.n + '</div><div class="was"><span class="tag">Today</span><h3>' + esc(p.today) + '</h3><p>' + esc(p.todayText) + '</p></div><div class="now"><span class="tag">Revised</span><h3>' + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></div></div>';
    }).join('');
    loadCalc();
    var near = APStations.withDistance(APStations.filter({ city: 'Hyderabad' })).slice(0, 6);
    $('#miniSched').innerHTML = near.map(function (s, i) { var st = APStations.status(s); return '<a class="ms" href="stations.html?station=' + s.id + '"><span class="idx">S' + pad(i + 1) + '</span><span class="nm">' + esc(s.name) + '</span><span class="kw">' + s.kw + '<small> kW</small></span><span class="meta"><span class="status s-' + st.key + '">' + st.label + '</span> · ' + s.open + '/' + s.stalls + ' open · ' + esc(s.connectors.join(', ')) + ' · ₹' + s.tariff.toFixed(2) + '/kWh · ' + APFmt.km(s.distanceKm) + ' from Hitec City</span></a>'; }).join('');
    $('#metrics').innerHTML = D.metrics.map(function (m) { return '<div><b>' + (m.decimals ? m.value.toFixed(m.decimals) : APFmt.num(m.value)) + esc(m.suffix) + (m.sample ? '<sup>*</sup>' : '') + '</b><span>' + esc(m.label) + '</span></div>'; }).join('');
    $('#units').innerHTML = D.products.map(function (p, i) {
      return '<a class="unit rv" href="charger.html?id=' + p.id + '"><div class="ph"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="700" height="438"><span class="sh">SHEET C-0' + (i + 1) + '</span>' + (i === 1 ? '<span class="hot">' + esc(p.tag) + '</span>' : '') + '</div>' +
        '<div class="body"><div><span class="lbl m">' + esc(p.segment) + ' · ' + p.type + '</span><h3 style="margin-top:6px">' + esc(p.name) + '</h3></div><div><div class="out">' + esc(p.outputLabel.replace(' kW', '')) + '<small>kW' + (p.outputSub ? ' · ' + esc(p.outputSub) : '') + '</small></div></div>' +
        '<div>' + Object.keys(p.specs).map(function (k) { return '<div class="kv"><span>' + esc(k) + '</span><span>' + esc(p.specs[k]) + '</span></div>'; }).join('') + '</div>' +
        '<div class="pr"><b>' + esc(p.priceLabel) + '</b><span>' + esc(p.priceSub || p.priceNote) + '</span></div></div></a>';
    }).join('');
    schematic($('#schem'));
    $('#fquote').innerHTML = '<span>' + esc(D.founder.quote) + '</span>';
    $('#fwho').innerHTML = '<b>' + esc(D.founder.name) + '</b>' + esc(D.founder.title) + ' · ' + esc(D.founder.hq) + ' · Focus: ' + esc(D.founder.focus);
    $('#fstory').innerHTML = D.founder.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('#origin').textContent = D.origin;
    $('#faq').innerHTML = D.faq.map(function (f, i) { return '<details><summary><span class="n">' + pad(i + 1) + '</span>' + esc(f.q) + '<i aria-hidden="true">+</i></summary><p>' + esc(f.a) + '</p></details>'; }).join('');
  }

  function schematic(root) {
    var syms = [
      '<svg viewBox="0 0 30 30" aria-hidden="true"><path class="ln" d="M5 25 L5 8 L15 3 L25 8 L25 25 M10 25 V16 H20 V25 M2 25 H28"/></svg>',
      '<svg viewBox="0 0 30 30" aria-hidden="true"><path class="ln" d="M7 3 H19 L24 8 V27 H7 Z M19 3 V8 H24 M11 14 H20 M11 18 H20 M11 22 H16"/></svg>',
      '<svg viewBox="0 0 30 30" aria-hidden="true"><path class="ln" d="M15 2 V9 M15 21 V28 M10 9 H20 V21 H10 Z M13 13 L18 17"/></svg>',
      '<svg viewBox="0 0 30 30" aria-hidden="true"><path class="ln" d="M9 4 H21 V26 H9 Z M12 8 H18 V13 H12 Z M15 18 m-3 0 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 M23 6 q4 4 0 8 M25 3 q7 7 0 14"/></svg>'];
    var refs = ['Ref: load calculation sheet', 'Ref: DISCOM application', 'Ref: licensed contractor', 'Ref: OCPP 2.0.1 monitoring'];
    root.innerHTML = '<div class="bus" aria-hidden="true"><i></i></div>' + D.installSteps.map(function (s, i) {
      return '<div class="node"><span class="sym">' + syms[i] + '</span><div class="card"><span class="lbl">Step ' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><span class="ref">' + refs[i] + '</span></div></div>';
    }).join('');
    var bus = $('.bus', root), nodes = $$('.node', root);
    function upd() {
      var r = root.getBoundingClientRect(), line = innerHeight * 0.62;
      var p = Math.max(0, Math.min(1, (line - r.top) / r.height));
      bus.style.setProperty('--p', p.toFixed(3));
      nodes.forEach(function (n) { n.classList.toggle('live', n.getBoundingClientRect().top < line); });
    }
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  }

  function loadCalc() {
    var f = $('#loadForm'); if (!f) return;
    function run() {
      var site = f.site.value, supply = f.supply.value;
      var sanc = Math.max(0, parseFloat(f.sanc.value) || 0), peak = Math.max(0, parseFloat(f.peak.value) || 0);
      var pid = site === 'home' ? 'home-pro' : site === 'building' ? 'commercial-dual' : 'ultra-dc';
      var p = D.products.find(function (x) { return x.id === pid; });
      var need = pid === 'ultra-dc' ? 150 : p.outputKw, head = sanc - peak;
      var needsThree = pid !== 'home-pro';
      var max = Math.max(sanc, peak + need) * 1.1 || 1;
      $('#mUsed').style.width = Math.min(100, peak / max * 100) + '%';
      var nd = $('#mNeed'); nd.style.left = Math.min(100, peak / max * 100) + '%'; nd.style.width = Math.min(100 - peak / max * 100, need / max * 100) + '%';
      $('#mSanc').style.left = Math.min(100, sanc / max * 100) + '%';
      $('#mMax').textContent = Math.round(max) + ' kW';
      var v = $('#verdict'), k, h3, txt, warn = false;
      if (needsThree && supply === 'single') {
        warn = true; k = 'Revision needed: supply';
        h3 = p.name + ' needs three-phase';
        txt = 'It runs on 415V three-phase. The DISCOM can convert your connection and we file the application for you.' + (head >= 7.4 ? ' On today\'s single-phase supply, a Home Pro fits.' : '');
      } else if (head >= need) {
        k = 'Fits the supply'; h3 = p.name;
        txt = 'You have about ' + Math.round(head * 10) / 10 + ' kW of headroom and it needs ' + need + ' kW at full output.' + (pid === 'ultra-dc' ? ' Hubs this size usually need a dedicated supply; the survey confirms it.' : '');
      } else {
        warn = true; k = 'Revision needed: load';
        h3 = p.name + ' with a load increase';
        txt = 'It needs ' + need + ' kW and you have about ' + Math.max(0, Math.round(head * 10) / 10) + ' kW spare. Ask for about ' + Math.ceil(need - Math.max(0, head)) + ' kW more sanctioned load; we file it with the DISCOM' + (pid === 'home-pro' ? ', or run the charger on a slower off-peak schedule meanwhile.' : '.');
      }
      nd.classList.toggle('over', warn);
      v.className = 'verdict' + (warn ? ' warn' : '');
      v.innerHTML = '<span class="k">' + (warn ? '<span class="rev">' + k + '</span>' : k) + '</span><h3>' + esc(h3) + '</h3><p>' + esc(txt) + '</p><div class="btn-row" style="margin-top:8px"><a class="btn btn-sm" href="charger.html?id=' + pid + '">Open the spec sheet</a><button class="btn btn-sm btn-red" type="button" data-addq="' + pid + '">Add to quote</button></div>';
    }
    f.addEventListener('input', run); f.addEventListener('change', run);
    f.addEventListener('submit', function (e) { e.preventDefault(); });
    $('#verdict').addEventListener('click', function (e) {
      var b = e.target.closest('[data-addq]'); if (!b) return;
      APQuote.add(b.dataset.addq); APQuote.setSite({ type: f.site.value === 'home' ? 'home' : f.site.value === 'building' ? 'office' : 'highway', supply: f.supply.value === 'single' ? 'single-phase' : 'three-phase' });
      b.textContent = 'Added (' + APQuote.count() + ')';
    });
    run();
  }

  /* ---------- STATIONS ---------- */
  function stations() {
    var state = { kind: null, connector: null, city: 'Hyderabad', availableOnly: false };
    $('#fCity').innerHTML = APStations.cities().map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
    $('#fConn').innerHTML = '<option value="">Any</option>' + D.connectors.map(function (c) { return '<option>' + c + '</option>'; }).join('');
    $$('#fKind input').forEach(function (r) { r.addEventListener('change', function () { state.kind = r.value || null; render(); }); });
    $('#fAvail').addEventListener('click', function () { state.availableOnly = !state.availableOnly; this.setAttribute('aria-pressed', state.availableOnly); render(); });
    $('#fCity').addEventListener('change', function () { state.city = this.value; render(); });
    $('#fConn').addEventListener('change', function () { state.connector = this.value || null; render(); });
    var dlg = $('#sheet'), openId = null, idx = {};
    var COLS = 'ABCDEFGH';
    function gref(s, box) { var p = APStations.project(s, box); return COLS[Math.min(7, Math.floor(p.x / 12.5))] + (Math.min(5, Math.floor(p.y / (100 / 6))) + 1); }
    function render() {
      var all = APStations.filter({ city: state.city }), l = APStations.filter(state), box = APStations.bounds(state.city);
      if (state.city === 'Hyderabad') { l = APStations.withDistance(l); all = APStations.withDistance(all); }
      idx = {}; all.forEach(function (s, i) { idx[s.id] = i + 1; });
      $('#count').textContent = l.length + ' of ' + all.length + ' stations · ' + state.city + (state.city === 'Hyderabad' ? ' · nearest Hitec City first' : '');
      var tb = $('#sched tbody');
      tb.innerHTML = l.length ? l.map(function (s) {
        var st = APStations.status(s);
        return '<tr data-open="' + s.id + '"><td class="idx">S' + pad(idx[s.id]) + '</td><td class="nm">' + esc(s.name) + '<small>' + esc(s.network) + ' · grid ' + gref(s, box) + '</small></td><td class="c-st"><span class="status s-' + st.key + '">' + st.label + '</span> <span class="note">' + s.open + '/' + s.stalls + '</span></td><td class="c-kw">' + s.kw + ' kW ' + s.kind + '</td><td class="c-conn">' + esc(s.connectors.join(', ')) + '</td><td class="c-tar">₹' + s.tariff.toFixed(2) + '</td><td class="c-dist">' + (s.distanceKm != null ? APFmt.km(s.distanceKm) : '—') + '</td>' +
          '<td class="c-meta">' + esc(s.connectors.join(', ')) + ' · ₹' + s.tariff.toFixed(2) + '/kWh' + (s.distanceKm != null ? ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City' : '') + '</td><td class="c-go"><button class="btn btn-sm" type="button" data-open="' + s.id + '" aria-label="Open detail for ' + esc(s.name) + '">Detail ' + IC.arrow + '</button></td></tr>';
      }).join('') : '<tr><td colspan="9"><div class="empty">No station matches. Clear a filter to widen the search.</div></td></tr>';
      // plan
      var P = function (s) { var p = APStations.project(s, box); return { x: 4 + p.x * 0.92, y: 4 + p.y * 0.72 }; };
      var g = '';
      for (var i = 0; i <= 8; i++) g += '<line x1="' + (4 + i * 11.5) + '" y1="4" x2="' + (4 + i * 11.5) + '" y2="76" stroke="rgba(127,209,255,.12)" stroke-width=".2"/>' + (i < 8 ? '<text x="' + (4 + i * 11.5 + 5.75) + '" y="3" fill="#7C8CA8" font-size="1.8" font-family="IBM Plex Mono" text-anchor="middle">' + COLS[i] + '</text>' : '');
      for (var j = 0; j <= 6; j++) g += '<line x1="4" y1="' + (4 + j * 12) + '" x2="96" y2="' + (4 + j * 12) + '" stroke="rgba(127,209,255,.12)" stroke-width=".2"/>' + (j < 6 ? '<text x="2" y="' + (4 + j * 12 + 6.6) + '" fill="#7C8CA8" font-size="1.8" font-family="IBM Plex Mono" text-anchor="middle">' + (j + 1) + '</text>' : '');
      if (state.city === 'Hyderabad') {
        var c = P({ lat: 17.385, lng: 78.4867 }), hc = P(APStations.here);
        g += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="34" ry="27" fill="none" stroke="#7FD1FF" stroke-opacity=".35" stroke-width=".35" stroke-dasharray="1.5 1"/><text x="' + (c.x + 22) + '" y="' + (c.y - 22) + '" fill="#7FD1FF" fill-opacity=".6" font-size="1.9" font-family="IBM Plex Mono">ORR (APPROX.)</text>' +
          '<path d="M' + hc.x + ' ' + (hc.y - 2.2) + ' l2 3.6 h-4 z" fill="none" stroke="#EAF2FF" stroke-width=".35"/><text x="' + (hc.x) + '" y="' + (hc.y + 5.6) + '" fill="#EAF2FF" font-size="1.9" font-family="IBM Plex Mono" text-anchor="middle">DATUM · HITEC CITY</text>';
      }
      var ids = l.map(function (s) { return s.id; }), col = { available: '#5BE3A4', busy: '#FFC24B', full: '#FF6A5E' };
      all.forEach(function (s) {
        var p = P(s), on = ids.indexOf(s.id) >= 0, k = APStations.status(s).key;
        g += '<g class="mk" data-open="' + s.id + '" tabindex="' + (on ? 0 : -1) + '" role="button" aria-label="S' + pad(idx[s.id]) + ' ' + esc(s.name) + ', ' + APStations.status(s).label + '" opacity="' + (on ? 1 : .25) + '">' +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="transparent"/><circle class="ring" cx="' + p.x + '" cy="' + p.y + '" r="1.9" fill="#0C1222" stroke="' + col[k] + '" stroke-width=".5"/><path d="M' + (p.x - 3) + ' ' + p.y + ' h6 M' + p.x + ' ' + (p.y - 3) + ' v6" stroke="' + col[k] + '" stroke-width=".25"/>' +
          '<text x="' + (p.x + 2.6) + '" y="' + (p.y - 1.4) + '" fill="#EAF2FF" font-size="2" font-family="IBM Plex Mono">S' + pad(idx[s.id]) + '</text></g>';
      });
      $('#plan').innerHTML = g;
      $('#planCap').innerHTML = '<span>SITE PLAN · ' + esc(state.city.toUpperCase()) + ' · NOT TO SCALE</span><span>Station data is sample content.</span>';
      if (openId) mark(openId);
    }
    function mark(id) { $$('[data-open]').forEach(function (e) { if (e.tagName === 'TR' || e.classList.contains('mk')) e.classList.toggle('active', e.getAttribute('data-open') === id); }); }
    document.addEventListener('click', function (e) { var t = e.target.closest('[data-open]'); if (t) openSt(t.getAttribute('data-open')); });
    $('#plan').addEventListener('keydown', function (e) { var t = e.target.closest('[data-open]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openSt(t.getAttribute('data-open')); } });

    function bayplan(st) {
      var n = st.stalls, w = Math.min(28, 300 / n), s = '<svg class="bayplan" viewBox="0 0 ' + (n * w + 20) + ' 70" role="img" aria-label="' + st.open + ' of ' + st.stalls + ' stalls open">';
      s += '<line x1="10" y1="60" x2="' + (n * w + 10) + '" y2="60" stroke="#7FD1FF" stroke-width="1"/>';
      for (var i = 0; i < n; i++) {
        var x = 10 + i * w, open = i < st.open;
        s += '<path d="M' + x + ' 60 V12 M' + (x + w) + ' 60 V12" stroke="rgba(127,209,255,.5)" stroke-width=".8" fill="none"/>';
        s += open ? '<rect x="' + (x + 3) + '" y="16" width="' + (w - 6) + '" height="40" fill="none" stroke="#5BE3A4" stroke-width="1" stroke-dasharray="2 2"/><text x="' + (x + w / 2) + '" y="40" fill="#5BE3A4" font-size="7" font-family="IBM Plex Mono" text-anchor="middle">' + (w > 20 ? 'FREE' : 'F') + '</text>'
          : '<rect x="' + (x + 4) + '" y="18" width="' + (w - 8) + '" height="36" rx="5" fill="rgba(180,195,220,.12)" stroke="rgba(180,195,220,.4)" stroke-width=".8"/>';
        s += '<text x="' + (x + w / 2) + '" y="68" fill="#7C8CA8" font-size="6" font-family="IBM Plex Mono" text-anchor="middle">' + (i + 1) + '</text>';
      }
      return s + '</svg>';
    }
    function openSt(id) {
      var st = APStations.get(id); if (!st) return; openId = id; mark(id);
      var s = APStations.status(st), dist = st.city === 'Hyderabad' ? APStations.withDistance([st])[0].distanceKm : null;
      $('#sheetNo').textContent = 'DETAIL S' + pad(idx[id] || 0) + ' · STATION';
      $('#sheetBody').innerHTML = '<div><span class="lbl">' + esc(st.network) + (st.aggregated ? ' · aggregated network' : '') + '</span><h2 id="sheetTitle" style="margin-top:8px">' + esc(st.name) + '</h2><p class="note" style="margin:6px 0 0;font-size:13px">' + esc(st.area) + (dist != null ? ' · ' + APFmt.km(dist) + ' from Hitec City' : '') + '</p></div>' +
        '<div class="box"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span class="status s-' + s.key + '">' + s.label + '</span><span class="note">' + st.open + ' of ' + st.stalls + ' stalls open</span></div>' + bayplan(st) + '</div>' +
        '<dl class="kvt"><div><dt>Output</dt><dd>' + st.kw + ' kW ' + st.kind + '</dd></div><div><dt>Tariff</dt><dd>₹' + st.tariff.toFixed(2) + '/kWh</dd></div><div><dt>Connectors</dt><dd>' + esc(st.connectors.join(', ')) + '</dd></div><div><dt>Hours</dt><dd>' + esc(st.hours) + '</dd></div><div style="grid-column:1/-1;border-right:0"><dt>Amenities</dt><dd>' + esc(st.amenities.join(', ')) + '</dd></div></dl>' +
        '<div class="btn-row"><a class="btn btn-paper" href="https://www.google.com/maps/dir/?api=1&destination=' + st.lat + ',' + st.lng + '" target="_blank" rel="noopener">' + IC.nav + ' Navigate</a></div>' +
        '<div class="box" id="holdBox"></div>' +
        '<div class="box" id="estBox"></div>' +
        '<p class="note" style="margin:0">Station data is sample content.</p>';
      estimate($('#estBox'), st);
      holdUI();
      if (!dlg.open) dlg.showModal();
      history.replaceState(null, '', '?station=' + id);
    }
    function holdUI() {
      var b = $('#holdBox'); if (!b || !openId) return;
      var st = APStations.get(openId), h = APHold.current();
      if (h && h.stationId === openId) { b.className = 'box live'; b.innerHTML = '<span class="lbl" style="color:var(--ok)">Stall held</span><div class="timer" data-timer>' + mmss(APHold.remaining()) + '</div><p class="note" style="margin:0">Real time. When it reaches 00:00 the stall goes back to the queue. One hold at a time.</p><div class="btn-row"><button class="btn btn-sm" type="button" data-release>Release the stall</button></div>'; }
      else if (!st.open) { b.className = 'box'; b.innerHTML = '<span class="lbl">Hold a stall</span><p style="margin:0">All stalls are in use, so none can be held. Pick another station from the schedule.</p>'; }
      else { var o = h ? APStations.get(h.stationId) : null; b.className = 'box'; b.innerHTML = '<span class="lbl">Hold a stall</span><p style="margin:0;color:var(--paper2)">Keeps one stall free for ' + D.settings.holdMinutes + ' minutes while you drive over.' + (o ? ' This replaces your hold at ' + esc(o.name) + '.' : '') + '</p><div class="btn-row"><button class="btn btn-red" type="button" data-hold>Hold a stall for 15 min</button></div>'; }
    }
    var last = null;
    holdFns.push(function (h) { var k = h ? h.stationId : null; if (k !== last) { last = k; holdUI(); return; } var t = $('[data-timer]'); if (t) t.textContent = mmss(APHold.remaining()); });
    dlg.addEventListener('click', function (e) {
      if (e.target.closest('[data-hold]')) { APHold.hold(openId); tick(); var r = $('[data-release]'); if (r) r.focus(); }
      else if (e.target.closest('[data-release]')) { APHold.release(); tick(); }
      else if (e.target === dlg) dlg.close();
    });
    $('#sheetClose').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () { openId = null; mark(null); history.replaceState(null, '', location.pathname); });
    render();
    var q = new URLSearchParams(location.search).get('station'), s0 = q && APStations.get(q);
    if (s0) { if (s0.city !== 'Hyderabad') { state.city = s0.city; $('#fCity').value = s0.city; render(); } openSt(q); }
  }

  function estimate(root, st) {
    var car = 'nexon-ev'; try { car = localStorage.getItem('v5-blueprint:car') || car; } catch (e) {}
    root.innerHTML = '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><span class="lbl">Charge estimate</span><span class="rev">Approximate</span></div>' +
      '<label class="field"><span>Car</span><select class="select" data-car>' + cars(car) + '</select></label>' +
      '<div class="range-row"><label class="flabel" for="eF"><span>From</span><b data-fv></b></label><input type="range" id="eF" min="0" max="95" step="5" value="20" data-f></div>' +
      '<div class="range-row"><label class="flabel" for="eT"><span>To</span><b data-tv></b></label><input type="range" id="eT" min="5" max="100" step="5" value="80" data-t></div>' +
      '<div class="est-out" aria-live="polite"><div class="key"><b data-min></b><span>Time</span></div><div><b data-cost></b><span>Cost</span></div><div><b data-kwh></b><span>Energy</span></div><div><b data-km></b><span>Range added</span></div></div><p class="note" style="margin:0" data-eff></p>';
    var c = $('[data-car]', root), f = $('[data-f]', root), t = $('[data-t]', root);
    function run(e) {
      var a = +f.value, b = +t.value;
      if (b <= a) { if (e && e.target === f) { b = Math.min(100, a + 5); t.value = b; } else { a = Math.max(0, b - 5); f.value = a; } }
      var r = APCharge.estimate({ carId: c.value, kw: st.kw, fromPct: a, toPct: b, tariff: st.tariff });
      $('[data-fv]', root).textContent = a + '%'; $('[data-tv]', root).textContent = b + '%';
      $('[data-min]', root).textContent = APFmt.mins(r.minutes); $('[data-cost]', root).textContent = APFmt.inr(r.cost); $('[data-kwh]', root).textContent = r.kwh.toFixed(1) + ' kWh'; $('[data-km]', root).textContent = Math.round(r.rangeAddedKm) + ' km';
      $('[data-eff]', root).textContent = 'Car accepts up to ' + r.effectiveKw + ' kW here. Approximate; temperature and battery state change it.';
      fill(f); fill(t); try { localStorage.setItem('v5-blueprint:car', c.value); } catch (x) {}
    }
    [c, f, t].forEach(function (el) { el.addEventListener('input', run); }); run();
  }

  /* ---------- CHARGER ---------- */
  function charger() {
    var id = new URLSearchParams(location.search).get('id');
    var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
    var i = D.products.indexOf(p);
    document.title = p.name + ' · Spec sheet · Alterect Plug';
    $('#chZone').innerHTML = '<b>C-0' + (i + 1) + '</b> Spec sheet · ' + esc(p.segment);
    $('#chDraw').innerHTML = chargerDrawing(p) + '<p class="note" id="partRead" aria-live="polite" style="margin:8px 4px 0">Tap a line in the spec list to find the part on the drawing.</p>';
    $('#chSeg').textContent = p.tag;
    $('#chName').textContent = p.name;
    $('#chBlurb').textContent = p.blurb;
    $('#chBest').textContent = p.bestFor;
    $('#chPrice').innerHTML = '<span class="lbl m">Price</span><b>' + esc(p.priceLabel) + '</b>' + (p.priceSub ? '<span>Indicative from ' + esc(p.priceSub) + ' · quoted per site</span>' : '<span>' + esc(p.priceNote) + ' · plus GST</span>');
    var specs = { Output: p.outputLabel + (p.outputSub ? ' (' + p.outputSub + ')' : ''), Type: p.type + (p.type === 'AC' ? ' · Level 2' : ' · fast') };
    Object.keys(p.specs).forEach(function (k) { specs[k] = p.specs[k]; });
    $('#specList').innerHTML = PARTS.map(function (k, n) { return '<li><button type="button" aria-pressed="false" data-part="' + k + '"><span class="i">' + (n + 1) + '</span><span class="k">' + k + '</span><span class="v">' + esc(specs[k]) + '</span></button></li>'; }).join('');
    var draw = $('#chDraw');
    $('#specList').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var on = b.getAttribute('aria-pressed') !== 'true', k = b.dataset.part;
      $$('#specList button').forEach(function (x) { x.setAttribute('aria-pressed', on && x === b); });
      draw.classList.toggle('focus', on);
      $$('.part', draw).forEach(function (g) { g.classList.toggle('on', on && g.dataset.part === k); });
      $('#partRead').textContent = on ? (PARTS.indexOf(k) + 1) + ' · ' + k + ': ' + specs[k] : 'Tap a line in the spec list to find the part on the drawing.';
      if (on && innerWidth < 1000) draw.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
    if (p.imageNote) $('#phNote').textContent = 'Placeholder photo until a real unit photo is supplied.';
    $('#chPhoto').innerHTML = '<img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + '" width="1200" height="800" loading="lazy" style="width:100%;aspect-ratio:16/9;object-fit:cover;border:1px solid var(--cyan-d)">';
    $('#addBtn').addEventListener('click', function () { APQuote.add(p.id); var b = this; b.textContent = 'Added · ' + APQuote.count() + ' in quote'; setTimeout(function () { b.innerHTML = IC.plus + ' Add to quote'; }, 2200); });
    $('#reqBtn').addEventListener('click', function () { if (!APQuote.items().some(function (x) { return x.id === p.id; })) APQuote.add(p.id); location.href = 'quote.html#request'; });
    schematic($('#schem'));

    var c = $('#calc');
    if (p.id === 'home-pro') {
      $('#calcH').textContent = 'Home charging against petrol';
      c.innerHTML = '<div class="calc-in"><label class="field"><span>Car</span><select class="select" id="sCar">' + cars('nexon-ev') + '</select></label><div class="range-row"><label class="flabel" for="sKm"><span>km a month</span><b id="sKmV"></b></label><input type="range" id="sKm" min="200" max="4000" step="100" value="1200"></div>' +
        '<p class="note" style="margin:0"><span class="rev">Sample assumptions</span><br>Home electricity ₹' + D.settings.homeTariff + '/kWh; petrol car ₹' + D.settings.petrolPerKm + '/km. Your slab may differ.</p></div>' +
        '<div class="calc-out" aria-live="polite"><div class="est-out"><div class="key" style="grid-column:1/-1"><b id="sSaved" style="font-size:34px"></b><span>Saved each month</span></div><div><b id="sEv"></b><span>EV at home</span></div><div><b id="sPet"></b><span>Petrol</span></div><div style="grid-column:1/-1;border-right:0"><b id="sYr"></b><span>Saved in a year</span></div></div></div>';
      var run = function () { var km = +$('#sKm').value, r = APCharge.savings({ kmPerMonth: km, carId: $('#sCar').value }); $('#sKmV').textContent = APFmt.num(km) + ' km'; $('#sSaved').textContent = APFmt.inr(r.saved); $('#sEv').textContent = APFmt.inr(r.evCost); $('#sPet').textContent = APFmt.inr(r.petrolCost); $('#sYr').textContent = APFmt.inr(r.saved * 12); fill($('#sKm')); };
      $('#sKm').addEventListener('input', run); $('#sCar').addEventListener('input', run); run();
    } else {
      $('#calcH').textContent = 'Payback for a host';
      var a = APRoi.calc({ productId: p.id }).assumptions;
      var inp = function (id, l, v, st, mn, mx) { return '<label class="field"><span>' + l + '</span><input class="input" type="number" inputmode="decimal" id="' + id + '" value="' + v + '" step="' + st + '" min="' + mn + '" max="' + mx + '"></label>'; };
      c.innerHTML = '<div class="calc-in"><span class="rev">Sample assumptions · edit any value</span><div class="roi">' + inp('rQty', 'Units', 1, 1, 1, 20) + inp('rSes', 'Sessions/day', a.sessionsPerDay, 1, 0, 200) + inp('rKwh', 'kWh/session', a.kwhPerSession, 1, 1, 200) + inp('rTar', 'Tariff ₹/kWh', a.tariff, .5, 0, 60) + inp('rEl', 'Energy ₹/kWh', a.electricityCost, .5, 0, 40) + inp('rFee', 'Platform fee %', a.platformFeePct, 1, 0, 50) + '</div>' +
        '<p class="note" style="margin:0">Install taken as ' + APFmt.inr(a.installEstimate) + ' per unit' + (p.price ? '' : '; hub hardware from ' + p.priceSub) + '. The survey sets the real figures.</p></div>' +
        '<div class="calc-out" aria-live="polite"><div class="est-out"><div class="key" style="grid-column:1/-1"><b id="rPay" style="font-size:34px"></b><span>Payback</span></div><div><b id="rMar"></b><span>Margin / month</span></div><div><b id="rCap"></b><span>Capex</span></div><div><b id="rRev"></b><span>Revenue / month</span></div><div><b id="rEn"></b><span>Energy / month</span></div><div style="grid-column:1/-1;border-right:0"><b id="rFeeO"></b><span>Platform fee / month</span></div></div></div>';
      var runR = function () {
        var v = function (k) { var n = parseFloat($('#' + k).value); return isNaN(n) ? 0 : n; };
        var r = APRoi.calc({ productId: p.id, qty: Math.max(1, v('rQty')), sessionsPerDay: v('rSes'), kwhPerSession: v('rKwh'), tariff: v('rTar'), electricityCost: v('rEl'), platformFeePct: v('rFee') });
        $('#rPay').textContent = r.paybackMonths ? Math.ceil(r.paybackMonths) + ' months' : 'No payback at these inputs'; $('#rMar').textContent = APFmt.inr(r.monthlyMargin); $('#rCap').textContent = APFmt.inr(r.capex); $('#rRev').textContent = APFmt.inr(r.monthlyRevenue); $('#rEn').textContent = APFmt.inr(r.monthlyEnergyCost); $('#rFeeO').textContent = APFmt.inr(r.monthlyFee);
      };
      $$('input', c).forEach(function (x) { x.addEventListener('input', runR); }); runR();
    }
    var rows = [['Sheet', function (x) { return 'C-0' + (D.products.indexOf(x) + 1); }], ['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : ' ' + x.priceNote); }]]
      .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; })).concat([['Best for', function (x) { return x.bestFor; }]]);
    $('#cmp').innerHTML = '<thead><tr><th scope="col"><span class="vh">Spec</span></th>' + D.products.map(function (x) { return '<th scope="col" class="' + (x === p ? 'cur' : '') + '">' + (x === p ? esc(x.name) : '<a href="charger.html?id=' + x.id + '">' + esc(x.name) + '</a>') + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + D.products.map(function (x) { return '<td class="' + (x === p ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
  }

  /* ---------- QUOTE ---------- */
  function quote() {
    var box = $('#bom');
    function render() {
      var its = APQuote.items();
      box.innerHTML = '<div class="bom-h"><span>Item</span><span>Description</span><span>Amount</span></div>' + (its.length ? its.map(function (it, n) {
        var p = it.product;
        return '<div class="bom-r"><span class="no">' + pad(n + 1) + '</span><div class="th"><img src="' + AP_IMG(p.thumb) + '" alt="" width="64" height="64"></div><div><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><h3><a href="charger.html?id=' + p.id + '" style="text-decoration:none">' + esc(p.name) + '</a></h3><span class="amt">' + (it.lineTotal != null ? APFmt.inr(it.lineTotal) : 'Custom quote') + '</span></div>' +
          '<div class="sub">' + esc(p.outputLabel) + ' · ' + p.type + ' · ' + esc(p.priceSub ? 'from ' + p.priceSub + ', quoted per site' : p.priceLabel + ' each ' + p.priceNote) + '</div>' +
          '<div class="ctl"><div class="qty"><button type="button" data-dec="' + it.key + '" aria-label="One fewer"' + (it.qty <= 1 ? ' disabled' : '') + '>' + IC.minus + '</button><output aria-live="polite">' + it.qty + '</output><button type="button" data-inc="' + it.key + '" aria-label="One more">' + IC.plus + '</button></div><button class="rm" type="button" data-rm="' + it.key + '">Remove</button></div></div></div>';
      }).join('') : '<div class="empty" style="margin:14px;"><p style="margin:0 0 14px">No items on the bill of materials yet.</p><div class="btn-row" style="justify-content:center">' + D.products.map(function (p) { return '<a class="btn btn-sm" href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a>'; }).join('') + '</div></div>');
      var t = APQuote.totals();
      $('#totals').innerHTML = '<div class="r"><span>Subtotal' + (t.hasCustom ? ' (priced)' : '') + '</span><span>' + APFmt.inr(t.subtotal) + '</span></div><div class="r"><span>GST ' + D.settings.gstPct + '%</span><span>' + APFmt.inr(t.gst) + '</span></div>' + (t.hasCustom ? '<div class="r"><span>Ultra DC Hub</span><span>Custom quote</span></div>' : '') +
        '<div class="r t"><span>Indicative total</span><span>' + (t.hasCustom && !t.subtotal ? 'Custom quote' : APFmt.inr(t.total) + (t.hasCustom ? ' +' : '')) + '</span></div><p class="note nt" style="margin:0">' + esc(t.note) + '</p>';
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var q = function (k) { return (APQuote.items().find(function (x) { return x.key === k; }) || {}).qty || 1; };
      if (b.dataset.inc) APQuote.setQty(b.dataset.inc, q(b.dataset.inc) + 1); else if (b.dataset.dec) APQuote.setQty(b.dataset.dec, q(b.dataset.dec) - 1); else if (b.dataset.rm) APQuote.remove(b.dataset.rm);
    });
    APQuote.onChange(render); render();
    var sf = $('#siteForm'), site = APQuote.site();
    if (site.type) sf.type.value = site.type; sf.city.value = site.city || 'Hyderabad';
    if (site.supply) { var r = sf.querySelector('input[name=supply][value="' + site.supply + '"]'); if (r) r.checked = true; }
    if (site.parking) sf.parking.value = site.parking;
    sf.addEventListener('change', function () { APQuote.setSite({ type: sf.type.value, city: sf.city.value.trim(), supply: (sf.querySelector('input[name=supply]:checked') || {}).value || '', parking: sf.parking.value }); $('#siteSaved').textContent = 'Saved to your quote.'; });
    sf.addEventListener('submit', function (e) { e.preventDefault(); });
    var rf = $('#reqForm');
    rf.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      [['first', 'Please add your first name.'], ['last', 'Please add your last name.'], ['email', 'Please add an email so we can reply.'], ['scope', 'Please pick the project scope.']].forEach(function (x) {
        var el = rf[x[0]], v = el.value.trim(), ok = !!v && (x[0] !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)), msg = x[1];
        if (x[0] === 'email' && v && !ok) msg = 'That email looks incomplete. Please check it.';
        el.setAttribute('aria-invalid', !ok); $('#e-' + x[0]).textContent = ok ? '' : msg; if (!ok && !bad) bad = el;
      });
      var ph = rf.phone.value.trim();
      if (ph && !/^[+\d][\d\s-]{7,}$/.test(ph)) { rf.phone.setAttribute('aria-invalid', 'true'); $('#e-phone').textContent = 'Please check the phone number.'; if (!bad) bad = rf.phone; } else { rf.phone.removeAttribute('aria-invalid'); $('#e-phone').textContent = ''; }
      if (bad) { bad.focus(); return; }
      $('#reqOk').hidden = false;
      location.href = APRequest.mailto({ first: rf.first.value.trim(), last: rf.last.value.trim(), email: rf.email.value.trim(), phone: ph, scope: rf.scope.value, message: rf.message.value.trim() });
    });
  }

  shell();
  if (page === 'home') home();
  if (page === 'stations') stations();
  if (page === 'charger') charger();
  if (page === 'quote') quote();
  reveal();
})();
