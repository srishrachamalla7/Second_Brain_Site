/* v8 stations: exit-sign list, road-map view, detail sheet (estimate, hold, navigate) */
(function () {
  var D = window.AP_DATA, $ = V8.$, $$ = V8.$$, esc = V8.esc, I = V8.I, NS = AP_NS + ':';
  V8.header('stations');
  var F = { city: 'Hyderabad', kind: null, connector: null, availableOnly: false }, sel = null, lastFocus = null;
  var cities = APStations.cities();
  function chips(el, key, vals, labels) {
    el.innerHTML = vals.map(function (v, i) { return '<button type="button" class="fchip" data-v="' + (v == null ? '' : v) + '" aria-pressed="' + (F[key] === v) + '">' + labels[i] + '</button>'; }).join('');
    $$('.fchip', el).forEach(function (b) { b.addEventListener('click', function () { F[key] = b.dataset.v || null; $$('.fchip', el).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); render(); }); });
  }
  function allChips() {
    chips($('#f-city'), 'city', cities, cities);
    chips($('#f-kind'), 'kind', [null, 'AC', 'DC'], ['All', 'AC', 'DC fast']);
    chips($('#f-conn'), 'connector', [null].concat(D.connectors), ['Any'].concat(D.connectors));
  }
  allChips();
  $('#f-avail').addEventListener('change', function () { F.availableOnly = this.checked; render(); });
  function list() { var l = APStations.filter(F); return F.city === 'Hyderabad' ? APStations.withDistance(l) : l; }

  function proj(o, box) { var p = APStations.project(o, box); if (F.city === 'Hyderabad') p = { x: p.x, y: 100 * Math.pow(Math.max(0, p.y) / 100, 0.55) + (p.y < 0 ? p.y : 0) }; return p; }
  function P(lat, lng, box) { var p = proj({ lat: lat, lng: lng }, box); return p.x.toFixed(1) + ',' + p.y.toFixed(1); }
  function roads(box) {
    var s = '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">';
    var line = function (pts, w, lbl) {
      return '<polyline points="' + pts + '" fill="none" stroke="#2A2C2E" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>' +
        '<polyline points="' + pts + '" fill="none" stroke="#FFC72C" stroke-width="1.5" stroke-dasharray="6 6" vector-effect="non-scaling-stroke"/>';
    };
    if (F.city === 'Hyderabad') {
      var c = D.brand.hq, ring = [];
      for (var i = 0; i <= 60; i++) { var t = i / 60 * Math.PI * 2; ring.push(P(c.lat + Math.sin(t) * 0.17, c.lng + Math.cos(t) * 0.19, box)); }
      s += '<ellipse cx="' + proj({ lat: 17.4239, lng: 78.4738 }, box).x + '" cy="' + proj({ lat: 17.4239, lng: 78.4738 }, box).y + '" rx="2.4" ry="3" fill="#9CC9E0"/>';
      s += line(ring.join(' '), 12) +
        line([P(17.75, 78.48, box), P(17.44, 78.49, box), P(17.385, 78.4867, box), P(17.2403, 78.4294, box), P(17.0, 78.38, box)].join(' '), 10) +
        line([P(17.385, 78.4867, box), P(17.36, 78.6, box), P(17.33, 78.75, box)].join(' '), 10) +
        line([P(17.4337, 78.5016, box), P(17.5, 78.62, box), P(17.6, 78.75, box)].join(' '), 8) +
        line([P(17.4474, 78.3762, box), P(17.4447, 78.4664, box), P(17.4337, 78.5016, box)].join(' '), 7);
    } else {
      s += line('0,60 100,40', 10) + line('40,0 60,100', 8);
    }
    return s + '</svg>';
  }
  function render() {
    var l = list(), box = APStations.bounds(F.city), all = APStations.filter({ city: F.city });
    var html = roads(box);
    if (F.city === 'Hyderabad') { var h = proj(APStations.here, box); html += '<span class="you" style="left:' + h.x + '%;top:' + h.y + '%"></span>'; }
    html += l.map(function (s) {
      var p = proj(s, box), st = APStations.status(s);
      return '<button type="button" class="xpin st-' + st.key + '" data-id="' + s.id + '" style="left:' + Math.min(92, Math.max(8, p.x)) + '%;top:' + Math.min(92, Math.max(6, p.y)) + '%" aria-pressed="' + (sel === s.id) + '" aria-label="Exit ' + V8.exitNo(s) + ', ' + esc(s.name) + ', ' + st.label + '"><span>' + V8.exitNo(s) + '<i></i></span></button>';
    }).join('');
    html += '<div class="rlegend" aria-hidden="true"><span><i style="background:var(--ok)"></i>Available</span><span><i style="background:var(--busy)"></i>Busy</span><span><i style="background:var(--full)"></i>Full</span></div>';
    $('#map').innerHTML = html;
    $('#count').textContent = l.length + ' of ' + all.length + ' stations in ' + F.city + (F.city === 'Hyderabad' ? ', nearest first' : '');
    $('#list').innerHTML = l.length ? l.map(function (s) { return V8.exitCard(s, { button: true, sel: sel === s.id }); }).join('') :
      '<div class="empty"><b>No stations match. Road closed.</b><button type="button" class="btn btn-asph btn-sm" id="reset">Clear filters</button></div>';
    $$('[data-id]').forEach(function (b) { b.addEventListener('click', function () { open(b.dataset.id); }); });
    var r = $('#reset'); if (r) r.addEventListener('click', function () { F.kind = F.connector = null; F.availableOnly = false; $('#f-avail').checked = false; allChips(); render(); });
  }

  function carSel() { try { return JSON.parse(localStorage.getItem(NS + 'car')) || 'nexon-ev'; } catch (e) { return 'nexon-ev'; } }
  function open(id) {
    var s = APStations.get(id); if (!s) return;
    if (s.city === 'Hyderabad') s = APStations.withDistance([s])[0];
    sel = id; lastFocus = document.activeElement;
    $$('.xpin').forEach(function (p) { p.setAttribute('aria-pressed', p.dataset.id === id); });
    $$('.exit').forEach(function (p) { p.classList.toggle('sel', p.dataset.id === id); });
    var st = APStations.status(s), sh = $('#sheet'), nav = 'https://www.google.com/maps/dir/?api=1&destination=' + s.lat + ',' + s.lng;
    sh.innerHTML = '<div class="sh-top"><div class="in"><span class="st"><span class="status st-' + st.key + '">' + st.label + ' · ' + s.open + ' of ' + s.stalls + ' open</span></span>' +
      '<h2 id="sh-title">Exit ' + V8.exitNo(s) + ' · ' + esc(s.name) + '</h2><p class="sub">' + esc(s.area) + (s.distanceKm != null ? ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City' : '') + '</p>' +
      '<button type="button" class="x" id="shx" aria-label="Close">' + I.x + '</button></div></div><div class="sh-body">' +
      '<div class="kv"><div><span>Network</span><b>' + esc(s.network) + '</b></div><div><span>Power</span><b>' + s.kind + ' ' + s.kw + ' kW</b></div><div><span>Price</span><b>' + V8.inrT(s.tariff) + ' per kWh</b></div><div><span>Hours</span><b>' + esc(s.hours) + '</b></div><div><span>Connectors</span><b>' + s.connectors.join(', ') + '</b></div><div><span>Amenities</span><b>' + s.amenities.map(esc).join(', ') + '</b></div></div>' +
      '<div class="blk"><h3>Charge estimate</h3><label>Your car<select class="inp" id="e-car">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === carSel() ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></label>' +
      '<div class="row2"><label>From <output id="e-fv"></output><input type="range" id="e-from" min="0" max="90" step="5" value="20"></label><label>To <output id="e-tv"></output><input type="range" id="e-to" min="30" max="100" step="5" value="80"></label></div>' +
      '<div class="eo" aria-live="polite"><div><span>Time</span><b id="e-min"></b></div><div><span>Cost</span><b id="e-cost"></b></div><div><span>Adds</span><b id="e-km"></b></div></div><p class="sample" id="e-note" style="margin-top:8px"></p></div>' +
      '<div class="blk hold-blk" id="hold"></div>' +
      '<div class="acts" style="margin-top:14px"><a class="btn btn-green" href="' + nav + '" target="_blank" rel="noopener">' + I.nav + 'Navigate</a><button type="button" class="btn btn-line" id="shx2">Back to list</button></div>' +
      '<p class="sample" style="margin-top:12px">Station data is sample content.</p></div>';
    function est() {
      var f = +$('#e-from').value, t = +$('#e-to').value; if (t <= f) { t = Math.min(100, f + 10); $('#e-to').value = t; }
      var c = $('#e-car').value; try { localStorage.setItem(NS + 'car', JSON.stringify(c)); } catch (e) {}
      var e = APCharge.estimate({ carId: c, kw: s.kw, fromPct: f, toPct: t, tariff: s.tariff });
      $('#e-fv').textContent = f + '%'; $('#e-tv').textContent = t + '%';
      $('#e-min').textContent = APFmt.mins(e.minutes); $('#e-cost').textContent = APFmt.inr(e.cost); $('#e-km').textContent = Math.round(e.rangeAddedKm) + ' km';
      $('#e-note').textContent = 'Approximate: ' + APFmt.num(e.kwh, 1) + ' kWh at up to ' + e.effectiveKw + ' kW, limited by your car or the charger.';
    }
    ['e-car', 'e-from', 'e-to'].forEach(function (k) { $('#' + k).addEventListener('input', est); });
    est(); holdRender();
    sh.hidden = false; requestAnimationFrame(function () { sh.classList.add('on'); $('#sheet-bg').classList.add('on'); });
    $('#shx').focus({ preventScroll: true }); $('#shx').addEventListener('click', close); $('#shx2').addEventListener('click', close);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  }
  function close() {
    var sh = $('#sheet'); sh.classList.remove('on'); $('#sheet-bg').classList.remove('on'); sel = null;
    setTimeout(function () { if (!sh.classList.contains('on')) sh.hidden = true; }, 340);
    $$('.xpin').forEach(function (p) { p.setAttribute('aria-pressed', 'false'); }); $$('.exit').forEach(function (p) { p.classList.remove('sel'); });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $('#sheet-bg').addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('#sheet').classList.contains('on')) close(); });

  function mmss(n) { var m = Math.floor(n / 60), s = n % 60; return m + ':' + (s < 10 ? '0' : '') + s; }
  function holdRender() {
    var h = APHold.current(), bar = $('#holdbar');
    if (h) { var hs = APStations.get(h.stationId); bar.classList.add('on'); bar.innerHTML = '<span>Stall held at <strong>' + esc(hs ? hs.name : '') + '</strong></span><b class="tnum">' + mmss(APHold.remaining()) + '</b><button type="button" class="btn btn-asph btn-sm" id="hb-open">View</button>'; $('#hb-open').onclick = function () { open(h.stationId); }; }
    else { bar.classList.remove('on'); bar.innerHTML = ''; }
    var el = $('#hold'); if (!el || !sel) return;
    var s = APStations.get(sel), mine = h && h.stationId === sel;
    if (mine) {
      el.innerHTML = '<h3>Stall held</h3><div class="cd">' + mmss(APHold.remaining()) + '</div><p>Time left to plug in. The stall is released automatically when it runs out.</p><button type="button" class="btn btn-yellow btn-sm" id="rel">Release the stall</button>';
      $('#rel').onclick = function () { APHold.release(); holdRender(); V8.toast('Stall released.'); };
    } else if (s.open === 0) {
      el.innerHTML = '<h3>Hold a stall for 15 min</h3><p>Every stall is in use right now, so there is nothing to hold. Try the next exit.</p><button type="button" class="btn btn-yellow btn-sm" disabled>No stall free</button>';
    } else {
      var other = h ? APStations.get(h.stationId) : null;
      el.innerHTML = '<h3>Hold a stall for 15 min</h3><p>' + (other ? 'You hold a stall at ' + esc(other.name) + '. Holding here releases it.' : 'Keep one of the ' + s.open + ' open stalls for you while you drive over. One hold at a time.') + '</p><button type="button" class="btn btn-yellow btn-sm" id="hd">Hold a stall for 15 min</button>';
      $('#hd').onclick = function () { APHold.hold(sel); holdRender(); V8.toast('Stall held for 15 minutes.'); };
    }
  }
  setInterval(function () {
    var h = APHold.current(), cd = $('#hold .cd'), hb = $('#holdbar b');
    if (h) { if (cd) cd.textContent = mmss(APHold.remaining()); if (hb) hb.textContent = mmss(APHold.remaining()); else holdRender(); }
    else if (cd || hb) holdRender();
  }, 1000);

  render(); holdRender(); V8.footer(); V8.mbar();
  var hid = location.hash.slice(1), hs = hid && APStations.get(hid);
  if (hs) { if (hs.city !== F.city) { F.city = hs.city; allChips(); render(); } open(hid); }
})();
