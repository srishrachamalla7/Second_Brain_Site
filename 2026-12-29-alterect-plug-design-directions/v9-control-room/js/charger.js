/* v9 charger detail */
(function () {
  var D = AP_DATA, V = V9, $ = V.$, $$ = V.$$, esc = V.esc;
  var id = new URLSearchParams(location.search).get('id');
  var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
  document.title = p.name + ' · Alterect Plug';

  $('#top').innerHTML = '<div class="pnl cd-img corner"><img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + '" width="900" height="675"></div>' +
    '<div class="pnl cd-info"><span class="lbl lbl-g">// ' + esc(p.segment) + ' · ' + esc(p.tag) + '</span><h1 style="font-size:clamp(1.9rem,5vw,3rem);margin:0">' + esc(p.name) + '</h1>' +
    '<p class="lead" style="margin:0">' + esc(p.blurb) + '</p>' +
    '<div class="out">' + esc(p.outputLabel) + '</div><span class="lbl">' + p.type + (p.outputSub ? ' · ' + esc(p.outputSub) : '') + '</span>' +
    '<div class="price">' + esc(p.priceLabel) + ' <small>' + (p.price ? esc(p.priceNote) : 'from ' + esc(p.priceSub) + ' · ' + esc(p.priceNote)) + '</small></div>' +
    '<p class="mono" style="color:var(--dim);font-size:.8rem;margin:0">BEST FOR: <span style="color:var(--white)">' + esc(p.bestFor) + '</span><br>WARRANTY: <span style="color:var(--white)">' + esc(p.specs.Warranty) + '</span></p>' +
    '<div class="acts"><button class="btn btn-g" id="add">Add to quote</button><a class="btn btn-r" id="req" href="quote.html">Request install</a></div>' +
    '<div class="chipl">' + D.products.filter(function (x) { return x.id !== p.id; }).map(function (x) { return '<a class="btn btn-o btn-sm" href="charger.html?id=' + x.id + '">' + esc(x.name.replace('Alterect ', '')) + ' →</a>'; }).join('') + '</div></div>';
  $('#add').addEventListener('click', function () { APQuote.add(p.id); V.toast(p.name + ' added to your quote'); });
  $('#req').addEventListener('click', function () { if (!APQuote.items().some(function (i) { return i.id === p.id; })) APQuote.add(p.id); });

  $('#spec').innerHTML = '<tr><th>Output</th><td>' + esc(p.outputLabel) + (p.outputSub ? ' (' + esc(p.outputSub) + ')' : '') + ', ' + p.type + '</td></tr>' +
    Object.keys(p.specs).map(function (k) { return '<tr><th>' + esc(k) + '</th><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('') +
    '<tr><th>Best for</th><td>' + esc(p.bestFor) + '</td></tr><tr><th>Price</th><td>' + esc(p.priceLabel) + (p.priceSub ? ' (' + esc(p.priceSub) + ')' : '') + ', ' + esc(p.priceNote) + '</td></tr><tr><th>Protocols</th><td>' + D.brand.standards.join(', ') + '</td></tr>';

  $('#pipe').innerHTML = D.installSteps.map(function (s) { return '<div class="pnl stage"><span class="no">STAGE ' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><div class="pbar"><i></i></div></div>'; }).join('');

  if (p.id === 'home-pro') {
    $('#calcLbl').textContent = 'Savings calculator'; $('#calcH').textContent = 'Home charging vs petrol';
    var S = { km: 1200, car: 'nexon-ev' };
    $('#calc').innerHTML = '<div class="roi"><div class="pnl corner roi-ctrl"><div class="sl"><label for="km">Km per month<output id="kmO"></output></label><input type="range" id="km" min="300" max="4000" step="100" value="1200"></div>' +
      '<div class="field"><label for="car">Your car</label><select class="inp" id="car">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
      '<p class="assume">Sample assumptions: home tariff ' + APFmt.inr(D.settings.homeTariff, 2) + '/kWh, petrol car ' + APFmt.inr(D.settings.petrolPerKm, 2) + '/km, approximate car efficiency. Your slab may differ.</p></div>' +
      '<div class="roi-out"><div class="tiles" id="sT"></div><div class="pnl chart"><div class="pnl-h"><span class="t">Running cost · 12 months</span><span class="tag sample">Sample assumptions</span></div><div class="pnl-b" id="sC"></div></div></div></div>';
    var el = $('#km'); V.fillRange(el);
    el.addEventListener('input', function () { S.km = +el.value; V.fillRange(el); upd(); });
    $('#car').addEventListener('change', function (e) { S.car = e.target.value; upd(); });
    function upd() {
      var r = APCharge.savings({ kmPerMonth: S.km, carId: S.car }), capex = p.price + D.settings.roi.installEstimate['home-pro'];
      $('#kmO').textContent = APFmt.num(S.km) + ' km';
      $('#sT').innerHTML = '<div class="pnl tile"><span class="lbl">Home charging / mo</span><b>' + APFmt.inr(r.evCost) + '</b></div><div class="pnl tile"><span class="lbl">Petrol / mo</span><b>' + APFmt.inr(r.petrolCost) + '</b></div>' +
        '<div class="pnl tile hi"><span class="lbl">Saved / mo</span><b>' + APFmt.inr(r.saved) + '</b></div><div class="pnl tile"><span class="lbl">Covers charger + install</span><b>' + (r.saved > 0 ? Math.ceil(capex / r.saved) + ' mo' : 'n/a') + '</b></div>';
      // bar chart: cumulative petrol vs EV over 12 months
      var W = $('#sC').clientWidth < 560 ? 360 : 600, H = 220, L = 50, B = 26, T = 12, mx = r.petrolCost * 12, bw = (W - L - 10) / 12;
      var y = function (v) { return T + (1 - v / mx) * (H - T - B); }, svg = '';
      for (var i = 0; i <= 3; i++) { var v = mx * i / 3; svg += '<line x1="' + L + '" x2="' + (W - 10) + '" y1="' + y(v) + '" y2="' + y(v) + '" stroke="#262B33"/><text x="' + (L - 6) + '" y="' + (y(v) + 4) + '" text-anchor="end" font-size="10" fill="#8A93A3" font-family="Fira Code">₹' + Math.round(v / 1000) + 'k</text>'; }
      for (var m = 1; m <= 12; m++) { var x0 = L + (m - 1) * bw + 4; svg += '<rect x="' + x0 + '" y="' + y(r.petrolCost * m) + '" width="' + (bw / 2 - 4) + '" height="' + (y(0) - y(r.petrolCost * m)) + '" fill="#E10600" opacity=".7"/><rect x="' + (x0 + bw / 2 - 2) + '" y="' + y(r.evCost * m) + '" width="' + (bw / 2 - 4) + '" height="' + (y(0) - y(r.evCost * m)) + '" fill="#3DFF9A"/>' + (m % 3 === 0 ? '<text x="' + (x0 + bw / 2 - 4) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="10" fill="#8A93A3" font-family="Fira Code">M' + m + '</text>' : ''); }
      svg += '<g font-family="Fira Code" font-size="10" fill="#8A93A3"><rect x="' + (L + 6) + '" y="' + (T + 2) + '" width="9" height="9" fill="#E10600" opacity=".7"/><text x="' + (L + 20) + '" y="' + (T + 10) + '">PETROL</text><rect x="' + (L + 80) + '" y="' + (T + 2) + '" width="9" height="9" fill="#3DFF9A"/><text x="' + (L + 94) + '" y="' + (T + 10) + '">HOME EV</text></g>';
      $('#sC').innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Twelve-month cumulative cost: petrol ' + APFmt.inr(r.petrolCost * 12) + ', home charging ' + APFmt.inr(r.evCost * 12) + '">' + svg + '</svg>';
    }
    upd();
  } else {
    $('#calcLbl').textContent = 'Host ROI dashboard'; $('#calcH').textContent = 'When does it pay for itself?';
    V.roiWidget($('#calc'), { productId: p.id });
  }

  var rows = [['Segment', function (x) { return x.segment; }], ['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }]]
    .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; }))
    .concat([['Best for', function (x) { return x.bestFor; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : '') + ', ' + x.priceNote; }]]);
  $('#cmp').innerHTML = '<thead><tr><th></th>' + D.products.map(function (x) { return '<th class="' + (x.id === p.id ? 'cur' : '') + '">' + (x.id === p.id ? esc(x.name) : '<a href="charger.html?id=' + x.id + '">' + esc(x.name) + '</a>') + '</th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><th>' + esc(r[0]) + '</th>' + D.products.map(function (x) { return '<td class="' + (x.id === p.id ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
})();
