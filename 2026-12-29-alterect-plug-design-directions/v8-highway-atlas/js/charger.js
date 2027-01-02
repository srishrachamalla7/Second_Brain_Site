/* v8 charger detail */
(function () {
  var D = window.AP_DATA, $ = V8.$, esc = V8.esc, I = V8.I;
  V8.header('charger');
  var id = new URLSearchParams(location.search).get('id');
  var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
  document.title = p.name + ' | Alterect Plug';
  var short = function (x) { return x.name.replace('Alterect ', ''); };
  var rows = [['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : '') + ', ' + x.priceNote; }], ['Best for', function (x) { return x.bestFor; }]]
    .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; }));
  var priceNote = p.price ? p.priceNote.charAt(0).toUpperCase() + p.priceNote.slice(1) + '. GST extra.' : 'Quoted per site, from ' + p.priceSub + '. GST extra.';

  $('#ch').outerHTML = '<div class="ch-top"><div class="wrap"><div class="tabs" role="group" aria-label="Choose a charger">' + D.products.map(function (x) {
      return '<a class="fchip" style="display:inline-flex;align-items:center;text-decoration:none" href="charger.html?id=' + x.id + '" aria-pressed="' + (x.id === p.id) + '"' + (x.id === p.id ? ' aria-current="page"' : '') + '>' + esc(short(x)) + '</a>';
    }).join('') + '</div>' +
    '<div class="ch-grid"><div class="ch-im"><img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + '" width="1200" height="990"></div>' +
    '<div class="sign ch-sign"><div class="sign-in"><span class="seg">' + esc(p.segment) + ' · ' + p.type + ' · ' + esc(p.tag) + '</span><h1>' + esc(p.name) + '</h1>' +
    '<div class="kw' + (p.outputLabel.length > 8 ? ' long' : '') + '">' + esc(p.outputLabel) + '<small>' + esc(p.outputSub || p.type + ' output') + '</small></div><p>' + esc(p.blurb) + ' Best for ' + esc(p.bestFor.toLowerCase()) + '.</p>' +
    '<div class="price"><b>' + esc(p.priceLabel) + '</b>' + (p.priceSub ? ' <span style="font-family:var(--ffc);font-size:26px;font-weight:700">' + esc(p.priceSub) + '</span>' : '') + '<p>' + esc(priceNote) + ' Installation is quoted after the site survey.</p></div>' +
    '<div class="acts"><button type="button" class="btn btn-yellow" id="add">' + I.plug + 'Add to quote</button><a class="btn btn-line" href="quote.html" id="req">Request install</a></div></div></div></div></div></div>' +

    '<section class="sec"><div class="wrap"><div class="ch-grid"><div><span class="kicker">' + (p.id === 'home-pro' ? 'Home vs petrol' : 'Host return') + '</span><h2 class="h2">' + (p.id === 'home-pro' ? 'What stays in your pocket.' : 'When it pays for itself.') + '</h2>' +
    '<p class="lead">' + (p.id === 'home-pro' ? 'Choose your car and your monthly kilometres. Rates are sample figures.' : 'Every input is editable. Sample assumptions, not a promise: the site survey gives real figures.') + '</p></div><div id="calc"></div></div></div></section>' +

    '<section class="sec" style="background:var(--sky2)"><div class="wrap"><div class="ch-grid"><div><span class="kicker">Specifications</span><h2 class="h2">The full sheet.</h2></div><table class="specs"><tbody>' +
    Object.keys(p.specs).map(function (k) { return '<tr><th scope="row">' + esc(k) + '</th><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('') +
    '<tr><th scope="row">Output</th><td>' + esc(p.outputLabel) + (p.outputSub ? ' (' + esc(p.outputSub) + ')' : '') + '</td></tr><tr><th scope="row">Standards</th><td>' + D.brand.standards.join(', ') + '</td></tr></tbody></table></div></div></section>' +

    '<section class="sec" id="install"><div class="wrap"><div class="sec-head"><div><span class="kicker">Permit to power</span><h2 class="h2">Installed in four stones.</h2></div></div><ol class="isteps">' +
    D.installSteps.map(function (s) { return '<li class="istep"><span class="ks" aria-hidden="true"><i></i><b>' + s.n + '</b></span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>'; }).join('') + '</ol></div></section>' +

    '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><div><span class="kicker">Compare</span><h2 class="h2">All three, side by side.</h2></div></div>' +
    '<div class="scroll-x" tabindex="0" role="region" aria-label="Compare chargers"><table class="cmp"><thead><tr><th scope="col"><span class="sr">Spec</span></th>' + D.products.map(function (x) { return '<th scope="col" class="' + (x.id === p.id ? 'cur' : '') + '"><a href="charger.html?id=' + x.id + '">' + esc(short(x)) + '</a></th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th>' + D.products.map(function (x) { return '<td class="' + (x.id === p.id ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></div></section>';

  if (p.id === 'home-pro') V8Calc.savings($('#calc')); else V8Calc.roi($('#calc'), p.id);
  $('#add').addEventListener('click', function () { APQuote.add(p.id); V8.toast(esc(short(p)) + ' added. <a href="quote.html">Open quote</a>'); });
  $('#req').addEventListener('click', function () { if (!APQuote.items().some(function (i) { return i.id === p.id; })) APQuote.add(p.id); });
  V8.footer(); V8.mbar();
})();
