/* v8 home: highway-sign planner + road strip + sections */
(function () {
  var D = window.AP_DATA, $ = V8.$, $$ = V8.$$, esc = V8.esc, I = V8.I, NS = AP_NS + ':';
  V8.header('home');
  function ld(k, d) { try { var v = JSON.parse(localStorage.getItem(NS + k)); return v == null ? d : v; } catch (e) { return d; } }
  function sv(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} }
  var S = { route: ld('route', 'hyd-blr'), car: ld('car', 'nexon-ev'), start: ld('start', 90) };
  var ARW = { 'hyd-blr': 'up', 'hyd-vjw': 'right', 'hyd-wgl': 'ur' };

  $('#dests').innerHTML = D.routes.map(function (r) {
    return '<button type="button" class="dest" data-r="' + r.id + '" aria-pressed="' + (r.id === S.route) + '">' + I[ARW[r.id] || 'up'] +
      '<span><span class="nm">' + esc(r.to) + '</span><span class="rd">via ' + r.road + ' · ' + (r.stops.length - 2) + ' stops on the way</span></span><span class="km tnum">' + r.km + '<small>km</small></span></button>';
  }).join('');
  $('#car').innerHTML = APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === S.car ? ' selected' : '') + '>' + esc(c.name) + ' · ' + c.rangeKm + ' km</option>'; }).join('');
  $('#start').value = S.start;
  $$('.dest').forEach(function (b) { b.addEventListener('click', function () { S.route = b.dataset.r; sv('route', S.route); $$('.dest').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); plan(true); }); });
  $('#car').addEventListener('change', function () { S.car = this.value; sv('car', S.car); plan(true); });
  $('#start').addEventListener('input', function () { S.start = +this.value; sv('start', S.start); plan(false); });

  function plan(draw) {
    var p = APCharge.tripPlan({ routeId: S.route, carId: S.car, startPct: S.start }), r = p.route, c = p.car;
    $('#road-no').textContent = r.road; $('#start-v').textContent = S.start + '%';
    var perKm = 100 / c.rangeKm, pct = S.start, pts = [];
    var byName = {}; p.stops.forEach(function (s) { byName[s.stop.name] = s; });
    var html = '<svg class="trace' + (draw ? ' draw' : '') + '" id="trace" aria-hidden="true"></svg>';
    r.stops.forEach(function (st, i) {
      var ch = byName[st.name], first = i === 0, last = i === r.stops.length - 1;
      if (i > 0) { var leg = st.km - r.stops[i - 1].km; html += '<div class="leg" style="--g:' + leg + '"><span>' + leg + ' km</span></div>'; }
      var arrive = Math.round(pct), card;
      if (first) card = '<div class="card"><b>Start</b><span class="pp">' + S.start + '%</span> charge</div>';
      else if (ch) card = '<div class="card"><b>Charge</b><span class="pp">' + ch.arrivePct + '% → ' + ch.chargeToPct + '%</span><br>' + APFmt.mins(ch.minutes) + ' · ' + APFmt.inr(ch.cost) + '<br><small>' + st.kw + ' kW · ' + V8.inrT(st.tariff) + '/kWh</small></div>';
      else if (last) card = '<div class="card"><b>Arrive</b><span class="pp">' + (arrive < 0 ? 'Short' : arrive + '%') + '</span> left</div>';
      else card = '<div class="card"><b>Drive past</b>Arrive ' + arrive + '%<br><small>' + st.kw + ' kW if needed</small></div>';
      pts.push({ i: i, arrive: arrive, to: ch ? ch.chargeToPct : null });
      html += '<div class="stop' + (ch ? ' ch' : '') + (last ? ' end' : '') + '"><div class="stone"><span class="tp">' + (first ? 'START' : last ? 'END' : ch ? 'CHARGE' : r.road) + '</span><span class="km">' + st.km + '<small>KM</small></span></div><div class="post"></div>' +
        '<div class="nm">' + esc(st.name) + '</div><div class="net">' + esc(st.network) + '</div>' + card + '</div>';
      if (ch) pct = ch.chargeToPct;
      if (!last) pct -= (r.stops[i + 1].km - st.km) * perKm;
    });
    $('#road').innerHTML = html;
    trace(pts);
    var stopsN = p.stops.length;
    $('#totals').innerHTML =
      '<div class="tot"><span>Distance</span><b class="tnum">' + r.km + ' km</b></div>' +
      '<div class="tot"><span>Charging stops</span><b class="tnum">' + stopsN + '</b></div>' +
      '<div class="tot"><span>Time charging</span><b class="tnum">' + (stopsN ? APFmt.mins(p.totalMinutes) : '0 min') + '</b></div>' +
      '<div class="tot y"><span>Charging cost</span><b class="tnum">' + APFmt.inr(p.totalCost) + '</b></div>' +
      '<div class="tot"><span>Arrive with</span><b class="tnum">' + (p.feasible ? p.arrivePct + '%' : 'Short') + '</b></div>';
    var w = $('#warn');
    if (!p.feasible) { w.classList.add('on'); w.querySelector('span').textContent = 'With these stops the ' + c.name + ' runs short. Leave with more charge, or pick a car with more range.'; }
    else w.classList.remove('on');
  }
  function trace(pts) {
    var svg = $('#trace'), road = $('#road'); if (!svg) return;
    var stops = $$('.stop', road), W = road.scrollWidth, H = 80, y = function (v) { return 8 + (100 - Math.max(0, Math.min(100, v))) / 100 * (H - 16); };
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.style.width = W + 'px';
    var d = [], labels = '';
    pts.forEach(function (p, k) {
      var el = stops[k], x = el.offsetLeft + el.offsetWidth / 2;
      d.push((k ? 'L' : 'M') + x.toFixed(1) + ' ' + y(p.arrive).toFixed(1));
      labels += '<circle cx="' + x + '" cy="' + y(p.arrive) + '" r="4" class="' + (p.arrive < 15 ? 'dg' : '') + '" fill="#0F6B3A"/>';
      if (p.to != null) { d.push('L' + x.toFixed(1) + ' ' + y(p.to).toFixed(1)); labels += '<text x="' + (x + 7) + '" y="' + (y(p.to) + 4) + '">' + p.to + '%</text>'; }
      else labels += '<text x="' + (x + 7) + '" y="' + (y(p.arrive) + 4) + '">' + Math.max(0, p.arrive) + '%</text>';
    });
    var x0 = stops[0].offsetLeft + stops[0].offsetWidth / 2, xl = stops[stops.length - 1].offsetLeft + stops[stops.length - 1].offsetWidth / 2;
    svg.innerHTML = '<line x1="' + x0 + '" x2="' + xl + '" y1="' + y(15) + '" y2="' + y(15) + '" stroke="#E10600" stroke-dasharray="4 4" stroke-width="1.5"/><text x="' + x0 + '" y="' + (y(15) + 14) + '" style="fill:#E10600">15% reserve</text>' +
      '<path class="ar" d="' + d.join(' ') + ' L' + xl + ' ' + H + ' L' + x0 + ' ' + H + 'Z"/><path class="ln" d="' + d.join(' ') + '"/>' + labels;
  }
  var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { plan(false); }, 150); });

  /* ---------- sections ---------- */
  var hyd = APStations.withDistance(APStations.filter({ city: 'Hyderabad' }));
  var f = D.founder;
  var rest =
    // two paths
    '<section class="sec" aria-labelledby="paths-h"><div class="wrap"><div class="sec-head"><div><span class="kicker">Two ways in</span><h2 class="h2" id="paths-h">Which way are you headed?</h2></div></div>' +
    '<div style="display:grid;gap:14px" class="paths">' +
    '<a class="sign" href="stations.html" style="text-decoration:none"><div class="sign-in" style="display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center"><span><span class="kicker" style="color:#fff">Drivers</span><span style="display:block;font-weight:800;font-size:clamp(30px,7vw,48px);line-height:1;margin-top:6px">Find a charger</span><span style="display:block;margin-top:8px;opacity:.9">Every network, status, ₹/kWh and a 15-minute hold.</span></span><span style="width:56px">' + I.right + '</span></div></a>' +
    '<a class="sign" href="quote.html" style="text-decoration:none;background:var(--asph)"><div class="sign-in" style="display:grid;grid-template-columns:1fr auto;gap:12px;align-items:center"><span><span class="kicker" style="color:var(--yellow)">Homes, hosts, fleets</span><span style="display:block;font-weight:800;font-size:clamp(30px,7vw,48px);line-height:1;margin-top:6px">Get a charger installed</span><span style="display:block;margin-top:8px;opacity:.9">Survey, permits, DISCOM and a licensed install.</span></span><span style="width:56px;color:var(--yellow)">' + I.ur + '</span></div></a>' +
    '</div></div></section>' +

    // problems
    '<section class="sec" style="background:var(--sky2)" aria-labelledby="pr-h"><div class="wrap"><div class="sec-head"><div><span class="kicker">Road works ahead</span><h2 class="h2" id="pr-h">Four hazards. Four fixes.</h2><p class="lead">' + esc(D.brand.intro) + '</p></div></div><div class="probs">' +
    D.problems.map(function (p) {
      return '<article class="pb"><div class="t"><span class="lbl"><span class="dia"><b>!</b></span>Today · ' + p.n + '</span><h3>' + esc(p.today) + '</h3><p>' + esc(p.todayText) + '</p></div>' +
        '<div class="f"><span class="lbl">' + '<span style="width:22px">' + I.up + '</span>With Alterect</span><h3>' + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></div></article>';
    }).join('') + '</div></div></section>' +

    // stations
    '<section class="sec" aria-labelledby="st-h"><div class="wrap"><div class="sec-head"><div><span class="kicker">Next exits from Hitec City</span><h2 class="h2" id="st-h">Charge in the city.</h2><p class="lead">The nearest Hyderabad stations, with stalls open right now and the price per kWh. Tap one for an estimate and a 15-minute hold.</p></div><a class="btn btn-asph" href="stations.html">All stations' + I.arrow + '</a></div>' +
    '<div class="exits three">' + hyd.slice(0, 3).map(function (s) { return V8.exitCard(s); }).join('') + '</div><p class="sample" style="margin-top:12px">Station data is sample content.</p></div></section>' +

    // photo band
    '<div style="position:relative;height:clamp(200px,30vw,460px);overflow:hidden"><img src="' + AP_IMG('img/stock/highway-aerial-straight-1.webp') + '" alt="Aerial view of a four-lane highway through green fields" loading="lazy" width="1800" height="2700" style="width:100%;height:100%;object-fit:cover;object-position:50% 40%"></div>' +

    // chargers
    '<section class="sec" aria-labelledby="ch-h"><div class="wrap"><div class="sec-head"><div><span class="kicker">Own the stop</span><h2 class="h2" id="ch-h">Chargers, installed.</h2><p class="lead">For a home garage, a car park that earns, or a highway plaza. Prices as listed; installation is quoted after the survey.</p></div></div><div class="boards">' +
    D.products.map(function (p) {
      return '<a class="board" href="charger.html?id=' + p.id + '"><span class="bh"><span>' + esc(p.segment) + ' · ' + p.type + '</span><span class="tg">' + esc(p.tag) + '</span></span><span class="im"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="560" height="350"></span>' +
        '<span class="bd"><h3>' + esc(p.name.replace('Alterect ', '')) + '</h3><span class="kw">' + esc(p.outputLabel) + (p.outputSub ? ' <small>' + esc(p.outputSub) + '</small>' : '') + '</span><span style="color:var(--ink2)">' + esc(p.blurb) + '</span>' +
        '<span class="pr"><b>' + esc(p.priceLabel) + '</b><span>' + esc(p.priceSub ? p.priceSub + ' · ' : '') + esc(p.priceNote) + '</span></span></span></a>';
    }).join('') + '</div></div></section>' +

    // install
    '<section class="sec" id="install" style="background:var(--sky2)" aria-labelledby="in-h"><div class="wrap"><div class="sec-head"><div><span class="kicker">Permit to power</span><h2 class="h2" id="in-h">Four kilometre stones to live.</h2><p class="lead">' + esc(D.brand.scope) + '. One crew, one contact, the paperwork included.</p></div><a class="btn btn-green" href="quote.html">Request install</a></div>' +
    '<ol class="isteps">' + D.installSteps.map(function (s) { return '<li class="istep"><span class="ks" aria-hidden="true"><i></i><b>' + s.n + '</b></span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>'; }).join('') + '</ol></div></section>' +

    // founder
    '<section class="sec fdr" id="about" aria-labelledby="fd-h"><div class="wrap"><div class="fgrid"><div><span class="kicker" id="fd-h">From the founder</span><blockquote>Charging should be as dependable as <span>plugging a lamp into a wall socket.</span></blockquote>' +
    '<p class="who">' + esc(f.name) + '<small>' + esc(f.title) + ', ' + esc(f.hq) + '</small></p></div><div><div class="story">' + f.story.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + '</div>' +
    '<div class="sign acdc"><div class="sign-in"><b>AC</b><span style="display:flex;gap:2px"><span style="width:34px;transform:scaleX(-1)">' + I.right + '</span><span style="width:34px">' + I.right + '</span></span><b>DC</b><p>' + esc(D.origin) + '</p></div></div></div></div>' +
    '<div class="metrics">' + D.metrics.map(function (m) { return '<div class="metric"><b class="tnum">' + (m.decimals ? m.value.toFixed(m.decimals) : APFmt.num(m.value)) + esc(m.suffix) + (m.sample ? '*' : '') + '</b><span>' + esc(m.label) + '</span></div>'; }).join('') + '</div>' +
    '<p class="sample" style="color:#AEB5BA;margin-top:10px">* Network figures are sample content, to be confirmed before launch.</p></div><div class="lane" aria-hidden="true"></div></section>' +

    // faq
    '<section class="sec" aria-labelledby="fq-h"><div class="wrap" style="max-width:900px"><div class="sec-head"><div><span class="kicker">Questions</span><h2 class="h2" id="fq-h">Before you set off.</h2></div></div><div class="faq">' +
    D.faq.map(function (q, i) { return '<details' + (i ? '' : ' open') + '><summary>' + esc(q.q) + '</summary><p>' + esc(q.a) + '</p></details>'; }).join('') + '</div></div></section>' +

    // contact
    '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sign contact"><div class="sign-in"><div><span class="kicker" style="color:#fff">Contact</span><h2 style="margin-top:8px">Tell us about your site.</h2><p style="margin-top:10px">Write to <a class="m" href="mailto:' + D.brand.email + '">' + D.brand.email + '</a>. We reply ' + esc(D.brand.responseTime.toLowerCase()) + '.</p></div>' +
    '<div class="acts"><a class="btn btn-yellow" href="quote.html">Request install</a><a class="btn btn-line" href="stations.html">Find a charger</a></div></div></div></div></section>';
  $('#rest').innerHTML = rest;

  plan(true); V8.footer(); V8.mbar();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { plan(false); });
})();
