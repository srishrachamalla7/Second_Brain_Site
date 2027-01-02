/* v9 stations: console filters, tactical grid map, rows, telemetry panel */
(function () {
  var D = AP_DATA, V = V9, $ = V.$, $$ = V.$$, esc = V.esc, I = V.I;
  var F = { kind: '', connector: '', availableOnly: false, city: 'Hyderabad' }, sel = null, carId = 'nexon-ev', lastFocus = null;
  var mobile = window.matchMedia('(max-width: 1039px)');
  var tele = $('#tele');

  $('#conn').insertAdjacentHTML('beforeend', D.connectors.map(function (c) { return '<button class="fbtn" data-conn="' + c + '" aria-pressed="false">' + c + '</button>'; }).join(''));
  $('#city').innerHTML = APStations.cities().map(function (c) { return '<option>' + c + '</option>'; }).join('');
  $$('[data-kind]').forEach(function (b) { b.addEventListener('click', function () { F.kind = b.dataset.kind; $$('[data-kind]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); draw(); }); });
  $$('[data-conn]').forEach(function (b) { b.addEventListener('click', function () { var on = F.connector !== b.dataset.conn; F.connector = on ? b.dataset.conn : ''; $$('[data-conn]').forEach(function (x) { x.setAttribute('aria-pressed', on && x === b); }); draw(); }); });
  $('#avail').addEventListener('click', function () { F.availableOnly = !F.availableOnly; this.setAttribute('aria-pressed', F.availableOnly); draw(); });
  $('#city').addEventListener('change', function (e) { F.city = e.target.value; sel = null; draw(); if (!mobile.matches) autoSel(); });

  function list() { var l = APStations.filter(F); return F.city === 'Hyderabad' ? APStations.withDistance(l) : l; }

  function draw() {
    var l = list(), box = APStations.bounds(F.city), hy = F.city === 'Hyderabad';
    $('#count').textContent = String(l.length).padStart(2, '0') + ' / ' + String(APStations.filter({ city: F.city }).length).padStart(2, '0') + ' stations';
    $('#mapT').textContent = F.city + ' grid';
    $('#distTag').style.display = hy ? '' : 'none';
    var cityAll = APStations.filter({ city: F.city }), LY = V.layout(cityAll, hy ? APStations.here : null);
    function pj(o) { var q = o === APStations.here ? LY._here : LY[o.id]; return { x: 8 + q.x * 80, y: 7 + q.y * 42 }; }
    var g = '';
    for (var x = 0; x <= 100; x += 5) g += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="60" stroke="' + (x % 20 ? '#1B1F25' : '#262B33') + '" stroke-width=".2"/>';
    for (var y = 0; y <= 60; y += 5) g += '<line x1="0" y1="' + y + '" x2="100" y2="' + y + '" stroke="' + (y % 20 ? '#1B1F25' : '#262B33') + '" stroke-width=".2"/>';
    var lab = ''; for (var c = 0; c < 5; c++) lab += '<text x="' + (c * 20 + 1) + '" y="2.6" font-size="1.8" fill="#5D6573" font-family="Fira Code">' + 'ABCDE'[c] + '</text>';
    var hp = pj(APStations.here);
    $('#map').innerHTML = '<svg viewBox="0 0 100 60" role="img" aria-label="Grid map of ' + esc(F.city) + ' stations">' + g + lab +
      (hy ? '<g transform="translate(' + hp.x + ' ' + hp.y + ')"><circle r="3" fill="none" stroke="#E6EAF0" stroke-width=".25" stroke-dasharray="1 1"/><path d="M-1.6 0H1.6M0 -1.6V1.6" stroke="#E6EAF0" stroke-width=".4"/><text x="0" y="5.4" text-anchor="middle" font-size="1.9" fill="#8A93A3" font-family="Fira Code">YOU · HITEC CITY</text></g>' : '') +
      APStations.filter({ city: F.city }).map(function (s) {
        var p = pj(s), st = APStations.status(s), c = V.col(st.key), vis = l.some(function (z) { return z.id === s.id; });
        var sz = s.kind === 'DC' ? 1.9 : 1.4;
        return '<g class="pin' + (sel === s.id ? ' sel' : '') + '" data-id="' + s.id + '" role="button" tabindex="' + (vis ? 0 : -1) + '" aria-label="' + esc(s.name) + ', ' + st.label + '" transform="translate(' + p.x + ' ' + p.y + ')" style="opacity:' + (vis ? 1 : .2) + '">' +
          '<circle r="4.4" fill="' + c + '" opacity=".08"/>' + (s.kind === 'DC' ? '<rect class="ring" x="-' + sz + '" y="-' + sz + '" width="' + sz * 2 + '" height="' + sz * 2 + '" fill="#0E1013" stroke="' + c + '" stroke-width=".45" transform="rotate(45)"/>' : '<circle class="ring" r="' + sz + '" fill="#0E1013" stroke="' + c + '" stroke-width=".45"/>') +
          '<circle r=".7" fill="' + c + '"/><text x="3" y=".7" font-size="1.9" fill="#E6EAF0" font-family="Fira Code">' + s.kw + '</text></g>';
      }).join('') +
      '<g font-family="Fira Code" font-size="1.8" fill="#8A93A3" transform="translate(2 57)"><rect x="0" y="-1.3" width="1.6" height="1.6" fill="none" stroke="#8A93A3" stroke-width=".3" transform="rotate(45 .8 -.5)"/><text x="2.6" y="0">DC</text><circle cx="9.5" cy="-.5" r=".8" fill="none" stroke="#8A93A3" stroke-width=".3"/><text x="11" y="0">AC</text><circle cx="17" cy="-.5" r=".7" fill="#3DFF9A"/><text x="18.4" y="0">AVAILABLE</text><circle cx="31" cy="-.5" r=".7" fill="#FFB020"/><text x="32.4" y="0">BUSY</text><circle cx="39.5" cy="-.5" r=".7" fill="#E10600"/><text x="40.9" y="0">FULL</text></g></svg>';
    $$('#map .pin').forEach(function (p) { p.addEventListener('click', function () { open(p.dataset.id); }); p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(p.dataset.id); } }); });
    $('#rows').innerHTML = l.length ? l.map(function (s) {
      var st = APStations.status(s);
      return '<button class="row" data-id="' + s.id + '" aria-pressed="' + (sel === s.id) + '"><span class="lt ' + st.key + '" aria-hidden="true"></span><span><span class="nm">' + esc(s.name) + '</span><br><span class="mt">' + esc(s.network) + ' · ' + s.connectors.join('/') + ' · ' + esc(s.hours) + '</span><br><span class="mt c-' + st.key + '">' + st.label.toUpperCase() + ' · ' + s.open + ' of ' + s.stalls + ' stalls open</span></span>' +
        '<span class="rt"><b>' + s.kw + ' kW</b>' + APFmt.inr(s.tariff, 2) + '/kWh' + (s.distanceKm != null ? '<br>' + APFmt.km(s.distanceKm) : '') + '</span></button>';
    }).join('') : '<div class="empty"><p class="mono" style="color:var(--dim)">NO MATCH. Clear a filter.</p><button class="btn btn-o btn-sm" id="clr">Reset filters</button></div>';
    $$('#rows .row').forEach(function (b) { b.addEventListener('click', function () { open(b.dataset.id); }); });
    var cl = $('#clr'); if (cl) cl.addEventListener('click', function () { F.kind = ''; F.connector = ''; F.availableOnly = false; $('#avail').setAttribute('aria-pressed', 'false'); $$('[data-kind]').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.kind === ''); }); $$('[data-conn]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); draw(); });
  }

  function open(id) {
    var s = APStations.get(id); if (!s) return;
    if (mobile.matches && !tele.classList.contains('on')) lastFocus = document.activeElement;
    sel = id; draw();
    if (s.city === 'Hyderabad') s = APStations.withDistance([s])[0];
    render(s);
    tele.classList.add('on');
    if (mobile.matches) { document.body.style.overflow = 'hidden'; tele.setAttribute('role', 'dialog'); tele.setAttribute('aria-modal', 'true'); $('.close', tele).focus(); }
    history.replaceState(null, '', '?id=' + id);
  }
  function close() {
    tele.classList.remove('on'); document.body.style.overflow = ''; tele.removeAttribute('role'); tele.removeAttribute('aria-modal');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && mobile.matches && tele.classList.contains('on')) close(); });

  function render(s) {
    var st = APStations.status(s), car = APCharge.cars().find(function (c) { return c.id === carId; });
    tele.innerHTML = '<div class="pnl-h"><span class="t"><span class="lt ' + st.key + '"></span>Telemetry</span><span style="display:flex;gap:8px;align-items:center"><span class="tag sample">Sample</span><button class="close" aria-label="Close telemetry">' + I.x + '</button></span></div>' +
      '<div class="pnl-b"><span class="lbl">' + esc(s.network) + (s.aggregated ? ' · partner network' : ' · Alterect') + '</span><h2 style="font-size:1.5rem;margin:6px 0 4px;text-transform:none">' + esc(s.name) + '</h2>' +
      '<p class="mono" style="color:var(--dim);font-size:.8rem;margin:0">' + esc(s.area) + (s.distanceKm != null ? ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City' : '') + '</p>' +
      '<p class="mono c-' + st.key + '" style="margin:8px 0 0;font-size:.86rem">' + st.label.toUpperCase() + ' · ' + s.open + ' OF ' + s.stalls + ' STALLS OPEN</p></div>' +
      '<div class="tgrid"><div><span class="lbl">Max power</span><b>' + s.kw + ' kW ' + s.kind + '</b></div><div><span class="lbl">Tariff</span><b>' + APFmt.inr(s.tariff, 2) + '/kWh</b></div><div><span class="lbl">Connectors</span><b style="font-size:.95rem">' + s.connectors.join(' · ') + '</b></div><div><span class="lbl">Hours</span><b style="font-size:.95rem">' + esc(s.hours) + '</b></div></div>' +
      '<div class="pnl-b"><div class="chipl">' + s.amenities.map(function (a) { return '<span class="tag">' + esc(a) + '</span>'; }).join('') + '</div></div>' +
      '<div class="pnl-b" style="border-top:1px solid var(--line)"><div class="field"><label for="tCar">Charging curve for</label><select class="inp" id="tCar">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === carId ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="curve" id="tCurve" style="margin-top:10px"></div><div class="est3" id="tEst"></div><p class="assume" style="margin-top:8px">Approximate: model based on the car\'s rated peak and this charger, 20→80%. Real sessions vary with temperature and shared power.</p></div>' +
      '<div class="pnl-b" style="border-top:1px solid var(--line)" id="tHold"></div>' +
      '<div class="pnl-b" style="border-top:1px solid var(--line);display:grid;gap:8px"><a class="btn btn-o" href="' + V.mapsUrl(s) + '" target="_blank" rel="noopener">' + I.nav + 'Navigate</a><p class="note" style="margin:0">Station data is sample content.</p></div>';
    $('.close', tele).addEventListener('click', close);
    $('#tCar').addEventListener('change', function (e) { carId = e.target.value; est(s); });
    est(s); hold(s);
  }
  function est(s) {
    var car = APCharge.cars().find(function (c) { return c.id === carId; });
    var e = APCharge.estimate({ carId: carId, kw: s.kw, fromPct: 20, toPct: 80, tariff: s.tariff });
    $('#tCurve').innerHTML = V.curveSvg(car, s.kw);
    $('#tEst').innerHTML = '<div><span class="lbl">Time</span><b>' + APFmt.mins(e.minutes) + '</b></div><div><span class="lbl">Cost</span><b>' + APFmt.inr(e.cost) + '</b></div><div><span class="lbl">Range</span><b>+' + Math.round(e.rangeAddedKm) + ' km</b></div>';
  }
  function mmss(t) { return ('0' + Math.floor(t / 60)).slice(-2) + ':' + ('0' + t % 60).slice(-2); }
  function hold(s) {
    var b = $('#tHold'); if (!b) return;
    var h = APHold.current();
    if (h && h.stationId === s.id) {
      b.innerHTML = '<div class="holdp on"><span class="lbl lbl-g">Stall held</span><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:6px"><span class="cd" data-cd>' + mmss(APHold.remaining()) + '</span><button class="btn btn-o btn-sm" id="rel">Release</button></div><p class="assume" style="margin-top:8px">One hold at a time. It lapses when the timer reaches zero.</p></div>';
      $('#rel').addEventListener('click', function () { APHold.release(); hold(s); line(); V.toast('Hold released'); });
    } else {
      var o = h ? APStations.get(h.stationId) : null;
      b.innerHTML = '<div class="holdp"><span class="lbl">Reserve</span><p style="margin:6px 0 10px;color:var(--dim);font-size:.9rem">Keep one stall for 15 minutes while you drive over.' + (o ? ' Replaces your hold at ' + esc(o.name) + '.' : '') + '</p><button class="btn btn-g" id="hold" style="width:100%"' + (s.open === 0 ? ' disabled' : '') + '>' + I.clock + (s.open === 0 ? 'No stall free' : 'Hold a stall for 15 min') + '</button></div>';
      $('#hold').addEventListener('click', function () { APHold.hold(s.id); hold(s); line(); V.toast('Stall held for 15 minutes'); });
    }
  }
  function line() {
    var h = APHold.current(), el = $('#holdline');
    if (!h) { el.classList.remove('on'); el.innerHTML = ''; return; }
    var s = APStations.get(h.stationId);
    el.classList.add('on');
    el.innerHTML = '<span><span class="lbl lbl-g">Hold active · ' + esc(s.name) + '</span><br><span class="cd" data-cd style="font-size:1.4rem">' + mmss(APHold.remaining()) + '</span></span><span style="display:flex;gap:8px"><button class="btn btn-o btn-sm" data-v>View</button><button class="btn btn-o btn-sm" data-r>Release</button></span>';
    $('[data-v]', el).addEventListener('click', function () { open(s.id); });
    $('[data-r]', el).addEventListener('click', function () { APHold.release(); line(); if (sel) { var x = APStations.get(sel); if (x) hold(x); } });
  }
  setInterval(function () {
    var r = APHold.remaining();
    if (!r) { if ($('#holdline').classList.contains('on')) { line(); if (sel) hold(APStations.get(sel)); } return; }
    $$('[data-cd]').forEach(function (e) { e.textContent = mmss(r); });
  }, 1000);

  function autoSel() { var l = list(); if (l.length) { var s = l.find(function (x) { return x.open > 0; }) || l[0]; sel = s.id; draw(); render(F.city === 'Hyderabad' ? APStations.withDistance([s])[0] : s); } }
  draw(); line();
  var q = new URLSearchParams(location.search).get('id');
  if (q && APStations.get(q)) { var s0 = APStations.get(q); if (s0.city !== F.city) { F.city = s0.city; $('#city').value = s0.city; draw(); } open(q); }
  else if (!mobile.matches) autoSel();
})();
