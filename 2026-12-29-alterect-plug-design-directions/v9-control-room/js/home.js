/* v9 home: dashboard hero, incidents, ROI, depot planner, hardware, pipeline */
(function () {
  var D = AP_DATA, V = V9, $ = V.$, $$ = V.$$, esc = V.esc;
  var all = APStations.all();
  var stalls = all.reduce(function (a, s) { return a + s.stalls; }, 0), open = all.reduce(function (a, s) { return a + s.open; }, 0);
  var inUse = stalls - open;
  // sample: kWh delivered today, from occupied stalls x capped power x 6 effective hours
  var kwhToday = all.reduce(function (a, s) { return a + (s.stalls - s.open) * Math.min(s.kw, 60) * 6 * .55; }, 0);
  var up = D.metrics.find(function (m) { return m.key === 'uptime'; });
  var nets = []; all.forEach(function (s) { if (nets.indexOf(s.network) < 0) nets.push(s.network); });

  function kpi(id, label, val, unit, sub, seed, color) {
    $(id).innerHTML = '<span class="lbl">' + label + '</span><div class="v">' + val + '<small>' + unit + '</small></div><span class="sub">' + sub + '</span>' + V.spark(seed, color);
  }
  kpi('#k1', 'Stalls open', open, '/' + stalls, all.length + ' stations · sample', 11, '#3DFF9A');
  kpi('#k2', 'Uptime', up.value.toFixed(1), '%', 'Verified · sample', 23, '#E6EAF0');
  kpi('#k3', 'kWh today', APFmt.num(kwhToday), 'kWh', inUse + ' sessions in progress · sample', 37, '#FFB020');
  kpi('#k4', 'Networks', nets.length, '', 'On one wallet', 41, '#E6EAF0');

  /* station status */
  var hy = APStations.withDistance(APStations.filter({ city: 'Hyderabad' }));
  var rest = all.filter(function (s) { return s.city !== 'Hyderabad'; });
  $('#stat').innerHTML = hy.concat(rest).slice(0, 9).map(function (s) {
    var st = APStations.status(s);
    return '<a class="srow" href="stations.html?id=' + s.id + '"><span class="lt ' + st.key + '" aria-hidden="true"></span><span class="n">' + esc(s.name) + '<br><span class="m">' + s.kw + ' kW ' + s.kind + ' · ' + esc(s.city) + '</span></span>' +
      '<span class="cap" aria-hidden="true"><i style="width:' + Math.round(st.ratio * 100) + '%;background:' + V.col(st.key) + '"></i></span><span class="m c-' + st.key + '">' + st.label.toUpperCase() + ' ' + s.open + '/' + s.stalls + '</span></a>';
  }).join('');

  /* OCPP log (deterministic sample) */
  var r = V.rng(20261229), t = 6 * 3600, lines = [];
  for (var i = 0; i < 36; i++) {
    var s = all[Math.floor(r() * all.length)], st = APStations.status(s), cid = 'CP-' + s.id.toUpperCase().slice(0, 10), con = 1 + Math.floor(r() * s.stalls);
    t += 20 + Math.floor(r() * 140);
    var ts = [Math.floor(t / 3600), Math.floor(t / 60) % 60, t % 60].map(function (n) { return ('0' + n).slice(-2); }).join(':');
    var k = r(), ev;
    var kw = Math.min(s.kw, 60 + Math.round(r() * 80)) * (.7 + r() * .25);
    if (k < .22) ev = '<span class="ev">TransactionEvent</span> <span class="ok">Started</span> evse=' + con + ' idToken=ISO15118/PnC';
    else if (k < .44) ev = '<span class="ev">MeterValues</span> evse=' + con + ' ' + kw.toFixed(1) + ' kW';
    else if (k < .6) { var kwh = 8 + r() * 30; ev = '<span class="ev">TransactionEvent</span> <span class="ok">Ended</span> ' + kwh.toFixed(1) + ' kWh ' + APFmt.inr(kwh * s.tariff); }
    else if (k < .78) ev = '<span class="ev">StatusNotification</span> evse=' + con + ' ' + (st.key === 'full' ? '<span class="wr">Occupied</span>' : '<span class="ok">Available</span>');
    else if (k < .9) ev = '<span class="ev">Heartbeat</span> <span class="ok">OK</span>';
    else ev = st.key === 'full' ? '<span class="er">ALERT</span> all ' + s.stalls + ' stalls occupied' : '<span class="ev">Authorize</span> <span class="ok">Accepted</span> wallet';
    lines.push('<p><span class="ts">' + ts + '</span> ' + cid + ' ' + ev + '</p>');
  }
  var html = lines.join('');
  $('#logIn').innerHTML = html + '<div aria-hidden="true">' + html + '</div>';

  /* radar map */
  var LY = V.layout(hy, APStations.here);
  function pj(o) { var q = o === APStations.here ? LY._here : LY[o.id]; return { x: 12 + q.x * 74, y: 8 + q.y * 66 }; }
  var hp = pj(APStations.here);
  var g = '';
  for (var gx = 0; gx <= 100; gx += 10) g += '<line x1="' + gx + '" y1="0" x2="' + gx + '" y2="82" stroke="#1F242B" stroke-width=".25"/>';
  for (var gy = 0; gy <= 82; gy += 10) g += '<line x1="0" y1="' + gy + '" x2="100" y2="' + gy + '" stroke="#1F242B" stroke-width=".25"/>';
  $('#radar').innerHTML = '<svg viewBox="0 0 100 82" role="img" aria-label="Map of Hyderabad stations by status">' + g +
    [12, 24, 36].map(function (rr) { return '<circle cx="50" cy="41" r="' + rr + '" fill="none" stroke="#262B33" stroke-width=".3"/>'; }).join('') +
    '<g class="sweep"><path d="M50 41 L50 3 A38 38 0 0 1 76.9 14.1 Z" fill="url(#sw)"/></g><defs><linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#3DFF9A" stop-opacity="0"/><stop offset="1" stop-color="#3DFF9A" stop-opacity=".18"/></linearGradient></defs>' +
    '<g transform="translate(' + hp.x + ' ' + hp.y + ')"><path d="M-2 0H2M0 -2V2" stroke="#E6EAF0" stroke-width=".5"/><text x="0" y="5" text-anchor="middle" font-size="2.2" fill="#8A93A3" font-family="Fira Code">HITEC CITY</text></g>' +
    hy.map(function (s) { var p = pj(s), st = APStations.status(s), c = V.col(st.key); return '<a href="stations.html?id=' + s.id + '" aria-label="' + esc(s.name) + ', ' + st.label + '"><g transform="translate(' + p.x + ' ' + p.y + ')"><circle r="3.2" fill="' + c + '" opacity=".14"/><circle r="1.4" fill="' + c + '"/><text x="2.6" y="-1.6" font-size="2.1" fill="#E6EAF0" font-family="Fira Code">' + s.kw + 'kW</text></g></a>'; }).join('') +
    '</svg>';

  /* incidents */
  $('#inc').innerHTML = D.problems.map(function (p) {
    return '<article class="pnl inc-c"><div class="was"><div class="st"><span class="tag" style="color:var(--red-l);border-color:rgba(225,6,0,.5)">INC-' + p.n + ' · Today</span></div><h3>' + esc(p.today) + '</h3><p>' + esc(p.todayText) + '</p></div>' +
      '<div class="now"><div class="st"><span class="tag live">Resolved</span></div><h3>' + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></div></article>';
  }).join('');

  /* ROI */
  V.roiWidget($('#roiW'), { productId: 'commercial-dual', switcher: true });

  /* depot planner */
  var P = { n: 20, km: 140, car: 'nexon-ev', dwell: 8 };
  var dw = $('#depotW');
  dw.innerHTML = '<div class="pnl corner roi-ctrl">' +
    '<div class="sl"><label for="dp-n">Vehicles<output id="dpo-n"></output></label><input type="range" id="dp-n" min="2" max="200" step="1" value="' + P.n + '"></div>' +
    '<div class="sl"><label for="dp-km">Daily km per vehicle<output id="dpo-km"></output></label><input type="range" id="dp-km" min="20" max="400" step="10" value="' + P.km + '"></div>' +
    '<div class="sl"><label for="dp-dwell">Hours parked at depot<output id="dpo-dwell"></output></label><input type="range" id="dp-dwell" min="1" max="12" step="1" value="' + P.dwell + '"></div>' +
    '<div class="field"><label for="dp-car">Vehicle</label><select class="inp" id="dp-car">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select></div></div>' +
    '<div class="pnl"><div class="pnl-h"><span class="t">Suggested mix</span><span class="tag sample">Rule of thumb</span></div><div class="pnl-b" style="display:grid;gap:10px">' +
    '<div class="tiles" id="dpT"></div><div class="mix" id="dpM"></div><div><span class="lbl">Charging window used</span><div class="gauge" style="margin-top:6px"><i id="dpG"></i></div></div>' +
    '<p class="assume" id="dpA"></p><div><button class="btn btn-g" id="dpAdd">Add this mix to quote</button></div></div></div>';
  ['n', 'km', 'dwell'].forEach(function (k) { var el = $('#dp-' + k); V.fillRange(el); el.addEventListener('input', function () { P[k] = +el.value; V.fillRange(el); plan(); }); });
  $('#dp-car').addEventListener('change', function (e) { P.car = e.target.value; plan(); });
  var mix = {};
  function plan() {
    var c = APCharge.cars().find(function (x) { return x.id === P.car; });
    $('#dpo-n').textContent = P.n; $('#dpo-km').textContent = P.km + ' km'; $('#dpo-dwell').textContent = P.dwell + ' h';
    var per = P.km * c.battery / c.rangeKm * 1.1, total = per * P.n;
    var portKwh = Math.min(11, c.acKw) * P.dwell * .9; // one 11 kW port over the dwell window
    var ac = 0, dc = 0, why;
    if (per <= portKwh) {
      var perPort = Math.max(1, Math.floor(portKwh / per));
      ac = Math.ceil(Math.ceil(P.n / perPort) / 2);
      dc = P.n >= 40 ? 1 : 0;
      why = 'Each vehicle needs about ' + per.toFixed(0) + ' kWh a day; one 11 kW port gives up to ' + portKwh.toFixed(0) + ' kWh in ' + P.dwell + ' h, so ' + (perPort > 1 ? perPort + ' vehicles can share a port in turns' : 'each vehicle gets its own port') + '.' + (dc ? ' One DC hub covers urgent top-ups for a fleet this size.' : '');
    } else {
      dc = Math.max(1, Math.ceil(total / (150 * P.dwell * .85)));
      ac = 0;
      why = 'About ' + per.toFixed(0) + ' kWh per vehicle will not fit through an AC port in ' + P.dwell + ' h, so the mix moves to DC: each hub at a 150 kW setting delivers roughly ' + APFmt.num(150 * P.dwell * .85) + ' kWh in that window.';
    }
    var used = Math.min(100, total / Math.max(1, ac * 2 * Math.min(11, c.acKw) * P.dwell * .9 + dc * 150 * P.dwell * .85) * 100);
    mix = { 'commercial-dual': ac, 'ultra-dc': dc };
    $('#dpT').innerHTML = '<div class="pnl tile"><span class="lbl">Energy / day</span><b>' + APFmt.num(total) + ' kWh</b></div><div class="pnl tile"><span class="lbl">Per vehicle</span><b>' + per.toFixed(1) + ' kWh</b></div>' +
      '<div class="pnl tile"><span class="lbl">Connected load</span><b>' + APFmt.num(ac * 22 + dc * 150) + ' kW</b></div><div class="pnl tile hi"><span class="lbl">Energy cost / mo</span><b>' + APFmt.inr(total * 30 * D.settings.roi.electricityCost) + '</b></div>';
    $('#dpM').innerHTML = D.products.filter(function (p) { return p.id !== 'home-pro'; }).map(function (p) {
      var q = mix[p.id];
      return '<div class="pnl mix-row"><span class="q' + (q ? '' : ' z') + '">' + q + '×</span><span><b>' + esc(p.name) + '</b><br><span class="lbl" style="text-transform:none;letter-spacing:0">' + esc(p.outputLabel) + (p.outputSub ? ' · ' + esc(p.outputSub) : '') + '</span></span><a class="btn btn-o btn-sm" href="charger.html?id=' + p.id + '">Specs</a></div>';
    }).join('');
    $('#dpG').style.width = used.toFixed(0) + '%'; $('#dpG').style.background = used > 85 ? '#FFB020' : '#3DFF9A';
    $('#dpA').textContent = why + ' Sample rule of thumb using approximate vehicle figures and 10% charging losses; the site survey sizes the real installation and the DISCOM load.';
  }
  plan();
  $('#dpAdd').addEventListener('click', function () {
    var n = 0; Object.keys(mix).forEach(function (id) { if (mix[id] > 0) { APQuote.add(id, { qty: mix[id] }); n += mix[id]; } });
    V.toast(n + ' charger' + (n === 1 ? '' : 's') + ' added to your quote');
  });

  /* hardware */
  $('#hw').innerHTML = D.products.map(function (p) {
    return '<article class="pnl hwc"><div class="img"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="600" height="375"><span class="tag' + (p.id === 'commercial-dual' ? ' hot' : '') + '">' + esc(p.tag) + '</span></div>' +
      '<div class="body"><span class="lbl">' + esc(p.segment) + ' · ' + p.type + '</span><h3 style="margin:0">' + esc(p.name) + '</h3><div class="out">' + esc(p.outputLabel.replace(' kW', '')) + '<small> kW' + (p.outputSub ? ' · ' + esc(p.outputSub) : '') + '</small></div>' +
      '<dl>' + Object.keys(p.specs).map(function (k) { return '<dt>' + esc(k) + '</dt><dd>' + esc(p.specs[k]) + '</dd>'; }).join('') + '</dl>' +
      '<div class="price">' + esc(p.priceLabel) + ' <small>' + esc(p.price ? p.priceNote : p.priceSub) + '</small></div>' +
      '<div class="acts"><a class="btn btn-o btn-sm" href="charger.html?id=' + p.id + '">Details</a><button class="btn btn-g btn-sm" data-add="' + p.id + '">Add to quote</button></div></div></article>';
  }).join('');
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { APQuote.add(b.dataset.add); V.toast('Added to your quote'); }); });

  /* pipeline */
  $('#pipe').innerHTML = D.installSteps.map(function (s) { return '<div class="pnl stage"><span class="no">STAGE ' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><div class="pbar"><i></i></div></div>'; }).join('');
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { $('#pipe').classList.add('in'); io.disconnect(); } }, { threshold: .3 }); io.observe($('#pipe')); } else $('#pipe').classList.add('in');

  /* metrics */
  $('#mets').innerHTML = D.metrics.map(function (m, i) {
    var v = m.key === 'stalls' ? APFmt.num(m.value) : (m.decimals ? m.value.toFixed(m.decimals) : m.value);
    return '<div class="pnl kpi' + (i === 1 ? ' g' : '') + '"><span class="lbl">' + esc(m.label) + '</span><div class="v">' + v + '<small>' + esc(m.suffix.trim()) + '</small></div><span class="sub">' + (m.sample ? 'Sample figure' : 'Plug & Charge') + '</span></div>';
  }).join('');

  /* founder + origin */
  var F = D.founder;
  $('#oplog').innerHTML = '<div class="pnl corner"><div class="pnl-h"><span class="t">Founder</span><span class="tag">' + esc(F.hq) + '</span></div><blockquote>' + esc(F.quote) + '</blockquote><div class="pnl-b" style="border-top:1px solid var(--line)"><b>' + esc(F.name) + '</b><br><span class="lbl" style="text-transform:none;letter-spacing:0">' + esc(F.title) + ' · focus: ' + esc(F.focus) + '</span></div></div>' +
    '<div class="pnl story"><div class="pnl-h"><span class="t">Log entry</span></div><div class="pnl-b">' + F.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div>';
  $('#acdc').innerHTML = '<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M0 20 Q7.5 2 15 20 T30 20 T45 20 T60 20" fill="none" stroke="#3DFF9A" stroke-width="2"/><path d="M60 20 H120" stroke="#E10600" stroke-width="2"/><text x="2" y="38" font-size="8" fill="#8A93A3" font-family="Fira Code">AC</text><text x="104" y="38" font-size="8" fill="#8A93A3" font-family="Fira Code">DC</text></svg><p>' + esc(D.origin) + '</p>';

  /* faq */
  $('#faqL').innerHTML = D.faq.map(function (f) { return '<details><summary><span>' + esc(f.q) + '</span></summary><p>' + esc(f.a) + '</p></details>'; }).join('');
})();
