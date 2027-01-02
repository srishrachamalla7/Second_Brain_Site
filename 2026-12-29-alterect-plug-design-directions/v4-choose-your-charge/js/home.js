/* v4 home: audience tiles, personalised order, quiz. */
(function () {
  var D = window.AP_DATA, $ = V4.$, $$ = V4.$$, esc = V4.esc, I = V4.I;
  V4.header('home');

  /* ---------- tiles + persona ---------- */
  $('#tiles').innerHTML = V4.AUDS.map(function (a, i) {
    return '<button class="tile" type="button" data-a="' + a.id + '" aria-pressed="false">' +
      '<img src="' + AP_IMG(a.photo) + '" alt="" width="525" height="700"' + (i > 1 ? ' loading="lazy"' : '') + '>' +
      '<span class="ic">' + I[a.icon] + '</span><span class="tk">' + I.check + '</span>' +
      '<span class="tl">' + esc(a.label) + '</span><span class="tx">' + esc(a.line) + '</span></button>';
  }).join('');
  $$('.tile').forEach(function (t) {
    t.addEventListener('click', function () {
      V4.setAud(t.dataset.a);
      var p = $('#persona'); p.classList.remove('flash'); void p.offsetWidth; p.classList.add('flash');
      if (window.matchMedia('(max-width: 899px)').matches) p.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
  });
  function persona() {
    var a = V4.audObj();
    $$('.tile').forEach(function (t) { t.setAttribute('aria-pressed', a && t.dataset.a === a.id ? 'true' : 'false'); });
    var p = $('#persona');
    if (!a) {
      p.innerHTML = '<div><span class="tag"><i></i>For everyone</span><h2 class="h">One app for every charger. Chargers installed for every site.</h2>' +
        '<p class="s">' + esc(D.brand.intro) + '</p></div>' +
        '<div class="acts"><a class="btn btn-ink" href="stations.html">' + I.pin + 'Find a charger</a><a class="btn btn-acc" href="quote.html">Get a charger installed</a></div>';
      return;
    }
    p.innerHTML = '<div><span class="tag"><i></i>Viewing as ' + esc(a.short.toLowerCase()) + '</span><h2 class="h">' + esc(a.head) + '</h2><p class="s">' + esc(a.sub) + '</p></div>' +
      '<div class="acts"><a class="btn btn-acc" href="' + a.primary.href + '">' + esc(a.primary.label) + I.arrow + '</a><a class="btn btn-ghost" href="' + a.secondary.href + '">' + esc(a.secondary.label) + '</a></div>';
  }

  /* ---------- sections ---------- */
  var S = {};
  S.stations = function () {
    var list = V4.stCardsHere = APStations.withDistance(APStations.filter({ city: 'Hyderabad' })).slice(0, 4);
    var openStalls = APStations.filter({ city: 'Hyderabad' }).reduce(function (a, s) { return a + s.open; }, 0);
    return '<div class="sec-head"><div><span class="eyebrow">Near Hitec City</span><h2 class="h2">Free stalls, right now.</h2>' +
      '<p class="lead">' + openStalls + ' stalls open across ' + APStations.filter({ city: 'Hyderabad' }).length + ' Hyderabad stations, every network on one list. Tap one for a charge estimate and a 15-minute hold.</p></div>' +
      '<a class="btn btn-ink" href="stations.html">Open the full map' + I.arrow + '</a></div>' +
      '<div class="sgrid four">' + list.map(function (s) { return V4.stCard(s); }).join('') + '</div><p class="sample" style="margin-top:12px">Station data is sample content.</p>';
  };
  S.problems = function () {
    return '<div class="sec-head"><div><span class="eyebrow">Why one app</span><h2 class="h2">Four headaches, fixed.</h2><p class="lead">Tap a card to swap today for how it works with Alterect.</p></div></div>' +
      '<div class="bento">' + D.problems.map(function (p) {
        return '<button class="card prob" type="button" aria-pressed="false"><span class="n"><span>' + p.n + '</span><span class="sw">' + I.swap + '<span class="swl">See the fix</span></span></span>' +
          '<span class="bad"><h3 class="strike">' + esc(p.today) + '</h3><p>' + esc(p.todayText) + '</p></span>' +
          '<span class="good"><h3>' + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></span></button>';
      }).join('') + '</div>';
  };
  S.network = function () {
    return '<div class="sec-head"><div><span class="eyebrow">The network</span><h2 class="h2">Read from the chargers, not a spreadsheet.</h2></div></div>' +
      '<div class="bento">' + D.metrics.map(function (m) {
        return '<div class="card met"><div class="v">' + (m.decimals ? m.value.toFixed(m.decimals) : APFmt.num(m.value)) + esc(m.suffix) + (m.sample ? '<sup aria-hidden="true">*</sup>' : '') + '</div><div class="k">' + esc(m.label) + '</div></div>';
      }).join('') + '</div><p class="sample" style="margin-top:12px">* Network figures are sample content, to be confirmed before launch.</p>';
  };
  S.quiz = function () {
    return '<div class="bento"><div class="card quiz" id="quiz-card"><div><span class="eyebrow" style="color:#C9CEDC">Three questions</span><h2 class="h2">Which charger fits your site?</h2>' +
      '<p class="lead">Answer three taps and we will pick one of our three chargers, tell you why, and show the payback or the monthly saving.</p>' +
      '<div class="prog" aria-hidden="true"><i></i><i></i><i></i></div><p class="prog-l" id="qprog"></p></div>' +
      '<div class="qbox" id="qbox"></div></div></div>';
  };
  S.chargers = function () {
    var a = V4.audObj(), first = a ? a.product : null;
    var ps = D.products.slice().sort(function (x, y) { return (y.id === first) - (x.id === first); });
    return '<div class="sec-head"><div><span class="eyebrow">Chargers, installed</span><h2 class="h2">Three chargers. One crew installs them.</h2></div><a class="lnk" href="charger.html">Compare all three</a></div>' +
      '<div class="bento">' + ps.map(function (p) {
        var mine = p.id === first;
        return '<a class="card pc' + (mine ? ' mine' : '') + '" href="charger.html?id=' + p.id + '"><div class="img"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="560" height="420">' +
          '<span class="tagx' + (mine ? ' hot' : '') + '">' + (mine ? 'Picked for you' : esc(p.tag)) + '</span></div>' +
          '<div class="body"><span class="seg">' + esc(p.segment) + ' · ' + p.type + '</span><h3>' + esc(p.name.replace('Alterect ', '')) + '</h3>' +
          '<div class="kw">' + esc(p.outputLabel) + (p.outputSub ? ' <small>' + esc(p.outputSub) + '</small>' : '') + '</div><p style="color:var(--ink2)">' + esc(p.blurb) + '</p>' +
          '<div class="price"><b>' + esc(p.priceLabel) + '</b><span>' + esc(p.priceSub ? p.priceSub + ' · ' : '') + esc(p.priceNote) + '</span></div></div></a>';
      }).join('') + '</div>';
  };
  S.install = function () {
    return '<div id="install"></div><div class="sec-head"><div><span class="eyebrow">Permit to power</span><h2 class="h2">From survey to first session in four steps.</h2><p class="lead">' + esc(D.brand.scope) + '. One supplier, one point of contact, the paperwork included.</p></div><a class="btn btn-acc" href="quote.html">Request install' + I.arrow + '</a></div>' +
      '<ol class="steps" style="list-style:none;margin:0;padding:0">' + D.installSteps.map(function (s, i) {
        return '<li class="step"><div class="no">' + s.n + '</div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><div class="pb" aria-hidden="true"><i style="width:' + (i + 1) * 25 + '%"></i></div></li>';
      }).join('') + '</ol>';
  };
  S.founder = function () {
    var f = D.founder;
    return '<div id="about"></div><div class="bento"><div class="card fnd"><span class="eyebrow">From the founder</span><blockquote>' + esc(f.quote) + '</blockquote>' +
      '<p class="who">' + esc(f.name) + '<span>' + esc(f.title) + ', ' + esc(f.hq) + '</span></p><div class="story">' + f.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div></div>' +
      '<div class="card orig"><span class="eyebrow" style="color:#DDE3FF">The name</span><div class="eq" aria-label="AC plus DC">AC<i>+</i>DC</div><p>' + esc(D.origin) + '</p>' +
      '<div style="margin-top:auto;display:flex;flex-wrap:wrap;gap:6px">' + D.brand.standards.map(function (s) { return '<span class="chip" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.25)">' + s + '</span>'; }).join('') + '</div></div></div>';
  };
  S.faq = function () {
    var a = V4.audObj();
    return '<div class="sec-head"><div><span class="eyebrow">Questions</span><h2 class="h2">Asked often.</h2></div></div><div class="faq">' + D.faq.map(function (q, i) {
      return '<details' + (i === 0 ? ' open' : '') + '><summary>' + esc(q.q) + '</summary><p>' + esc(q.a) + '</p></details>';
    }).join('') + '</div>';
  };
  S.contact = function () {
    var a = V4.audObj();
    var h = !a ? 'Tell us about your site.' : a.id === 'driver' ? 'Want a charger at home or at work?' : a.id === 'fleet' ? 'Tell us about your depot.' : a.id === 'home' ? 'Book your home survey.' : 'Tell us about your site.';
    return '<div class="cta-strip"><div><h2>' + h + '</h2><p style="margin-top:10px">Write to <a class="mail" href="mailto:' + D.brand.email + '">' + D.brand.email + '</a>. We reply ' + esc(D.brand.responseTime.toLowerCase()) + '.</p></div>' +
      '<div class="acts"><a class="btn btn-ink" href="quote.html">Request install' + I.arrow + '</a><a class="btn btn-white" href="stations.html">Find a charger</a></div></div>';
  };
  var DEFAULT = ['stations', 'problems', 'quiz', 'chargers', 'install', 'network', 'founder', 'faq', 'contact'];

  function build() {
    var a = V4.audObj(), order = a ? a.order.map(function (k) { return k === 'origin' ? 'network' : k; }) : DEFAULT;
    DEFAULT.forEach(function (k) { if (order.indexOf(k) < 0) order.push(k); });
    $('#flow').innerHTML = order.map(function (k, i) { return '<section class="sec' + (i % 2 ? '' : '') + '" data-sec="' + k + '"' + (k === 'quiz' ? ' id="quiz"' : '') + '><div class="wrap">' + S[k]() + '</div></section>'; }).join('');
    $$('.prob').forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.querySelector('.swl').textContent = on ? 'See today' : 'See the fix'; }); });
    quizRender();
  }

  /* ---------- quiz ---------- */
  var Q = [
    { k: 'where', q: 'Where will it go?', o: [
      { v: 'home', l: 'Home or villa', s: 'Own parking spot', i: 'home' }, { v: 'apartment', l: 'Apartment or office', s: 'Shared parking', i: 'tower' },
      { v: 'retail', l: 'Mall, hotel or restaurant', s: 'Visitors who stay a while', i: 'host' }, { v: 'highway', l: 'Highway or fleet depot', s: 'Fast turnaround', i: 'road' }] },
    { k: 'cars', q: 'How many cars a day?', o: [
      { v: 1, l: '1 to 2', s: 'One household', i: 'car' }, { v: 6, l: '3 to 10', s: 'A small lot', i: 'car' },
      { v: 20, l: '10 to 30', s: 'Busy parking', i: 'car' }, { v: 40, l: '30 or more', s: 'Queue on weekends', i: 'fleet' }] },
    { k: 'supply', q: 'Single or three-phase supply?', o: [
      { v: 'single', l: 'Single-phase', s: '230V, most homes', i: 'phase1' }, { v: 'three', l: 'Three-phase', s: '415V, most commercial', i: 'phase3' },
      { v: 'unsure', l: 'Not sure', s: 'Our survey checks it', i: 'help' }] }
  ];
  var ans = {}, step = 0;
  var AUD_START = { home: { where: 'home' }, fleet: { where: 'highway' } };
  function recommend(a) {
    var sup = a.supply === 'single' ? ' It needs a three-phase supply; we file the DISCOM upgrade for you.' : a.supply === 'unsure' ? ' Our survey engineer checks your supply and sanctioned load first.' : '';
    if (a.where === 'highway' || a.cars >= 40)
      return { id: 'ultra-dc', qty: 1, sessions: a.where === 'highway' && a.cars < 20 ? null : Math.min(60, a.cars),
        why: (a.where === 'highway' ? 'Highway and depot drivers cannot wait an hour. 150 to 360 kW DC turns a car around in a coffee break.' : 'Thirty or more cars a day is more than AC can turn around. A DC hub keeps the queue moving.') + (a.supply === 'three' ? '' : ' A DC hub runs on a dedicated high-tension connection; we handle the application.') };
    if (a.where === 'home' && a.cars <= 1)
      return { id: 'home-pro', qty: 1, why: a.supply === 'three' ? 'One or two cars at home: Home Pro fills most cars overnight at 7.4 kW, and your three-phase supply leaves headroom to spare.' : 'Home Pro runs on a standard 230V single-phase supply and fills most cars overnight on an off-peak schedule.' };
    var qty = a.cars >= 20 ? 2 : 1;
    return { id: 'commercial-dual', qty: qty, sessions: Math.max(2, Math.min(24, Math.round(a.cars / qty))),
      why: 'Most popular with hosts: two balanced 11 kW ports on OCPP 2.0.1, listed on the network so drivers find you.' + (qty > 1 ? ' At ' + (a.cars >= 20 ? '10 to 30' : '') + ' cars a day, two units (four ports) keep it from queueing.' : '') + sup };
  }
  function quizRender() {
    var box = $('#qbox'); if (!box) return;
    $$('.prog i').forEach(function (b, i) { b.classList.toggle('on', i < step || step === 3); });
    $('#qprog').textContent = step < 3 ? 'Question ' + (step + 1) + ' of 3' : 'Your recommendation';
    if (step < 3) {
      var q = Q[step];
      box.innerHTML = '<h3>' + q.q + '</h3><div class="qopts">' + q.o.map(function (o) {
        return '<button type="button" class="qopt" data-v="' + o.v + '" aria-pressed="' + (ans[q.k] == o.v) + '">' + I[o.i] + '<span><b>' + o.l + '</b><br><small>' + o.s + '</small></span></button>';
      }).join('') + '</div><div class="qnav">' + (step ? '<button type="button" class="qback">Back</button>' : '<span></span>') + '<span class="sample">Tap to answer</span></div>';
      $$('.qopt', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.dataset.v; ans[q.k] = isNaN(+v) ? v : +v; b.setAttribute('aria-pressed', 'true');
          setTimeout(function () { step++; quizRender(); var f = $('#qbox .qopt, #qbox .btn'); if (f) f.focus({ preventScroll: true }); }, 180);
        });
      });
      var bk = $('.qback', box); if (bk) bk.addEventListener('click', function () { step--; quizRender(); });
      return;
    }
    var r = recommend(ans), p = D.products.find(function (x) { return x.id === r.id; });
    box.innerHTML = '<div class="rec reveal"><div class="top"><img src="' + AP_IMG(p.thumb) + '" alt="" width="84" height="84"><div><span class="eyebrow">We recommend' + (r.qty > 1 ? ' ' + r.qty + ' units' : '') + '</span><h3 style="margin-top:6px">' + esc(p.name) + '</h3><p class="sample">' + esc(p.outputLabel) + ' · ' + esc(p.priceLabel) + ' ' + esc(p.priceSub || '') + ' ' + esc(p.priceNote) + '</p></div></div>' +
      '<p class="why"><b>Why:</b> ' + esc(r.why) + '</p><div id="qcalc"></div>' +
      '<div class="acts"><button type="button" class="btn btn-acc" id="qadd">Add to quote</button><a class="btn btn-ghost" href="charger.html?id=' + p.id + '">See ' + esc(p.name.replace('Alterect ', '')) + '</a></div>' +
      '<button type="button" class="qback" id="qre">Start again</button></div>';
    if (p.id === 'home-pro') V4Calc.savings($('#qcalc')); else V4Calc.roi($('#qcalc'), p.id, { qty: r.qty, sessions: r.sessions });
    $('#qadd').addEventListener('click', function () {
      APQuote.add(p.id, { qty: r.qty });
      var siteType = { home: 'home', apartment: 'apartment', retail: 'retail', highway: 'highway' }[ans.where];
      APQuote.setSite({ type: siteType, supply: ans.supply === 'single' ? 'single-phase' : ans.supply === 'three' ? 'three-phase' : 'not sure' });
      V4.toast('Added to your quote. <a href="quote.html">Open quote</a>');
    });
    $('#qre').addEventListener('click', function () { ans = {}; step = 0; quizRender(); });
  }

  persona(); build(); V4.footer(); V4.mbar();
  V4.onAud(function () { persona(); var keepStep = step; build(); });
  if (location.hash === '#quiz') setTimeout(function () { var q = $('#quiz'); if (q) q.scrollIntoView(); }, 50);
})();
