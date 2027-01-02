/* Night Charge: shell + pages. Data from AP_DATA, logic from AP* globals. */
(function () {
  'use strict';
  var D = window.AP_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var page = document.body.getAttribute('data-page');
  var IC = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 8h16M4 16h16"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11l18-8-8 18-2-8-8-2z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>'
  };
  window.NC = { IC: IC, esc: esc };

  /* ---------- shell ---------- */
  function shell() {
    var cur = function (p) { return page === p ? ' aria-current="page"' : ''; };
    var hdr = document.createElement('header');
    hdr.className = 'hdr';
    hdr.innerHTML = '<div class="wrap hdr-in">' +
      '<a class="brand" href="index.html" aria-label="Alterect Plug, home"><img class="mark" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="32" height="32"><img class="word" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="150" height="11"></a>' +
      '<nav class="nav" id="nav" aria-label="Main"><a href="stations.html"' + cur('stations') + '>Find a charger</a><a href="index.html#chargers"' + cur('charger') + '>Chargers</a><a href="index.html#install">Install</a><a href="index.html#about">About</a></nav>' +
      '<a class="holdchip" href="stations.html" hidden data-holdchip></a>' +
      '<a class="qbadge" href="quote.html"' + cur('quote') + '><span>Quote</span><b data-qcount>0</b></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav" aria-label="Menu">' + IC.menu + '</button>' +
      '</div><div class="chargebar" aria-hidden="true"><i></i></div>';
    document.body.insertBefore(hdr, document.body.firstChild);
    var skip = document.createElement('a'); skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
    document.body.insertBefore(skip, hdr);

    var btn = $('.menu-btn', hdr), nav = $('#nav', hdr);
    btn.addEventListener('click', function () {
      var o = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', o);
      btn.innerHTML = o ? IC.x : IC.menu;
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.innerHTML = IC.menu; }); });

    // header charge bar: fills with scroll on desktop, static on touch
    var bar = $('.chargebar', hdr);
    if (fine && !reduce) {
      var upd = function () { var h = document.documentElement.scrollHeight - innerHeight; bar.style.setProperty('--p', h > 0 ? Math.min(1, scrollY / h).toFixed(4) : 0); };
      addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    } else bar.classList.add('static');

    var ftr = document.createElement('footer');
    ftr.className = 'ftr';
    ftr.innerHTML = '<div class="wrap"><div class="ftr-grid">' +
      '<div><a class="brand" href="index.html" aria-label="Alterect Plug, home"><img class="mark" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="32" height="32" loading="lazy"><img class="word" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="150" height="11" loading="lazy"></a><p style="max-width:34ch;margin:0">' + esc(D.brand.tagline) + '</p></div>' +
      '<div><h4>Drive</h4><ul><li><a href="stations.html">Find a charger</a></li><li><a href="index.html#estimate">Charge estimate</a></li><li><a href="index.html#faq">FAQ</a></li></ul></div>' +
      '<div><h4>Install</h4><ul>' + D.products.map(function (p) { return '<li><a href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a></li>'; }).join('') + '<li><a href="quote.html">Request install</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul><li><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></li><li>' + esc(D.brand.city) + '</li><li>' + D.brand.standards.join(' / ') + '</li></ul></div>' +
      '</div><div class="ftr-base"><span>&copy; 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div></div>';
    document.body.appendChild(ftr);

    var mb = document.createElement('nav'); mb.className = 'mbar'; mb.setAttribute('aria-label', 'Quick actions');
    mb.innerHTML = '<a href="stations.html">Find a charger</a><a class="r" href="quote.html#request">Request install</a>';
    document.body.appendChild(mb);

    var qc = function () { var n = APQuote.count(); $$('[data-qcount]').forEach(function (e) { e.textContent = n; e.parentNode.classList.toggle('has', n > 0); e.parentNode.setAttribute('aria-label', 'Quote, ' + n + ' item' + (n === 1 ? '' : 's')); }); };
    APQuote.onChange(qc); qc();
    holdTick(); setInterval(holdTick, 1000);
  }

  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
  var holdListeners = [];
  function holdTick() {
    var h = APHold.current(), chip = $('[data-holdchip]');
    if (chip) {
      if (h) { var st = APStations.get(h.stationId); chip.hidden = false; chip.textContent = 'Stall held ' + mmss(APHold.remaining()); chip.href = 'stations.html?station=' + h.stationId; chip.setAttribute('aria-label', 'Stall held at ' + (st ? st.name : '') + ', ' + mmss(APHold.remaining()) + ' left'); }
      else chip.hidden = true;
    }
    holdListeners.forEach(function (f) { f(h); });
  }

  function reveal() {
    var els = $$('.rv');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- shared bits ---------- */
  function stalls(st) { var h = ''; for (var i = 0; i < st.stalls; i++) h += '<i class="' + (i < st.open ? 'on' : '') + '"></i>'; return '<div class="stalls" aria-hidden="true">' + h + '</div>'; }
  function bay(st, opts) {
    var s = APStations.status(st);
    return '<article class="bay s-' + s.key + '" data-id="' + st.id + '">' + stalls(st) +
      '<div class="bay-top"><span class="status">' + s.label + ' · ' + st.open + ' of ' + st.stalls + ' open</span><span class="kw">' + st.kw + '<small>kW ' + st.kind + '</small></span></div>' +
      '<h3>' + esc(st.name) + '</h3>' +
      '<div class="meta"><span>' + esc(st.network) + '</span><span>' + esc(st.connectors.join(', ')) + '</span>' + (st.distanceKm != null ? '<span>' + APFmt.km(st.distanceKm) + ' from Hitec City</span>' : '<span>' + esc(st.city) + '</span>') + '</div>' +
      '<div class="bay-foot"><span class="price">₹' + st.tariff.toFixed(2) + '<small> /kWh</small></span>' +
      (opts && opts.link ? '<a class="btn btn-sm" href="stations.html?station=' + st.id + '">Details ' + IC.arrow + '</a>' : '<button class="btn btn-sm" type="button" data-open="' + st.id + '">Details ' + IC.arrow + '</button>') +
      '</div></article>';
  }
  function carOptions(sel) { return APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === sel ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join(''); }
  function setRangeFill(r) { var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--v', p + '%'); }
  function batt(el, from, to) {
    var h = ''; for (var i = 0; i < 20; i++) { var lo = i * 5; h += '<i class="' + (lo < from ? 'have' : (lo < to ? 'add' : '')) + '"></i>'; } el.innerHTML = h;
  }
  function savedCar() { try { return localStorage.getItem('v1-night-charge:car') || 'nexon-ev'; } catch (e) { return 'nexon-ev'; } }
  function saveCar(id) { try { localStorage.setItem('v1-night-charge:car', id); } catch (e) {} }

  /* ---------- HOME ---------- */
  function home() {
    // ring counter
    var rb = $('#ringNum');
    if (rb) {
      if (reduce) rb.textContent = '80';
      else { var t0 = null; var step = function (t) { if (!t0) t0 = t; var p = Math.min(1, Math.max(0, (t - t0 - 500) / 2600)); var e = 1 - Math.pow(1 - p, 3); rb.textContent = Math.round(e * 80); if (p < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); }
    }
    // faults
    var fl = $('#faults');
    fl.innerHTML = D.problems.map(function (p) {
      return '<article class="fault rv"><div class="code"><span>Fault ' + p.n + '</span><span class="st a">Today</span><span class="st b">Resolved</span></div>' +
        '<div class="a"><h3>' + esc(p.today) + '</h3><p>' + esc(p.todayText) + '</p></div><div class="b"><h3>' + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></div><span class="bar"></span></article>';
    }).join('');
    $$('.switch button').forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.switch button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        fl.classList.toggle('with', b.classList.contains('w'));
      });
    });

    // estimator
    estimator($('#estimate-dash'));

    // stations preview
    var near = APStations.withDistance(APStations.filter({ city: 'Hyderabad' })).slice(0, 4);
    $('#bays').innerHTML = near.map(function (s) { return bay(s, { link: true }); }).join('');

    // metrics
    $('#metrics').innerHTML = D.metrics.map(function (m) {
      var v = m.decimals ? m.value.toFixed(m.decimals) : APFmt.num(m.value);
      return '<div><b>' + v + esc(m.suffix) + (m.sample ? '<sup>*</sup>' : '') + '</b><span>' + esc(m.label) + '</span></div>';
    }).join('');

    // chargers
    $('#units').innerHTML = D.products.map(function (p, i) {
      return '<a class="unit rv" href="charger.html?id=' + p.id + '"><div class="ph"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="700" height="525"><span class="tag' + (i === 1 ? ' hot' : '') + '">' + esc(p.tag) + '</span></div>' +
        '<div class="body"><span class="eyebrow">' + esc(p.segment) + ' · ' + p.type + '</span><h3>' + esc(p.name) + '</h3><div class="out">' + esc(p.outputLabel.replace(' kW', '')) + '<small>kW' + (p.outputSub ? ' · ' + esc(p.outputSub) : '') + '</small></div><p class="muted" style="margin:0">' + esc(p.blurb) + '</p>' +
        '<div class="pr"><b>' + esc(p.priceLabel) + '</b><span>' + esc(p.priceSub ? p.priceSub : p.priceNote) + '</span></div></div></a>';
    }).join('');

    // steps
    $('#seq').innerHTML = D.installSteps.map(function (s) { return '<li class="rv"><span class="dot"></span><span class="n">STEP ' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('');

    // founder
    $('#fquote').textContent = D.founder.quote;
    $('#fname').textContent = D.founder.name; $('#ftitle').textContent = D.founder.title + ', ' + D.founder.hq;
    $('#fstory').innerHTML = D.founder.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    $('#origin').textContent = D.origin;

    // faq
    $('#faqlist').innerHTML = D.faq.map(function (f) { return '<details><summary>' + esc(f.q) + '<i>' + IC.plus + '</i></summary><p>' + esc(f.a) + '</p></details>'; }).join('');
  }

  function estimator(root, fixed) {
    if (!root) return;
    var hyd = APStations.withDistance(APStations.filter({ city: 'Hyderabad' }));
    var opts = fixed ? [fixed] : [{ id: 'home', label: 'At home · Home Pro 7.4 kW', kw: 7.4, tariff: D.settings.homeTariff }].concat(hyd.map(function (s) { return { id: s.id, label: s.name.replace('Alterect ', '') + ' · ' + s.kw + ' kW', kw: s.kw, tariff: s.tariff }; }));
    root.innerHTML = '<div class="dash-top"><span>Charge planner</span><span class="approx">Approximate</span></div>' +
      '<div class="dash-body"><div class="dash-controls">' +
      '<label class="field"><span>Your car</span><select class="select" data-car>' + carOptions(savedCar()) + '</select></label>' +
      (fixed ? '' : '<label class="field"><span>Where you charge</span><select class="select" data-at>' + opts.map(function (o, i) { return '<option value="' + i + '"' + (i === 1 ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') + '</select></label>') +
      '<div class="range-row"><label class="flabel" for="' + root.id + '-f"><span>Arrive at</span><b data-fv>20%</b></label><input id="' + root.id + '-f" type="range" min="0" max="95" step="5" value="20" data-from></div>' +
      '<div class="range-row"><label class="flabel" for="' + root.id + '-t"><span>Leave at</span><b data-tv>80%</b></label><input id="' + root.id + '-t" type="range" min="5" max="100" step="5" value="80" data-to></div>' +
      '</div><div class="readout" aria-live="polite"><div class="big-read"><b data-min>0</b><small data-unit>min</small></div>' +
      '<div class="batt" data-batt aria-hidden="true"></div><div class="batt-legend"><span>0%</span><span data-eff></span><span>100%</span></div>' +
      '<div class="stats"><div><b data-cost>₹0</b><span>Cost</span></div><div><b data-kwh>0</b><span>kWh added</span></div><div><b data-km>0</b><span>Range added</span></div></div>' +
      '<p class="note" style="margin:0" data-src></p></div></div>';
    var car = $('[data-car]', root), at = $('[data-at]', root), fr = $('[data-from]', root), to = $('[data-to]', root);
    function run() {
      var f = +fr.value, t = +to.value;
      if (t <= f) { if (this === fr) { t = Math.min(100, f + 5); to.value = t; } else { f = Math.max(0, t - 5); fr.value = f; } }
      var o = opts[at ? +at.value : 0];
      var e = APCharge.estimate({ carId: car.value, kw: o.kw, fromPct: f, toPct: t, tariff: o.tariff });
      var m = Math.round(e.minutes);
      $('[data-min]', root).textContent = m >= 60 ? (Math.floor(m / 60) + ':' + ('0' + (m % 60)).slice(-2)) : m;
      $('[data-unit]', root).textContent = m >= 60 ? 'h : min' : 'min';
      $('[data-cost]', root).textContent = APFmt.inr(e.cost);
      $('[data-kwh]', root).textContent = e.kwh.toFixed(1);
      $('[data-km]', root).textContent = Math.round(e.rangeAddedKm) + ' km';
      $('[data-fv]', root).textContent = f + '%'; $('[data-tv]', root).textContent = t + '%';
      $('[data-eff]', root).textContent = 'Charging at ' + e.effectiveKw + ' kW';
      $('[data-src]', root).textContent = 'At ₹' + o.tariff.toFixed(2) + '/kWh. Approximate: real time depends on temperature, battery health and the charger.';
      batt($('[data-batt]', root), f, t); setRangeFill(fr); setRangeFill(to);
      saveCar(car.value);
    }
    [car, at, fr, to].forEach(function (el) { if (el) el.addEventListener('input', run); });
    run();
  }

  /* ---------- STATIONS ---------- */
  function stations() {
    var state = { kind: null, connector: null, city: 'Hyderabad', availableOnly: false };
    var cities = APStations.cities();
    $('#fCity').innerHTML = cities.map(function (c) { return '<option' + (c === 'Hyderabad' ? ' selected' : '') + '>' + esc(c) + '</option>'; }).join('');
    $('#fConn').innerHTML = '<option value="">Any connector</option>' + D.connectors.map(function (c) { return '<option>' + c + '</option>'; }).join('');
    $$('[data-kind]').forEach(function (b) { b.addEventListener('click', function () { state.kind = b.getAttribute('data-kind') || null; $$('[data-kind]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
    $('#fAvail').addEventListener('click', function () { state.availableOnly = !state.availableOnly; this.setAttribute('aria-pressed', state.availableOnly); render(); });
    $('#fCity').addEventListener('change', function () { state.city = this.value; render(); });
    $('#fConn').addEventListener('change', function () { state.connector = this.value || null; render(); });

    var list = $('#stList'), map = $('#stMap'), dlg = $('#sheet');
    function render() {
      var l = APStations.filter(state);
      if (state.city === 'Hyderabad') l = APStations.withDistance(l);
      $('#stCount').textContent = l.length + ' station' + (l.length === 1 ? '' : 's') + ' in ' + state.city + (state.city === 'Hyderabad' ? ', nearest to Hitec City first' : '');
      list.innerHTML = l.length ? l.map(function (s) { return bay(s); }).join('') : '<div class="empty">No stations match these filters. Try another connector or turn off "Available now".</div>';
      drawMap(l);
    }
    function drawMap(l) {
      var all = APStations.filter({ city: state.city }), box = APStations.bounds(state.city);
      var W = 100, H = 90, P = function (s) { var p = APStations.project(s, box); return { x: 6 + p.x * 0.88, y: 6 + p.y * 0.78 }; };
      var col = { available: '#3DDC97', busy: '#FFB020', full: '#FF4D45' };
      var ids = l.map(function (s) { return s.id; });
      var g = '<defs><radialGradient id="glowR"><stop offset="0" stop-color="#E10600" stop-opacity=".35"/><stop offset="1" stop-color="#E10600" stop-opacity="0"/></radialGradient><pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M5 0H0V5" fill="none" stroke="rgba(244,241,234,.05)" stroke-width=".2"/></pattern></defs>' +
        '<rect width="100" height="90" fill="url(#grid)"/>';
      if (state.city === 'Hyderabad') {
        var c = P({ lat: 17.385, lng: 78.4867 }), hc = P(APStations.here);
        g += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="34" ry="30" fill="none" stroke="rgba(244,241,234,.12)" stroke-width=".6" stroke-dasharray="1.4 1"/>' +
          '<path d="M' + hc.x + ' ' + hc.y + ' Q ' + (c.x - 6) + ' ' + (c.y - 4) + ' ' + c.x + ' ' + c.y + ' T ' + (c.x + 18) + ' ' + (c.y - 6) + '" fill="none" stroke="rgba(244,241,234,.08)" stroke-width="1.6"/>' +
          '<path d="M' + c.x + ' ' + c.y + ' L ' + P({ lat: 17.2403, lng: 78.4294 }).x + ' ' + P({ lat: 17.2403, lng: 78.4294 }).y + '" stroke="rgba(244,241,234,.08)" stroke-width="1.6"/>' +
          '<text x="' + (c.x + 34) + '" y="' + (c.y + 2) + '" fill="rgba(244,241,234,.3)" font-size="2.2" font-family="Unbounded" text-anchor="end">ORR</text>' +
          '<circle cx="' + hc.x + '" cy="' + hc.y + '" r="9" fill="url(#glowR)"/><circle cx="' + hc.x + '" cy="' + hc.y + '" r="1.1" fill="#F4F1EA"/><text x="' + (hc.x - 2.5) + '" y="' + (hc.y + 5) + '" fill="#F4F1EA" font-size="2.3" font-family="Inter" text-anchor="end">You · Hitec City</text>';
      }
      all.forEach(function (s) {
        var p = P(s), k = APStations.status(s).key, on = ids.indexOf(s.id) >= 0;
        g += '<g class="pin" tabindex="' + (on ? 0 : -1) + '" role="button" aria-label="' + esc(s.name) + ', ' + APStations.status(s).label + '" data-open="' + s.id + '" opacity="' + (on ? 1 : .2) + '">' +
          (on && !reduce ? '<circle class="halo" cx="' + p.x + '" cy="' + p.y + '" r="2" fill="' + col[k] + '" opacity=".6"/>' : '') +
          '<circle cx="' + p.x + '" cy="' + p.y + '" r="5" fill="transparent"/><circle class="core" cx="' + p.x + '" cy="' + p.y + '" r="' + (s.kind === 'DC' ? 1.9 : 1.4) + '" fill="' + col[k] + '"/>' +
          '<text x="' + (p.x + 2.8) + '" y="' + (p.y + .8) + '" fill="rgba(244,241,234,.75)" font-size="2.1" font-family="Inter">' + esc(s.kw + ' kW') + '</text></g>';
      });
      map.innerHTML = g; map.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      $('#mapLbl').textContent = state.city + ' · ' + all.length + ' stations · sample data';
    }
    document.addEventListener('click', function (e) { var t = e.target.closest('[data-open]'); if (t) openSt(t.getAttribute('data-open')); });
    map.addEventListener('keydown', function (e) { var t = e.target.closest('[data-open]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openSt(t.getAttribute('data-open')); } });

    var openId = null;
    function openSt(id) {
      var st = APStations.get(id); if (!st) return; openId = id;
      var s = APStations.status(st), dist = st.city === 'Hyderabad' ? APStations.withDistance([st])[0].distanceKm : null;
      $$('.bay').forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-id') === id); });
      $('#sheetBody').innerHTML = '<span class="eyebrow">' + esc(st.network) + (st.aggregated ? ' · aggregated' : '') + '</span><h2 id="sheetTitle">' + esc(st.name) + '</h2>' +
        '<p class="muted" style="margin:0">' + esc(st.area) + (dist != null ? ' · ' + APFmt.km(dist) + ' from Hitec City' : '') + '</p>' +
        '<div class="bay s-' + s.key + '" style="margin-top:16px">' + stalls(st) + '<span class="status">' + s.label + ' · ' + st.open + ' of ' + st.stalls + ' stalls open</span></div>' +
        '<dl class="dl"><div><dt>Power</dt><dd>' + st.kw + ' kW ' + st.kind + '</dd></div><div><dt>Tariff</dt><dd>₹' + st.tariff.toFixed(2) + ' /kWh</dd></div><div><dt>Connectors</dt><dd>' + esc(st.connectors.join(', ')) + '</dd></div><div><dt>Hours</dt><dd>' + esc(st.hours) + '</dd></div><div style="grid-column:1/-1"><dt>Amenities</dt><dd>' + esc(st.amenities.join(', ')) + '</dd></div></dl>' +
        '<div class="btn-row" style="margin-top:4px"><a class="btn btn-red" href="https://www.google.com/maps/dir/?api=1&destination=' + st.lat + ',' + st.lng + '" target="_blank" rel="noopener">' + IC.nav + ' Navigate</a></div>' +
        '<div class="hold-box" id="holdBox"></div>' +
        '<div class="mini-dash dash" id="stDash"></div>' +
        '<p class="note" style="margin-top:16px">Station data is sample content.</p>';
      estimator($('#stDash'), { kw: st.kw, tariff: st.tariff, label: st.name });
      holdUI();
      if (!dlg.open) dlg.showModal();
      history.replaceState(null, '', '?station=' + id);
    }
    function holdUI() {
      var box = $('#holdBox'); if (!box || !openId) return;
      var st = APStations.get(openId), h = APHold.current();
      if (h && h.stationId === openId) {
        box.className = 'hold-box on';
        box.innerHTML = '<span class="flabel">Stall held for you</span><div class="timer" data-timer>' + mmss(APHold.remaining()) + '</div><p class="note" style="margin:0">The stall is kept until the timer runs out. One hold at a time.</p><div class="btn-row"><button class="btn btn-sm" type="button" data-release>Release the stall</button></div>';
      } else if (st.open === 0) {
        box.className = 'hold-box';
        box.innerHTML = '<span class="flabel">Hold a stall</span><p style="margin:0">Every stall is in use right now, so there is nothing to hold. Try a nearby station.</p>';
      } else {
        var other = h ? APStations.get(h.stationId) : null;
        box.className = 'hold-box';
        box.innerHTML = '<span class="flabel">Hold a stall</span><p style="margin:0">Keep one stall free for ' + D.settings.holdMinutes + ' minutes while you drive over.' + (other ? ' This releases your hold at ' + esc(other.name) + '.' : '') + '</p><div class="btn-row"><button class="btn btn-red" type="button" data-hold>' + IC.bolt + ' Hold a stall for 15 min</button></div>';
      }
    }
    var lastHeld = null;
    holdListeners.push(function (h) {
      var key = h ? h.stationId : null;
      if (key !== lastHeld) { lastHeld = key; holdUI(); return; }
      var t = $('[data-timer]'); if (t) t.textContent = mmss(APHold.remaining());
    });
    $('#sheet').addEventListener('click', function (e) {
      if (e.target.closest('[data-hold]')) { APHold.hold(openId); holdTick(); var r = $('[data-release]'); if (r) r.focus(); }
      else if (e.target.closest('[data-release]')) { APHold.release(); holdTick(); }
      else if (e.target === dlg) dlg.close();
    });
    $('#sheetClose').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('close', function () { openId = null; history.replaceState(null, '', location.pathname); $$('.bay.active').forEach(function (b) { b.classList.remove('active'); }); });

    render();
    var q = new URLSearchParams(location.search).get('station');
    if (q && APStations.get(q)) {
      var s0 = APStations.get(q);
      if (s0.city !== 'Hyderabad') { state.city = s0.city; $('#fCity').value = s0.city; render(); }
      openSt(q);
    }
  }

  /* ---------- CHARGER ---------- */
  function charger() {
    var id = new URLSearchParams(location.search).get('id');
    var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
    document.title = p.name + ' · Alterect Plug';
    $('#chImg').src = AP_IMG(p.image); $('#chImg').alt = p.name;
    $('#chBadge').textContent = p.outputLabel;
    $('#chSeg').textContent = p.segment + ' · ' + p.tag;
    $('#chName').textContent = p.name;
    $('#chBlurb').textContent = p.blurb;
    $('#chBest').textContent = p.bestFor;
    $('#chPrice').innerHTML = '<b>' + esc(p.priceLabel) + '</b>' + (p.priceNote.toLowerCase() === p.priceLabel.toLowerCase() ? '' : '<span>' + esc(p.priceNote) + '</span>') + (p.priceSub ? '<span class="sub">Indicative from ' + esc(p.priceSub) + ' plus GST; every hub is quoted per site.</span>' : '<span class="sub">Hardware price plus GST. Installation is quoted after the site survey.</span>');
    if (p.imageNote) $('#chNote').textContent = 'Photo is a placeholder until a real unit photo is supplied.';
    var specs = Object.assign({ Output: p.outputLabel + (p.outputSub ? ' (' + p.outputSub + ')' : ''), Type: p.type }, p.specs);
    $('#chSpecs').innerHTML = Object.keys(specs).map(function (k) { return '<div class="' + (k === 'Warranty' ? 'hl' : '') + '"><dt>' + esc(k) + '</dt><dd>' + esc(specs[k]) + '</dd></div>'; }).join('');
    $('#chWarranty').textContent = p.specs.Warranty;
    $('#seq').innerHTML = D.installSteps.map(function (s) { return '<li><span class="dot"></span><span class="n">STEP ' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('');

    var add = function (go) { APQuote.add(p.id); if (go) location.href = 'quote.html#request'; else { var b = $('#addBtn'); b.innerHTML = 'Added to quote (' + APQuote.count() + ')'; setTimeout(function () { b.innerHTML = IC.plus + ' Add to quote'; }, 2200); } };
    $('#addBtn').addEventListener('click', function () { add(false); });
    $('#reqBtn').addEventListener('click', function () { if (!APQuote.items().some(function (i) { return i.id === p.id; })) APQuote.add(p.id); location.href = 'quote.html#request'; });

    // calculator
    var c = $('#calc');
    if (p.id === 'home-pro') {
      $('#calcTitle').textContent = 'What Home Pro saves you';
      c.innerHTML = '<div class="dash-top"><span>Home vs petrol</span><span class="approx">Sample assumptions</span></div><div class="dash-body"><div class="dash-controls">' +
        '<label class="field"><span>Your car</span><select class="select" id="sCar">' + carOptions(savedCar()) + '</select></label>' +
        '<div class="range-row"><label class="flabel" for="sKm"><span>Driving per month</span><b id="sKmV"></b></label><input type="range" id="sKm" min="200" max="4000" step="100" value="1200"></div>' +
        '<p class="note" style="margin:0">Assumes ₹' + D.settings.homeTariff + '/kWh at home and ₹' + D.settings.petrolPerKm + '/km for a petrol car. Sample assumptions; your bill depends on your TSSPDCL slab.</p></div>' +
        '<div class="readout" aria-live="polite"><div class="big-read"><b id="sSaved"></b><small>saved a month</small></div><div class="stats"><div><b id="sEv"></b><span>EV at home</span></div><div><b id="sPet"></b><span>Petrol</span></div><div><b id="sYr"></b><span>A year</span></div></div></div></div>';
      var run = function () {
        var km = +$('#sKm').value, r = APCharge.savings({ kmPerMonth: km, carId: $('#sCar').value });
        $('#sKmV').textContent = APFmt.num(km) + ' km'; $('#sSaved').textContent = APFmt.inr(r.saved); $('#sEv').textContent = APFmt.inr(r.evCost); $('#sPet').textContent = APFmt.inr(r.petrolCost); $('#sYr').textContent = APFmt.inr(r.saved * 12);
        setRangeFill($('#sKm')); saveCar($('#sCar').value);
      };
      $('#sKm').addEventListener('input', run); $('#sCar').addEventListener('input', run); run();
    } else {
      $('#calcTitle').textContent = 'When ' + p.name.replace('Alterect ', '') + ' pays for itself';
      var a = APRoi.calc({ productId: p.id }).assumptions;
      var f = function (id, label, val, step, min, max, unit) { return '<label class="field"><span>' + label + (unit ? ' (' + unit + ')' : '') + '</span><input class="input" type="number" inputmode="decimal" id="' + id + '" value="' + val + '" step="' + step + '" min="' + min + '" max="' + max + '"></label>'; };
      c.innerHTML = '<div class="dash-top"><span>Host return</span><span class="approx">Sample assumptions</span></div>' +
        '<div class="calc-grid" style="margin-top:20px">' + f('rQty', 'Chargers', 1, 1, 1, 20) + f('rSes', 'Sessions a day', a.sessionsPerDay, 1, 0, 200) + f('rKwh', 'kWh per session', a.kwhPerSession, 1, 1, 200) +
        f('rTar', 'Your tariff', a.tariff, .5, 0, 60, '₹/kWh') + f('rEl', 'Electricity cost', a.electricityCost, .5, 0, 40, '₹/kWh') + f('rFee', 'Platform fee', a.platformFeePct, 1, 0, 50, '%') + '</div>' +
        '<div class="roi-out" style="margin-top:18px" aria-live="polite"><div class="key"><b id="rPay"></b><span>Payback</span></div><div><b id="rMar"></b><span>Margin a month</span></div><div><b id="rCap"></b><span>Hardware + install</span></div><div><b id="rRev"></b><span>Revenue a month</span></div><div><b id="rEn"></b><span>Energy a month</span></div><div><b id="rFeeO"></b><span>Platform fee a month</span></div></div>' +
        '<p class="note" style="margin:14px 0 0">Sample assumptions, for a first look only. Installation is taken as ' + APFmt.inr(a.installEstimate) + ' per charger' + (p.price ? '' : ' and the hub from ' + p.priceSub) + '; the survey sets the real figure.</p>';
      var runR = function () {
        var v = function (id) { var n = parseFloat($('#' + id).value); return isNaN(n) ? 0 : n; };
        var r = APRoi.calc({ productId: p.id, qty: Math.max(1, v('rQty')), sessionsPerDay: v('rSes'), kwhPerSession: v('rKwh'), tariff: v('rTar'), electricityCost: v('rEl'), platformFeePct: v('rFee') });
        $('#rPay').textContent = r.paybackMonths ? (r.paybackMonths < 1 ? 'Under a month' : Math.ceil(r.paybackMonths) + ' months') : 'Not at these inputs';
        $('#rMar').textContent = APFmt.inr(r.monthlyMargin); $('#rCap').textContent = APFmt.inr(r.capex); $('#rRev').textContent = APFmt.inr(r.monthlyRevenue); $('#rEn').textContent = APFmt.inr(r.monthlyEnergyCost); $('#rFeeO').textContent = APFmt.inr(r.monthlyFee);
      };
      $$('input', c).forEach(function (i) { i.addEventListener('input', runR); }); runR();
    }

    // compare
    var rows = [['Segment', function (x) { return x.segment; }], ['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : '') + ' ' + x.priceNote; }]]
      .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; })).concat([['Best for', function (x) { return x.bestFor; }]]);
    $('#cmp').innerHTML = '<thead><tr><th scope="col"><span class="vh">Spec</span></th>' + D.products.map(function (x) { return '<th scope="col" class="' + (x.id === p.id ? 'cur' : '') + '">' + (x.id === p.id ? esc(x.name) + '<br><span class="note">You are here</span>' : '<a href="charger.html?id=' + x.id + '">' + esc(x.name) + ' →</a>') + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + D.products.map(function (x) { return '<td class="' + (x.id === p.id ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
  }

  /* ---------- QUOTE ---------- */
  function quote() {
    var box = $('#qItems');
    function render() {
      var its = APQuote.items();
      if (!its.length) {
        box.innerHTML = '<div class="empty"><h3 style="margin-bottom:10px">Your quote is empty</h3><p style="margin:0 0 18px">Pick a charger to see an indicative price.</p><div class="btn-row" style="justify-content:center">' + D.products.map(function (p) { return '<a class="btn btn-sm" href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a>'; }).join('') + '</div></div>';
      } else {
        box.innerHTML = its.map(function (i) {
          var p = i.product;
          return '<div class="q-item"><div class="th"><img src="' + AP_IMG(p.thumb) + '" alt="" width="84" height="84"></div><div><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap"><h3><a href="charger.html?id=' + p.id + '" style="text-decoration:none">' + esc(p.name) + '</a></h3><span class="ln">' + (i.lineTotal != null ? APFmt.inr(i.lineTotal) : 'Custom quote') + '</span></div>' +
            '<p class="note" style="margin:4px 0 0">' + esc(p.outputLabel) + ' · ' + esc(p.priceSub ? 'from ' + p.priceSub : p.priceLabel + ' ' + p.priceNote) + '</p>' +
            '<div class="q-ctl"><div class="qty"><button type="button" data-dec="' + i.key + '" aria-label="One fewer ' + esc(p.name) + '"' + (i.qty <= 1 ? ' disabled' : '') + '>' + IC.minus + '</button><output aria-live="polite">' + i.qty + '</output><button type="button" data-inc="' + i.key + '" aria-label="One more ' + esc(p.name) + '">' + IC.plus + '</button></div><button class="rm" type="button" data-rm="' + i.key + '">Remove</button></div></div></div>';
        }).join('');
      }
      var t = APQuote.totals();
      $('#qTotals').innerHTML = '<div class="r"><span>Subtotal' + (t.hasCustom ? ' (priced items)' : '') + '</span><span>' + APFmt.inr(t.subtotal) + '</span></div><div class="r"><span>GST ' + D.settings.gstPct + '%</span><span>' + APFmt.inr(t.gst) + '</span></div>' +
        (t.hasCustom ? '<div class="r"><span>Ultra DC Hub</span><span>Custom quote</span></div>' : '') +
        '<div class="r t"><span>Indicative total</span><span>' + (t.hasCustom && !t.subtotal ? 'Custom quote' : APFmt.inr(t.total) + (t.hasCustom ? ' +' : '')) + '</span></div><p class="note" style="margin:0">' + esc(t.note) + '</p>';
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var it = function (k) { return APQuote.items().find(function (x) { return x.key === k; }); };
      if (b.dataset.inc) APQuote.setQty(b.dataset.inc, it(b.dataset.inc).qty + 1);
      else if (b.dataset.dec) APQuote.setQty(b.dataset.dec, it(b.dataset.dec).qty - 1);
      else if (b.dataset.rm) APQuote.remove(b.dataset.rm);
    });
    APQuote.onChange(render); render();

    // site
    var site = APQuote.site(), sf = $('#siteForm');
    if (site.type) sf.type.value = site.type;
    sf.city.value = site.city || 'Hyderabad';
    if (site.supply) { var r = sf.querySelector('input[name=supply][value="' + site.supply + '"]'); if (r) r.checked = true; }
    if (site.parking) sf.parking.value = site.parking;
    sf.addEventListener('change', function () { APQuote.setSite({ type: sf.type.value, city: sf.city.value.trim(), supply: (sf.querySelector('input[name=supply]:checked') || {}).value || '', parking: sf.parking.value }); $('#siteSaved').textContent = 'Site details saved.'; });

    // request
    var rf = $('#reqForm');
    rf.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      [['first', 'Please add your first name.'], ['last', 'Please add your last name.'], ['email', 'Please add an email we can reply to.'], ['scope', 'Please choose what you need.']].forEach(function (f) {
        var el = rf[f[0]], er = $('#e-' + f[0]), v = el.value.trim(), ok = !!v && (f[0] !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));
        if (f[0] === 'email' && v && !ok) f[1] = 'That email looks incomplete. Please check it.';
        el.setAttribute('aria-invalid', !ok); er.textContent = ok ? '' : f[1];
        if (!ok && !bad) bad = el;
      });
      var ph = rf.phone.value.trim();
      if (ph && !/^[+\d][\d\s-]{7,}$/.test(ph)) { rf.phone.setAttribute('aria-invalid', 'true'); $('#e-phone').textContent = 'Please check the phone number.'; if (!bad) bad = rf.phone; } else { rf.phone.removeAttribute('aria-invalid'); $('#e-phone').textContent = ''; }
      if (bad) { bad.focus(); return; }
      var data = { first: rf.first.value.trim(), last: rf.last.value.trim(), email: rf.email.value.trim(), phone: ph, scope: rf.scope.value, message: rf.message.value.trim() };
      $('#reqOk').hidden = false;
      location.href = APRequest.mailto(data);
    });
  }

  shell();
  if (page === 'home') home();
  if (page === 'stations') stations();
  if (page === 'charger') charger();
  if (page === 'quote') quote();
  reveal();
})();
