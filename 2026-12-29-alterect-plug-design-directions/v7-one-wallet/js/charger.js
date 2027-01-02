/* v7 charger detail */
(function () {
  var D = AP_DATA, V = V7, $ = V.$, $$ = V.$$, esc = V.esc, I = V.I;
  var id = new URLSearchParams(location.search).get('id');
  var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
  document.title = p.name + ' · Alterect Plug';

  $('#cdHero').innerHTML = '<div class="cd-img glass"><img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + '" width="900" height="760"></div>' +
    '<div class="cd-info"><span class="eyebrow">' + esc(p.segment) + ' · ' + esc(p.tag) + '</span><h1 style="font-size:clamp(2.1rem,6vw,3.6rem)">' + esc(p.name) + '</h1>' +
    '<p class="lead">' + esc(p.blurb) + '</p>' +
    '<div class="outbig"><span class="chip" style="min-height:40px;font-size:.95rem;color:#0C1222">' + I.bolt.replace('<svg', '<svg width="16" height="16"') + ' ' + esc(p.outputLabel) + (p.outputSub ? ' · ' + esc(p.outputSub) : '') + '</span><span class="chip" style="min-height:40px">' + p.type + '</span></div>' +
    '<div class="price">' + (p.price ? esc(p.priceLabel) + ' <small>' + esc(p.priceNote) + '</small>' : esc(p.priceLabel) + ' <small>from ' + esc(p.priceSub) + ', ' + esc(p.priceNote) + '</small>') + '</div>' +
    '<p class="muted small" style="margin:6px 0 0">Best for: <b style="color:#0C1222">' + esc(p.bestFor) + '</b></p>' +
    '<p class="muted small" style="margin:4px 0 0">Warranty: <b style="color:#0C1222">' + esc(p.specs.Warranty) + '</b></p>' +
    '<div class="acts"><button class="btn btn-red" id="add">Add to quote</button><a class="btn btn-ghost" href="quote.html" id="req">Request install</a></div>' +
    '<div class="chips">' + D.products.filter(function (x) { return x.id !== p.id; }).map(function (x) { return '<a class="chip" style="min-height:44px;text-decoration:none" href="charger.html?id=' + x.id + '">' + esc(x.name) + ' →</a>'; }).join('') + '</div></div>';
  $('#add').addEventListener('click', function () { APQuote.add(p.id); V.toast(p.name + ' added to your quote'); });
  $('#req').addEventListener('click', function () { if (!APQuote.items().some(function (i) { return i.id === p.id; })) APQuote.add(p.id); });

  $('#spec').innerHTML = '<tr><th>Output</th><td>' + esc(p.outputLabel) + (p.outputSub ? ' (' + esc(p.outputSub) + ')' : '') + ', ' + p.type + '</td></tr>' +
    Object.keys(p.specs).map(function (k) { return '<tr><th>' + esc(k) + '</th><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('') +
    '<tr><th>Best for</th><td>' + esc(p.bestFor) + '</td></tr><tr><th>Price</th><td>' + esc(p.priceLabel) + (p.priceSub ? ' (' + esc(p.priceSub) + ')' : '') + ', ' + esc(p.priceNote) + '</td></tr>' +
    '<tr><th>Standards</th><td>' + D.brand.standards.join(', ') + '</td></tr>';

  $('#tl').innerHTML = D.installSteps.map(function (s) { return '<li class="glass"><span class="bubble">' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('');

  /* calculator */
  var c = $('#calc');
  if (p.id === 'home-pro') {
    var S = { km: 1200, car: 'nexon-ev' };
    c.innerHTML = '<span class="eyebrow">Savings calculator</span><h2 style="font-size:1.5rem">What home charging saves you</h2>' +
      '<div class="row2"><div class="rng"><label for="km">Kilometres a month <output id="kmO"></output></label><input type="range" id="km" min="300" max="4000" step="100" value="' + S.km + '"></div>' +
      '<div class="field"><label for="car">Your car</label><select class="inp" id="car">' + APCharge.cars().map(function (x) { return '<option value="' + x.id + '">' + esc(x.name) + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="res" id="res"></div><p class="small muted" style="margin:12px 0 0">Sample assumptions: home electricity ' + APFmt.inr(D.settings.homeTariff, 2) + '/kWh, petrol car ' + APFmt.inr(D.settings.petrolPerKm, 2) + '/km, approximate car efficiency. Your tariff slab may differ.</p>';
    function upd() {
      var r = APCharge.savings({ kmPerMonth: S.km, carId: S.car });
      $('#kmO').textContent = APFmt.num(S.km) + ' km';
      var months = r.saved > 0 ? (p.price + D.settings.roi.installEstimate['home-pro']) / r.saved : null;
      $('#res').innerHTML = '<div><b>' + APFmt.inr(r.evCost) + '</b><span>Home charging a month</span></div><div><b>' + APFmt.inr(r.petrolCost) + '</b><span>Petrol a month</span></div>' +
        '<div class="hi"><b>' + APFmt.inr(r.saved) + '</b><span>Saved a month</span></div><div><b>' + (months ? Math.ceil(months) + ' months' : 'n/a') + '</b><span>To cover charger + install (sample)</span></div>';
    }
    $('#km').addEventListener('input', function (e) { S.km = +e.target.value; upd(); });
    $('#car').addEventListener('change', function (e) { S.car = e.target.value; upd(); });
    upd();
  } else {
    var R = D.settings.roi, a = { sessionsPerDay: R.defaultSessionsPerDay[p.id], kwhPerSession: R.defaultKwhPerSession[p.id], tariff: R.defaultTariff[p.id], electricityCost: R.electricityCost, qty: 1 };
    var defs = [['sessionsPerDay', 'Sessions a day', 1, p.id === 'ultra-dc' ? 60 : 24, 1, ''], ['kwhPerSession', 'kWh per session', 5, p.id === 'ultra-dc' ? 60 : 40, 1, ' kWh'], ['tariff', 'Price you charge', 8, 30, .5, '/kWh'], ['electricityCost', 'Your electricity cost', 4, 15, .5, '/kWh'], ['qty', 'Units', 1, 10, 1, '']];
    c.innerHTML = '<span class="eyebrow">Host ROI</span><h2 style="font-size:1.5rem">When does it pay for itself?</h2><div class="row2">' +
      defs.map(function (d) { return '<div class="rng"><label for="r-' + d[0] + '">' + d[1] + ' <output id="o-' + d[0] + '"></output></label><input type="range" id="r-' + d[0] + '" min="' + d[2] + '" max="' + d[3] + '" step="' + d[4] + '" value="' + a[d[0]] + '"></div>'; }).join('') +
      '</div><div class="res" id="res"></div><p class="small muted" style="margin:12px 0 0" id="assume"></p>';
    function upd2() {
      defs.forEach(function (d) { var v = a[d[0]]; $('#o-' + d[0]).textContent = (d[0] === 'tariff' || d[0] === 'electricityCost' ? APFmt.inr(v, 1) : v) + d[5]; });
      var r = APRoi.calc({ productId: p.id, qty: a.qty, sessionsPerDay: a.sessionsPerDay, kwhPerSession: a.kwhPerSession, tariff: a.tariff, electricityCost: a.electricityCost });
      $('#res').innerHTML = '<div><b>' + APFmt.inr(r.monthlyRevenue) + '</b><span>Revenue a month</span></div><div><b>' + APFmt.inr(r.monthlyEnergyCost + r.monthlyFee) + '</b><span>Energy + platform fee</span></div>' +
        '<div class="hi"><b>' + APFmt.inr(r.monthlyMargin) + '</b><span>Margin a month</span></div><div><b>' + (r.paybackMonths ? Math.ceil(r.paybackMonths) + ' months' : 'No payback') + '</b><span>Payback on ' + APFmt.inr(r.capex) + '</span></div>';
      $('#assume').textContent = 'Sample assumptions: platform fee ' + r.assumptions.platformFeePct + '%, installation and civil estimate ' + APFmt.inr(r.assumptions.installEstimate) + ' per unit' + (p.price ? '' : ', hardware from ' + p.priceSub) + ', 30 days a month. A site survey gives real numbers.';
    }
    defs.forEach(function (d) { $('#r-' + d[0]).addEventListener('input', function (e) { a[d[0]] = +e.target.value; upd2(); }); });
    upd2();
  }

  /* compare */
  var rows = [['Segment', function (x) { return x.segment; }], ['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }]]
    .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; }))
    .concat([['Best for', function (x) { return x.bestFor; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : '') + ', ' + x.priceNote; }]]);
  $('#cmp').innerHTML = '<thead><tr><th></th>' + D.products.map(function (x) { return '<th class="' + (x.id === p.id ? 'cur' : '') + '">' + (x.id === p.id ? esc(x.name) : '<a href="charger.html?id=' + x.id + '">' + esc(x.name) + '</a>') + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th>' + D.products.map(function (x) { return '<td class="' + (x.id === p.id ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
})();
