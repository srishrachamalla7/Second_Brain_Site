/* Live Map: shared chrome (header, hold pill, footer, sticky CTA) and helpers. */
(function () {
  var D = window.AP_DATA, page = document.body.getAttribute('data-page') || '';
  var ICON = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 2l8 19-8-4-8 4z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2" fill="currentColor"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg>',
    menu: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    tool: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/></svg>'
  };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  window.LM = { ICON: ICON, esc: esc, D: D };

  var navs = [['stations.html', 'Find a charger', 'stations'], ['index.html#chargers', 'Chargers', 'charger'], ['index.html#install', 'Install', ''], ['index.html#about', 'About', '']];
  var hdr = document.getElementById('hdr');
  if (hdr) {
    hdr.outerHTML =
      '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="bar">' +
      '<a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logo) + '" alt="" width="30" height="30"><img class="wm" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="164" height="12"></a>' +
      '<nav class="nav" aria-label="Main">' + navs.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] && n[2] === page ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<a class="qbadge" href="quote.html" aria-label="Quote basket"><span>Quote</span><span class="n" data-qcount>0</span></a>' +
      '<button class="menu" type="button" aria-expanded="false" aria-controls="drawer" aria-label="Menu">' + ICON.menu + '</button>' +
      '</header>' +
      '<nav class="drawer" id="drawer" aria-label="Mobile">' + navs.map(function (n) { return '<a href="' + n[0] + '">' + n[1] + ICON.arrow.replace('<svg', '<svg width="20" height="20"') + '</a>'; }).join('') + '<a href="quote.html">Quote and install request' + ICON.arrow.replace('<svg', '<svg width="20" height="20"') + '</a></nav>' +
      '<div class="holdpill" role="status" aria-live="polite"><i class="dot"></i><span>Stall held</span><span class="nm"></span><span class="t">15:00</span><a href="#">View</a><button type="button" data-release>Release</button></div>';
    var mb = document.querySelector('.menu'), dr = document.getElementById('drawer');
    mb.addEventListener('click', function () { var o = dr.classList.toggle('open'); mb.setAttribute('aria-expanded', o); });
    dr.addEventListener('click', function (e) { if (e.target.closest('a')) { dr.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); } });
  }

  var ftr = document.getElementById('ftr');
  if (ftr) {
    var cta = page === 'charger'
      ? '<button class="btn btn-ink" type="button" data-addq>Add to quote</button><a class="btn btn-red" href="quote.html">Request install</a>'
      : '<a class="btn btn-ink" href="stations.html">' + ICON.pin + 'Find a charger</a><a class="btn btn-red" href="quote.html">Request install</a>';
    ftr.outerHTML =
      '<footer class="foot"><div class="wrap"><div class="top">' +
      '<div><a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logoWhite) + '" alt="" width="30" height="30"><img class="wm" src="' + AP_IMG(D.brand.wordmarkWhite) + '" alt="Alterect Plug" width="164" height="12"></a>' +
      '<p style="max-width:34ch;margin:14px 0 0">' + esc(D.brand.tagline) + ' ' + esc(D.brand.signoff) + '.</p></div>' +
      '<div><p style="margin:0 0 6px;color:rgba(255,255,255,.5);font-size:12px" class="mono">CONTACT</p><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a><br>' + esc(D.brand.city) + '</div>' +
      '<div><p style="margin:0 0 8px;color:rgba(255,255,255,.5);font-size:12px" class="mono">STANDARDS</p><div class="std">' + D.brand.standards.map(function (s) { return '<span>' + s + '</span>'; }).join('') + '</div></div>' +
      '</div><div class="bot"><span>&copy; 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div></div></footer>' +
      '<div class="ctabar">' + cta + '</div>';
  }

  /* quote badge */
  function qc() {
    document.querySelectorAll('[data-qcount]').forEach(function (n) { n.textContent = APQuote.count(); });
  }
  qc();
  APQuote.onChange(function () { qc(); var b = document.querySelector('.qbadge'); if (b) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });

  /* hold pill + global 1 s tick */
  var ticks = [];
  LM.onTick = function (f) { ticks.push(f); };
  LM.mmss = function (s) { var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; };
  function pill() {
    var p = document.querySelector('.holdpill'); if (!p) return;
    var h = APHold.current();
    var onDetail = document.querySelector('[data-holdbox="' + (h && h.stationId) + '"]');
    if (!h || onDetail) { p.classList.remove('on'); return; }
    var st = APStations.get(h.stationId);
    p.querySelector('.nm').textContent = st ? st.name.split(',')[0] : '';
    p.querySelector('.t').textContent = LM.mmss(APHold.remaining());
    p.querySelector('a').href = 'stations.html?st=' + encodeURIComponent(h.stationId);
    p.classList.add('on');
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('.holdpill [data-release]')) { APHold.release(); pill(); ticks.forEach(function (f) { f(true); }); }
  });
  LM.pill = pill;
  pill();
  setInterval(function () { pill(); ticks.forEach(function (f) { f(false); }); }, 1000);

  /* reveal on scroll */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    LM.reveal = function (root) { (root || document).querySelectorAll('.reveal:not(.in)').forEach(function (n) { io.observe(n); }); };
  } else LM.reveal = function (root) { (root || document).querySelectorAll('.reveal').forEach(function (n) { n.classList.add('in'); }); };
  document.addEventListener('DOMContentLoaded', function () { LM.reveal(); });

  /* shared bits */
  LM.statusHtml = function (st) { var s = APStations.status(st); return '<span class="status ' + s.key + '"><i></i>' + s.label + '</span>'; };
  LM.card = function (st, tag) {
    tag = tag || 'button';
    var attrs = tag === 'a' ? ' href="stations.html?st=' + st.id + '"' : ' type="button" data-st="' + st.id + '"';
    return '<' + tag + ' class="scard"' + attrs + '>' +
      '<span class="nm">' + esc(st.name) + '</span>' +
      '<span class="kw">' + st.kw + '<small>kW ' + st.kind + '</small></span>' +
      '<span class="sub">' + esc(st.network) + ' &middot; ' + esc(st.area.split(',')[0]) + '</span>' +
      '<span class="meta">' + LM.statusHtml(st) + '<span><b>' + st.open + '</b> of ' + st.stalls + ' open</span><span><b>' + APFmt.inr(st.tariff, 1).replace('.0', '') + '</b>/kWh</span>' +
      (st.distanceKm != null ? '<span><b>' + APFmt.km(st.distanceKm) + '</b> from Hitec City</span>' : '') + '</span></' + tag + '>';
  };
  LM.chargerCard = function (p) {
    return '<a class="cc reveal" href="charger.html?id=' + p.id + '">' +
      '<div class="ph"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="525" height="394"><span class="tag">' + esc(p.tag) + '</span></div>' +
      '<div class="bd"><span class="kicker">' + esc(p.segment) + ' &middot; ' + p.type + '</span><h3>' + esc(p.name) + '</h3>' +
      '<div class="kwbig">' + esc(p.outputLabel.replace(' kW', '')) + '<small> kW' + (p.outputSub ? ' &middot; ' + esc(p.outputSub) : '') + '</small></div>' +
      '<p style="margin:0;color:var(--ink2);font-size:14.5px">' + esc(p.blurb) + '</p>' +
      '<div class="pr"><b>' + esc(p.priceLabel) + '</b><span>' + esc(p.priceSub ? p.priceSub + ' ' : '') + esc(p.priceNote) + '</span></div></div></a>';
  };
})();
