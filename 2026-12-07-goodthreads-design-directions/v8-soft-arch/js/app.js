/* Soft Arch: shared shell (header, footer, drawer, sheets, helpers) */
(function () {
  const D = GT_DATA, C = GTCart, B = D.brand;
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const off = p => p.mrp && p.mrp > p.price ? Math.round((p.mrp - p.price) / p.mrp * 100) : 0;
  const byId = id => D.products.find(p => p.id === id);
  const sizeOrder = GTSize.chart.sizes.map(s => s.size);
  const sortSizes = a => [...a].sort((x, y) => sizeOrder.indexOf(x) - sizeOrder.indexOf(y));
  const wa = text => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(text)}`;
  const priceHTML = p => `<span class="pr">${C.fmt(p.price)}</span>${off(p) ? `<s class="mrp">${C.fmt(p.mrp)}</s><span class="off">${off(p)}% off</span>` : ''}`;

  const I = {
    bag: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" stroke-linejoin="round"/></svg>',
    menu: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8h16M4 16h11"/></svg>',
    x: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.300 1.200-1.800 1.200-.5.100-1.100.1-1.800-.1a12 12 0 0 1-4.700-2.900 8.800 8.800 0 0 1-1.900-3.100c-.2-.7 0-1.500.5-2 .2-.2.400-.3.600-.3h.4c.1 0 .3 0 .4.300l.9 2.100c.1.200 0 .4-.1.500l-.4.500c-.1.100-.2.300-.1.500.4.700 1.400 1.800 2.500 2.300.2.100.4.100.5-.1l.6-.8c.2-.2.300-.2.500-.1l2 .9c.2.100.4.200.4.300.1.200.1.800-.1 1.100Z"/></svg>',
    ig: '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    ex: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cod: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" stroke-linejoin="round"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/></svg>',
    needle: '<svg viewBox="0 0 24 24"><path d="M5 19 19 5M15 5l4 4M5 19l2-6" stroke-linecap="round"/></svg>',
    zoom: '<svg class="ico" style="width:16px;height:16px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500M11 8v6M8 11h6"/></svg>',
    spark: '<svg viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.500 2.500M15.500 15.500 18 18M18 6l-2.500 2.500M8.500 15.500 6 18" stroke-linecap="round"/></svg>'
  };

  /* ---------- shell ---------- */
  const page = document.body.dataset.page;
  const cur = k => page === k ? ' aria-current="page"' : '';
  const nav = `<a href="shop.html"${cur('shop')}>Shop all</a><a href="index.html#occasions">Occasions</a><a href="shop.html?cat=Bridal">Bridal</a><a href="index.html#story">Our story</a>`;
  $('#hdr').outerHTML = `
  <a class="skip" href="#main">Skip to content</a>
  <div class="ann"><b>Free shipping</b> over ${C.fmt(D.settings.freeShipAt)} &nbsp;·&nbsp; 7-day easy exchange &nbsp;·&nbsp; COD available</div>
  <header class="hdr"><div class="wrap in">
    <button class="iconbtn menu-btn" id="menuBtn" aria-label="Open menu">${I.menu}</button>
    <a class="logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><img src="${GT_IMG(B.logo)}" width="79" height="40" alt=""></a>
    <nav class="nav" aria-label="Main">${nav}</nav>
    <div class="acts">
      <a class="iconbtn" href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener" aria-label="Instagram @${B.instagram}">${I.ig}</a>
      <button class="iconbtn" id="bagBtn" aria-label="Open bag">${I.bag}<span class="badge-n" id="bagN" hidden>0</span></button>
    </div>
  </div></header>
  <dialog class="mnav" id="mnav" aria-label="Menu"><div class="box">
    <div class="top"><a class="logo" href="index.html"><img src="${GT_IMG(B.logo)}" width="79" height="40" alt="GoodThreads"></a><button class="xbtn" data-close aria-label="Close menu">${I.x}</button></div>
    <a class="big" href="shop.html">Shop all</a><a class="big" href="index.html#occasions">Occasions</a><a class="big" href="shop.html?cat=Bridal">Bridal</a><a class="big" href="index.html#story">Our story</a><a class="big" href="cart.html">My bag</a>
    <p class="small">${esc(B.hours)}<br>${esc(B.city)} boutique &amp; WhatsApp +91 90305 03062</p>
  </div></dialog>
  <dialog class="drawer" id="drawer" aria-label="Your bag"></dialog>`;

  $('#ftr').outerHTML = `
  <a class="wafab" href="${wa("Hi GoodThreads! I'd like some help choosing.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.wa}</a>
  <footer class="ftr"><div class="wrap">
    <div class="cols">
      <div><img class="fl" src="${GT_IMG(B.logo)}" width="112" height="56" alt="GoodThreads by Bansal's"><p style="margin-top:14px;max-width:30ch">${esc(B.tagline)}. Ready-to-wear suit sets, kurtis, co-ords and bridal from Hanamkonda.</p></div>
      <div><h4>Shop</h4><ul><li><a href="shop.html">All pieces</a></li><li><a href="shop.html?cat=Suit%20Sets">Suit sets</a></li><li><a href="shop.html?cat=Plus%20Size">Plus size</a></li><li><a href="shop.html?cat=Bridal">Bridal</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="cart.html">My bag</a></li><li><a href="${wa('Hi GoodThreads! I have a question about an order.')}" target="_blank" rel="noopener">Order help on WhatsApp</a></li><li>7-day easy exchange</li><li>Free alterations in store</li></ul></div>
      <div><h4>Visit us</h4><p>${esc(B.address)}</p><p style="margin-top:8px">${esc(B.hours)}</p><p style="margin-top:8px"><a href="${wa('Hi GoodThreads!')}" target="_blank" rel="noopener">WhatsApp +91 90305 03062</a><br><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a></p></div>
    </div>
    <div class="note"><span>© GoodThreads by Bansal's</span><span>Design concept for GoodThreads · sample reviews</span></div>
  </div></footer>`;

  /* ---------- dialog helpers ---------- */
  function openDlg(d) { if (!d.open) d.showModal(); document.documentElement.style.overflow = 'hidden'; }
  function closeDlg(d) { if (d.open) d.close(); }
  document.addEventListener('close', e => { if (e.target.tagName === 'DIALOG' && !$('dialog[open]')) document.documentElement.style.overflow = ''; }, true);
  document.addEventListener('click', e => {
    const d = e.target.closest('dialog');
    if (e.target.closest('[data-close]') && d) closeDlg(d);
    else if (e.target.tagName === 'DIALOG') closeDlg(e.target); // backdrop click
  });
  $('#menuBtn').onclick = () => openDlg($('#mnav'));
  $('#mnav').addEventListener('click', e => { if (e.target.closest('a')) closeDlg($('#mnav')); });

  function sheet(title, html, cls = '') {
    const d = document.createElement('dialog'); d.className = 'sheet ' + cls;
    d.setAttribute('aria-label', title);
    d.innerHTML = `<div class="hd"><h3>${esc(title)}</h3><button class="xbtn" data-close aria-label="Close">${I.x}</button></div><div class="bd">${html}</div>`;
    document.body.appendChild(d); d.addEventListener('close', () => d.remove());
    openDlg(d); return d;
  }

  function checkoutDemo() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return; 
    closeDlg($('#drawer'));
    const t = C.totals();
    sheet('Almost there', `<div class="ck"><div class="ghost"></div><p class="serif" style="font-size:1.4rem;margin-bottom:8px">Demo: checkout would continue to Shopify / the payment gateway.</p><p class="lede" style="margin:0 auto 20px">Your bag total of <b>${C.fmt(t.total)}</b> would be paid by UPI, card or cash on delivery.</p><button class="btn" data-close>Back to my bag</button></div>`);
  }

  /* ---------- cart UI ---------- */
  function shipBar(t) {
    const pct = Math.round(t.freeShipProgress * 100);
    const msg = t.total === 0 && t.subtotal === 0 ? `Free shipping on orders over ${C.fmt(t.freeShipAt)}` : t.toFreeShip > 0 ? `Add <b>${C.fmt(t.toFreeShip)}</b> more for free shipping` : `You've unlocked <b>free shipping</b>`;
    return `<div class="ship"><p>${msg}</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div></div>`;
  }
  function lineMini(l) {
    const p = l.product;
    return `<div class="line"><a class="th" href="product.html?id=${p.id}"><img src="${GT_IMG(p.thumb)}" alt="${esc(p.name)}" loading="lazy" width="84" height="112"></a>
      <div><a class="nm" href="product.html?id=${p.id}">${esc(p.name)}</a>
      <div class="meta">${l.size ? 'Size ' + esc(l.size) : '<span style="color:#a14a3b">Choose a size in your bag</span>'}</div>
      <div class="row2" style="align-items:center"><div class="qty"><button data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity">+</button></div><b>${C.fmt(l.lineTotal)}</b></div></div>
      <button class="rm" data-rm="${esc(l.key)}" aria-label="Remove ${esc(p.name)}">${I.x}</button></div>`;
  }
  function renderDrawer() {
    const its = C.items(), t = C.totals(), d = $('#drawer');
    const bests = D.products.filter(p => p.bestseller && p.category !== 'Bridal').slice(0, 3);
    d.innerHTML = `<div class="hd"><h3 class="serif" style="font-size:1.7rem">Your bag <span style="color:var(--muted);font-size:1.1rem">(${C.count()})</span></h3><button class="xbtn" data-close aria-label="Close bag">${I.x}</button></div>
    <div class="bd">${its.length ? shipBar(t) + `<div class="lines">${its.map(lineMini).join('')}</div>` :
      `<div class="empty"><div class="ghost"></div><h3>Your bag is empty</h3><p>Soft colours are waiting for you.</p><a class="btn sm" href="shop.html">Start shopping</a></div>
       <h4 class="eyebrow" style="margin:10px 0 14px">Bestsellers</h4><div class="lines">${bests.map(p => `<a class="line" href="product.html?id=${p.id}"><div class="th"><img src="${GT_IMG(p.thumb)}" alt="" loading="lazy"></div><div><div class="nm">${esc(p.name)}</div><div class="meta">${C.fmt(p.price)}</div></div></a>`).join('')}</div>`}</div>
    ${its.length ? `<div class="ft"><div class="row2"><span>Subtotal</span><b>${C.fmt(t.subtotal)}</b></div><p class="tax" style="font-size:.8rem;color:var(--muted)">${t.discount ? 'Coupon applied. ' : ''}Shipping and coupons are shown in your bag.</p><a class="btn alt" href="cart.html">View bag</a><button class="btn" id="dCheckout">Checkout · ${C.fmt(t.total)}</button></div>` : ''}`;
    const ck = $('#dCheckout', d); if (ck) ck.onclick = () => {
      if (C.items().some(l => !l.size)) { location.href = 'cart.html'; return; } checkoutDemo(); };
  }
  document.addEventListener('click', e => {
    const q = e.target.closest('[data-q]');
    if (q && q.closest('#drawer')) { const l = C.items().find(x => x.key === q.dataset.q); if (l) C.setQty(l.key, l.qty + +q.dataset.d); }
    const rm = e.target.closest('[data-rm]');
    if (rm && rm.closest('#drawer')) C.remove(rm.dataset.rm);
  });
  function openBag() { renderDrawer(); openDlg($('#drawer')); }
  $('#bagBtn').onclick = openBag;
  function badge() { const n = C.count(), b = $('#bagN'); b.textContent = n; b.hidden = !n; }
  C.onChange(() => { badge(); if ($('#drawer').open) renderDrawer(); });
  badge();

  /* ---------- product card ---------- */
  function card(p, i = 0) {
    const o = off(p), tag = p.isNew ? 'New' : p.bestseller ? 'Bestseller' : '';
    const wished = C.wishHas(p.id);
    return `<article class="card rv" style="--d:${(i % 4) * .08}s"><a class="im" href="product.html?id=${p.id}" aria-label="${esc(p.name)}"><img src="${GT_IMG(p.thumb)}" alt="${esc(p.name)}" width="400" height="520" loading="lazy">${tag ? `<span class="tagpill">${tag}</span>` : ''}</a>
    <button class="heart" data-wish="${p.id}" aria-pressed="${wished}" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>
    <div class="bd"><a class="nm" href="product.html?id=${p.id}">${esc(p.name)}</a><div class="pz">${priceHTML(p)}</div></div></article>`;
  }
  document.addEventListener('click', e => {
    const h = e.target.closest('[data-wish]'); if (!h) return;
    const on = C.wishToggle(h.dataset.wish);
    $$(`[data-wish="${h.dataset.wish}"]`).forEach(b => b.setAttribute('aria-pressed', on));
  });


  /* ---------- reels in arch frames ---------- */
  const reduceMo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const playing = [];
  function reelPlay(v) { const i = playing.indexOf(v); if (i < 0) playing.push(v); while (playing.length > 2) { const o = playing.shift(); o.pause(); } v.play().catch(() => {}); }
  function reelPause(v) { v.pause(); const i = playing.indexOf(v); if (i >= 0) playing.splice(i, 1); }
  const rio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { const v = en.target; if (en.isIntersecting) { if (!reduceMo && !v._manual) reelPlay(v); } else reelPause(v); }), { threshold: .55 }) : null;
  function reelHTML(v) {
    return `<div class="reel" data-reel><video muted playsinline loop preload="none" poster="${GT_IMG(v.poster)}" src="${GT_IMG(v.src)}" aria-label="${esc(v.title)}"></video><button class="rplay" type="button" aria-label="Play video: ${esc(v.title)}"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></button></div>`;
  }
  function reelInit(root = document) {
    $$('[data-reel]:not([data-ok])', root).forEach(w => {
      w.dataset.ok = 1; const v = $('video', w), b = $('.rplay', w);
      const sync = () => w.classList.toggle('on', !v.paused);
      v.addEventListener('play', sync); v.addEventListener('pause', sync);
      b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); v._manual = true; reelPlay(v); });
      v.addEventListener('click', e => { e.preventDefault(); v._manual = true; v.paused ? reelPlay(v) : reelPause(v); });
      if (rio) rio.observe(v);
    });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) [...playing].forEach(reelPause); });

  /* ---------- reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); (en.target._t || []).forEach(x => x.classList.add('in')); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 }) : null;
  function reveal(root = document) { $$('.rv:not(.in),.rva:not(.in)', root).forEach(el => {
    if (!io) return el.classList.add('in');
    if (el.classList.contains('rva')) { const w = el.parentElement; (w._t = w._t || []).push(el); io.observe(w); } else io.observe(el); }); }

  /* ---------- size guide + finder ---------- */
  function sizeGuide(p, onPick) {
    const sil = GTSize.silhouette(p), mine = GTSize.mySize();
    let unit = 'in', tab = 'body';
    const d = sheet('Size guide', '<div id="sgb"></div>');
    function draw() {
      const rows = GTSize.chart.sizes.filter(r => !p || p.sizes.includes(r.size));
      const f = v => unit === 'in' ? v : Math.round(v * 2.54);
      const cell = (r, k) => {
        const g = tab === 'body' ? r : GTSize.garment(r, sil); return f(g[k]);
      };
      $('#sgb', d).innerHTML = `<div class="row2" style="flex-wrap:wrap;margin-bottom:6px">
        <div class="seg" role="tablist"><button role="tab" aria-selected="${tab === 'body'}" data-t="body">Body</button><button role="tab" aria-selected="${tab === 'garment'}" data-t="garment">Garment</button></div>
        <div class="seg"><button aria-pressed="${unit === 'in'}" data-u="in">inches</button><button aria-pressed="${unit === 'cm'}" data-u="cm">cm</button></div></div>
      <p class="tax" style="font-size:.86rem;color:var(--muted)">${tab === 'body' ? 'Your body measurements.' : 'Finished garment measurements (body + ease for this style).'} Side seams carry 1.5" extra so our boutique can alter for free.</p>
      <table class="tbl"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr></thead><tbody>
      ${rows.map(r => `<tr class="${r.size === mine ? 'me' : ''}"><td>${r.size}${r.size === mine ? ' (you)' : ''}</td><td>${cell(r, 'bust')}</td><td>${cell(r, 'waist')}</td><td>${cell(r, 'hip')}</td><td>${cell(r, 'shoulder')}</td></tr>`).join('')}</tbody></table>
      <h4 class="eyebrow">How to measure</h4><ol class="measure">
      <li><span><b>Bust.</b> Around the fullest part, tape level under your arms.</span></li><li><span><b>Waist.</b> Around the narrowest point, one finger of room.</span></li><li><span><b>Hip.</b> Around the fullest part, about 8" below your waist.</span></li><li><span><b>Shoulder.</b> Edge to edge across your back.</span></li></ol>
      <button class="btn block" style="margin-top:20px" id="sgFind">Find my size</button>`;
      $$('[data-t]', d).forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
      $$('[data-u]', d).forEach(b => b.onclick = () => { unit = b.dataset.u; draw(); });
      $('#sgFind', d).onclick = () => { closeDlg(d); finder(p, onPick); };
    }
    draw();
  }

  function finder(p, onPick) {
    let mode = 'm', unit = 'in';
    const sil = p ? GTSize.silhouette(p) : 'straight';
    const bias = p ? GTSize.fitSummary(p).bias : 0;
    const d = sheet('Find my size', '<div id="fb"></div>');
    function draw(res) {
      $('#fb', d).innerHTML = `<p class="lede" style="margin-bottom:14px;font-size:.95rem">Two quick ways. We remember your size for every page.</p>
      <div class="seg" style="margin-bottom:16px"><button aria-pressed="${mode === 'm'}" data-m="m">My measurements</button><button aria-pressed="${mode === 'u'}" data-m="u">My usual size</button></div>
      <form id="ff" novalidate>
      ${mode === 'm' ? `<div class="seg" style="margin-bottom:14px"><button type="button" aria-pressed="${unit === 'in'}" data-u="in">inches</button><button type="button" aria-pressed="${unit === 'cm'}" data-u="cm">cm</button></div>
        <div class="three"><div class="field"><label for="fbu">Bust</label><input class="inp" id="fbu" inputmode="decimal" placeholder="${unit === 'in' ? '36' : '91'}"></div><div class="field"><label for="fwa">Waist</label><input class="inp" id="fwa" inputmode="decimal" placeholder="${unit === 'in' ? '30' : '76'}"></div><div class="field"><label for="fhi">Hip</label><input class="inp" id="fhi" inputmode="decimal" placeholder="${unit === 'in' ? '39' : '99'}"></div></div>`
      : `<div class="three"><div class="field"><label for="fus">Usual size</label><select class="sel" id="fus">${['XS', 'S', 'M', 'L', 'XL', '2XL'].map(s => `<option>${s}</option>`).join('')}</select></div><div class="field" style="grid-column:span 2"><label for="fbr">Brand you wear it in</label><select class="sel" id="fbr">${Object.keys(GTSize.chart.usualSizeMap).map(s => `<option>${s}</option>`).join('')}</select></div></div>`}
      <div class="field"><label>How do you like it to fit?</label><div class="radios" role="group">${[['snug', 'Snug'], ['regular', 'Regular'], ['relaxed', 'Relaxed']].map(([v, t]) => `<button type="button" class="chip" data-fp="${v}" aria-pressed="${v === (d._fp || 'regular')}">${t}</button>`).join('')}</div></div>
      <button class="btn block" type="submit">Show my size</button></form>
      <div id="fr" aria-live="polite">${res || ''}</div>`;
      $$('[data-m]', d).forEach(b => b.onclick = () => { mode = b.dataset.m; draw(); });
      $$('[data-u]', d).forEach(b => b.onclick = () => { unit = b.dataset.u; draw(); });
      $$('[data-fp]', d).forEach(b => b.onclick = () => { d._fp = b.dataset.fp; $$('[data-fp]', d).forEach(x => x.setAttribute('aria-pressed', x === b)); });
      $('#ff', d).onsubmit = e => {
        e.preventDefault();
        const n = id => { const v = parseFloat($('#' + id, d)?.value); return isFinite(v) && v > 0 ? (unit === 'cm' ? v / 2.54 : v) : 0; };
        const arg = { silhouette: sil, fitPref: d._fp || 'regular', reviewBias: bias };
        if (mode === 'm') { Object.assign(arg, { bust: n('fbu'), waist: n('fwa'), hip: n('fhi') }); if (!arg.bust && !arg.waist && !arg.hip) return draw('<p class="msg err">Add at least one measurement.</p>'); }
        else Object.assign(arg, { usualSize: $('#fus', d).value, usualBrand: $('#fbr', d).value });
        const r = GTSize.find(arg);
        if (!r) return draw('<p class="msg err">Add a measurement or pick your usual size.</p>');
        if (!r.size) return draw(`<div class="res"><p>${esc(r.note)}</p><a class="btn wa sm" style="margin-top:12px" href="${wa('Hi! I need a made-to-measure size above 5XL.')}" target="_blank" rel="noopener">WhatsApp us</a></div>`);
        const avail = !p || p.sizes.includes(r.size);
        draw(`<div class="res"><small class="eyebrow">We suggest</small><b>${r.size}</b><p style="margin:8px 0 14px;color:var(--muted)">${esc(r.note)}</p>${avail ? `<button class="btn sm" id="usesz">Use ${r.size}</button>` : `<p class="msg err">${r.size} is not made in this style. Try the size chart.</p>`}</div>`);
        const u = $('#usesz', d); if (u) u.onclick = () => { GTSize.setMySize(r.size); if (onPick) onPick(r.size); closeDlg(d); };
      };
    }
    draw();
  }

  window.SA = { reelHTML, reelInit, reelPlay, reelPause, $, $$, esc, off, byId, sortSizes, wa, priceHTML, I, card, reveal, openDlg, closeDlg, sheet, openBag, checkoutDemo, shipBar, sizeGuide, finder, render: () => {} };
  reveal();
})();
