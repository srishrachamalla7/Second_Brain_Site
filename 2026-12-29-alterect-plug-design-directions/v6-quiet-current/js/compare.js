/* Side-by-side compare of the three chargers with a sticky header row. */
QC.compare = function (el, curId) {
  var D = AP_DATA, esc = QC.esc, P = D.products;
  var rows = [
    ['Output', function (p) { return '<span class="big">' + esc(p.outputLabel) + '</span>' + (p.outputSub ? '<br><span class="note">' + esc(p.outputSub) + '</span>' : ''); }],
    ['Price', function (p) { return esc(p.priceLabel) + '<br><span class="note">' + (p.priceSub ? 'From ' + esc(p.priceSub) : esc(p.priceNote)) + '</span>'; }],
    ['Current', function (p) { return p.type === 'AC' ? 'AC, Level 2' : 'DC fast'; }]
  ].concat(Object.keys(P[0].specs).map(function (k) { return [k, function (p) { return esc(p.specs[k]); }]; }))
    .concat([['Best for', function (p) { return esc(p.bestFor); }], ['Installation', function () { return 'Survey to commissioning, by us'; }]]);
  el.innerHTML = '<div class="head"><div class="cols">' + P.map(function (p) {
    return '<div' + (p.id === curId ? ' aria-current="true"' : '') + '><img src="' + AP_IMG(p.thumb) + '" alt="" loading="lazy" width="525" height="525"><b>' + esc(p.name.replace('Alterect ', '')) + '</b><span>' + (p.id === curId ? '<span class="dot" style="vertical-align:middle;margin-right:6px"></span>Viewing' : esc(p.segment)) + '</span>' +
      (p.id === curId ? '' : '<a href="charger.html?id=' + p.id + '">Details ' + QC.arrow.replace('<svg', '<svg width="12" height="12"') + '</a>') + '</div>';
  }).join('') + '</div></div>' +
    rows.map(function (r) { return '<div class="r"><div class="lab">' + r[0] + '</div><div class="cols">' + P.map(function (p) { return '<div>' + r[1](p) + '</div>'; }).join('') + '</div></div>'; }).join('');
  var head = el.querySelector('.head'), s = document.createElement('div'); s.style.height = '1px'; el.insertBefore(s, head);
  var hdr = function () { return document.querySelector('.hd').offsetHeight; };
  window.addEventListener('scroll', function () {
    var top = head.getBoundingClientRect().top, sTop = s.getBoundingClientRect().top;
    head.classList.toggle('stuck', sTop < hdr() - 2 && top <= hdr() + 1);
  }, { passive: true });
};
