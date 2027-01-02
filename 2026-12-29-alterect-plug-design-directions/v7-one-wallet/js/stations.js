/* v7 stations: filters, soft SVG map, list, detail sheet with estimate + hold + navigate */
(function () {
  var D = AP_DATA, V = V7, $ = V.$, $$ = V.$$, esc = V.esc, I = V.I;
  var F = { kind: '', connector: '', availableOnly: false, city: 'Hyderabad' };
  var sel = null, carId = 'nexon-ev', lastFocus = null;

  $('#connChips').innerHTML = D.connectors.map(function (c) { return '<button class="fchip" data-conn="' + c + '" aria-pressed="false">' + c + '</button>'; }).join('');
  $('#city').innerHTML = APStations.cities().map(function (c) { return '<option>' + c + '</option>'; }).join('');
  $$('[data-kind]').forEach(function (b) { b.addEventListener('click', function () { F.kind = b.dataset.kind; $$('[data-kind]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
  $$('[data-conn]').forEach(function (b) { b.addEventListener('click', function () { var on = F.connector !== b.dataset.conn; F.connector = on ? b.dataset.conn : ''; $$('[data-conn]').forEach(function (x) { x.setAttribute('aria-pressed', on && x === b); }); draw(); }); });
  $('#avail').addEventListener('change', function (e) { F.availableOnly = e.target.checked; draw(); });
  $('#city').addEventListener('change', function (e) { F.city = e.target.value; draw(); });

  function list() {
    var l = APStations.filter(F);
    return F.city === 'Hyderabad' ? APStations.withDistance(l) : l;
  }

  function draw() {
    var l = list();
    $('#count').textContent = l.length + (l.length === 1 ? ' station' : ' stations');
    // map
    var box = APStations.bounds(F.city), here = APStations.here, hy = F.city === 'Hyderabad';
    function pj(o) { var q = APStations.project(o, box); return { x: 7 + q.x * .86, y: 7 + q.y * .86 }; }
    var hp = pj(here);
    var all = APStations.filter({ city: F.city });
    var svg = '<svg viewBox="0 0 100 82" role="img" aria-label="Map of ' + esc(F.city) + ' stations">' +
      '<defs><radialGradient id="mg1" cx="30%" cy="30%" r="70%"><stop offset="0" stop-color="#E9E4FF"/><stop offset="1" stop-color="#E9E4FF" stop-opacity="0"/></radialGradient><radialGradient id="mg2" cx="75%" cy="75%" r="60%"><stop offset="0" stop-color="#DDF7EE"/><stop offset="1" stop-color="#DDF7EE" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="100" height="82" fill="#FBFAFF"/><rect width="100" height="82" fill="url(#mg1)"/><rect width="100" height="82" fill="url(#mg2)"/>' +
      grid() +
      (hy ? '<ellipse cx="50" cy="44" rx="40" ry="30" fill="none" stroke="#C9BFFF" stroke-width=".8" stroke-dasharray="2 1.5"/><text x="88" y="20" font-size="2.4" fill="#7B6CF6" font-family="Plus Jakarta Sans" font-weight="700">ORR</text>' +
        '<path d="M8 70 C 30 58, 46 50, 60 38 S 86 18, 98 12" fill="none" stroke="#FFD3BF" stroke-width="1.6" stroke-linecap="round"/><text x="70" y="24" font-size="2.2" fill="#E9733F" font-family="Plus Jakarta Sans" font-weight="700" transform="rotate(-24 70 24)">NH44</text>' : '') +
      (hy ? '<g transform="translate(' + hp.x + ' ' + hp.y * .82 + ')"><circle r="4" fill="#7B6CF6" opacity=".18"><animate attributeName="r" values="2;6;2" dur="2.6s" repeatCount="indefinite"/></circle><circle r="1.6" fill="#7B6CF6" stroke="#fff" stroke-width=".6"/><text x="0" y="5.2" text-anchor="middle" font-size="2.3" font-family="Sora" font-weight="600" fill="#7B6CF6">You · Hitec City</text></g>' : '') +
      all.map(function (s) {
        var p = pj(s), st = APStations.status(s), vis = l.some(function (x) { return x.id === s.id; });
        var r = 1.6 + Math.min(2.6, Math.sqrt(s.kw) / 6);
        return '<g class="pin' + (sel === s.id ? ' sel' : '') + '" tabindex="' + (vis ? 0 : -1) + '" role="button" aria-label="' + esc(s.name) + ', ' + st.label + '" data-id="' + s.id + '" transform="translate(' + p.x + ' ' + p.y * .82 + ')" style="opacity:' + (vis ? 1 : .18) + '">' +
          '<circle class="halo" r="' + (r + 2) + '" fill="' + V.stColor(st.key) + '" opacity=".16"/><circle class="core" r="' + r + '" fill="' + V.stColor(st.key) + '" stroke="#fff" stroke-width=".8"/>' +
          '<text y=".9" text-anchor="middle" font-size="' + (r * .9) + '" font-family="Sora" font-weight="700" fill="#fff">' + (s.kind === 'DC' ? 'DC' : 'AC') + '</text></g>';
      }).join('') + '</svg>' +
      '<div class="map-legend"><span><i class="dot available"></i>Available</span><span><i class="dot busy"></i>Busy</span><span><i class="dot full"></i>Full</span></div>';
    $('#map').innerHTML = svg;
    $$('#map .pin').forEach(function (g) {
      g.addEventListener('click', function () { open(g.dataset.id); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(g.dataset.id); } });
    });
    // list
    $('#list').innerHTML = l.length ? l.map(function (s) {
      var st = APStations.status(s);
      return '<button class="lrow glass" data-id="' + s.id + '" aria-pressed="' + (sel === s.id) + '"><span class="kw ' + s.kind.toLowerCase() + '">' + s.kw + '<small>kW ' + s.kind + '</small></span>' +
        '<span><h3>' + esc(s.name) + '</h3><span class="mt">' + esc(s.network) + ' · ' + s.connectors.join(', ') + '</span><br><span class="mt s-' + st.key + '" style="font-weight:700"><i class="dot ' + st.key + '"></i>' + st.label + ' · ' + s.open + ' of ' + s.stalls + ' open</span></span>' +
        '<span class="rt">' + (s.distanceKm != null ? '<b>' + APFmt.km(s.distanceKm) + '</b><span class="muted">from Hitec City</span><br>' : '') + APFmt.inr(s.tariff, 1) + '/kWh</span></button>';
    }).join('') : '<div class="empty glass"><h3>No stations match</h3><p class="muted">Try clearing a filter.</p><button class="btn btn-navy btn-sm" id="clr">Clear filters</button></div>';
    $$('#list .lrow').forEach(function (b) { b.addEventListener('click', function () { open(b.dataset.id); }); });
    var c = $('#clr'); if (c) c.addEventListener('click', function () { F.kind = ''; F.connector = ''; F.availableOnly = false; $('#avail').checked = false; $$('[data-kind]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.kind === ''); }); $$('[data-conn]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); draw(); });
  }
  function grid() { var g = ''; for (var i = 10; i < 100; i += 10) g += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="82" stroke="rgba(12,18,34,.04)" stroke-width=".3"/>'; for (var j = 10; j < 82; j += 10) g += '<line x1="0" y1="' + j + '" x2="100" y2="' + j + '" stroke="rgba(12,18,34,.04)" stroke-width=".3"/>'; return g; }

  /* ---------- detail sheet ---------- */
  var sheet = $('#sheet'), bg = $('#sheetBg');
  function open(id) {
    var s = APStations.get(id); if (!s) return;
    if (!sheet.classList.contains('on')) lastFocus = document.activeElement;
    sel = id; draw();
    if (s.city === 'Hyderabad') s = APStations.withDistance([s])[0];
    renderSheet(s);
    sheet.classList.add('on'); bg.classList.add('on'); sheet.setAttribute('aria-hidden', 'false'); sheet.inert = false;
    $('.close', sheet).focus();
    history.replaceState(null, '', '?id=' + id);
  }
  function close() {
    sheet.classList.remove('on'); bg.classList.remove('on'); sheet.setAttribute('aria-hidden', 'true'); sheet.inert = true;
    history.replaceState(null, '', location.pathname);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  bg.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && sheet.classList.contains('on')) close(); });

  function renderSheet(s) {
    var st = APStations.status(s);
    sheet.innerHTML = '<div class="grab" aria-hidden="true"></div><button class="close" aria-label="Close">' + I.x + '</button>' +
      '<span class="eyebrow" style="margin-bottom:8px">' + esc(s.network) + (s.aggregated ? ' · partner network' : '') + '</span>' +
      '<h2 id="dName" style="font-size:1.6rem;padding-right:50px">' + esc(s.name) + '</h2>' +
      '<p class="muted" style="margin:0">' + esc(s.area) + (s.distanceKm != null ? ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City' : '') + '</p>' +
      '<div style="margin-top:12px">' + V.statusBadge(s) + ' <span class="small muted" style="margin-left:6px">' + s.open + ' of ' + s.stalls + ' stalls open</span></div>' +
      '<div class="d-grid"><div><span>Power</span><b>' + s.kw + ' kW ' + s.kind + '</b></div><div><span>Price</span><b>' + APFmt.inr(s.tariff, 2) + '/kWh</b></div><div><span>Connectors</span><b>' + s.connectors.join(', ') + '</b></div><div><span>Hours</span><b>' + esc(s.hours) + '</b></div></div>' +
      '<div class="chips">' + s.amenities.map(function (a) { return '<span class="chip">' + esc(a) + '</span>'; }).join('') + '</div>' +
      '<div class="box"><h4>Charge estimate</h4><label class="ph-label" for="dCar">Your car</label><select class="inp" id="dCar">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === carId ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
      '<div class="est" id="dEst"></div><p class="small muted" style="margin:10px 0 0">20% to 80%. Approximate: depends on the car, temperature and the charger\'s share of power.</p></div>' +
      '<div class="box" id="dHold"></div>' +
      '<div class="d-acts"><a class="btn btn-navy" href="' + V.mapsUrl(s) + '" target="_blank" rel="noopener">' + I.nav + 'Navigate</a><a class="btn btn-ghost" href="index.html#wallet">' + I.wallet + 'Wallet</a></div>' +
      '<p class="small muted" style="margin-top:14px">Station data is sample content.</p>';
    $('.close', sheet).addEventListener('click', close);
    $('#dCar').addEventListener('change', function (e) { carId = e.target.value; est(s); });
    est(s); holdBox(s);
  }
  function est(s) {
    var e = APCharge.estimate({ carId: carId, kw: s.kw, fromPct: 20, toPct: 80, tariff: s.tariff });
    $('#dEst').innerHTML = '<div><b>' + APFmt.mins(e.minutes) + '</b><span>time</span></div><div><b>' + APFmt.inr(e.cost) + '</b><span>cost</span></div><div><b>+' + Math.round(e.rangeAddedKm) + ' km</b><span>range</span></div>';
  }
  function holdBox(s) {
    var b = $('#dHold'); if (!b) return;
    var h = APHold.current();
    if (h && h.stationId === s.id) {
      b.innerHTML = '<h4>Your stall is held</h4><div class="hold-on"><div><span class="small" style="opacity:.75">Time left</span><div class="cd" data-cd>' + mmss(APHold.remaining()) + '</div></div><button class="btn btn-ghost btn-sm" id="rel">Release</button></div><p class="small muted" style="margin:10px 0 0">One hold at a time. It ends on its own when the timer runs out.</p>';
      $('#rel').addEventListener('click', function () { APHold.release(); holdBox(s); bar(); V.toast('Hold released'); });
    } else {
      var other = h ? APStations.get(h.stationId) : null;
      b.innerHTML = '<h4>Hold a stall for 15 min</h4><p class="small muted">We keep one stall for you while you drive over.' + (other ? ' This replaces your hold at ' + esc(other.name) + '.' : '') + '</p>' +
        '<button class="btn btn-red" id="hold" style="width:100%"' + (s.open === 0 ? ' disabled' : '') + '>' + I.clock + (s.open === 0 ? 'No stall free to hold' : 'Hold a stall for 15 min') + '</button>';
      $('#hold').addEventListener('click', function () { APHold.hold(s.id); holdBox(s); bar(); V.toast('Stall held for 15 minutes'); });
    }
  }
  function mmss(t) { return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); }
  function bar() {
    var h = APHold.current(), el = $('#holdbar');
    if (!h) { el.classList.remove('on'); el.innerHTML = ''; return; }
    var s = APStations.get(h.stationId);
    el.classList.add('on');
    el.innerHTML = '<div><span class="small" style="opacity:.75">Stall held at ' + esc(s.name) + '</span><div class="cd" data-cd>' + mmss(APHold.remaining()) + '</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn btn-ghost btn-sm" data-open="' + s.id + '">View</button><button class="btn btn-ghost btn-sm" data-rel>Release</button></div>';
    $('[data-open]', el).addEventListener('click', function () { open(s.id); });
    $('[data-rel]', el).addEventListener('click', function () { APHold.release(); bar(); if (sel) { var x = APStations.get(sel); if (x && sheet.classList.contains('on')) holdBox(x); } });
  }
  setInterval(function () {
    var r = APHold.remaining();
    if (!r) { if ($('#holdbar').classList.contains('on')) { bar(); if (sel && sheet.classList.contains('on')) holdBox(APStations.get(sel)); } return; }
    $$('[data-cd]').forEach(function (e) { e.textContent = mmss(r); });
  }, 1000);

  sheet.inert = true;
  draw(); bar();
  var q = new URLSearchParams(location.search).get('id');
  if (q && APStations.get(q)) { var s0 = APStations.get(q); if (s0.city !== F.city) { F.city = s0.city; $('#city').value = s0.city; draw(); } open(q); }
})();
