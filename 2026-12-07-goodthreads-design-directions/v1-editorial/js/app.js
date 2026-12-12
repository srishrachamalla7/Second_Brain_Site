/* v1 Editorial: shared UI (header, footer, drawer, cards, helpers) */
(function () {
  const D = window.GT_DATA, C = window.GTCart, B = D.brand;
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = n => String(n).padStart(2, '0');
  const img = p => window.GT_IMG(p);
  const byId = id => D.products.find(p => p.id === id);
  const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  const sortSizes = a => a.slice().sort((x, y) => SIZE_ORDER.indexOf(x) - SIZE_ORDER.indexOf(y));
  const WA = msg => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;

  const I = {
    bag: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    menu: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></svg>',
    x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm5.8 14.2c-.2.7-1.4 1.300-2 1.400-.5.100-1.200.100-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5.100-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.8 2c.1.200.1.400 0 .5l-.4.600-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.200 1.400 2.500 1.500.3.200.5.100.7-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.300.1.100.1.700-.1 1.300Z"/></svg>',
    ig: '<svg class="ico" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>',
    arrow: '<svg class="ico" style="width:18px;height:18px" viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    truck: '<svg class="ico" viewBox="0 0 24 24"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    swap: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9h14l-3-3M20 15H6l3 3"/></svg>',
    cod: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/></svg>',
    lock: '<svg class="ico" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    needle: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 20 19 6M15 4l5 5M6 19c-1-3 1-5 3-5"/></svg>'
  };

  const price = p => {
    const off = p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
    return `<span class="price"><span>${C.fmt(p.price)}</span>${off ? `<s>${C.fmt(p.mrp)}</s><span class="off">${off}% off</span>` : ''}</span>`;
  };
  const offPct = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;

  function card(p, i) {
    const wish = C.wishHas(p.id);
    const badge = p.isNew ? 'New' : p.bestseller ? 'Bestseller' : '';
    return `<article class="card"><a class="card-img" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="${esc(p.name)}">
      <img src="${img(p.thumb)}" width="480" height="600" loading="lazy" alt="${esc(p.name)}, ${esc(p.color)} ${esc(p.category.toLowerCase())}">${badge ? `<span class="badge">${badge}</span>` : ''}</a>
      <button class="heart" data-wish="${p.id}" aria-pressed="${wish}" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>
      <div class="card-cap"><span class="no">No. ${pad((i || 0) + 1)} · ${esc(p.category)}</span>
      <h3><a href="product.html?id=${encodeURIComponent(p.id)}">${esc(p.name)}</a></h3>${price(p)}</div></article>`;
  }

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.append(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ---------- dialogs ---------- */
  function dlg(cls, html) {
    const d = document.createElement('dialog'); d.className = cls; d.innerHTML = html; document.body.append(d);
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.addEventListener('click', e => { if (e.target.closest('[data-close]')) d.close(); });
    return d;
  }
  const closeBtn = '<button class="ib x" data-close aria-label="Close">' + I.x + '</button>';

  /* ---------- ship bar ---------- */
  function shipBar(t) {
    if (!C.items().length) return '';
    const done = t.toFreeShip <= 0;
    return `<div class="ship${done ? ' done' : ''}"><p>${done ? 'You have unlocked <b>free shipping</b>.' : `Add <b>${C.fmt(t.toFreeShip)}</b> more for free shipping`}</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t.freeShipProgress * 100)}"><i style="width:${Math.round(t.freeShipProgress * 100)}%"></i></div></div>`;
  }

  /* ---------- header / footer ---------- */
  const page = document.body.dataset.page;
  function mountChrome() {
    const nav = [['shop.html', 'Shop'], ['shop.html?category=Anarkali%20Sets', 'Anarkali'], ['shop.html?category=Plus%20Size', 'Plus size'], ['shop.html?category=Bridal', 'Bridal']];
    const hdr = document.createElement('div');
    hdr.innerHTML = `<a class="skip" href="#main">Skip to content</a>
    <div class="ann"><span>Free shipping above ${C.fmt(D.settings.freeShipAt)}</span><span class="a2">7-day easy exchange</span><span class="a3">Cash on delivery across India</span></div>
    <header class="hd"><div class="hd-in">
      <div class="hd-l"><button class="ib hd-menu" aria-label="Open menu" data-menu>${I.menu}</button>
      <nav class="hd-nav" aria-label="Primary">${nav.map(n => `<a href="${n[0]}"${(page === 'shop' && n[0] === 'shop.html' && !location.search) ? ' aria-current="page"' : ''}>${n[1]}</a>`).join('')}</nav></div>
      <a class="hd-logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><img src="${img(B.logo)}" alt="" width="68" height="34"><b>GoodThreads</b></a>
      <div class="hd-r"><a class="ib" href="shop.html?wish=1" aria-label="Wishlist">${I.heart}</a><button class="ib" data-bag aria-label="Open bag">${I.bag}<span class="n" data-count></span></button></div>
    </div></header>`;
    const ref = document.body.firstChild; while (hdr.firstChild) document.body.insertBefore(hdr.firstChild, ref);
    const main = $('main'); if (main) main.id = 'main';

    const cats = D.categories.map(c => `<li><a href="shop.html?category=${encodeURIComponent(c)}">${c}</a></li>`).join('');
    const occ = D.occasions.map(c => `<li><a href="shop.html?occasion=${encodeURIComponent(c)}">${c}</a></li>`).join('');
    const ft = document.createElement('footer'); ft.className = 'ft';
    ft.innerHTML = `<div class="wrap"><div class="ft-top"><div class="ft-brand"><img src="${img(B.logo)}" alt="GT monogram" width="130" height="64"><h3 class="it">GoodThreads<br>by Bansal's</h3><p>${B.tagline}. Ready-to-wear Indian wear, from S to 5XL, finished in Hanamkonda.</p></div>
      <div class="ft-cols"><div><h4>Shop</h4><ul>${cats}</ul></div><div><h4>Occasions</h4><ul>${occ}</ul></div>
      <div><h4>Visit &amp; write</h4><address>${B.address}<br>${B.hours}</address><ul><li><a href="https://wa.me/${B.whatsapp}">WhatsApp +91 90305 03062</a></li><li><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a></li><li><a href="mailto:${B.email}">${B.email}</a></li></ul></div></div></div>
      <div class="ft-bot"><span>© GoodThreads by Bansal's · Hanamkonda, Telangana</span><span>Design concept for GoodThreads · sample reviews</span></div></div>`;
    document.body.append(ft);

    const wa = document.createElement('a'); wa.className = 'wa'; wa.href = WA("Hi GoodThreads! I'd like help choosing an outfit."); wa.target = '_blank'; wa.rel = 'noopener'; wa.setAttribute('aria-label', 'Chat with us on WhatsApp'); wa.innerHTML = I.wa; document.body.append(wa);

    // menu
    const menu = dlg('menu-dlg', `<div class="menu-in"><div class="menu-top"><a class="hd-logo" href="index.html"><img src="${img(B.logo)}" alt="GoodThreads home" width="68" height="34"></a>${closeBtn}</div>
      <nav aria-label="Menu"><a href="shop.html">The collection <small>ALL</small></a>${D.categories.map((c, i) => `<a href="shop.html?category=${encodeURIComponent(c)}"${c === 'Bridal' ? ' class="it"' : ''}>${c}<small>${pad(i + 1)}</small></a>`).join('')}<a href="shop.html?wish=1" class="it">Saved looks</a></nav>
      <div class="menu-foot"><a href="https://wa.me/${B.whatsapp}">WhatsApp +91 90305 03062</a><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a><span>${B.hours} · ${B.city}</span></div></div>`);
    $('[data-menu]').onclick = () => menu.showModal();
    menu.addEventListener('click', e => { if (e.target.closest('a')) menu.close(); });

    // drawer
    const dr = dlg('drawer', `<div class="dr-h"><h2>Your bag</h2>${closeBtn}</div><div class="dr-b" id="dr-body"></div><div class="dr-f" id="dr-foot"></div>`);
    dr.setAttribute('aria-label', 'Shopping bag');
    function drawRender() {
      const its = C.items(), t = C.totals();
      $('#dr-body', dr).innerHTML = its.length ? shipBar(t) + its.map(l => `<div class="dr-line"><a href="product.html?id=${l.id}"><img src="${img(l.product.thumb)}" alt="" width="72" height="90"></a><div><h3>${esc(l.product.name)}</h3><p class="sub">${l.size ? 'Size ' + l.size + ' · ' : ''}${C.fmt(l.product.price)}</p><div class="row"><div class="qty"><button data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity">−</button><output>${l.qty}</output><button data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity">+</button></div><button class="tlink" data-rm="${esc(l.key)}">Remove</button></div></div></div>`).join('')
        : `<div class="empty"><h3 class="it">An empty page.</h3><p>Nothing in your bag yet. The new issue is waiting.</p><p style="margin-top:18px"><a class="btn" href="shop.html">Browse the collection</a></p></div>`;
      $('#dr-foot', dr).innerHTML = its.length ? `<div class="sum-row"><span>Subtotal</span><b>${C.fmt(t.subtotal)}</b></div><p style="font-size:12px;color:var(--mute)">Shipping and coupons are shown in your bag. No surprises at checkout.</p><a class="btn" href="cart.html">View bag &amp; checkout</a>` : '';
    }
    dr.addEventListener('click', e => {
      const q = e.target.closest('[data-q]'), r = e.target.closest('[data-rm]');
      if (q) { const l = C.items().find(x => x.key === q.dataset.q); if (l) C.setQty(l.key, l.qty + +q.dataset.d); }
      if (r) C.remove(r.dataset.rm);
    });
    GT.openBag = () => { drawRender(); if (!dr.open) dr.showModal(); };
    $$('[data-bag]').forEach(b => b.onclick = () => GT.openBag());

    C.onChange(s => {
      $$('[data-count]').forEach(n => { n.textContent = s.count || ''; n.dataset.n = s.count; });
      if (dr.open) drawRender();
    });
    const n = C.count(); $$('[data-count]').forEach(x => { x.textContent = n || ''; x.dataset.n = n; });
  }

  /* wishlist hearts (delegated) */
  document.addEventListener('click', e => {
    const h = e.target.closest('[data-wish]'); if (!h) return;
    e.preventDefault();
    const on = C.wishToggle(h.dataset.wish);
    $$(`[data-wish="${h.dataset.wish}"]`).forEach(x => x.setAttribute('aria-pressed', on));
    toast(on ? 'Saved to your wishlist' : 'Removed from wishlist');
  });

  /* reveal on scroll */
  function reveal() {
    const els = $$('[data-r]:not(.in)');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -6% 0px', threshold: .05 });
    els.forEach(e => io.observe(e));
  }


  /* ---------- her own reels: muted, in-view autoplay, max 2 at once, reduced-motion safe ---------- */
  const reelPlaying = [];
  const reelIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    const v = en.target; if (v._manual) return;
    if (en.isIntersecting && !reduce) playReel(v); else pauseReel(v);
  }), { threshold: .6 }) : null;
  function playReel(v) {
    if (!reelPlaying.includes(v)) reelPlaying.push(v);
    while (reelPlaying.length > 2) { const o = reelPlaying.shift(); o.pause(); o.closest('.reel').classList.remove('on'); }
    const pr = v.play(); if (pr && pr.catch) pr.catch(() => {});
    v.closest('.reel').classList.add('on');
  }
  function pauseReel(v) { const i = reelPlaying.indexOf(v); if (i > -1) reelPlaying.splice(i, 1); v.pause(); v.closest('.reel').classList.remove('on'); }
  function reelHTML(v, tag) {
    const prod = v.productId ? byId(v.productId) : null;
    return `<figure class="reel${tag ? ' ' + tag : ''}"><div class="reel-m"><video muted playsinline loop preload="none" poster="${img(v.poster)}" src="${img(v.src)}" aria-label="${esc(v.title)}"></video><button type="button" class="reel-b" aria-label="Play or pause: ${esc(v.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="pl" d="M8 5v14l11-7z"/><path class="ps" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/></svg></button></div>
      <figcaption><span class="kicker">${prod ? 'Shop this look' : 'Behind the shoot'}</span><b>${esc(v.title)}</b>${prod ? `<a class="lnk" href="product.html?id=${prod.id}">${esc(prod.name)} · ${C.fmt(prod.price)}</a>` : `<a class="lnk" href="shop.html">Shop the issue</a>`}</figcaption></figure>`;
  }
  function initReels(root) {
    $$('.reel video', root || document).forEach(v => {
      if (v._init) return; v._init = true;
      const b = v.parentNode.querySelector('.reel-b');
      b.onclick = () => { v._manual = true; if (v.paused) playReel(v); else pauseReel(v); };
      if (reelIO) reelIO.observe(v);
    });
  }

  const GT = window.GT = { reelHTML, initReels, $, $$, esc, pad, img, byId, sortSizes, SIZE_ORDER, WA, I, price, offPct, card, toast, dlg, closeBtn, shipBar, reveal, reduce };
  mountChrome();
  if (page === 'product' || page === 'cart') document.body.classList.add('has-sticky');
  if (document.readyState !== 'loading') reveal(); else document.addEventListener('DOMContentLoaded', reveal);
})();
