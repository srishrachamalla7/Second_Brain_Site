/* v8 Highway Atlas: shared UI */
(function () {
  var D = window.AP_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var I = {
    up: '<svg viewBox="0 0 40 40" fill="currentColor"><path d="M20 3 7 17h8v20h10V17h8z"/></svg>',
    right: '<svg viewBox="0 0 40 40" fill="currentColor"><path d="M37 20 23 7v8H3v10h20v8z"/></svg>',
    ur: '<svg viewBox="0 0 40 40" fill="currentColor"><path d="M34 6H15l6 6L5 28l7 7 16-16 6 6z"/></svg>',
    exit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M14 5v14" stroke-dasharray="2 2"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8z"/></svg>',
    swipe: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M15 7l5 5-5 5"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/></svg>'
  };

  function header(active) {
    var b = D.brand;
    var links = [['stations.html', 'Find a charger', 'stations'], ['charger.html', 'Chargers', 'charger'], ['index.html#install', 'Install', 'install'], ['index.html#about', 'About', 'about']];
    var nav = links.map(function (l) { return '<a href="' + l[0] + '"' + (active === l[2] ? ' aria-current="page"' : '') + '>' + l[1] + '</a>'; }).join('');
    var h = document.createElement('div');
    h.innerHTML = '<a class="skip" href="#main">Skip to content</a><header class="hdr"><div class="wrap"><div class="hdr-in">' +
      '<a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mark" src="' + AP_IMG(b.logo) + '" alt="" width="34" height="34"><img class="word" src="' + AP_IMG(b.wordmark) + '" alt="Alterect Plug" width="177" height="13"></a>' +
      '<nav class="nav" aria-label="Main">' + nav + '</nav><div class="hdr-r"><a class="qb" href="quote.html" aria-label="Quote basket">' + I.ticket + '<span class="lb">Quote</span><span class="n" id="qn">0</span></a>' +
      '<button class="menu-btn" id="mb" aria-expanded="false" aria-controls="mnav" aria-label="Menu">' + I.menu + '</button></div></div>' +
      '<nav class="mnav" id="mnav" aria-label="Mobile">' + nav + '<a href="quote.html">Your quote</a></nav></div></header>';
    while (h.firstChild) document.body.insertBefore(h.lastChild, document.body.firstChild);
    $('#mb').addEventListener('click', function () { var o = $('#mnav').classList.toggle('open'); this.setAttribute('aria-expanded', o); this.innerHTML = o ? I.x : I.menu; });
    function cnt() { $('#qn').textContent = APQuote.count(); }
    cnt(); APQuote.onChange(cnt);
  }
  function footer() {
    var b = D.brand, f = document.createElement('footer'); f.className = 'ftr';
    f.innerHTML = '<div class="lane" aria-hidden="true"></div><div class="wrap"><div class="g">' +
      '<div><img class="m" src="' + AP_IMG(b.logoWhite) + '" alt="" width="44" height="44" loading="lazy"><img class="w" src="' + AP_IMG(b.wordmarkWhite) + '" alt="Alterect Plug" width="177" height="13" loading="lazy"><p style="margin-top:14px;max-width:36ch">' + esc(b.tagline) + '</p></div>' +
      '<div><h4>Routes</h4><ul><li><a href="index.html#plan">Plan a trip</a></li><li><a href="stations.html">Find a charger</a></li><li><a href="charger.html">Chargers</a></li><li><a href="quote.html">Request install</a></li></ul></div>' +
      '<div><h4>Contact</h4><ul><li><a href="mailto:' + b.email + '">' + b.email + '</a></li><li>' + esc(b.city) + '</li></ul></div>' +
      '<div><h4>Standards</h4><ul>' + b.standards.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul></div>' +
      '</div><div class="base"><span>© 2026 ' + esc(b.company) + '</span><span>Station data and network figures are sample content.</span></div></div>';
    document.body.appendChild(f);
  }
  function mbar(req) {
    var m = document.createElement('div'); m.className = 'mbar';
    m.innerHTML = '<a class="btn btn-green" href="stations.html">Find a charger</a><a class="btn btn-yellow" href="' + (req || 'quote.html') + '">Request install</a>';
    document.body.appendChild(m);
  }
  var tt;
  function toast(html) {
    var t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = html; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 3200);
  }
  function exitNo(s) { return D.stations.indexOf(D.stations.find(function (x) { return x.id === s.id; })) + 1; }
  function inrT(n) { return APFmt.inr(n, n % 1 ? 1 : 0); }
  function exitCard(s, o) {
    o = o || {}; var st = APStations.status(s), tag = o.button ? 'button' : 'a';
    return '<' + tag + ' class="exit' + (o.sel ? ' sel' : '') + '" ' + (o.button ? 'type="button" data-id="' + s.id + '"' : 'href="stations.html#' + s.id + '"') + '>' +
      '<span class="tab">Exit ' + exitNo(s) + '</span><span class="body"><span class="bi">' +
      '<span class="r"><span class="st"><span class="status st-' + st.key + '">' + st.label + '</span></span><span class="arr">' + (s.distanceKm != null ? APFmt.km(s.distanceKm) : esc(s.city)) + I.exit + '</span></span>' +
      '<h3>' + esc(s.name) + '</h3><span class="chips"><span>' + esc(s.network) + '</span>' + s.connectors.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</span>' +
      '<span class="nums"><span><b>' + s.open + '/' + s.stalls + '</b><span>stalls open</span></span><span><b>' + s.kind + ' ' + s.kw + '</b><span>kW</span></span><span><b>' + inrT(s.tariff) + '</b><span>per kWh</span></span></span>' +
      (s.distanceKm != null ? '<span class="sample" style="color:#D8EBDF">' + APFmt.km(s.distanceKm) + ' from Hitec City</span>' : '') +
      '</span></span></' + tag + '>';
  }
  window.V8 = { $: $, $$: $$, esc: esc, I: I, header: header, footer: footer, mbar: mbar, toast: toast, exitCard: exitCard, exitNo: exitNo, inrT: inrT };
})();
