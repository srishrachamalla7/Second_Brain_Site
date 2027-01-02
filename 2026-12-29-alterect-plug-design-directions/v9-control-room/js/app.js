/* v9 Control Room: shared chrome + charts (sparkline, ROI payback, charging curve) */
(function () {
  var D = window.AP_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var I = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };
  var page = location.pathname.split('/').pop() || 'index.html';
  function link(h, l) { return '<a href="' + h + '"' + (h === page ? ' aria-current="page"' : '') + '>' + l + '</a>'; }
  var nav = link('stations.html', 'Find a charger') + link('index.html#hardware', 'Chargers') + link('index.html#install', 'Install') + link('index.html#about', 'About');

  function header() {
    var h = $('#hdr'); if (!h) return; h.className = 'hdr';
    h.innerHTML = '<div class="wrap"><div class="hdr-in"><a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="30" height="30"><img class="wm" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="163" height="12"></a>' +
      '<nav class="nav" aria-label="Main">' + nav + '</nav><div class="hdr-act"><span class="clock" id="clk" aria-label="India Standard Time"></span><a class="qbadge" href="quote.html" aria-label="Quote basket">' + I.doc + '<span>Quote</span><b data-qcount>' + APQuote.count() + '</b></a><button class="menu-btn" aria-expanded="false" aria-controls="mnav" aria-label="Menu">' + I.menu + '</button></div></div>' +
      '<nav class="mnav" id="mnav" aria-label="Mobile">' + nav + '</nav></div>';
    var b = $('.menu-btn', h), m = $('#mnav', h);
    b.addEventListener('click', function () { var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.innerHTML = o ? I.x : I.menu; });
    $$('a', m).forEach(function (a) { a.addEventListener('click', function () { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.innerHTML = I.menu; }); });
    function tick() { var c = $('#clk'); if (c) c.textContent = new Date().toLocaleTimeString('en-IN', { hour12: false, timeZone: 'Asia/Kolkata' }) + ' IST'; }
    tick(); setInterval(tick, 1000);
  }
  function footer() {
    var f = $('#ftr'); if (!f) return; f.className = 'ftr';
    f.innerHTML = '<div class="wrap ftr-in"><div><a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="30" height="30" loading="lazy"><img class="wm" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="163" height="12" loading="lazy"></a><p class="lbl" style="margin-top:14px;max-width:36ch;text-transform:none;letter-spacing:0">' + esc(D.brand.tagline) + '</p></div>' +
      '<div><h4>Operate</h4><p><a href="stations.html">Find a charger</a></p><p><a href="index.html#roi">Host ROI</a></p><p><a href="index.html#depot">Depot planner</a></p></div>' +
      '<div><h4>Deploy</h4><p><a href="index.html#hardware">Chargers</a></p><p><a href="index.html#install">Installation</a></p><p><a href="quote.html">Request install</a></p></div>' +
      '<div><h4>Contact</h4><p><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></p><p style="color:var(--dim)">' + esc(D.brand.city) + '</p><p class="mono" style="color:var(--dim);font-size:.76rem">' + D.brand.standards.join(' / ') + '</p></div>' +
      '<div class="ftr-note"><span>© 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div></div>';
  }
  function mbar() {
    var d = document.createElement('div'); d.className = 'mbar';
    d.innerHTML = '<a class="btn btn-o" href="stations.html">' + I.pin + 'Find a charger</a><a class="btn btn-r" href="quote.html">' + I.bolt + 'Request install</a>';
    document.body.appendChild(d);
  }
  function sync() { $$('[data-qcount]').forEach(function (e) { e.textContent = APQuote.count(); }); }
  var tt;
  function toast(m) { var t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2400); }
  function col(k) { return k === 'available' ? '#3DFF9A' : k === 'busy' ? '#FFB020' : '#E10600'; }
  function mapsUrl(s) { return 'https://www.google.com/maps/dir/?api=1&destination=' + s.lat + ',' + s.lng; }
  function fillRange(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--p', p + '%'); }
  // deterministic pseudo-random
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function hash(str) { var h = 7; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h) + 1; }
  function spark(seed, color, n) {
    var r = rng(seed), pts = [], v = .5; n = n || 24;
    for (var i = 0; i < n; i++) { v = Math.max(.08, Math.min(.95, v + (r() - .48) * .25)); pts.push([i / (n - 1) * 100, 28 - v * 26]); }
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    return '<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"><path d="' + d + ' L100 30 L0 30Z" fill="' + color + '" opacity=".12"/><path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="1.4" vector-effect="non-scaling-stroke"/></svg>';
  }

  /* ROI widget: sliders -> tiles + payback chart (inline SVG) */
  function roiWidget(root, opts) {
    var R = D.settings.roi, pid = opts.productId || 'commercial-dual', a = {};
    function defaults() { a = { sessionsPerDay: R.defaultSessionsPerDay[pid], kwhPerSession: R.defaultKwhPerSession[pid], tariff: R.defaultTariff[pid], electricityCost: R.electricityCost, qty: 1 }; }
    defaults();
    var defs = function () { return [['sessionsPerDay', 'Sessions / day', 1, pid === 'ultra-dc' ? 60 : 24, 1], ['kwhPerSession', 'kWh / session', 5, pid === 'ultra-dc' ? 60 : 40, 1], ['tariff', 'Tariff you charge', 8, 30, .5], ['electricityCost', 'Electricity cost', 4, 15, .5], ['qty', 'Units', 1, 10, 1]]; };
    function fmt(k, v) { return (k === 'tariff' || k === 'electricityCost') ? APFmt.inr(v, 2) + '/kWh' : (k === 'kwhPerSession' ? v + ' kWh' : String(v)); }
    function build() {
      root.innerHTML = '<div class="roi">' +
        '<div class="pnl corner roi-ctrl">' + (opts.switcher ? '<div class="seg-tabs" role="group" aria-label="Charger">' + ['commercial-dual', 'ultra-dc'].map(function (id) { var p = D.products.find(function (x) { return x.id === id; }); return '<button data-p="' + id + '" aria-pressed="' + (id === pid) + '">' + esc(p.name.replace('Alterect ', '')) + '</button>'; }).join('') + '</div>' : '') +
        defs().map(function (d) { return '<div class="sl"><label for="roi-' + d[0] + '">' + d[1] + '<output id="roo-' + d[0] + '"></output></label><input type="range" id="roi-' + d[0] + '" min="' + d[2] + '" max="' + d[3] + '" step="' + d[4] + '" value="' + a[d[0]] + '"></div>'; }).join('') +
        '<p class="assume" id="roiAs"></p></div>' +
        '<div class="roi-out"><div class="tiles" id="roiT"></div><div class="pnl chart"><div class="pnl-h"><span class="t">Cumulative cash · 60 months</span><span class="tag sample">Sample assumptions</span></div><div class="pnl-b" id="roiC"></div></div></div></div>';
      $$('[data-p]', root).forEach(function (b) { b.addEventListener('click', function () { pid = b.dataset.p; defaults(); build(); }); });
      defs().forEach(function (d) { var el = $('#roi-' + d[0], root); fillRange(el); el.addEventListener('input', function () { a[d[0]] = +el.value; fillRange(el); upd(); }); });
      upd();
    }
    function upd() {
      defs().forEach(function (d) { $('#roo-' + d[0], root).textContent = fmt(d[0], a[d[0]]); });
      var r = APRoi.calc({ productId: pid, qty: a.qty, sessionsPerDay: a.sessionsPerDay, kwhPerSession: a.kwhPerSession, tariff: a.tariff, electricityCost: a.electricityCost });
      var p = r.product;
      $('#roiT', root).innerHTML =
        '<div class="pnl tile"><span class="lbl">Revenue / mo</span><b>' + APFmt.inr(r.monthlyRevenue) + '</b></div>' +
        '<div class="pnl tile"><span class="lbl">Energy + fee / mo</span><b>' + APFmt.inr(r.monthlyEnergyCost + r.monthlyFee) + '</b></div>' +
        '<div class="pnl tile ' + (r.monthlyMargin > 0 ? 'hi' : 'neg') + '"><span class="lbl">Margin / mo</span><b>' + APFmt.inr(r.monthlyMargin) + '</b></div>' +
        '<div class="pnl tile ' + (r.paybackMonths && r.paybackMonths <= 60 ? 'hi' : 'neg') + '"><span class="lbl">Payback</span><b>' + (r.paybackMonths ? Math.ceil(r.paybackMonths) + ' mo' : 'None') + '</b></div>';
      $('#roiAs', root).textContent = 'Capex ' + APFmt.inr(r.capex) + ' = hardware ' + (p.price ? p.priceLabel : 'from ' + p.priceSub) + ' + install/civil ' + APFmt.inr(r.assumptions.installEstimate) + ' (sample) per unit. Platform fee ' + r.assumptions.platformFeePct + '%. 30 days a month. Sample assumptions; a site survey gives real numbers.';
      $('#roiC', root).innerHTML = paybackSvg(r);
    }
    function paybackSvg(r) {
      var narrow = root.clientWidth < 560, W = narrow ? 360 : 600, H = narrow ? 220 : 240, L = narrow ? 50 : 64, B = 28, T = 14, Rr = 12, M = 60;
      var vals = []; for (var m = 0; m <= M; m++) vals.push(-r.capex + r.monthlyMargin * m);
      var mn = Math.min(0, Math.min.apply(null, vals)), mx = Math.max(r.capex * .25, Math.max.apply(null, vals));
      var x = function (m) { return L + m / M * (W - L - Rr); }, y = function (v) { return T + (mx - v) / (mx - mn) * (H - T - B); };
      var g = '';
      for (var i = 0; i <= 4; i++) { var v = mn + (mx - mn) * i / 4; g += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#262B33"/><text x="' + (L - 8) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#8A93A3" font-family="Fira Code">' + short(v) + '</text>'; }
      for (var k = 0; k <= M; k += 12) g += '<text x="' + x(k) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10" fill="#8A93A3" font-family="Fira Code">' + (k ? k + 'm' : '0') + '</text>';
      var d = vals.map(function (v, m) { return (m ? 'L' : 'M') + x(m).toFixed(1) + ' ' + y(v).toFixed(1); }).join(' ');
      var be = r.paybackMonths && r.paybackMonths <= M ? r.paybackMonths : null;
      return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Payback chart: ' + (be ? 'break-even at month ' + Math.ceil(be) : 'no break-even within 60 months') + '">' +
        '<defs><linearGradient id="pg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#3DFF9A" stop-opacity=".28"/><stop offset="1" stop-color="#3DFF9A" stop-opacity="0"/></linearGradient><clipPath id="above"><rect x="0" y="0" width="' + W + '" height="' + y(0) + '"/></clipPath><clipPath id="below"><rect x="0" y="' + y(0) + '" width="' + W + '" height="' + H + '"/></clipPath></defs>' + g +
        '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + y(0) + '" y2="' + y(0) + '" stroke="#5D6573" stroke-dasharray="4 4"/>' +
        '<path d="' + d + ' L' + x(M) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="url(#pg)" clip-path="url(#above)"/>' +
        '<path d="' + d + ' L' + x(M) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="#E10600" opacity=".14" clip-path="url(#below)"/>' +
        '<path d="' + d + '" fill="none" stroke="#3DFF9A" stroke-width="2.2"/>' +
        (be ? '<line x1="' + x(be) + '" x2="' + x(be) + '" y1="' + T + '" y2="' + (H - B) + '" stroke="#FFB020" stroke-dasharray="3 3"/><circle cx="' + x(be) + '" cy="' + y(0) + '" r="5" fill="#0E1013" stroke="#FFB020" stroke-width="2"/><text x="' + Math.min(x(be) + 8, W - 120) + '" y="' + (T + 12) + '" font-size="11" fill="#FFB020" font-family="Fira Code">BREAK-EVEN M' + Math.ceil(be) + '</text>' : '<text x="' + (L + 10) + '" y="' + (T + 12) + '" font-size="11" fill="#FF4A3D" font-family="Fira Code">NO BREAK-EVEN WITHIN 60 MONTHS</text>') +
        '</svg>';
    }
    build();
  }
  function short(v) { var a = Math.abs(v), s = v < 0 ? '-' : ''; if (a >= 1e7) return s + '₹' + (a / 1e7).toFixed(1) + 'Cr'; if (a >= 1e5) return s + '₹' + (a / 1e5).toFixed(1) + 'L'; if (a >= 1e3) return s + '₹' + Math.round(a / 1e3) + 'k'; return s + '₹' + Math.round(a); }

  /* charging curve: kW delivered vs state of charge, same model as APCharge.estimate */
  function curveSvg(car, kw) {
    var isDC = kw > 22, eff = Math.min(kw, isDC ? car.dcKw : car.acKw);
    var W = 360, H = 180, L = 40, B = 26, T = 12, Rr = 10, top = eff * 1.1;
    var x = function (s) { return L + s / 100 * (W - L - Rr); }, y = function (k) { return T + (1 - k / top) * (H - T - B); };
    function p(s) {
      var lo = eff * .92, hi = eff * (isDC ? .4 : .9);
      if (s <= 76) return isDC && s < 8 ? lo * (.7 + s / 8 * .3) : lo;
      if (s >= 86) return hi * (s > 96 ? (1 - (s - 96) / 8 * .5) : 1);
      var t = (s - 76) / 10; t = t * t * (3 - 2 * t); return lo + (hi - lo) * t;
    }
    var d = ''; for (var s = 0; s <= 100; s += 2) d += (s ? 'L' : 'M') + x(s).toFixed(1) + ' ' + y(p(s)).toFixed(1) + ' ';
    var g = ''; [0, .5, 1].forEach(function (f) { var k = top * f; g += '<line x1="' + L + '" x2="' + (W - Rr) + '" y1="' + y(k) + '" y2="' + y(k) + '" stroke="#262B33"/><text x="' + (L - 6) + '" y="' + (y(k) + 4) + '" text-anchor="end" font-size="10" fill="#8A93A3" font-family="Fira Code">' + Math.round(k) + '</text>'; });
    [0, 20, 50, 80, 100].forEach(function (s) { g += '<text x="' + x(s) + '" y="' + (H - 8) + '" text-anchor="' + (s === 100 ? 'end' : s === 0 ? 'start' : 'middle') + '" font-size="10" fill="#8A93A3" font-family="Fira Code">' + s + '%</text>'; });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Approximate charging curve for ' + esc(car.name) + ': about ' + Math.round(eff * .92) + ' kW up to 80 percent">' +
      '<rect x="' + x(20) + '" y="' + T + '" width="' + (x(80) - x(20)) + '" height="' + (H - T - B) + '" fill="#3DFF9A" opacity=".06"/>' + g +
      '<text x="' + (x(20) + 4) + '" y="' + (T + 11) + '" font-size="9.5" fill="#3DFF9A" font-family="Fira Code">20→80% WINDOW</text>' +
      '<path d="' + d + 'L' + x(100) + ' ' + y(0) + ' L' + x(0) + ' ' + y(0) + 'Z" fill="#3DFF9A" opacity=".1"/><path d="' + d + '" fill="none" stroke="#3DFF9A" stroke-width="2"/>' +
      '<text x="' + (W - Rr) + '" y="' + (T + 11) + '" text-anchor="end" font-size="9.5" fill="#8A93A3" font-family="Fira Code">kW</text></svg>';
  }

  /* layout: project stations, spread the dense cluster around `here` (fisheye), normalise to 0..1 */
  function layout(list, here) {
    var box = APStations.bounds(list[0] ? list[0].city : 'Hyderabad'), pts = {}, c = here ? APStations.project(here, box) : null, maxR = 1;
    list.forEach(function (s) { var q = APStations.project(s, box); pts[s.id] = q; if (c) maxR = Math.max(maxR, Math.hypot(q.x - c.x, q.y - c.y)); });
    if (c) { pts._here = { x: c.x, y: c.y }; Object.keys(pts).forEach(function (k) { var q = pts[k], dx = q.x - c.x, dy = q.y - c.y, r = Math.hypot(dx, dy); if (r > 0) { var f = maxR * Math.pow(r / maxR, .55) / r; q.x = c.x + dx * f; q.y = c.y + dy * f; } }); }
    var mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9;
    Object.keys(pts).forEach(function (k) { var q = pts[k]; mnx = Math.min(mnx, q.x); mxx = Math.max(mxx, q.x); mny = Math.min(mny, q.y); mxy = Math.max(mxy, q.y); });
    var sx = mxx - mnx || 1, sy = mxy - mny || 1;
    Object.keys(pts).forEach(function (k) { var q = pts[k]; q.x = sx > 1 ? (q.x - mnx) / sx : .5; q.y = sy > 1 ? (q.y - mny) / sy : .5; });
    return pts;
  }
  window.V9 = { layout: layout, $: $, $$: $$, esc: esc, I: I, toast: toast, col: col, mapsUrl: mapsUrl, spark: spark, rng: rng, hash: hash, roiWidget: roiWidget, curveSvg: curveSvg, fillRange: fillRange, sync: sync };
  header(); footer(); mbar(); APQuote.onChange(sync);
})();
