(function () {
  var D = AP_DATA, I = LM.ICON, esc = LM.esc, $ = function (id) { return document.getElementById(id); };
  var map = LiveMap($('map'), { pan: false });

  $('paths').innerHTML =
    '<a class="path a reveal" href="stations.html"><svg class="art" viewBox="0 0 180 180" aria-hidden="true"><circle cx="120" cy="60" r="56" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="2"/><circle cx="120" cy="60" r="30" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2"/><circle cx="120" cy="60" r="9" fill="#E10600"/><circle cx="70" cy="110" r="6" fill="#12B76A"/><circle cx="150" cy="128" r="6" fill="#F79009"/><circle cx="60" cy="40" r="6" fill="#12B76A"/></svg>' +
    '<span class="kicker" style="color:rgba(255,255,255,.6)">For drivers</span><h3>Find a charger that is free right now</h3><p>Every network on one map, the price per kWh up front, and a stall held for 15 minutes while you drive over.</p><span class="go">Open the map ' + I.arrow + '</span></a>' +
    '<a class="path b reveal" href="quote.html"><svg class="art" viewBox="0 0 180 180" aria-hidden="true"><rect x="92" y="28" width="52" height="92" rx="12" fill="none" stroke="#0C1222" stroke-width="2.5"/><rect x="104" y="44" width="28" height="18" rx="3" fill="#0C1222" opacity=".12"/><path d="M118 120v18a14 14 0 0 1-28 0v-6" fill="none" stroke="#0C1222" stroke-width="2.5"/><circle cx="118" cy="86" r="7" fill="#E10600"/></svg>' +
    '<span class="kicker">For homes, hosts and fleets</span><h3>Get a charger installed</h3><p>Survey, permits, DISCOM, wiring and commissioning by one team. Indicative price before anyone visits.</p><span class="go">Request install ' + I.arrow + '</span></a>';

  $('intro').textContent = D.brand.intro;
  $('probs').innerHTML = D.problems.map(function (p) {
    return '<article class="prob reveal"><span class="n">' + p.n + '</span><div class="leg">' +
      '<i aria-hidden="true"></i><div><h3 class="then"><span class="sr">Today: </span>' + esc(p.today) + '</h3><p>' + esc(p.todayText) + '</p></div>' +
      '<i class="ok" aria-hidden="true"></i><div><h3><span class="sr">With Alterect Plug: </span>' + esc(p.fix) + '</h3><p style="color:var(--ink2);margin:0">' + esc(p.fixText) + '</p></div></div></article>';
  }).join('');
  $('metrics').innerHTML = D.metrics.map(function (m) {
    var v = m.decimals ? APFmt.num(m.value, m.decimals) : APFmt.num(m.value);
    return '<div><b>' + v + esc(m.suffix) + (m.sample ? '<sup>*</sup>' : '') + '</b><span>' + esc(m.label) + '</span></div>';
  }).join('');
  $('chlist').innerHTML = D.products.map(LM.chargerCard).join('');
  $('steps').innerHTML = D.installSteps.map(function (s) {
    return '<li class="reveal"><span class="st">' + s.n + '</span><div><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>';
  }).join('');
  var F = D.founder;
  $('founder').innerHTML =
    '<div><span class="kicker" id="abh">From the founder</span><p class="q">' + esc(F.quote) + '</p><div class="who"><b>' + esc(F.name) + '</b><span>' + esc(F.title) + ', ' + esc(D.brand.name) + ' &middot; ' + esc(F.hq) + '</span></div></div>' +
    '<div class="story">' + F.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
    '<div class="acdc"><div class="eq" aria-label="Alternating current plus direct current equals Alterect"><span>AC</span><svg viewBox="0 0 56 22" aria-hidden="true"><path d="M2 11c6-12 10-12 13 0s7 12 13 0 10-12 13 0 7 12 13 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg><em>+</em><span>DC</span><svg viewBox="0 0 56 22" aria-hidden="true"><path d="M2 8h52M2 15h10M22 15h12M44 15h10" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg><em>=</em><span>Alterect</span></div><p>' + esc(D.origin) + '</p></div>';
  $('faq').innerHTML = D.faq.map(function (f) { return '<details class="reveal"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');
  $('mail').href = 'mailto:' + D.brand.email;
  $('mail').textContent = D.brand.email;
  LM.reveal();
})();
