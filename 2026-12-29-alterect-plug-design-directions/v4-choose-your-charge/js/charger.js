/* v4 charger detail */
(function () {
  var D = window.AP_DATA, $ = V4.$, $$ = V4.$$, esc = V4.esc, I = V4.I;
  V4.header('charger');
  var id = new URLSearchParams(location.search).get('id');
  var p = D.products.find(function (x) { return x.id === id; }) || D.products[0];
  document.title = p.name + ' | Alterect Plug';
  var a = V4.audObj();
  var FIT = { driver: 'For drivers who want to charge at home', host: 'For hosts', fleet: 'For fleets', home: 'For home owners' };
  var picked = a && a.product === p.id;

  var tabs = '<div class="seg-pick" role="group" aria-label="Choose a charger" style="padding-top:18px">' + D.products.map(function (x) {
    return '<a class="fchip" style="display:inline-flex;align-items:center;text-decoration:none" href="charger.html?id=' + x.id + '"' + (x.id === p.id ? ' aria-current="page" aria-pressed="true"' : ' aria-pressed="false"') + '>' + esc(x.name.replace('Alterect ', '')) + '</a>';
  }).join('') + '</div>';

  var specs = Object.keys(p.specs).map(function (k) { return '<tr><th scope="row">' + esc(k) + '</th><td>' + esc(p.specs[k]) + '</td></tr>'; }).join('');
  var others = D.products;
  var rows = [['Output', function (x) { return x.outputLabel + (x.outputSub ? ' (' + x.outputSub + ')' : ''); }], ['Type', function (x) { return x.type; }], ['Price', function (x) { return x.priceLabel + (x.priceSub ? ' (' + x.priceSub + ')' : '') + ' ' + x.priceNote; }], ['Best for', function (x) { return x.bestFor; }]]
    .concat(Object.keys(p.specs).map(function (k) { return [k, function (x) { return x.specs[k]; }]; }));
  var cmp = '<div class="scroll-x" tabindex="0" aria-label="Compare chargers"><table class="cmp"><thead><tr><th scope="col"><span class="sr">Spec</span></th>' + others.map(function (x) { return '<th scope="col" class="' + (x.id === p.id ? 'cur' : '') + '"><a href="charger.html?id=' + x.id + '" style="text-decoration:none">' + esc(x.name.replace('Alterect ', '')) + '</a></th>'; }).join('') + '</tr></thead><tbody>' +
    rows.map(function (r) { return '<tr><th scope="row">' + esc(r[0]) + '</th>' + others.map(function (x) { return '<td class="' + (x.id === p.id ? 'cur' : '') + '">' + esc(r[1](x)) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';

  $('#ch').innerHTML = tabs +
    '<section class="ch-hero"><div class="ch-img"><img src="' + AP_IMG(p.image) + '" alt="' + esc(p.name) + '" width="1200" height="1000"><span class="tagx">' + (picked ? 'Picked for you' : esc(p.tag)) + '</span></div>' +
    '<div class="ch-info"><span class="eyebrow">' + esc(p.segment) + ' · ' + p.type + (a ? ' · ' + FIT[a.id] : '') + '</span><h1>' + esc(p.name) + '</h1><p style="font-size:18px;color:var(--ink2)">' + esc(p.blurb) + '</p>' +
    '<div class="kwbig">' + esc(p.outputLabel) + '<small>' + esc(p.outputSub || (p.type + ' output')) + '</small></div>' +
    '<div class="ch-price"><b>' + esc(p.priceLabel) + '</b>' + (p.priceSub ? ' <span style="font-weight:700;font-size:18px">' + esc(p.priceSub) + '</span>' : '') + '<p class="note">' + (p.price ? esc(p.priceNote.charAt(0).toUpperCase() + p.priceNote.slice(1)) + '. GST extra.' : 'Quoted per site, from ' + esc(p.priceSub) + '. GST extra.') + ' Installation is quoted after the site survey.</p></div>' +
    '<p><b>Best for:</b> ' + esc(p.bestFor) + '</p>' +
    '<div class="acts"><button type="button" class="btn btn-acc" id="add">' + I.plug + 'Add to quote</button><a class="btn btn-ink" href="quote.html" id="req">Request install' + I.arrow + '</a></div></div></section>' +

    '<section class="sec"><div class="bento"><div class="card" style="grid-column:1/-1"><div class="sec-head" style="margin-bottom:8px"><div><span class="eyebrow">' + (p.id === 'home-pro' ? 'Home vs petrol' : 'Host return') + '</span><h2 class="h2">' + (p.id === 'home-pro' ? 'What you keep every month.' : 'When does it pay for itself?') + '</h2>' +
    '<p class="lead">' + (p.id === 'home-pro' ? 'Pick your car and your monthly kilometres. Rates are sample figures; change them in the survey.' : 'Every input is editable. These are sample assumptions, not a promise: the survey gives real figures for your site.') + '</p></div></div><div id="calc" style="max-width:760px"></div></div></div></section>' +

    '<section class="sec" style="padding-top:0"><div class="bento"><div class="card" style="grid-column:1/-1;background:#fff;border:1.5px solid var(--line)"><span class="eyebrow">Full specifications</span><table class="specs" style="margin-top:14px"><tbody>' + specs +
    '<tr><th scope="row">Output</th><td>' + esc(p.outputLabel) + (p.outputSub ? ' (' + esc(p.outputSub) + ')' : '') + '</td></tr><tr><th scope="row">Standards</th><td>' + D.brand.standards.join(', ') + '</td></tr></tbody></table>' +
    (p.imageNote ? '' : '') + '</div></div></section>' +

    '<section class="sec" style="padding-top:0" id="install"><div class="sec-head"><div><span class="eyebrow">Permit to power</span><h2 class="h2">Installed in four steps.</h2></div></div><ol class="steps" style="list-style:none;margin:0;padding:0">' +
    D.installSteps.map(function (s, i) { return '<li class="step"><div class="no">' + s.n + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><div class="pb" aria-hidden="true"><i style="width:' + (i + 1) * 25 + '%"></i></div></li>'; }).join('') + '</ol></section>' +

    '<section class="sec" style="padding-top:0"><div class="sec-head"><div><span class="eyebrow">Compare</span><h2 class="h2">Side by side.</h2></div></div>' + cmp + '</section>';

  if (p.id === 'home-pro') V4Calc.savings($('#calc')); else V4Calc.roi($('#calc'), p.id);
  $('#add').addEventListener('click', function () { APQuote.add(p.id); V4.toast(esc(p.name.replace('Alterect ', '')) + ' added. <a href="quote.html">Open quote</a>'); });
  $('#req').addEventListener('click', function () { if (!APQuote.items().some(function (i) { return i.id === p.id; })) APQuote.add(p.id); });
  V4.footer(); V4.mbar();
})();
