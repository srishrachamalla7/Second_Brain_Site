/* Current Affairs: shell + pages. Data from AP_DATA, logic from AP* globals. */
(function () {
  'use strict';
  var D = window.AP_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = document.body.getAttribute('data-page');
  var ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI'];
  var IC = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 12h14"/></svg>'
  };
  var mmss = function (s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; };
  var low = function (s) { return s.charAt(0).toLowerCase() + s.slice(1); };
  var cars = function (sel) { return APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === sel ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join(''); };
  var savedCar = function () { try { return localStorage.getItem('v3-current-affairs:car') || 'nexon-ev'; } catch (e) { return 'nexon-ev'; } };
  var saveCar = function (v) { try { localStorage.setItem('v3-current-affairs:car', v); } catch (e) {} };

  function shell() {
    var cur = function (p) { return page === p ? ' aria-current="page"' : ''; };
    var m = document.createElement('header'); m.className = 'mast';
    m.innerHTML = '<div class="wrap"><div class="mast-strip" aria-hidden="true"><span>Hyderabad edition</span><span>' + D.brand.lines.slice(0, 3).join(' · ') + '</span><span>December 2026</span></div>' +
      '<div class="mast-in"><a class="brand" href="index.html" aria-label="Alterect Plug, home"><img class="mark" src="' + AP_IMG(D.brand.logo) + '" alt="" width="34" height="34"><img class="word" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="164" height="12"></a>' +
      '<nav class="nav" id="nav" aria-label="Main"><a href="stations.html"' + cur('stations') + '>Find a charger</a><a href="index.html#chargers"' + cur('charger') + '>Chargers</a><a href="index.html#install">Install</a><a href="index.html#about">About</a></nav>' +
      '<a class="holdchip" href="stations.html" hidden data-holdchip></a>' +
      '<a class="qbadge" href="quote.html"' + cur('quote') + '><span>Quote</span><b data-qcount>0</b></a>' +
      '<button class="menu-btn" type="button" aria-expanded="false" aria-controls="nav">Menu</button></div></div>';
    document.body.insertBefore(m, document.body.firstChild);
    var sk = document.createElement('a'); sk.className = 'skip'; sk.href = '#main'; sk.textContent = 'Skip to content'; document.body.insertBefore(sk, m);
    var b = $('.menu-btn', m), nav = $('#nav', m);
    b.addEventListener('click', function () { var o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Close' : 'Menu'; });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.textContent = 'Menu'; }); });
    var f = document.createElement('footer'); f.className = 'ftr';
    f.innerHTML = '<div class="wrap"><div class="ftr-grid"><div><a class="brand" href="index.html" aria-label="Alterect Plug, home"><img class="mark" src="' + AP_IMG(D.brand.logo) + '" alt="" width="34" height="34" loading="lazy"><img class="word" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="164" height="12" loading="lazy"></a><p class="colo">' + esc(D.brand.tagline) + ' ' + esc(D.brand.signoff) + '.</p></div>' +
      '<div><h4>Drivers</h4><ul><li><a href="stations.html">Find a charger</a></li><li><a href="index.html#faq">Questions</a></li></ul></div>' +
      '<div><h4>Chargers</h4><ul>' + D.products.map(function (p) { return '<li><a href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a></li>'; }).join('') + '<li><a href="quote.html">Request install</a></li></ul></div>' +
      '<div><h4>Correspondence</h4><ul><li><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></li><li style="padding:7px 0">' + esc(D.brand.city) + '</li><li style="padding:7px 0">' + D.brand.standards.join(' / ') + '</li></ul></div></div>' +
      '<div class="ftr-base"><span>&copy; 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div></div>';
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
    if (c) { if (h) { c.hidden = false; c.textContent = 'Held ' + mmss(APHold.remaining()); c.href = 'stations.html?station=' + h.stationId; } else c.hidden = true; }
    holdFns.forEach(function (f) { f(h); });
  }
  function reveal() {
    var els = $$('.rv');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -5% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  function specNotes(p) {
    var s = p.specs; return [['Voltage', s.Voltage], ['Output', p.outputLabel + (p.outputSub ? ' (' + p.outputSub + ')' : '')], ['Amperage', s.Amperage], ['Cable', s.Cable], ['Warranty', s.Warranty]];
  }

  /* ---------- HOME ---------- */
  function home() {
    $('#intro').textContent = D.brand.intro;
    $('#letters').innerHTML = D.problems.map(function (p, i) {
      return '<article class="letter rv"><span class="n">No. ' + (i + 1) + ' of four</span><h3>' + esc(p.today) + '</h3><p class="c">' + esc(p.todayText) + '</p><p class="a"><b>' + esc(p.fix) + '.</b>' + esc(p.fixText) + '</p></article>';
    }).join('');
    $('#origin').textContent = D.origin;
    var near = APStations.withDistance(APStations.filter({ city: 'Hyderabad' })).slice(0, 6);
    $('#ttBody').innerHTML = near.map(function (s) { return ttRow(s, true); }).join('');
    $('#metrics').innerHTML = D.metrics.map(function (m) { return '<div><b>' + (m.decimals ? m.value.toFixed(m.decimals) : APFmt.num(m.value)) + esc(m.suffix) + (m.sample ? '<sup>*</sup>' : '') + '</b><span>' + esc(m.label) + '</span></div>'; }).join('');
    $('#features').innerHTML = D.products.map(function (p, i) {
      var n = specNotes(p);
      return '<article class="feature rv"><figure class="fig"><div class="ph"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="700" height="525"></div><figcaption>' + (p.imageNote ? 'Placeholder photograph, to be replaced with the production unit.' : 'Plate ' + ROMAN[i] + '. ' + esc(p.tag) + '.') + '</figcaption></figure>' +
        '<div class="txt"><span class="kicker">Feature ' + ROMAN[i] + ' · ' + esc(p.segment) + '</span>' + (i === 1 ? '<span class="tag">' + esc(p.tag) + '</span>' : '') + '<h3><a href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a></h3>' +
        '<p class="stand" style="font-size:20px">' + esc(p.blurb) + '</p><p>Power arrives at ' + esc(n[0][1]) + '<sup>1</sup> and leaves at ' + esc(n[1][1]) + '<sup>2</sup>. Built for ' + esc(low(p.bestFor)) + ', and covered by a ' + esc(low(n[4][1])) + '<sup>5</sup>.</p>' +
        '<div class="factbox"><span class="small">Price</span><span class="p">' + esc(p.priceLabel) + '</span><span class="n">' + esc(p.priceSub ? 'From ' + p.priceSub + ', quoted per site' : p.priceNote) + '</span></div><a class="more" href="charger.html?id=' + p.id + '">Read the full feature</a></div>' +
        '<aside class="margin" aria-label="Specifications"><span class="kicker ink">Notes</span><ol>' + n.map(function (x, k) { return '<li><b>' + (k + 1) + '</b><span><em>' + x[0] + '</em>' + esc(x[1]) + '</span></li>'; }).join('') + '</ol></aside></article>';
    }).join('');
    $('#steps').innerHTML = D.installSteps.map(function (s, i) { return '<li class="rv"><span class="rn">' + ROMAN[i] + '.</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>'; }).join('');
    $('#fquote').textContent = D.founder.quote;
    $('#fwho').innerHTML = esc(D.founder.name) + '<span>' + esc(D.founder.title) + ', ' + esc(D.founder.hq) + '</span>';
    $('#fstory').innerHTML = D.founder.story.map(function (p, i) { return '<p' + (i === 0 ? ' class="dropcap"' : '') + '>' + esc(p) + '</p>'; }).join('');
    $('#faq').innerHTML = D.faq.map(function (f) { return '<div><dt>' + esc(f.q) + '</dt><dd>' + esc(f.a) + '</dd></div>'; }).join('');
  }

  function ttRow(s, link) {
    var st = APStations.status(s);
    return '<tr data-open="' + s.id + '"><td class="nm">' + esc(s.name) + '<small>' + esc(s.network) + ' · ' + esc(s.hours) + '</small></td>' +
      '<td class="kwc num">' + s.kw + ' kW ' + s.kind + '</td><td class="conn">' + esc(s.connectors.join(', ')) + '</td><td class="tar num">₹' + s.tariff.toFixed(2) + '<span class="small">/kWh</span></td>' +
      '<td class="stc"><span class="st s-' + st.key + '">' + st.label + '</span> <span class="small">' + s.open + ' of ' + s.stalls + ' open</span></td>' +
      '<td class="dist num r">' + (s.distanceKm != null ? APFmt.km(s.distanceKm) : '<span class="small">' + esc(s.city) + '</span>') + '</td>' +
      '<td class="mob">' + esc(s.connectors.join(', ')) + (s.distanceKm != null ? ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City' : '') + '</td>' +
      '<td class="go r">' + (link ? '<a class="btn btn-sm" href="stations.html?station=' + s.id + '">Details</a>' : '<button class="btn btn-sm" type="button" data-open="' + s.id + '">Details</button>') + '</td></tr>';
  }

  /* ---------- STATIONS ---------- */
  function stations() {
    var state = { kind: null, connector: null, city: 'Hyderabad', availableOnly: false };
    $('#fCity').innerHTML = APStations.cities().map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('');
    $('#fConn').innerHTML = '<option value="">Any connector</option>' + D.connectors.map(function (c) { return '<option>' + c + '</option>'; }).join('');
    $$('[data-kind]').forEach(function (b) { b.addEventListener('click', function () { state.kind = b.getAttribute('data-kind') || null; $$('[data-kind]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
    $('#fAvail').addEventListener('change', function () { state.availableOnly = this.checked; render(); });
    $('#fCity').addEventListener('change', function () { state.city = this.value; render(); });
    $('#fConn').addEventListener('change', function () { state.connector = this.value || null; render(); });
    var dlg = $('#sheet'), openId = null;
    function render() {
      var l = APStations.filter(state), all = APStations.filter({ city: state.city });
      if (state.city === 'Hyderabad') l = APStations.withDistance(l);
      $('#count').textContent = l.length + ' of ' + all.length + ' stations in ' + state.city + (state.city === 'Hyderabad' ? ', nearest to Hitec City first.' : '.');
      $('#ttBody').innerHTML = l.length ? l.map(function (s) { return ttRow(s, false); }).join('') : '<tr><td colspan="8"><p class="empty">No station fits every filter. Try another connector, or show busy stations too.</p></td></tr>';
      $('#distH').textContent = state.city === 'Hyderabad' ? 'From Hitec City' : 'City';
      drawMap(all, l);
      if (openId) mark(openId);
    }
    function drawMap(all, l) {
      var box = APStations.bounds(state.city), ids = l.map(function (s) { return s.id; });
      var P = function (s) { var p = APStations.project(s, box); return { x: 8 + p.x * 0.84, y: 8 + p.y * 0.84 }; };
      var g = '<rect x="1" y="1" width="98" height="98" fill="none" stroke="#141414" stroke-width=".25"/><rect x="2.2" y="2.2" width="95.6" height="95.6" fill="none" stroke="#141414" stroke-width=".12"/>';
      g += '<g transform="translate(90 12)"><path d="M0 -5 L1.6 1 L0 0 L-1.6 1 Z" fill="#141414"/><text y="4.4" font-size="2.6" text-anchor="middle" font-family="Fraunces" font-style="italic">N</text></g>';
      if (state.city === 'Hyderabad') {
        var c = P({ lat: 17.385, lng: 78.4867 }), lake = P({ lat: 17.4239, lng: 78.4738 }), cm = P({ lat: 17.3616, lng: 78.4747 }), hc = P(APStations.here);
        g += '<ellipse cx="' + c.x + '" cy="' + c.y + '" rx="34" ry="31" fill="none" stroke="#5B6675" stroke-width=".3" stroke-dasharray="1.2 .9"/><text x="' + (c.x + 24) + '" y="' + (c.y + 26) + '" font-size="2.2" font-family="Fraunces" font-style="italic" fill="#5B6675">Outer Ring Road</text>';
        g += '<ellipse cx="' + lake.x + '" cy="' + lake.y + '" rx="2.6" ry="1.7" fill="rgba(91,102,117,.18)" stroke="#5B6675" stroke-width=".2"/><text x="' + (lake.x + 3.4) + '" y="' + (lake.y + .8) + '" font-size="2" font-family="Fraunces" font-style="italic" fill="#5B6675">Hussain Sagar</text>';
        g += '<path d="M' + (cm.x - 1) + ' ' + (cm.y + 1) + ' h2 v-2 h-2 z" fill="#5B6675"/><text x="' + (cm.x + 2) + '" y="' + (cm.y + .8) + '" font-size="2" font-family="Fraunces" font-style="italic" fill="#5B6675">Charminar</text>';
        g += '<circle cx="' + hc.x + '" cy="' + hc.y + '" r="1.3" fill="none" stroke="#E10600" stroke-width=".4"/><circle cx="' + hc.x + '" cy="' + hc.y + '" r=".4" fill="#E10600"/><text x="' + hc.x + '" y="' + (hc.y + 4.6) + '" font-size="2.1" font-family="Instrument Sans" fill="#E10600" text-anchor="middle">You, Hitec City</text>';
      }
      var col = { available: '#1E7A4C', busy: '#A86400', full: '#C40500' };
      all.forEach(function (s, i) {
        var p = P(s), on = ids.indexOf(s.id) >= 0, k = APStations.status(s).key;
        g += '<g class="pin" data-open="' + s.id + '" tabindex="' + (on ? 0 : -1) + '" role="button" aria-label="' + esc(s.name) + ', ' + APStations.status(s).label + '" opacity="' + (on ? 1 : .25) + '"><circle cx="' + p.x + '" cy="' + p.y + '" r="4" fill="transparent"/>' +
          '<circle class="d" cx="' + p.x + '" cy="' + p.y + '" r="' + (s.kind === 'DC' ? 1.5 : 1.1) + '" fill="' + col[k] + '" stroke="#F4EFE6" stroke-width=".4"/><text x="' + (p.x + 2.2) + '" y="' + (p.y - 1.2) + '" font-size="2.3" font-family="Fraunces" fill="#141414">' + (i + 1) + '</text></g>';
      });
      $('#map').innerHTML = g;
      $('#mapCap').textContent = 'Fig. 1. ' + state.city + ', stations numbered nearest first. Not to scale. Station data is sample content.';
    }
    function mark(id) { $$('[data-open]').forEach(function (e) { if (e.tagName === 'TR' || e.classList.contains('pin')) e.classList.toggle('active', e.getAttribute('data-open') === id); }); }
    document.addEventListener('click', function (e) { var t = e.target.closest('[data-open]'); if (t) openSt(t.getAttribute('data-open')); });
    $('#map').addEventListener('keydown', function (e) { var t = e.target.closest('[data-open]'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openSt(t.getAttribute('data-open')); } });
    function openSt(id) {
      var st = APStations.get(id); if (!st) return; openId = id; mark(id);
      var s = APStations.status(st), dist = st.city === 'Hyderabad' ? APStations.withDistance([st])[0].distanceKm : null, bars = '';
      for (var i = 0; i < st.stalls; i++) bars += '<i class="' + (i < st.open ? 'on' : '') + '"></i>';
      $('#sheetBody').innerHTML = '<div><span class="kicker">' + esc(st.network) + (st.aggregated ? ' · aggregated' : '') + '</span><h2 id="sheetTitle" style="margin-top:8px">' + esc(st.name) + '</h2><p class="small" style="margin:8px 0 0;font-size:15px">' + esc(st.area) + (dist != null ? ' · ' + APFmt.km(dist) + ' from Hitec City' : '') + '</p></div>' +
        '<div><p style="margin:0 0 8px"><span class="st s-' + s.key + '">' + s.label + '</span> <span class="small">' + st.open + ' of ' + st.stalls + ' stalls open (filled = free)</span></p><div class="stalls" aria-hidden="true">' + bars + '</div></div>' +
        '<dl class="facts"><div><dt>Power</dt><dd>' + st.kw + ' kW ' + st.kind + '</dd></div><div><dt>Tariff</dt><dd>₹' + st.tariff.toFixed(2) + ' per kWh</dd></div><div><dt>Connectors</dt><dd>' + esc(st.connectors.join(', ')) + '</dd></div><div><dt>Hours</dt><dd>' + esc(st.hours) + '</dd></div><div style="grid-column:1/-1"><dt>Amenities</dt><dd>' + esc(st.amenities.join(', ')) + '</dd></div></dl>' +
        '<div class="btn-row"><a class="btn btn-ink" href="https://www.google.com/maps/dir/?api=1&destination=' + st.lat + ',' + st.lng + '" target="_blank" rel="noopener">Navigate ' + IC.arrow + '</a></div>' +
        '<div class="boxed" id="holdBox"></div><div class="boxed" id="estBox"></div><p class="sample" style="margin:0">Station data is sample content.</p>';
      estimate($('#estBox'), st); holdUI();
      if (!dlg.open) dlg.showModal();
      history.replaceState(null, '', '?station=' + id);
    }
    function holdUI() {
      var b = $('#holdBox'); if (!b || !openId) return;
      var st = APStations.get(openId), h = APHold.current();
      if (h && h.stationId === openId) { b.className = 'boxed live'; b.innerHTML = '<h3>A stall is held for you</h3><div class="timer" data-timer>' + mmss(APHold.remaining()) + '</div><p class="small" style="margin:0">The clock is real. When it runs out, the stall is released. One hold at a time.</p><div class="btn-row"><button class="btn btn-sm" type="button" data-release>Release the stall</button></div>'; }
      else if (!st.open) { b.className = 'boxed'; b.innerHTML = '<h3>Hold a stall</h3><p style="margin:0">Every stall is taken at the moment, so there is none to hold.</p>'; }
      else { var o = h ? APStations.get(h.stationId) : null; b.className = 'boxed'; b.innerHTML = '<h3>Hold a stall</h3><p style="margin:0">We keep one stall free for ' + D.settings.holdMinutes + ' minutes while you drive over.' + (o ? ' Your hold at ' + esc(o.name) + ' will be released.' : '') + '</p><div class="btn-row"><button class="btn btn-red" type="button" data-hold>Hold a stall for 15 min</button></div>'; }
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
    root.innerHTML = '<h3>What a charge here costs <span class="small" style="font-family:var(--s)">(approximate)</span></h3><label class="field"><span>Your car</span><select class="select" data-car>' + cars(savedCar()) + '</select></label>' +
      '<div class="range-row"><label class="flabel" for="eF"><span>Arrive with</span><b data-fv></b></label><input type="range" id="eF" min="0" max="95" step="5" value="20" data-f></div>' +
      '<div class="range-row"><label class="flabel" for="eT"><span>Leave with</span><b data-tv></b></label><input type="range" id="eT" min="5" max="100" step="5" value="80" data-t></div>' +
      '<div class="est-grid" aria-live="polite"><div><b data-min></b><span>Time</span></div><div><b data-cost></b><span>Cost</span></div><div><b data-kwh></b><span>Energy</span></div><div><b data-km></b><span>Range added</span></div></div><p class="small" style="margin:0" data-eff></p>';
    var c = $('[data-car]', root), f = $('[data-f]', root), t = $('[data-t]', root);
    function run(e) {
      var a = +f.value, b = +t.value;
      if (b <= a) { if (e && e.target === f) { b = Math.min(100, a + 5); t.value = b; } else { a = Math.max(0, b - 5); f.value = a; } }
      var r = APCharge.estimate({ carId: c.value, kw: st.kw, fromPct: a, toPct: b, tariff: st.tariff });
      $('[data-fv]', root).textContent = a + '%'; $('[data-tv]', root).textContent = b + '%';
      $('[data-min]', root).textContent = APFmt.mins(r.minutes); $('[data-cost]', root).textContent = APFmt.inr(r.cost); $('[data-kwh]', root).textContent = r.kwh.toFixed(1) + ' kWh'; $('[data-km]', root).textContent = Math.round(r.rangeAddedKm) + ' km';
      $('[data-eff]', root).textContent = 'Your car takes up to ' + r.effectiveKw + ' kW here. An estimate: weather and battery health change it.';
      saveCar(c.value);
    }
    [c, f, t].forEach(function (el) { el.addEventListener('input', run); }); run();
  }

  /* ---------- CHARGER ---------- */
  function charger() {
    var id = new URLSearchParams(location.search).get('id');
    var p = D.products.find(function (x) { return x.id === id; }) || D.products[0], i = D.products.indexOf(p), n = specNotes(p);
    document.title = p.name + ' · Alterect Plug';
    $('#kick').textContent = 'Feature ' + ROMAN[i] + ' · ' + p.segment + ' · ' + p.tag;
    $('#title').textContent = p.name.replace('Alterect ', '');
    $('#standf').textContent = p.blurb;
    $('#fig').innerHTML = '<div class="ph"><img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + '" width="1200" height="675"></div><figcaption>' + (p.imageNote ? 'Placeholder photograph. The production unit will be photographed before launch.' : 'Plate ' + ROMAN[i] + '. The ' + esc(p.name) + ', ' + esc(p.outputLabel) + '.') + '</figcaption>';
    var sup = function (k) { return '<sup><a href="#fn' + k + '" aria-label="Note ' + k + '">' + k + '</a></sup>'; };
    $('#body').innerHTML = '<p class="dropcap">Meet the ' + esc(p.name) + '. ' + esc(p.blurb) + ' It is made for ' + esc(low(p.bestFor)) + '.</p>' +
      '<p>Power arrives at ' + esc(n[0][1]) + sup(1) + ' and leaves at ' + esc(n[1][1]) + sup(2) + '. The current is ' + esc(low(n[2][1])) + sup(3) + ', carried on ' + esc(low(n[3][1])) + sup(4) + '. Every unit comes with a ' + esc(low(n[4][1])) + sup(5) + '.</p>' +
      '<p>' + (p.price ? 'The price, ' + esc(p.priceLabel) + ' ' + esc(p.priceNote) + ', covers the hardware.' : 'Each hub is quoted per site, from ' + esc(p.priceSub) + '.') + ' The survey, the permits, the DISCOM application, the licensed wiring and the commissioning are carried by one team and priced after a visit. Once it is live, the charger is monitored over OCPP 2.0.1 from the first day.</p>';
    $('#lcol').innerHTML = 'Filed under ' + esc(p.segment.toLowerCase()) + '.<br>' + esc(p.tag) + '.';
    $('#notes').innerHTML = n.map(function (x, k) { return '<li id="fn' + (k + 1) + '"><b>' + (k + 1) + '</b><span><em>' + x[0] + '</em>' + esc(x[1]) + '</span></li>'; }).join('');
    $('#fact').innerHTML = '<span class="small">Price</span><span class="p">' + esc(p.priceLabel) + '</span>' + (p.priceSub ? '<span class="n">' + esc(p.priceSub) + ', quoted per site</span>' : '<span class="n">' + esc(p.priceNote) + ', plus GST</span>');
    $('#addBtn').addEventListener('click', function () { APQuote.add(p.id); var b = this; b.textContent = 'Added. ' + APQuote.count() + ' in your quote'; setTimeout(function () { b.innerHTML = IC.plus + ' Add to quote'; }, 2400); });
    $('#reqBtn').addEventListener('click', function () { if (!APQuote.items().some(function (x) { return x.id === p.id; })) APQuote.add(p.id); location.href = 'quote.html#request'; });
    $('#steps').innerHTML = D.installSteps.map(function (s, k) { return '<li><span class="rn">' + ROMAN[k] + '.</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>'; }).join('');
    var a = $('#arith');
    if (p.id === 'home-pro') {
      $('#arH').textContent = 'The arithmetic: home against petrol';
      a.innerHTML = '<div class="arith-in"><label class="field"><span>Your car</span><select class="select" id="sCar">' + cars(savedCar()) + '</select></label><div class="range-row"><label class="flabel" for="sKm"><span>Kilometres a month</span><b id="sKmV"></b></label><input type="range" id="sKm" min="200" max="4000" step="100" value="1200"></div><p class="small" style="margin:0">Sample assumptions: electricity at home ₹' + D.settings.homeTariff + ' per kWh, a petrol car at ₹' + D.settings.petrolPerKm + ' per km. Your slab may differ.</p></div>' +
        '<div class="sum" aria-live="polite"><div class="r"><span>Petrol, a month</span><b id="sPet"></b></div><div class="r"><span>Charging at home, a month</span><b id="sEv"></b></div><div class="r k"><span>You keep, a month</span><b id="sSaved"></b></div><div class="r"><span>Over a year</span><b id="sYr"></b></div></div>';
      var run = function () { var km = +$('#sKm').value, r = APCharge.savings({ kmPerMonth: km, carId: $('#sCar').value }); $('#sKmV').textContent = APFmt.num(km) + ' km'; $('#sSaved').textContent = APFmt.inr(r.saved); $('#sEv').textContent = APFmt.inr(r.evCost); $('#sPet').textContent = APFmt.inr(r.petrolCost); $('#sYr').textContent = APFmt.inr(r.saved * 12); saveCar($('#sCar').value); };
      $('#sKm').addEventListener('input', run); $('#sCar').addEventListener('input', run); run();
    } else {
      $('#arH').textContent = 'The arithmetic: when it pays for itself';
      var as = APRoi.calc({ productId: p.id }).assumptions;
      var inp = function (k, l, v, st, mn, mx) { return '<label class="field"><span>' + l + '</span><input class="input" type="number" inputmode="decimal" id="' + k + '" value="' + v + '" step="' + st + '" min="' + mn + '" max="' + mx + '"></label>'; };
      a.innerHTML = '<div class="arith-in"><p class="small" style="margin:0">Sample assumptions. Change any figure.</p><div class="roi">' + inp('rQty', 'Units', 1, 1, 1, 20) + inp('rSes', 'Sessions a day', as.sessionsPerDay, 1, 0, 200) + inp('rKwh', 'kWh a session', as.kwhPerSession, 1, 1, 200) + inp('rTar', 'Your tariff ₹/kWh', as.tariff, .5, 0, 60) + inp('rEl', 'Energy ₹/kWh', as.electricityCost, .5, 0, 40) + inp('rFee', 'Platform fee %', as.platformFeePct, 1, 0, 50) + '</div>' +
        '<p class="small" style="margin:0">Installation taken as ' + APFmt.inr(as.installEstimate) + ' a unit' + (p.price ? '' : ', the hub from ' + p.priceSub) + '. The survey sets the real figures.</p></div>' +
        '<div class="sum" aria-live="polite"><div class="r"><span>Hardware and installation</span><b id="rCap"></b></div><div class="r"><span>Revenue a month</span><b id="rRev"></b></div><div class="r"><span>Energy a month</span><b id="rEn"></b></div><div class="r"><span>Platform fee a month</span><b id="rFeeO"></b></div><div class="r"><span>Margin a month</span><b id="rMar"></b></div><div class="r k"><span>Pays for itself in</span><b id="rPay"></b></div></div>';
      var runR = function () {
        var v = function (k) { var x = parseFloat($('#' + k).value); return isNaN(x) ? 0 : x; };
        var r = APRoi.calc({ productId: p.id, qty: Math.max(1, v('rQty')), sessionsPerDay: v('rSes'), kwhPerSession: v('rKwh'), tariff: v('rTar'), electricityCost: v('rEl'), platformFeePct: v('rFee') });
        $('#rPay').textContent = r.paybackMonths ? Math.ceil(r.paybackMonths) + ' months' : 'Not at these figures'; $('#rMar').textContent = APFmt.inr(r.monthlyMargin); $('#rCap').textContent = APFmt.inr(r.capex); $('#rRev').textContent = APFmt.inr(r.monthlyRevenue); $('#rEn').textContent = APFmt.inr(r.monthlyEnergyCost); $('#rFeeO').textContent = APFmt.inr(r.monthlyFee);
      };
      $$('input', a).forEach(function (x) { x.addEventListener('input', runR); }); runR();
    }
    var rows = [['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : ' ' + x.priceNote); }]]
      .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; })).concat([['Best for', function (x) { return x.bestFor; }]]);
    $('#cmp').innerHTML = '<thead><tr><th scope="col"><span class="vh">Spec</span></th>' + D.products.map(function (x) { return '<th scope="col" class="' + (x === p ? 'cur' : '') + '">' + (x === p ? esc(x.name.replace('Alterect ', '')) + ' <em class="small">(this one)</em>' : '<a href="charger.html?id=' + x.id + '">' + esc(x.name.replace('Alterect ', '')) + '</a>') + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr><th scope="row">' + r[0] + '</th>' + D.products.map(function (x) { return '<td class="' + (x === p ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
  }

  /* ---------- QUOTE ---------- */
  function quote() {
    var box = $('#items');
    function render() {
      var its = APQuote.items();
      box.innerHTML = its.length ? its.map(function (it) {
        var p = it.product;
        return '<div class="o-item"><div class="th"><img src="' + AP_IMG(p.thumb) + '" alt="" width="76" height="76"></div><div><div style="display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap"><h3><a href="charger.html?id=' + p.id + '" style="text-decoration:none">' + esc(p.name) + '</a></h3><span class="ln">' + (it.lineTotal != null ? APFmt.inr(it.lineTotal) : 'Custom quote') + '</span></div>' +
          '<p class="small" style="margin:4px 0 0">' + esc(p.outputLabel) + ' · ' + esc(p.priceSub ? 'from ' + p.priceSub + ', quoted per site' : p.priceLabel + ' each, ' + p.priceNote) + '</p>' +
          '<div class="o-ctl"><div class="qty"><button type="button" data-dec="' + it.key + '" aria-label="One fewer"' + (it.qty <= 1 ? ' disabled' : '') + '>' + IC.minus + '</button><output aria-live="polite">' + it.qty + '</output><button type="button" data-inc="' + it.key + '" aria-label="One more">' + IC.plus + '</button></div><button class="rm" type="button" data-rm="' + it.key + '">Remove</button></div></div></div>';
      }).join('') : '<div style="padding:10px 0 20px"><p class="empty" style="padding:10px 0">Nothing on the order yet.</p><p style="margin:0 0 14px">Choose a charger to see its indicative price.</p><div class="btn-row">' + D.products.map(function (p) { return '<a class="btn btn-sm" href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a>'; }).join('') + '</div></div>';
      var t = APQuote.totals();
      $('#totals').innerHTML = '<div class="r"><span>Subtotal' + (t.hasCustom ? ' (priced items)' : '') + '</span><b>' + APFmt.inr(t.subtotal) + '</b></div><div class="r"><span>GST ' + D.settings.gstPct + '%</span><b>' + APFmt.inr(t.gst) + '</b></div>' + (t.hasCustom ? '<div class="r"><span>Ultra DC Hub</span><b>Custom quote</b></div>' : '') +
        '<div class="r k"><span>Indicative total</span><b>' + (t.hasCustom && !t.subtotal ? 'Custom quote' : APFmt.inr(t.total) + (t.hasCustom ? ' +' : '')) + '</b></div><p class="small" style="margin:10px 0 0">' + esc(t.note) + '</p>';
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
    sf.addEventListener('change', function () { APQuote.setSite({ type: sf.type.value, city: sf.city.value.trim(), supply: (sf.querySelector('input[name=supply]:checked') || {}).value || '', parking: sf.parking.value }); $('#siteSaved').textContent = 'Noted on your order.'; });
    sf.addEventListener('submit', function (e) { e.preventDefault(); });
    var rf = $('#reqForm');
    rf.addEventListener('submit', function (e) {
      e.preventDefault(); var bad = null;
      [['first', 'Please give your first name.'], ['last', 'Please give your last name.'], ['email', 'Please give an email address for our reply.'], ['scope', 'Please tell us what the project is.']].forEach(function (x) {
        var el = rf[x[0]], v = el.value.trim(), ok = !!v && (x[0] !== 'email' || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)), msg = x[1];
        if (x[0] === 'email' && v && !ok) msg = 'That address looks incomplete. Please check it.';
        el.setAttribute('aria-invalid', !ok); $('#e-' + x[0]).textContent = ok ? '' : msg; if (!ok && !bad) bad = el;
      });
      var ph = rf.phone.value.trim();
      if (ph && !/^[+\d][\d\s-]{7,}$/.test(ph)) { rf.phone.setAttribute('aria-invalid', 'true'); $('#e-phone').textContent = 'Please check the number.'; if (!bad) bad = rf.phone; } else { rf.phone.removeAttribute('aria-invalid'); $('#e-phone').textContent = ''; }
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
