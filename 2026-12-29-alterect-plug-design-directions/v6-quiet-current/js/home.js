(function () {
  var D = AP_DATA, esc = QC.esc, $ = function (id) { return document.getElementById(id); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* hero: very slow crossfade between three photographs */
  var imgs = $('stage').querySelectorAll('img'), caps = ['Plug in. Nothing else to think about.', 'Installed, commissioned, monitored.', 'Every station, one wallet.'], i = 0, timer = null, DUR = 8000;
  $('ticks').innerHTML = [0, 1, 2].map(function (k) { return '<button type="button" aria-label="Photo ' + (k + 1) + ' of 3"><span><i></i></span></button>'; }).join('');
  var ticks = $('ticks').querySelectorAll('button');
  $('ticks').style.setProperty('--dur', DUR + 'ms');
  function show(k) {
    i = k;
    imgs.forEach(function (im, j) { im.classList.toggle('on', j === k); if (j === k && !reduce) { im.classList.remove('drift'); void im.offsetWidth; im.classList.add('drift'); } });
    ticks.forEach(function (t, j) { t.classList.toggle('on', j === k); t.setAttribute('aria-pressed', j === k); var s = t.querySelector('i'); s.style.animation = 'none'; void s.offsetWidth; s.style.animation = ''; });
    $('capt').textContent = caps[k];
    clearTimeout(timer); if (!reduce) timer = setTimeout(function () { show((i + 1) % 3); }, DUR);
  }
  ticks.forEach(function (t, j) { t.addEventListener('click', function () { show(j); }); });
  show(0);

  $('probs').innerHTML = D.problems.map(function (p) {
    return '<div class="prob fade"><span class="n">' + p.n + '</span><div class="t"><b>' + esc(p.today) + '</b>' + esc(p.todayText) + '</div><div><h3>' + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></div></div>';
  }).join('');
  $('figs').innerHTML = D.metrics.map(function (m) {
    return '<div class="fade"><b class="num">' + (m.decimals ? APFmt.num(m.value, m.decimals) : APFmt.num(m.value)) + esc(m.suffix) + (m.sample ? '<sup>*</sup>' : '') + '</b><span>' + esc(m.label) + '</span></div>';
  }).join('');
  $('prods').innerHTML = D.products.map(function (p) {
    return '<a class="prod fade" href="charger.html?id=' + p.id + '"><div class="ph"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="525" height="656"></div>' +
      '<div class="row"><h3>' + esc(p.name.replace('Alterect ', '')) + '</h3><span class="kw">' + esc(p.outputLabel) + ' ' + p.type + '</span></div>' +
      '<p>' + esc(p.blurb) + '</p><div class="row"><span class="pr">' + esc(p.priceLabel) + ' <span>' + (p.priceSub ? 'from ' + esc(p.priceSub) : esc(p.priceNote)) + '</span></span>' +
      (p.id === 'commercial-dual' ? '<span class="pop"><span class="dot"></span>' + esc(p.tag) + '</span>' : '') + '</div></a>';
  }).join('');
  QC.compare($('cmp'), null);

  /* how much power do I need? */
  var A = { where: null, cars: null };
  var Q1 = [['home', 'A home or villa', 'Own parking'], ['building', 'An apartment, office or shop', 'Shared parking'], ['highway', 'A highway site or fleet depot', 'Fast turnover']];
  var Q2 = [['few', 'One or two', 'cars a day'], ['some', 'Three to fifteen', 'cars a day'], ['many', 'More than fifteen', 'cars a day']];
  function opts(k, list) { return '<div class="opts" role="group">' + list.map(function (o) { return '<button type="button" class="opt" data-q="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (A[k] === o[0]) + '"><span>' + o[1] + '<br><small>' + o[2] + '</small></span></button>'; }).join('') + '</div>'; }
  function rec() {
    if (!A.where || !A.cars) return null;
    if (A.where === 'highway' || (A.where === 'building' && A.cars === 'many')) return ['ultra-dc', A.where === 'highway' ? 'Highway and depot sites need DC power: a driver adds a few hundred kilometres in a coffee stop.' : 'More than fifteen cars a day turns over faster on DC fast charging than on AC bays.'];
    if (A.cars === 'few') return ['home-pro', 'One or two cars that park overnight are fully charged by morning on 7.4 kW AC.'];
    return ['commercial-dual', 'Two cars charge at once on balanced 11 kW outputs, and the OCPP link lets you bill drivers.' + (A.cars === 'many' ? ' For more than fifteen cars, plan two or more units.' : '')];
  }
  function helper() {
    var r = rec(), p = r && D.products.find(function (x) { return x.id === r[0]; });
    $('helper').innerHTML = '<div class="q"><h3><span>1</span>Where will it charge?</h3>' + opts('where', Q1) + '</div>' +
      '<div class="q"><h3><span>2</span>How many cars a day?</h3>' + opts('cars', Q2) + '</div>' +
      (p ? '<div class="answer" aria-live="polite"><span class="k">You need</span><h3>' + esc(p.name.replace('Alterect ', '')) + '</h3><p><span style="color:var(--ink)">' + esc(p.outputLabel) + ' ' + p.type + ', ' + esc(p.priceLabel) + (p.price ? ' ' + esc(p.priceNote) : '') + '.</span> ' + esc(r[1]) + '</p>' +
        '<div class="acts"><a class="btn btn-dark" href="charger.html?id=' + p.id + '">See ' + esc(p.name.replace('Alterect ', '')) + '</a><button class="btn btn-ghost" type="button" data-add="' + p.id + '">Add to quote</button></div><p class="note" data-addmsg></p></div>'
        : '<div class="answer wait" aria-live="polite"><span class="k">You need</span><h3>Answer both and we will suggest one.</h3><p>The suggestion is a starting point; the site survey confirms the supply and load.</p></div>');
  }
  $('helper').addEventListener('click', function (e) {
    var b = e.target.closest('[data-q]');
    if (b) { A[b.getAttribute('data-q')] = b.getAttribute('data-v'); helper(); return; }
    var a = e.target.closest('[data-add]');
    if (a) { APQuote.add(a.getAttribute('data-add')); $('helper').querySelector('[data-addmsg]').innerHTML = 'Added to your quote. <a href="quote.html">View quote</a>'; }
  });
  helper();

  $('near').innerHTML = APStations.withDistance(APStations.filter({ city: 'Hyderabad' })).slice(0, 5).map(function (s) { return '<li>' + QC.row(s) + '</li>'; }).join('');
  $('arr1').outerHTML = QC.arrow;
  $('steps').innerHTML = D.installSteps.map(function (s) { return '<li class="fade"><span class="n">' + s.n + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>'; }).join('');
  var F = D.founder;
  $('fq').textContent = F.quote;
  $('fw').innerHTML = esc(F.name) + '<span>' + esc(F.title) + ', ' + esc(D.brand.name) + '</span>';
  $('fs').innerHTML = F.story.map(function (p) { return '<p class="fade">' + esc(p) + '</p>'; }).join('');
  $('orig').innerHTML = '<div class="eq">Alternating <i>+</i> Direct</div><p>' + esc(D.origin) + '</p>';
  $('faq').innerHTML = D.faq.map(function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');
  $('mail').href = 'mailto:' + D.brand.email; $('mail').textContent = D.brand.email;
  QC.fade();
})();
