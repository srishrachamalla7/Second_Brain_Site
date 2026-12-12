/* Heritage Handloom: shared UI (header, footer, drawer, modal, cards, helpers) */
(function () {
  const D = GT_DATA, B = D.brand, C = GTCart;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = p => GT_IMG(p);
  const off = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const SIZE_ORDER = GTSize.chart.sizes.map(s => s.size);
  const sortSizes = a => [...a].sort((x, y) => SIZE_ORDER.indexOf(x) - SIZE_ORDER.indexOf(y));
  const WA = (msg) => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;

  const I = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-9.500-10.200C1.500 7.400 3.800 4.500 6.800 4.500c2 0 3.600 1 5.200 3 1.600-2 3.200-3 5.200-3 3 0 5.300 2.900 4.300 6.300C20 15.800 12 21 12 21z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2zm5.800 14.200c-.2.700-1.400 1.300-1.900 1.400-.5.100-1.100.1-1.800-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5.100-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.8 2c.1.200.1.400 0 .5l-.4.600-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1.100c.2-.3.400-.2.700-.1l1.900.9c.3.100.5.200.5.300.1.200.1.800-.1 1.400z"/></svg>',
    diamond: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0l7 8-7 8-7-8z"/></svg>',
    truck: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 9h16v13H3zM19 13h5l4 4v5h-9zM9 24a2.500 2.500 0 1 0 0-.1zM23 24a2.500 2.500 0 1 0 0-.1z"/></svg>',
    swap: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h20l-5-5M27 20H7l5 5"/></svg>',
    cod: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="8" width="26" height="16" rx="2"/><circle cx="16" cy="16" r="4"/><path d="M7 12v.1M25 20v.1"/></svg>',
    lock: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="6" y="14" width="20" height="14" rx="2"/><path d="M10 14v-4a6 6 0 0 1 12 0v4"/></svg>',
    needle: '<svg viewBox="0 0 34 22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 20L30 3"/><ellipse cx="29" cy="4" rx="1.8" ry="3.200" transform="rotate(58 29 4)"/></svg>',
    cut: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 28l20-20M28 28L8 8M6 6l3 3"/><circle cx="8" cy="26" r="2.500"/><circle cx="24" cy="26" r="2.500"/></svg>'
  };

  const FAB = {
    'Chanderi silk': { n: 'Light, lustrous, gold-edged', s: 'repeating-linear-gradient(90deg,#e7cf8f 0 2px,#f3e3b4 2px 7px,#d9a441 7px 8px,#f3e3b4 8px 13px)', story: 'A sheer, featherlight weave first made in Chanderi, Madhya Pradesh, where silk and cotton are woven together for a soft glow. Cool to wear and made for festive evenings.', feel: 'Light, glossy, airy' },
    'Pure cotton': { n: 'Breathable for Telangana summers', s: 'repeating-linear-gradient(0deg,rgba(47,62,92,.35) 0 1px,transparent 1px 5px),repeating-linear-gradient(90deg,rgba(47,62,92,.35) 0 1px,transparent 1px 5px),#e4dcc8', story: 'Cotton is the everyday soul of Indian clothing: breathable, kind to skin and softer with every wash. Ours is chosen for a clean drape and colours that hold.', feel: 'Breathable, soft, matte' },
    'Cotton silk': { n: 'Cotton ease, silk glow', s: 'repeating-linear-gradient(135deg,#9e3b2f 0 3px,#b4584a 3px 6px,#d9a441 6px 7px)', story: 'A blend that keeps the comfort of cotton and borrows the soft sheen of silk. It holds block prints and zari work beautifully and stays easy to wear all day.', feel: 'Soft sheen, crisp drape' },
    'Muslin': { n: 'Feather-light and soft', s: 'repeating-linear-gradient(0deg,rgba(130,135,102,.35) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(130,135,102,.35) 0 1px,transparent 1px 3px),#efe7d3', story: 'Muslin is one of the oldest fabrics of the subcontinent: a fine, open weave that floats away from the body. It is a favourite for dupattas and warm afternoons.', feel: 'Airy, fine, floaty' },
    'Georgette': { n: 'Fluid drape, crinkled hand', s: 'radial-gradient(circle at 20% 30%,#c98a7b 0 8px,transparent 9px),radial-gradient(circle at 70% 60%,#b4584a 0 10px,transparent 11px),radial-gradient(circle at 40% 85%,#d9a441 0 7px,transparent 8px),#d8a99a', story: 'A lightly crinkled sheer fabric that moves beautifully. It is made for anarkalis and flowing dupattas, and it photographs well at a sangeet or a family function.', feel: 'Flowy, light, textured' },
    'Rayon': { n: 'Cool, smooth, easy care', s: 'repeating-linear-gradient(90deg,#828766 0 2px,#98a07c 2px 5px,#6f7456 5px 6px,#98a07c 6px 11px)', story: 'A smooth, cool fabric made from plant fibres. It drapes softly, takes colour and print richly, and is simple to look after, which makes it a boutique staple for daily wear.', feel: 'Smooth, cool, drapey' },
    'Modal satin': { n: 'A soft sheen that skims', s: 'linear-gradient(115deg,#2f3e5c 0%,#4a5c82 30%,#2f3e5c 45%,#6c7ea6 58%,#2f3e5c 80%)', story: 'Modal is a silky, breathable fibre; woven in satin it gives a gentle glow without the weight. It is a good choice when you want to look polished and still feel comfortable.', feel: 'Silky, fluid, gentle sheen' },
    'Raw silk with net dupatta': { n: 'Structured, rich, ceremonial', s: 'repeating-linear-gradient(90deg,#9e3b2f 0 3px,#7d2c23 3px 4px,#b4584a 4px 9px,#d9a441 9px 10px)', story: 'Raw silk has a gentle texture and the body to carry heavy embroidery. Paired with a fine net dupatta, it is our choice for wedding days and receptions.', feel: 'Rich, structured, textured' }
  };
  const fabInfo = f => FAB[f] || { n: 'Chosen for drape and comfort', s: 'repeating-linear-gradient(45deg,#dccfb5 0 3px,#eadfcb 3px 6px)', story: 'Chosen for how it drapes, feels and ages with wear.', feel: 'Comfortable, easy' };

  // ---- cards
  function priceHTML(p) {
    const o = off(p);
    return `<span>${C.fmt(p.price)}</span>${o ? `<s>${C.fmt(p.mrp)}</s><span class="off">${o}% off</span>` : ''}`;
  }
  function card(p, extra) {
    const flag = p.isNew ? 'New' : (p.bestseller ? 'Bestseller' : '');
    const on = C.wishHas(p.id);
    return `<article class="card"><a class="card-img" href="product.html?id=${esc(p.id)}" aria-label="${esc(p.name)}">
      <img src="${img(p.thumb)}" alt="${esc(p.name)}" width="480" height="600" loading="lazy" decoding="async">${flag ? `<span class="flag">${flag}</span>` : ''}</a>
      <span class="tag">${esc(p.fabric.replace(' with net dupatta', ''))}</span>
      <button class="heart" data-wish="${esc(p.id)}" aria-pressed="${on}" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>
      <div class="card-b"><h3><a href="product.html?id=${esc(p.id)}">${esc(p.name)}</a></h3>
      <p class="work">${esc(p.work || p.category)}</p><p class="price">${priceHTML(p)}</p></div></article>`;
  }
  const byId = id => C.byId(id);

  // ---- layout
  function header() {
    $('#hdr').innerHTML = `<div class="announce">Free shipping above <b>${C.fmt(D.settings.freeShipAt)}</b> &nbsp;·&nbsp; 7-day easy exchange &nbsp;·&nbsp; COD available</div>
    <header class="hdr"><div class="wrap hdr-in">
      <div><button class="ibtn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${I.menu}</button>
      <a class="logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><img src="${img(B.logo)}" alt="GoodThreads monogram" width="80" height="40"><span>GoodThreads<em>by Bansal's</em></span></a></div>
      <nav class="nav" aria-label="Main">${navLinks()}</nav>
      <div class="hdr-r"><a class="ibtn" href="shop.html?wish=1" aria-label="Wishlist">${I.heart.replace('<svg', '<svg fill="none" stroke="currentColor" stroke-width="1.7"')}<span class="badge" id="wishN" data-n="0"></span></a>
      <button class="ibtn" id="bagBtn" aria-label="Open shopping bag">${I.bag}<span class="badge" id="bagN" data-n="0"></span></button></div>
    </div><div class="thread" id="thread"></div></header>
    <div class="menu" id="menu" aria-hidden="true"><div class="menu-top"><a class="logo" href="index.html"><img src="${img(B.logo)}" alt="GoodThreads" width="80" height="40"></a><button class="ibtn" id="menuX" aria-label="Close menu">${I.x}</button></div>
      <nav aria-label="Menu">${navLinks(true)}</nav><p class="tel-line tel">మంచి దారాలు</p></div>
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" aria-label="Shopping bag" aria-hidden="true"><div class="dr-h"><h2>Your bag</h2><button class="ibtn" id="drX" aria-label="Close bag">${I.x}</button></div><div class="dr-b" id="drB"></div><div class="dr-f" id="drF"></div></aside>
    <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mT"><div class="bp"></div><button class="ibtn x" id="mX" aria-label="Close">${I.x}</button><div class="modal-b" id="mB"></div></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }
  function navLinks(m) {
    const L = [['shop.html', 'Shop all', 'every piece'], ['shop.html#fabrics', 'By fabric', 'chanderi, cotton, muslin'], ['shop.html?occ=Festive', 'Festive', 'Diwali, Eid, pujas'], ['shop.html?cat=Plus%20Size', 'Plus size', 'S to 5XL'], ['shop.html?cat=Bridal', 'Bridal', 'book a fitting'], ['index.html#studio', 'Our story', 'Hanamkonda']];
    const here = location.pathname.split('/').pop() + location.search;
    return L.map(([h, t, s]) => `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${t}${m ? `<small>${s}</small>` : ''}</a>`).join('');
  }
  function footer() {
    $('#ftr').innerHTML = `<div class="bp l" style="background-color:var(--indigo-d)"></div><footer class="ftr"><div class="wrap"><div class="ftr-in">
      <div class="brand"><img src="${img(B.logo)}" alt="GoodThreads by Bansal's" width="112" height="56"><p>Handpicked Indian wear, finished by hand in our Hanamkonda studio. Sizes S to 5XL.</p><p class="tel">మంచి దారాలు</p></div>
      <div><h4>Shop</h4><ul><li><a href="shop.html">All pieces</a></li><li><a href="shop.html#fabrics">By fabric</a></li><li><a href="shop.html?cat=Plus%20Size">Plus size</a></li><li><a href="shop.html?cat=Bridal">Bridal</a></li></ul></div>
      <div><h4>Help</h4><ul><li><a href="cart.html">Your bag</a></li><li><a href="${WA('Hi GoodThreads, I need help with an order.')}">WhatsApp help</a></li><li><a href="index.html#studio">Visit the boutique</a></li><li><span>7-day easy exchange</span></li></ul></div>
      <div><h4>Find us</h4><p>${esc(B.address)}</p><p>${esc(B.hours)}</p><p><a href="${WA('Hi GoodThreads!')}">WhatsApp +91 90305 03062</a><br><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a></p></div>
    </div><div class="ftr-note"><span>© GoodThreads by Bansal's, Hanamkonda</span><span>Design concept for GoodThreads · sample reviews</span></div></div></footer>
    <a class="wa" href="${WA("Hi GoodThreads! I'd like help choosing something.")}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${I.wa}</a>`;
  }

  // ---- overlays
  let lastFocus;
  function scrim(on) { $('#scrim').classList.toggle('open', on); document.body.style.overflow = on ? 'hidden' : ''; }
  function openEl(el, focusSel) { lastFocus = document.activeElement; el.classList.add('open'); el.setAttribute('aria-hidden', 'false'); scrim(true); setTimeout(() => { const f = $(focusSel || 'button', el); f && f.focus(); }, 60); }
  function closeAll() {
    ['#drawer', '#modal', '#menu'].forEach(s => { const e = $(s); e.classList.remove('open'); e.setAttribute('aria-hidden', 'true'); });
    $('#menuBtn').setAttribute('aria-expanded', 'false'); scrim(false); lastFocus && lastFocus.focus && lastFocus.focus();
  }
  function modal(html) { $('#mB').innerHTML = html; openEl($('#modal'), '#mX'); }
  let tt; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 2600); }

  function drawer() {
    const its = C.items(), t = C.totals();
    $('#drB').innerHTML = its.length ? `<p class="note" style="margin:0 0 6px">${t.toFreeShip > 0 ? `Add <b>${C.fmt(t.toFreeShip)}</b> more for free shipping` : '<b class="ok" style="color:var(--olive-d)">You have free shipping</b>'}</p>` +
      its.map(l => `<div class="mini"><img src="${img(l.product.thumb)}" alt="" width="72" height="90"><div><h3>${esc(l.product.name)}</h3><small>${l.size ? 'Size ' + esc(l.size) + ' · ' : ''}Qty ${l.qty}</small><b>${C.fmt(l.lineTotal)}</b><br><button class="rm" data-rm="${esc(l.key)}">Remove</button></div></div>`).join('')
      : `<div class="empty"><p>Your bag is empty.</p><a class="btn" href="shop.html">Browse the collection</a></div>`;
    $('#drF').innerHTML = its.length ? `<div class="row"><span>Subtotal</span><span>${C.fmt(t.subtotal)}</span></div><a class="btn madder" href="cart.html">View bag &amp; checkout</a><button class="btn ghost" id="drKeep">Keep browsing</button>` : '';
  }
  function checkoutModal() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return; 
    const t = C.totals();
    modal(`<h2 id="mT">Demo checkout</h2><p>This is a design concept, so no payment is taken. In the live store, checkout continues to Shopify with UPI, cards, net banking and cash on delivery.</p><p style="margin-top:10px"><b>Order total ${C.fmt(t.total)}</b></p><p class="note">Free alterations at our Hanamkonda boutique on every piece.</p><button class="btn" style="margin-top:16px;width:100%" id="mOk">Got it</button>`);
  }

  // ---- global events
  function bind() {
    document.addEventListener('click', e => {
      const t = e.target;
      const w = t.closest('[data-wish]');
      if (w) { const on = C.wishToggle(w.dataset.wish); $$(`[data-wish="${w.dataset.wish}"]`).forEach(b => b.setAttribute('aria-pressed', on)); toast(on ? 'Saved to your wishlist' : 'Removed from wishlist'); return; }
      if (t.closest('#menuBtn')) { $('#menuBtn').setAttribute('aria-expanded', 'true'); openEl($('#menu'), '#menuX'); return; }
      if (t.closest('#menuX') || t.closest('#drX') || t.closest('#mX') || t.closest('#drKeep') || t.closest('#mOk') || t.id === 'scrim') { closeAll(); return; }
      if (t.closest('#menu nav a')) { closeAll(); return; }
      if (t.closest('#bagBtn')) { openDrawer(); return; }
      const rm = t.closest('[data-rm]'); if (rm) { C.remove(rm.dataset.rm); return; }
      if (t.closest('[data-checkout]')) { checkoutModal(); }
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); const lb = $('#lb'); lb && lb.classList.remove('open'); } });
    const upd = () => {
      const n = C.count(), wn = C.wishItems().length;
      const b = $('#bagN'); b.textContent = n || ''; b.dataset.n = n; b.parentElement.setAttribute('aria-label', `Open shopping bag, ${n} items`);
      const w = $('#wishN'); w.textContent = wn || ''; w.dataset.n = wn;
      drawer();
    };
    C.onChange(upd); upd();
    const th = $('#thread');
    const sc = () => { const h = document.documentElement.scrollHeight - innerHeight; th.style.width = (h > 0 ? scrollY / h * 100 : 0) + '%'; };
    addEventListener('scroll', sc, { passive: true }); sc();
    if ('IntersectionObserver' in window) {
      window.GT_REVEAL = () => { const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('seen'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv-in:not(.seen)').forEach(el => io.observe(el)); };
    } else window.GT_REVEAL = () => $$('.rv-in').forEach(e => e.classList.add('seen'));
  }
  function openDrawer() { drawer(); openEl($('#drawer'), '#drX'); }

  header(); footer(); bind();
  window.HG = { $, $$, esc, img, off, card, priceHTML, sortSizes, SIZE_ORDER, WA, I, FAB, fabInfo, modal, closeAll, toast, openDrawer, checkoutModal, byId, drawer };
})();
