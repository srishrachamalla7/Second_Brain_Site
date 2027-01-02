/* v4 stations: filters, colourful SVG map, list, detail sheet with estimate + hold. */
(function () {
  var D = window.AP_DATA, $ = V4.$, $$ = V4.$$, esc = V4.esc, I = V4.I, NS = AP_NS + ':';
  V4.header('stations');
  var a = V4.audObj();
  var HEAD = {
    driver: ['For drivers', 'Find a charger', 'Every network on one map. Status, price per kWh and stalls open, before you drive.'],
    host: ['For hosts', 'See where drivers charge today', 'Busy stations show where demand is. A gap on this map could be your car park.'],
    fleet: ['For fleets', 'Every stop your drivers can use', 'DC hubs and destination chargers across networks, billed to one fleet wallet.'],
    home: ['For home owners', 'Charging when you are out', 'Home Pro covers the nights. These cover the days: every network on one map.']
  };
  if (a) { $('#st-eye').textContent = HEAD[a.id][0]; $('#st-h').textContent = HEAD[a.id][1]; $('#st-p').textContent = HEAD[a.id][2]; }

  var F = { city: 'Hyderabad', kind: null, connector: null, availableOnly: false }, sel = null, lastFocus = null;
  function chips(el, key, vals, labels) {
    el.innerHTML = vals.map(function (v, i) { return '<button type="button" class="fchip" data-v="' + (v == null ? '' : v) + '" aria-pressed="' + (F[key] === v) + '">' + labels[i] + '</button>'; }).join('');
    $$('.fchip', el).forEach(function (b) {
      b.addEventListener('click', function () { F[key] = b.dataset.v || null; $$('.fchip', el).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); });
    });
  }
  var cities = APStations.cities();
  chips($('#f-city'), 'city', cities, cities);
  chips($('#f-kind'), 'kind', [null, 'AC', 'DC'], ['All', 'AC', 'DC fast']);
  chips($('#f-conn'), 'connector', [null].concat(D.connectors), ['Any'].concat(D.connectors));
  $('#f-avail').addEventListener('change', function () { F.availableOnly = this.checked; render(); });

  function list() {
    var l = APStations.filter(F);
    return F.city === 'Hyderabad' ? APStations.withDistance(l) : l;
  }
  function proj(o, box) { var p = APStations.project(o, box); if (F.city === 'Hyderabad') p = { x: p.x, y: p.y > 0 ? 100 * Math.pow(p.y / 100, 0.55) : p.y }; return p; }
  function mapBg(box) {
    var s = '<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".35" fill="#2B4BFF" opacity=".25"/></pattern></defs><rect width="100" height="100" fill="url(#dots)"/>';
    if (F.city === 'Hyderabad') {
      var pts = [], c = D.brand.hq, r = 0.19;
      for (var i = 0; i <= 48; i++) { var t = i / 48 * Math.PI * 2, p = proj({ lat: c.lat + Math.sin(t) * r * 0.92, lng: c.lng + Math.cos(t) * r }, box); pts.push(p.x.toFixed(1) + ',' + p.y.toFixed(1)); }
      var lake = proj({ lat: 17.4239, lng: 78.4738 }, box);
      var road = [[17.4474, 78.3762], [17.4447, 78.4664], [17.4337, 78.5016]].map(function (q) { var p = proj({ lat: q[0], lng: q[1] }, box); return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
      var south = [[17.385, 78.4867], [17.2403, 78.4294]].map(function (q) { var p = proj({ lat: q[0], lng: q[1] }, box); return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' ');
      s += '<polygon points="' + pts.join(' ') + '" fill="#fff" fill-opacity=".55" stroke="#2B4BFF" stroke-width="3" stroke-opacity=".5" vector-effect="non-scaling-stroke" stroke-dasharray="2 6"/>' +
        '<polyline points="' + road + '" fill="none" stroke="#D7FF3A" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
        '<polyline points="' + south + '" fill="none" stroke="#D7FF3A" stroke-width="7" stroke-linecap="round" vector-effect="non-scaling-stroke"/>' +
        '<ellipse cx="' + lake.x + '" cy="' + lake.y + '" rx="3" ry="4" fill="#9DB0FF" opacity=".7"/>';
    }
    return s + '</svg>';
  }
  function render() {
    var l = list(), box = APStations.bounds(F.city);
    var map = $('#map'), all = APStations.filter({ city: F.city });
    var html = mapBg(box);
    if (F.city === 'Hyderabad') { var h = proj(APStations.here, box); html += '<span class="here" style="left:' + h.x + '%;top:' + h.y + '%"></span>'; }
    html += l.map(function (s) {
      var p = proj(s, box), st = APStations.status(s);
      return '<button type="button" class="pin st-' + st.key + '" data-id="' + s.id + '" style="left:' + Math.min(95, Math.max(5, p.x)) + '%;top:' + Math.min(96, Math.max(10, p.y)) + '%" aria-pressed="' + (sel === s.id) + '" aria-label="' + esc(s.name) + ', ' + st.label + ', ' + s.open + ' of ' + s.stalls + ' open"><span><b>' + s.kind + '</b></span></button>';
    }).join('');
    html += '<div class="maplegend" aria-hidden="true"><span><i style="background:var(--ok)"></i>Available</span><span><i style="background:var(--busy)"></i>Busy</span><span><i style="background:var(--full)"></i>Full</span></div>';
    map.innerHTML = html;
    $('#count').textContent = l.length + ' of ' + all.length + ' stations in ' + F.city;
    $('#list').innerHTML = l.length ? l.map(function (s) { return V4.stCard(s, { tag: 'button', sel: sel === s.id }); }).join('') :
      '<div class="empty"><b>No stations match these filters.</b><button type="button" class="btn btn-ink btn-sm" id="reset">Clear filters</button></div>';
    $$('[data-id]').forEach(function (b) { b.addEventListener('click', function () { open(b.dataset.id); }); });
    var r = $('#reset'); if (r) r.addEventListener('click', function () { F.kind = F.connector = null; F.availableOnly = false; $('#f-avail').checked = false; chips($('#f-kind'), 'kind', [null, 'AC', 'DC'], ['All', 'AC', 'DC fast']); chips($('#f-conn'), 'connector', [null].concat(D.connectors), ['Any'].concat(D.connectors)); render(); });
  }

  /* ---------- detail sheet ---------- */
  function carSel() { try { return JSON.parse(localStorage.getItem(NS + 'car')) || 'nexon-ev'; } catch (e) { return 'nexon-ev'; } }
  function open(id) {
    var s = APStations.get(id); if (!s) return;
    if (F.city === 'Hyderabad' && s.city === 'Hyderabad') s = APStations.withDistance([s])[0];
    sel = id; lastFocus = document.activeElement;
    $$('.pin').forEach(function (p) { p.setAttribute('aria-pressed', p.dataset.id === id); });
    $$('.stc').forEach(function (p) { p.classList.toggle('sel', p.dataset.id === id); });
    var st = APStations.status(s), sh = $('#sheet');
    var nav = 'https://www.google.com/maps/dir/?api=1&destination=' + s.lat + ',' + s.lng;
    sh.innerHTML = '<div class="grab" aria-hidden="true"></div><button type="button" class="x" id="shx" aria-label="Close">' + I.x + '</button>' +
      '<span class="status st-' + st.key + '">' + st.label + ' · ' + s.open + ' of ' + s.stalls + ' stalls open</span>' +
      '<h2 id="sh-title">' + esc(s.name) + '</h2><p class="sub">' + esc(s.area) + (s.distanceKm != null ? ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City' : '') + '</p>' +
      '<div class="kv"><div><span>Network</span><b>' + esc(s.network) + '</b></div><div><span>Power</span><b>' + s.kind + ' ' + s.kw + ' kW</b></div>' +
      '<div><span>Price</span><b>' + V4.inrT(s.tariff) + ' / kWh</b></div><div><span>Hours</span><b>' + esc(s.hours) + '</b></div>' +
      '<div><span>Connectors</span><b>' + s.connectors.join(', ') + '</b></div><div><span>Amenities</span><b style="font-size:15px">' + s.amenities.map(esc).join(', ') + '</b></div></div>' +
      '<div class="blk"><h3>Charge estimate</h3><div class="calc" style="padding:0;background:none"><label>Your car<select class="inp" id="e-car">' +
      APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === carSel() ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></label>' +
      '<div class="row"><label>From <output id="e-fv"></output><input type="range" id="e-from" min="0" max="90" step="5" value="20"></label><label>To <output id="e-tv"></output><input type="range" id="e-to" min="30" max="100" step="5" value="80"></label></div></div>' +
      '<div class="est-out" aria-live="polite"><div><span>Time</span><b id="e-min"></b></div><div><span>Cost</span><b id="e-cost"></b></div><div><span>Range added</span><b id="e-km"></b></div></div>' +
      '<p class="sample" style="margin-top:8px" id="e-note"></p></div>' +
      '<div class="blk hold-blk" id="hold"></div>' +
      '<div class="acts" style="margin-top:16px"><a class="btn btn-acc" href="' + nav + '" target="_blank" rel="noopener">' + I.nav + 'Navigate</a><button type="button" class="btn btn-ghost" id="shx2">Back to list</button></div>' +
      '<p class="sample" style="margin-top:14px">Station data is sample content.</p>';
    function est() {
      var f = +$('#e-from').value, t = +$('#e-to').value; if (t <= f) { t = Math.min(100, f + 10); $('#e-to').value = t; }
      var c = $('#e-car').value; try { localStorage.setItem(NS + 'car', JSON.stringify(c)); } catch (e) {}
      var e = APCharge.estimate({ carId: c, kw: s.kw, fromPct: f, toPct: t, tariff: s.tariff });
      $('#e-fv').textContent = f + '%'; $('#e-tv').textContent = t + '%';
      $('#e-min').textContent = APFmt.mins(e.minutes); $('#e-cost').textContent = APFmt.inr(e.cost); $('#e-km').textContent = Math.round(e.rangeAddedKm) + ' km';
      $('#e-note').textContent = 'Approximate. ' + APFmt.num(e.kwh, 1) + ' kWh at up to ' + e.effectiveKw + ' kW (your car\u2019s limit or the charger\u2019s, whichever is lower).';
    }
    ['e-car', 'e-from', 'e-to'].forEach(function (k) { $('#' + k).addEventListener('input', est); });
    est(); holdRender();
    sh.hidden = false; requestAnimationFrame(function () { sh.classList.add('on'); $('#sheet-bg').classList.add('on'); });
    $('#shx').focus({ preventScroll: true });
    $('#shx').addEventListener('click', close); $('#shx2').addEventListener('click', close);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  }
  function close() {
    var sh = $('#sheet'); sh.classList.remove('on'); $('#sheet-bg').classList.remove('on'); sel = null;
    setTimeout(function () { if (!sh.classList.contains('on')) sh.hidden = true; }, 360);
    $$('.pin').forEach(function (p) { p.setAttribute('aria-pressed', 'false'); }); $$('.stc').forEach(function (p) { p.classList.remove('sel'); });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $('#sheet-bg').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#sheet').classList.contains('on')) close(); });

  function mmss(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function holdRender() {
    var h = APHold.current(), bar = $('#holdbar');
    if (h) { var hs = APStations.get(h.stationId); bar.classList.add('on'); bar.innerHTML = '<span>Stall held at <strong>' + esc(hs ? hs.name : '') + '</strong></span><b>' + mmss(APHold.remaining()) + '</b><button type="button" class="btn btn-ink btn-sm" data-open="' + h.stationId + '">View</button>'; bar.querySelector('[data-open]').onclick = function () { open(h.stationId); }; }
    else { bar.classList.remove('on'); bar.innerHTML = ''; }
    var el = $('#hold'); if (!el || !sel) return;
    var s = APStations.get(sel), mine = h && h.stationId === sel;
    if (mine) {
      el.innerHTML = '<h3>Your stall is held</h3><div class="cd" aria-live="off">' + mmss(APHold.remaining()) + '</div><p>Minutes left to plug in. The stall is released automatically when the timer ends.</p><button type="button" class="btn btn-white btn-sm" id="rel">Release the stall</button>';
      $('#rel').onclick = function () { APHold.release(); holdRender(); V4.toast('Stall released.'); };
    } else if (s.open === 0) {
      el.innerHTML = '<h3>Hold a stall for 15 min</h3><p>All stalls are in use right now, so there is nothing to hold. Try a nearby station.</p><button type="button" class="btn btn-white btn-sm" disabled>No stall free</button>';
    } else {
      var other = h ? APStations.get(h.stationId) : null;
      el.innerHTML = '<h3>Hold a stall for 15 min</h3><p>' + (other ? 'You are holding a stall at ' + esc(other.name) + '. Holding here releases that one.' : 'Reserve one of the ' + s.open + ' open stalls while you drive over. One hold at a time.') + '</p><button type="button" class="btn btn-acc btn-sm" id="hd">Hold a stall for 15 min</button>';
      $('#hd').onclick = function () { APHold.hold(sel); holdRender(); V4.toast('Stall held for 15 minutes.'); };
    }
  }
  setInterval(function () {
    var h = APHold.current();
    var cd = $('#hold .cd'), hb = $('#holdbar b');
    if (h) { if (cd) cd.textContent = mmss(APHold.remaining()); if (hb) hb.textContent = mmss(APHold.remaining()); else holdRender(); }
    else if (cd || hb) holdRender();
  }, 1000);

  render(); holdRender(); V4.footer(); V4.mbar();
  var hid = location.hash.slice(1); if (hid && APStations.get(hid)) { var st = APStations.get(hid); if (st.city !== F.city) { F.city = st.city; chips($('#f-city'), 'city', cities, cities); render(); } open(hid); }
})();
