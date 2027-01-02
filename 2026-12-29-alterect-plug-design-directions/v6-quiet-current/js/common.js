/* Quiet Current: header, footer, sticky CTA, hold chip, station drawer. */
(function () {
  var D = window.AP_DATA, page = document.body.getAttribute('data-page') || '';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg>';
  var QC = window.QC = { esc: esc, arrow: arrow, D: D };
  QC.tariff = function (t) { return APFmt.inr(t, 1).replace('.0', ''); };
  QC.mmss = function (s) { var m = Math.floor(s / 60), r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; };

  var navs = [['stations.html', 'Find a charger', 'stations'], ['index.html#chargers', 'Chargers', 'charger'], ['index.html#install', 'Install', ''], ['index.html#about', 'About', '']];
  var h = document.getElementById('hdr');
  if (h) {
    h.outerHTML = '<a class="skip" href="#main">Skip to content</a><header class="hd"><div class="wrap">' +
      '<a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logo) + '" alt="" width="26" height="26"><img class="wm" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="150" height="11"></a>' +
      '<nav class="nav" aria-label="Main">' + navs.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] && n[2] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="qlink" href="quote.html" aria-label="Quote"><span class="dot" aria-hidden="true"></span>Quote <span class="c" data-qc>0</span></a>' +
      '<button class="menu" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drawer"><svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3 8h16M3 14h16"/></svg></button>' +
      '</div></header><nav class="drawer" id="drawer" aria-label="Mobile">' + navs.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '<a href="quote.html">Quote</a></nav>' +
      '<div class="holdchip" role="status"><span class="dot"></span><span class="t">15:00</span><span class="nm"></span><button type="button" data-open-hold>View</button><button type="button" data-chip-release>Release</button></div>';
    var mb = document.querySelector('.menu'), dr = document.getElementById('drawer');
    mb.addEventListener('click', function () { var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    dr.addEventListener('click', function (e) { if (e.target.closest('a')) { dr.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
    var hd = document.querySelector('.hd');
    var onS = function () { hd.classList.toggle('lined', window.scrollY > 8); }; window.addEventListener('scroll', onS, { passive: true }); onS();
  }
  var f = document.getElementById('ftr');
  if (f) {
    var cta = page === 'charger' ? '<button class="btn btn-ghost" type="button" data-addq>Add to quote</button><a class="btn btn-dark" href="quote.html" data-req>Request install</a>'
      : '<a class="btn btn-ghost" href="stations.html">Find a charger</a><a class="btn btn-dark" href="quote.html">Request install</a>';
    f.outerHTML = '<footer class="ft"><div class="wrap"><div class="g">' +
      '<div><a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logo) + '" alt="" width="26" height="26"><img class="wm" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="150" height="11"></a><p style="margin:16px 0 0;max-width:34ch">' + esc(D.brand.tagline) + '</p></div>' +
      '<div><div class="lab">Contact</div><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a><br>' + esc(D.brand.city) + '</div>' +
      '<div><div class="lab">Standards</div>' + D.brand.standards.join('<br>') + '</div>' +
      '</div><div class="bot"><span>&copy; 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div></div></footer>' +
      '<div class="ctabar">' + cta + '</div>';
  }

  function qc() { var n = APQuote.count(); document.querySelectorAll('[data-qc]').forEach(function (e) { e.textContent = n; }); var l = document.querySelector('.qlink'); if (l) l.classList.toggle('has', n > 0); }
  qc(); APQuote.onChange(qc);

  /* fade-in */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -6% 0px' }) : null;
  QC.fade = function () { document.querySelectorAll('.fade:not(.in)').forEach(function (n) { io ? io.observe(n) : n.classList.add('in'); }); };

  /* station rows */
  QC.row = function (st) {
    var s = APStations.status(st);
    return '<button type="button" class="qrow" data-st="' + st.id + '"><span class="nm">' + esc(st.name) + '</span><span class="ar">' + esc(st.network) + ' &middot; ' + esc(st.area.split(',')[0]) +
      (st.distanceKm != null ? ' &middot; ' + APFmt.km(st.distanceKm) + ' from Hitec City' : '') + '</span>' +
      '<span class="meta"><span class="sd ' + s.key + '"><i></i>' + s.label + '</span><span class="num">' + st.open + ' of ' + st.stalls + ' open</span><span>' + st.connectors.join(', ') + '</span><span class="num">' + QC.tariff(st.tariff) + '/kWh</span></span>' +
      '<span class="rt"><span class="kw num">' + st.kw + '<small>kW ' + st.kind + '</small></span></span></button>';
  };

  /* station drawer */
  var dlg = document.createElement('div'); dlg.className = 'dlg'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true'); dlg.setAttribute('aria-labelledby', 'dlgt');
  dlg.innerHTML = '<div class="scrim"></div><div class="panel" tabindex="-1"><button type="button" class="close" aria-label="Close"><svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" stroke-width="1.4"><path d="M3 3l10 10M13 3L3 13"/></svg></button><div class="dc"></div></div>';
  document.body.appendChild(dlg);
  var cur = null, lastFocus = null, carKey = (window.AP_NS || '') + ':car';
  function carId() { try { return localStorage.getItem(carKey) || D.cars[0].id; } catch (e) { return D.cars[0].id; } }
  QC.onSelect = null;
  QC.open = function (id) {
    var st = APStations.get(id); if (!st) return;
    cur = id; lastFocus = document.activeElement;
    var s = APStations.status(st), isH = st.city === 'Hyderabad', dist = isH ? APStations.withDistance([st])[0].distanceKm : null;
    dlg.querySelector('.dc').innerHTML =
      '<span class="sd ' + s.key + '"><i></i>' + s.label + ' &middot; ' + esc(st.network) + '</span>' +
      '<h2 id="dlgt">' + esc(st.name) + '</h2><p class="addr">' + esc(st.area) + (dist != null ? '<br>' + APFmt.km(dist) + ' from Hitec City' : '') + '</p>' +
      '<div class="kv"><div><b class="num">' + st.kw + '</b><span>kW ' + st.kind + '</span></div><div><b class="num">' + QC.tariff(st.tariff) + '</b><span>per kWh</span></div><div><b class="num">' + st.open + '<span style="font-size:20px;color:var(--grey2)">/' + st.stalls + '</span></b><span>stalls open</span></div></div>' +
      '<div class="hold" data-hold-slot></div>' +
      '<div class="block"><h3>Estimate for your car <small>Approximate</small></h3><label class="sr" for="qcar">Your car</label><select class="fsel" id="qcar">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === carId() ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
      '<div class="rng"><label for="qf">Arrive with</label><output id="qfo">20%</output><input id="qf" type="range" min="5" max="90" step="5" value="20"></div>' +
      '<div class="rng"><label for="qt">Leave at</label><output id="qto">80%</output><input id="qt" type="range" min="15" max="100" step="5" value="80"></div><div class="eres" aria-live="polite"></div></div>' +
      '<div class="block"><h3>Details</h3><dl class="dlist"><dt>Connectors</dt><dd>' + st.connectors.join(', ') + '</dd><dt>Hours</dt><dd>' + esc(st.hours) + '</dd><dt>Amenities</dt><dd>' + st.amenities.map(esc).join(', ') + '</dd><dt>Network</dt><dd>' + esc(st.network) + (st.aggregated ? ', aggregated' : '') + '</dd></dl></div>' +
      '<p class="note">Station data is sample content.</p>';
    slot();
    var c = dlg.querySelector('#qcar'), a = dlg.querySelector('#qf'), b = dlg.querySelector('#qt');
    function est() {
      if (+b.value <= +a.value) b.value = Math.min(100, +a.value + 10);
      dlg.querySelector('#qfo').textContent = a.value + '%'; dlg.querySelector('#qto').textContent = b.value + '%';
      var e = APCharge.estimate({ carId: c.value, kw: st.kw, fromPct: +a.value, toPct: +b.value, tariff: st.tariff });
      dlg.querySelector('.eres').innerHTML = '<div><b>' + APFmt.mins(e.minutes) + '</b><span>to charge</span></div><div><b>' + APFmt.inr(e.cost) + '</b><span>at ' + QC.tariff(st.tariff) + '/kWh</span></div><div class="w">' + e.kwh.toFixed(1) + ' kWh &middot; about ' + Math.round(e.rangeAddedKm) + ' km of range &middot; at up to ' + e.effectiveKw + ' kW</div>';
    }
    c.addEventListener('change', function () { try { localStorage.setItem(carKey, c.value); } catch (e) {} est(); });
    a.addEventListener('input', est); b.addEventListener('input', est); est();
    dlg.classList.add('open'); requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add('show'); }); });
    document.documentElement.style.overflow = 'hidden';
    dlg.querySelector('.panel').scrollTop = 0; dlg.querySelector('.close').focus();
    chip();
    if (QC.onSelect) QC.onSelect(id);
  };
  function close() {
    if (!cur) return; cur = null; dlg.classList.remove('show'); document.documentElement.style.overflow = '';
    setTimeout(function () { if (!cur) dlg.classList.remove('open'); }, 450); chip();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    if (QC.onSelect) QC.onSelect(null);
  }
  dlg.querySelector('.scrim').addEventListener('click', close);
  dlg.querySelector('.close').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  function slot() {
    var el = dlg.querySelector('[data-hold-slot]'); if (!el || !cur) return;
    var st = APStations.get(cur), h = APHold.current();
    var nav = '<a class="btn btn-ghost" href="https://www.google.com/maps/dir/?api=1&destination=' + st.lat + ',' + st.lng + '" target="_blank" rel="noopener">Navigate</a>';
    if (h && h.stationId === cur) {
      var left = APHold.remaining();
      el.innerHTML = '<div class="timer"><b data-left>' + QC.mmss(left) + '</b><span>A stall is held for you.<br>Released automatically at zero.</span></div><div class="tbar"><i style="width:' + (100 * left / (D.settings.holdMinutes * 60)) + '%"></i></div>' +
        '<div class="acts2">' + nav + '<button type="button" class="btn btn-dark" data-release>Release stall</button></div>';
    } else {
      var o = h ? APStations.get(h.stationId) : null;
      el.innerHTML = '<div class="acts2">' + (st.open > 0 ? '<button type="button" class="btn btn-dark" data-hold>Hold a stall for 15 min</button>' : '<button type="button" class="btn btn-dark" disabled>No stall free</button>') + nav + '</div>' +
        '<p class="note" style="margin:0">' + (o ? 'This replaces your hold at ' + esc(o.name.split(',')[0]) + '.' : 'Free. One stall is kept for 15 minutes while you drive over.') + '</p>';
    }
  }
  dlg.addEventListener('click', function (e) {
    if (e.target.closest('[data-hold]')) { APHold.hold(cur); slot(); chip(); }
    if (e.target.closest('[data-release]')) { APHold.release(); slot(); chip(); }
  });
  function chip() {
    var c = document.querySelector('.holdchip'); if (!c) return;
    var h = APHold.current();
    if (!h || cur === h.stationId) { c.classList.remove('on'); return; }
    var st = APStations.get(h.stationId);
    c.querySelector('.t').textContent = QC.mmss(APHold.remaining());
    c.querySelector('.nm').textContent = st ? st.name.split(',')[0] : '';
    c.classList.add('on');
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-chip-release]')) { APHold.release(); chip(); slot(); }
    if (e.target.closest('[data-open-hold]')) { var h = APHold.current(); if (h) { if (page === 'stations' || document.querySelector('[data-st]')) QC.open(h.stationId); else location.href = 'stations.html?st=' + h.stationId; } }
    var r = e.target.closest('[data-st]'); if (r) QC.open(r.getAttribute('data-st'));
  });
  setInterval(function () {
    chip();
    var el = dlg.querySelector('[data-left]');
    if (el) {
      var left = APHold.remaining();
      if (left <= 0) slot(); else { el.textContent = QC.mmss(left); dlg.querySelector('.tbar i').style.width = (100 * left / (D.settings.holdMinutes * 60)) + '%'; }
    }
  }, 1000);
  chip();
  document.addEventListener('DOMContentLoaded', QC.fade);
})();
