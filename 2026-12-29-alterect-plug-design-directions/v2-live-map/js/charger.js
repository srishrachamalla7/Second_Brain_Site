(function () {
  var D = AP_DATA, esc = LM.esc, $ = function (id) { return document.getElementById(id); };
  var id = new URLSearchParams(location.search).get('id');
  var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
  document.title = p.name + ' | Alterect Plug';
  $('crumb').textContent = p.name;

  $('pd').innerHTML =
    '<div class="ph"><img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + ', ' + esc(p.segment.toLowerCase()) + ' charger" width="900" height="1125"><div class="badge"><b>' + esc(p.outputLabel) + '</b><span>' + p.type + (p.outputSub ? ' &middot; ' + esc(p.outputSub) : '') + '</span></div></div>' +
    '<div><span class="kicker">' + esc(p.segment) + ' &middot; ' + esc(p.tag) + '</span><h1>' + esc(p.name) + '</h1><p class="blurb">' + esc(p.blurb) + '</p>' +
    '<div class="buy"><div><div class="price">' + esc(p.priceLabel) + '</div><div class="pn">' + (p.priceSub ? 'From ' + esc(p.priceSub) + ' &middot; quoted per site' : esc(p.priceNote) + ' &middot; GST extra') + '</div></div>' +
    '<div class="row"><button class="btn btn-ink" type="button" data-addq>Add to quote</button><a class="btn btn-red" href="quote.html" data-req>Request install</a></div><div class="ok" role="status" aria-live="polite"></div></div>' +
    '<p style="margin:22px 0 6px;font-weight:700">Best for</p><p style="margin:0 0 18px;color:var(--ink2)">' + esc(p.bestFor) + '</p>' +
    '<dl class="specs">' + '<div><dt>Output</dt><dd class="mono">' + esc(p.outputLabel) + (p.outputSub ? ' (' + esc(p.outputSub) + ')' : '') + '</dd></div><div><dt>Current</dt><dd>' + p.type + '</dd></div>' +
    Object.keys(p.specs).map(function (k) { return '<div><dt>' + esc(k) + '</dt><dd>' + esc(p.specs[k]) + '</dd></div>'; }).join('') +
    '<div><dt>Standards</dt><dd>' + D.brand.standards.join(', ') + '</dd></div></dl>' +
    (p.imageNote ? '' : '') + '</div>';

  function added() {
    APQuote.add(p.id);
    var n = APQuote.count();
    document.querySelector('.buy .ok').innerHTML = 'Added. ' + n + ' charger' + (n > 1 ? 's' : '') + ' in your quote. <a href="quote.html">View quote</a>';
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-addq]')) added();
    if (e.target.closest('[data-req]') && !APQuote.items().some(function (i) { return i.id === p.id; })) APQuote.add(p.id);
  });

  /* calculator */
  var calc = $('calc');
  function num(id) { var v = parseFloat($(id).value); return isNaN(v) ? 0 : v; }
  function field(id, label, val, step, min) { return '<label for="' + id + '">' + label + '<input id="' + id + '" type="number" inputmode="decimal" value="' + val + '" step="' + (step || 1) + '" min="' + (min == null ? 0 : min) + '"></label>'; }
  if (p.id === 'home-pro') {
    $('calck').textContent = 'Savings calculator';
    $('calch').textContent = 'What charging at home saves you each month.';
    calc.innerHTML = '<div class="ins"><label for="cCar">Your car<select id="cCar">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select></label>' +
      field('cKm', 'Kilometres a month', 1200, 50) + field('cTar', 'Home tariff, &#8377;/kWh', D.settings.homeTariff, 0.5) + field('cPet', 'Petrol car cost, &#8377;/km', D.settings.petrolPerKm, 0.5) +
      '<p class="note" style="grid-column:1/-1;margin:0">Sample assumptions: tariff and petrol cost per km are editable estimates; car figures are approximate. Payback adds a sample installation estimate of ' + APFmt.inr(D.settings.roi.installEstimate['home-pro']) + '.</p></div>' +
      '<div class="outs" aria-live="polite"></div>';
    var run = function () {
      D.settings.homeTariff = num('cTar'); D.settings.petrolPerKm = num('cPet');
      var s = APCharge.savings({ kmPerMonth: num('cKm'), carId: $('cCar').value });
      var cap = p.price + D.settings.roi.installEstimate['home-pro'], pay = s.saved > 0 ? cap / s.saved : null;
      calc.querySelector('.outs').innerHTML = '<div class="hero"><b>' + APFmt.inr(s.saved) + '</b><span>saved a month versus a petrol car (estimate)</span></div>' +
        '<dl><dt>Charging at home</dt><dd>' + APFmt.inr(s.evCost) + '</dd><dt>Petrol for the same distance</dt><dd>' + APFmt.inr(s.petrolCost) + '</dd><dt>Charger + sample installation</dt><dd>' + APFmt.inr(cap) + '</dd><dt>Pays for itself in</dt><dd>' + (pay ? Math.ceil(pay) + ' months' : '&mdash;') + '</dd></dl>' +
        '<div class="bar2" aria-hidden="true"><i style="width:' + (pay ? Math.min(100, 100 * pay / 60) : 100) + '%"></i></div><span class="note" style="color:rgba(255,255,255,.6)">Bar shows payback against a 5-year view.</span>';
    };
  } else {
    var R = APRoi.calc({ productId: p.id }).assumptions;
    $('calck').textContent = 'Host return calculator';
    $('calch').textContent = 'What a ' + (p.id === 'ultra-dc' ? 'DC hub' : 'charger at your site') + ' could earn.';
    calc.innerHTML = '<div class="ins">' + field('rQty', 'Number of units', 1, 1, 1) + field('rSes', 'Sessions a day, per unit', R.sessionsPerDay, 1) + field('rKwh', 'kWh per session', R.kwhPerSession, 1) +
      field('rTar', 'Your price to drivers, &#8377;/kWh', R.tariff, 0.5) + field('rEl', 'Your electricity cost, &#8377;/kWh', R.electricityCost, 0.5) + field('rFee', 'Platform fee, %', R.platformFeePct, 1) +
      '<p class="note" style="grid-column:1/-1;margin:0">Sample assumptions, all editable. Capital cost uses ' + (p.price ? 'the list price' : 'the from-price of ' + esc(p.priceSub)) + ' plus a sample installation estimate of ' + APFmt.inr(R.installEstimate) + ' per unit. The real figure comes from the site survey.</p></div>' +
      '<div class="outs" aria-live="polite"></div>';
    var run = function () {
      var r = APRoi.calc({ productId: p.id, qty: Math.max(1, num('rQty')), sessionsPerDay: num('rSes'), kwhPerSession: num('rKwh'), tariff: num('rTar'), electricityCost: num('rEl'), platformFeePct: num('rFee') });
      calc.querySelector('.outs').innerHTML = '<div class="hero"><b>' + APFmt.inr(r.monthlyMargin) + '</b><span>margin a month (estimate)</span></div>' +
        '<dl><dt>Energy sold</dt><dd>' + APFmt.num(r.monthlyKwh) + ' kWh</dd><dt>Revenue</dt><dd>' + APFmt.inr(r.monthlyRevenue) + '</dd><dt>Electricity</dt><dd>&minus;' + APFmt.inr(r.monthlyEnergyCost) + '</dd><dt>Platform fee</dt><dd>&minus;' + APFmt.inr(r.monthlyFee) + '</dd>' +
        '<dt>Capital cost</dt><dd>' + APFmt.inr(r.capex) + '</dd><dt>Payback</dt><dd>' + (r.paybackMonths ? Math.ceil(r.paybackMonths) + ' months' : 'Not at these inputs') + '</dd></dl>' +
        '<div class="bar2" aria-hidden="true"><i style="width:' + (r.paybackMonths ? Math.min(100, 100 * r.paybackMonths / 60) : 100) + '%"></i></div><span class="note" style="color:rgba(255,255,255,.6)">Bar shows payback against a 5-year view.</span>';
    };
  }
  calc.addEventListener('input', run); calc.addEventListener('change', run); run();

  $('steps').innerHTML = D.installSteps.map(function (s) { return '<li><span class="st">' + s.n + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>'; }).join('');

  var rows = [['', function (x) { return '<a href="charger.html?id=' + x.id + '" style="text-decoration:none">' + esc(x.name) + '</a>'; }], ['Segment', function (x) { return esc(x.segment); }], ['Output', function (x) { return '<span class="mono">' + esc(x.outputLabel) + '</span>'; }],
    ['Current', function (x) { return x.type; }], ['Price', function (x) { return '<b>' + esc(x.priceLabel) + '</b><br><span class="note">' + (x.priceSub ? esc(x.priceSub) + ' ' : '') + esc(x.priceNote) + '</span>'; }]]
    .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return esc(x.specs[k]); }]; }))
    .concat([['Best for', function (x) { return esc(x.bestFor); }]]);
  $('cmp').innerHTML = '<caption class="sr">Compare the three chargers</caption>' + rows.map(function (r, i) {
    var t = i === 0 ? 'th' : 'td';
    return (i === 0 ? '<thead>' : (i === 1 ? '<tbody>' : '')) + '<tr><' + (i === 0 ? 'th scope="col"' : 'th scope="row"') + '>' + r[0] + '</' + (i === 0 ? 'th' : 'th') + '>' +
      D.products.map(function (x) { return '<' + t + (x.id === p.id ? ' class="cur"' : '') + (i === 0 ? ' scope="col"' : '') + '>' + r[1](x) + '</' + t + '>'; }).join('') + '</tr>' + (i === 0 ? '</thead>' : '');
  }).join('') + '</tbody>';
})();
