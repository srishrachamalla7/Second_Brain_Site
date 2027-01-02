/* v7 One Wallet: shared chrome (header, footer, mobile bar) + helpers */
(function () {
  var D = window.AP_DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var I = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.3" fill="currentColor"/></svg>',
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11 21 3l-8 18-2-8z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    plug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
  };
  var page = (location.pathname.split('/').pop() || 'index.html');
  function link(href, label) {
    var cur = (href === page) || (href.indexOf('#') < 0 && page === href);
    return '<a href="' + href + '"' + (cur ? ' aria-current="page"' : '') + '>' + label + '</a>';
  }
  var navLinks = link('stations.html', 'Find a charger') + link('index.html#chargers', 'Chargers') + link('index.html#install', 'Install') + link('index.html#about', 'About');

  function header() {
    var h = document.getElementById('hdr'); if (!h) return;
    h.className = 'hdr';
    h.innerHTML = '<div class="wrap"><div class="hdr-in glass">' +
      '<a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logo) + '" alt="" width="34" height="34"><img class="wm" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="176" height="13"></a>' +
      '<nav class="nav" aria-label="Main">' + navLinks + '</nav>' +
      '<div class="hdr-act"><a class="wallet-chip" href="index.html#wallet" aria-label="Wallet balance">' + I.wallet + '<span data-wbal>' + APFmt.inr(APWallet.balance()) + '</span></a>' +
      '<a class="qbadge" href="quote.html" aria-label="Quote basket">' + I.doc + '<span>Quote</span><b data-qcount>' + APQuote.count() + '</b></a>' +
      '<button class="menu-btn" aria-expanded="false" aria-controls="mnav" aria-label="Menu">' + I.menu + '</button></div></div>' +
      '<nav class="mnav glass" id="mnav" aria-label="Mobile">' + navLinks + '<a href="index.html#wallet">Wallet <span data-wbal>' + APFmt.inr(APWallet.balance()) + '</span></a></nav></div>';
    var b = $('.menu-btn', h), m = $('#mnav', h);
    b.addEventListener('click', function () { var o = m.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.innerHTML = o ? I.x : I.menu; });
    $$('a', m).forEach(function (a) { a.addEventListener('click', function () { m.classList.remove('open'); b.setAttribute('aria-expanded', 'false'); b.innerHTML = I.menu; }); });
  }
  function sync() {
    $$('[data-qcount]').forEach(function (e) { e.textContent = APQuote.count(); });
    $$('[data-wbal]').forEach(function (e) { e.textContent = APFmt.inr(APWallet.balance()); });
  }
  function footer() {
    var f = document.getElementById('ftr'); if (!f) return;
    f.className = 'ftr';
    f.innerHTML = '<div class="wrap"><div class="ftr-in glass">' +
      '<div><a class="brand" href="index.html" aria-label="Alterect Plug home"><img class="mk" src="' + AP_IMG(D.brand.logo) + '" alt="" width="34" height="34" loading="lazy"><img class="wm" src="' + AP_IMG(D.brand.wordmark) + '" alt="Alterect Plug" width="190" height="14" loading="lazy"></a>' +
      '<p class="muted small" style="margin-top:14px;max-width:34ch">' + esc(D.brand.tagline) + ' ' + esc(D.brand.signoff) + '.</p></div>' +
      '<div><h4>Drivers</h4><p><a href="stations.html">Find a charger</a></p><p><a href="index.html#wallet">Wallet</a></p><p><a href="index.html#faq">FAQ</a></p></div>' +
      '<div><h4>Hosts and fleets</h4><p><a href="index.html#chargers">Chargers</a></p><p><a href="index.html#install">Installation</a></p><p><a href="quote.html">Request install</a></p></div>' +
      '<div><h4>Contact</h4><p><a href="mailto:' + D.brand.email + '">' + D.brand.email + '</a></p><p class="muted">' + esc(D.brand.city) + '</p><p class="muted small">' + D.brand.standards.join(' · ') + '</p></div>' +
      '<div class="ftr-note"><span>© 2026 ' + esc(D.brand.company) + '</span><span>Station data and network figures are sample content.</span></div>' +
      '</div></div>';
  }
  function mbar() {
    if (document.querySelector('.mbar')) return;
    var d = document.createElement('div'); d.className = 'mbar glass';
    d.innerHTML = '<a class="btn btn-ghost" href="stations.html">' + I.pin + 'Find a charger</a><a class="btn btn-red" href="quote.html">' + I.bolt + 'Request install</a>';
    document.body.appendChild(d);
  }
  function reveal() {
    var els = $$('.rv'); if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }
  var tt;
  function toast(msg) {
    var t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2400);
  }
  function statusBadge(st) { var s = APStations.status(st); return '<span class="badge s-' + s.key + '"><i class="dot ' + s.key + '"></i>' + s.label + '</span>'; }
  function stColor(k) { return k === 'available' ? '#0F9D6E' : k === 'busy' ? '#C77700' : '#E10600'; }
  function mapsUrl(st) { return 'https://www.google.com/maps/dir/?api=1&destination=' + st.lat + ',' + st.lng; }
  function priceHtml(p) { return p.price ? esc(p.priceLabel) + ' <small>' + esc(p.priceNote) + '</small>' : esc(p.priceLabel) + ' <small>' + esc(p.priceSub) + '</small>'; }

  window.V7 = { $: $, $$: $$, esc: esc, I: I, toast: toast, statusBadge: statusBadge, stColor: stColor, mapsUrl: mapsUrl, priceHtml: priceHtml, sync: sync, reveal: reveal };
  header(); footer(); mbar(); reveal();
  APQuote.onChange(sync); APWallet.onChange(sync);
})();
