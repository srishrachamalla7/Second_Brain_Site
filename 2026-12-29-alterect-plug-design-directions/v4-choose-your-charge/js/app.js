/* v4 Choose Your Charge: shared UI (header, footer, audience, helpers). */
(function () {
  var D = window.AP_DATA, NS = window.AP_NS + ':';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var I = {
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M3 13l2-6a2 2 0 0 1 2-1.4h10A2 2 0 0 1 19 7l2 6v4a1 1 0 0 1-1 1h-1.5M3 13v4a1 1 0 0 0 1 1h1.5M3 13h18"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>',
    host: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V8l7-5 7 5v13"/><path d="M10 21v-5h4v5"/><path d="M12 8.5 10.5 11h3L12 13.5"/></svg>',
    fleet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 7h11v9H2zM13 10h4l4 3v3h-8"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="m12.5 11-2 3.5h3l-2 3.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/></svg>',
    tower: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V9h7v12M11 21V4h9v17M7 13h1M7 17h1M14 8h3M14 12h3M14 16h3"/></svg>',
    road: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3 3 21M17 3l4 18M12 4v3M12 11v3M12 18v2"/></svg>',
    phase1: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12c2-6 4-6 6 0s4 6 6 0 4-6 6 0"/></svg>',
    phase3: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M2 8c2-4 4-4 6 0s4 4 6 0 4-4 6 0M2 13c2-4 4-4 6 0s4 4 6 0 4-4 6 0M2 18c2-4 4-4 6 0s4 4 6 0 4-4 6 0"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/></svg>'
  };

  /* Audience extras on top of AP_DATA.audiences */
  var EXTRA = {
    driver: { short: 'Driver', icon: 'car', photo: 'img/stock/ev-plugged-outdoor-1-sm.webp',
      head: 'Every charger in Hyderabad. One map, one wallet.',
      sub: 'Find a free stall, see the price per kWh before you drive, and hold it for 15 minutes on the way.',
      primary: { label: 'Find a charger', href: 'stations.html' }, secondary: { label: 'Get a home charger', href: 'charger.html?id=home-pro' },
      order: ['stations', 'problems', 'origin', 'quiz', 'chargers', 'install', 'founder', 'faq', 'contact'], site: 'home', product: 'home-pro' },
    host: { short: 'Host', icon: 'host', photo: 'img/stock/dc-charger-station-1-sm.webp',
      head: 'Your parking lot, earning on every session.',
      sub: 'A two-port OCPP charger, installed and listed on the network. Work out the payback before you spend a rupee.',
      primary: { label: 'Work out my ROI', href: 'index.html#quiz' }, secondary: { label: 'Request install', href: 'quote.html' },
      order: ['quiz', 'chargers', 'install', 'problems', 'stations', 'founder', 'origin', 'faq', 'contact'], site: 'retail', product: 'commercial-dual' },
    fleet: { short: 'Fleet', icon: 'fleet', photo: 'img/stock/ev-charging-underground-1-sm.webp',
      head: 'Depot DC hubs and one bill for every driver.',
      sub: '150 to 360 kW at the depot, every public network on the road, one wallet and one invoice for the whole fleet.',
      primary: { label: 'Plan a depot', href: 'index.html#quiz' }, secondary: { label: 'Request install', href: 'quote.html' },
      order: ['chargers', 'quiz', 'install', 'stations', 'problems', 'founder', 'origin', 'faq', 'contact'], site: 'depot', product: 'ultra-dc' },
    home: { short: 'Home', icon: 'home', photo: 'img/stock/ac-charger-wallbox-1-sm.webp',
      head: 'Charge at home overnight. Wake up full.',
      sub: 'Home Pro is a 7.4 kW wallbox, installed by licensed electricians and scheduled for off-peak hours.',
      primary: { label: 'Get Home Pro', href: 'charger.html?id=home-pro' }, secondary: { label: 'See my savings', href: 'index.html#quiz' },
      order: ['quiz', 'chargers', 'install', 'stations', 'problems', 'founder', 'origin', 'faq', 'contact'], site: 'home', product: 'home-pro' }
  };
  var AUDS = D.audiences.map(function (a) { return Object.assign({}, a, EXTRA[a.id]); });
  function aud() { try { var v = JSON.parse(localStorage.getItem(NS + 'aud')); return EXTRA[v] ? v : null; } catch (e) { return null; } }
  function audObj(id) { id = id || aud(); return AUDS.find(function (a) { return a.id === id; }) || null; }
  var audFns = [];
  function setAud(id) {
    try { localStorage.setItem(NS + 'aud', JSON.stringify(id)); } catch (e) {}
    document.documentElement.setAttribute('data-aud', id);
    renderPill(); audFns.forEach(function (f) { f(id); });
  }

  /* ---------- header ---------- */
  function header(active) {
    var b = D.brand;
    var links = [['stations.html', 'Find a charger', 'stations'], ['charger.html', 'Chargers', 'charger'], ['index.html#install', 'Install', 'install'], ['index.html#about', 'About', 'about']];
    var nav = links.map(function (l) { return '<a href="' + l[0] + '"' + (active === l[2] ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('');
    var h = document.createElement('div');
    h.innerHTML = '<a class="skip" href="#main">Skip to content</a>' +
      '<header class="hdr"><div class="wrap"><div class="hdr-in">' +
      '<a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mark" src="' + AP_IMG(b.logo) + '" alt="" width="34" height="34"><img class="word" src="' + AP_IMG(b.wordmark) + '" alt="Alterect Plug" width="177" height="13"></a>' +
      '<nav class="nav" aria-label="Main">' + nav + '</nav>' +
      '<div class="hdr-r"><a class="pill" id="pill" href="index.html#choose"></a>' +
      '<a class="qb" href="quote.html" aria-label="Quote basket">' + I.quote + '<span class="n" id="qn"></span></a>' +
      '<button class="menu-btn" id="mb" aria-expanded="false" aria-controls="mnav" aria-label="Menu">' + I.menu + '</button></div></div>' +
      '<nav class="mnav" id="mnav" aria-label="Mobile">' + nav + '<a href="quote.html">Your quote</a></nav></div></header>';
    while (h.firstChild) document.body.insertBefore(h.lastChild, document.body.firstChild);
    $('#mb').addEventListener('click', function () { var o = $('#mnav').classList.toggle('open'); this.setAttribute('aria-expanded', o); this.innerHTML = o ? I.x : I.menu; });
    $$('#mnav a').forEach(function (a) { a.addEventListener('click', function () { $('#mnav').classList.remove('open'); $('#mb').setAttribute('aria-expanded', 'false'); $('#mb').innerHTML = I.menu; }); });
    renderPill(); renderCount(); APQuote.onChange(renderCount);
  }
  function renderPill() {
    var p = $('#pill'); if (!p) return; var a = audObj();
    if (!a) { p.innerHTML = '<span class="dot">' + I.help + '</span><span><b>Choose your view</b></span>'; p.setAttribute('aria-label', 'Choose who you are'); return; }
    p.innerHTML = '<span class="dot">' + I[a.icon] + '</span><span><span class="lbl">Viewing as: </span><b>' + a.short + '</b> · <span class="chg">change</span></span>';
    p.setAttribute('aria-label', 'Viewing as ' + a.short + '. Change');
  }
  function renderCount() { var n = APQuote.count(), e = $('#qn'); if (!e) return; e.textContent = n; if (n) e.removeAttribute('data-zero'); else e.setAttribute('data-zero', ''); }

  function footer() {
    var b = D.brand, f = document.createElement('footer'); f.className = 'ftr';
    f.innerHTML = '<div class="wrap"><div class="g">' +
      '<div><img class="m" src="' + AP_IMG(b.logoWhite) + '" alt="" width="44" height="44" loading="lazy"><img class="w" src="' + AP_IMG(b.wordmarkWhite) + '" alt="Alterect Plug" width="177" height="13" loading="lazy"><p style="margin-top:14px;max-width:36ch">' + esc(b.tagline) + ' ' + esc(b.signoff) + '.</p></div>' +
      '<div><h4>Explore</h4><ul><li><a href="stations.html">Find a charger</a></li><li><a href="charger.html?id=home-pro">Home Pro</a></li><li><a href="charger.html?id=commercial-dual">Commercial Dual</a></li><li><a href="charger.html?id=ultra-dc">Ultra DC Hub</a></li><li><a href="quote.html">Request install</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul><li><a href="mailto:' + b.email + '">' + b.email + '</a></li><li>' + esc(b.city) + '</li><li>Reply ' + esc(b.responseTime.toLowerCase()) + '</li></ul></div>' +
      '<div><h4>Standards</h4><ul>' + b.standards.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>' +
      '</div><div class="base"><span>© 2026 ' + esc(b.company) + '</span><span>Station data and network figures are sample content.</span></div></div>';
    document.body.appendChild(f);
  }
  function mbar(opts) {
    var a = audObj(), m = document.createElement('div'); m.className = 'mbar';
    var req = (opts && opts.reqHref) || 'quote.html';
    m.innerHTML = '<a class="btn btn-ink" href="stations.html">' + I.pin + 'Find a charger</a><a class="btn btn-acc" href="' + req + '">Request install</a>';
    document.body.appendChild(m);
  }
  var tt;
  function toast(html) {
    var t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }

  function stCard(s, o) {
    o = o || {}; var st = APStations.status(s);
    return '<' + (o.tag || 'a') + ' class="stc' + (o.sel ? ' sel' : '') + '" ' + (o.tag === 'button' ? 'type="button" data-id="' + s.id + '"' : 'href="stations.html#' + s.id + '"') + '>' +
      '<div class="r1"><span class="status st-' + st.key + '">' + st.label + '</span><span class="chip">' + s.kind + ' · ' + s.kw + ' kW</span></div>' +
      '<h3>' + esc(s.name) + '</h3>' +
      '<div class="meta"><span class="chip">' + esc(s.network) + '</span>' + s.connectors.map(function (c) { return '<span class="chip">' + c + '</span>'; }).join('') + '</div>' +
      '<div class="bar st-' + st.key + '" aria-hidden="true"><i style="width:' + Math.max(4, st.ratio * 100) + '%"></i></div>' +
      '<div class="nums"><div><b>' + s.open + '/' + s.stalls + '</b><span>stalls open</span></div><div><b>' + APFmt.inr(s.tariff, s.tariff % 1 ? 1 : 0).replace(/\.0$/, '') + '</b><span>per kWh</span></div><div><b>' + (s.distanceKm != null ? APFmt.km(s.distanceKm) : s.city) + '</b><span>' + (s.distanceKm != null ? 'from Hitec City' : 'city') + '</span></div></div>' +
      '</' + (o.tag || 'a') + '>';
  }
  function inrT(n) { return APFmt.inr(n, n % 1 ? 1 : 0); }

  window.V4 = { $: $, $$: $$, esc: esc, I: I, AUDS: AUDS, aud: aud, audObj: audObj, setAud: setAud, onAud: function (f) { audFns.push(f); },
    header: header, footer: footer, mbar: mbar, toast: toast, stCard: stCard, inrT: inrT };
})();
