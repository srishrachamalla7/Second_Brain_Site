/* GoodThreads · Vivaah: shared UI (header, footer, mini-cart drawer, sheets, cards, booking). */
(function () {
  document.documentElement.classList.add('js');
  const D = window.GT_DATA, C = window.GTCart, Z = window.GTSize;
  const B = D.brand, S = D.settings;
  const IMG = p => window.GT_IMG(p);
  const fmt = C.fmt;
  const NS = window.GT_NS + ':';
  const ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M3 7h18M3 12h12M3 17h18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 5l14 14M19 5L5 19"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 20s-7.5-4.6-9.2-9.3C1.7 7.6 3.8 4.5 7 4.5c2 0 3.3 1.1 5 3 1.7-1.9 3-3 5-3 3.2 0 5.3 3.1 4.2 6.2C19.5 15.4 12 20 12 20z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-.7-.3-1.4-.7-2-1.2-.5-.5-1-1.1-1.3-1.7-.1-.2 0-.4.1-.5l.4-.5.2-.4v-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.6.6-.9 1.4-.9 2.2.1.9.4 1.8 1 2.6 1.1 1.6 2.5 2.9 4.2 3.7.5.2 1 .4 1.4.5.6.2 1.1.1 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="5" y="10" width="14" height="10" rx="1"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/></svg>',
    needle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 4L7 17M17 4.5c1.5-.9 3.3.9 2.5 2.5M7 17l-3 3M9.5 14.5c-3 1-5.5-1-4-4s6-2 8 1"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3 16L16 3l5 5L8 21z"/><path d="M7 12l2 2M10 9l2 2M13 6l2 2"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 2v20M2 12h20M5 5l14 14M19 5L5 19"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="2" y="6" width="14" height="12"/><path d="M16 10l6-3v10l-6-3"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M4 12h16M14 6l6 6-6 6"/></svg>'
  };

  const sortSizes = arr => arr.slice().sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  const off = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const stars = r => { const f = Math.round(r); return '★★★★★'.slice(0, f) + '☆☆☆☆☆'.slice(0, 5 - f); };
  const priceHTML = p => `<b>${fmt(p.price)}</b>${p.mrp && p.mrp > p.price ? `<s aria-label="MRP">${fmt(p.mrp)}</s><span class="off">${off(p)}% off</span>` : ''}`;
  const waLink = msg => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
  const pin = { get: () => localStorage.getItem(NS + 'pin') || '', set: v => localStorage.setItem(NS + 'pin', v) };

  function card(p, opts = {}) {
    const alt = p.images[1] ? `<img class="alt" src="${IMG(p.images[1])}" alt="" loading="lazy" width="480" height="600">` : '';
    const tag = p.category === 'Bridal' ? '<span class="tag bridal">Bridal salon</span>' : p.isNew ? '<span class="tag">New</span>' : p.bestseller ? '<span class="tag">Most loved</span>' : '';
    const w = C.wishHas(p.id);
    return `<article class="card" ${opts.reveal ? 'data-reveal' : ''}>
      <a class="card-media" href="product.html?id=${p.id}" tabindex="-1" aria-hidden="true">
        ${tag}<img src="${IMG(p.thumb || p.images[0])}" alt="" loading="lazy" width="480" height="600">${alt}
      </a>
      <button class="heart" data-wish="${p.id}" aria-pressed="${w}" aria-label="${w ? 'Remove from' : 'Add to'} wishlist: ${esc(p.name)}">${I.heart}</button>
      <div class="card-body">
        <p class="card-cat">${esc(p.category)}</p>
        <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
        <div class="price">${priceHTML(p)}</div>
        <div class="card-meta"><span class="st" aria-hidden="true">★</span> ${p.rating} <span>(${p.reviewCount})</span></div>
      </div></article>`;
  }

  // ---- header / footer ----
  const page = document.body.dataset.page;
  function header() {
    const el = $('#site-header'); if (!el) return;
    const cur = n => page === n ? ' aria-current="page"' : '';
    el.innerHTML = `
      <div class="annc">Free delivery over <b>${fmt(S.freeShipAt)}</b> · COD available · ${S.returnDays}-day easy exchange</div>
      <header class="hdr" id="hdr"><div class="hdr-in">
        <div class="hdr-l">
          <button class="ico menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${I.menu}</button>
          <nav class="nav-d" aria-label="Main">
            <a href="shop.html?cat=Bridal">Bridal</a>
            <a href="shop.html"${cur('shop')}>Collection</a>
            <a href="index.html#occasions">Occasions</a>
          </nav>
        </div>
        <a class="logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><span class="logo-mark"></span></a>
        <div class="hdr-r">
          <nav class="nav-d" aria-label="Secondary"><a href="shop.html?cat=Plus%20Size">Plus size</a><a href="index.html#story">Our story</a></nav>
          <a class="ico" href="shop.html?wish=1" aria-label="Wishlist">${I.heart}</a>
          <button class="ico" id="bagBtn" aria-label="Open bag">${I.bag}<span class="badge-count" id="bagCount">0</span></button>
        </div>
      </div></header>
      <div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu">
        <div class="menu-top"><span class="logo-mark"></span><button class="ico" id="menuClose" aria-label="Close menu">${I.close}</button></div>
        <nav aria-label="Menu">
          <a href="shop.html?cat=Bridal">Bridal <small>The salon</small></a>
          <a href="shop.html?cat=Suit%20Sets">Suit sets <small>Everyday</small></a>
          <a href="shop.html?cat=Anarkali%20Sets">Anarkali <small>Festive</small></a>
          <a href="shop.html?cat=Kurti%20Sets">Kurti sets <small>Office</small></a>
          <a href="shop.html?cat=Co-ord%20Sets">Co-ords <small>Brunch</small></a>
          <a href="shop.html?cat=Plus%20Size">Plus size <small>L–5XL</small></a>
          <a href="shop.html">Shop all <small>${D.products.length} pieces</small></a>
          <a href="cart.html">Your bag <small>Trousseau</small></a>
        </nav>
        <div class="menu-foot"><span>${esc(B.address)}</span><span>${esc(B.hours)}</span><a class="textlink" href="${waLink('Hi GoodThreads!')}" target="_blank" rel="noopener">WhatsApp +91 90305 03062</a></div>
      </div>`;
    const menu = $('#menu'), mb = $('#menuBtn');
    const setMenu = on => { menu.classList.toggle('open', on); mb.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : ''; if (on) $('#menuClose').focus(); else mb.focus(); };
    mb.onclick = () => setMenu(true); $('#menuClose').onclick = () => setMenu(false);
    menu.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
    $('#bagBtn').onclick = openDrawer;
    const hdr = $('#hdr');
    const onScroll = () => hdr.classList.toggle('solid', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  function footer() {
    const el = $('#site-footer'); if (!el) return;
    el.innerHTML = `<footer class="ftr"><div class="wrap">
      <div class="ftr-top">
        <div><span class="logo-mark" role="img" aria-label="GoodThreads logo"></span>
          <p class="ftr-name">GoodThreads by Bansal's</p>
          <p>Ready-made Indian wear, from everyday suit sets to the bridal salon. Chosen, fitted and finished in Hanamkonda.</p></div>
        <div><h4>Shop</h4><ul>
          <li><a href="shop.html?cat=Bridal">Bridal salon</a></li><li><a href="shop.html?cat=Suit%20Sets">Suit sets</a></li><li><a href="shop.html?cat=Anarkali%20Sets">Anarkali sets</a></li><li><a href="shop.html?cat=Kurti%20Sets">Kurti sets</a></li><li><a href="shop.html?cat=Plus%20Size">Plus size</a></li></ul></div>
        <div><h4>Help</h4><ul>
          <li><a href="cart.html">Your bag</a></li><li><a href="shop.html?wish=1">Wishlist</a></li>
          <li><span>${S.returnDays}-day easy exchange</span></li><li><span>COD on all orders</span></li><li><span>Free alterations in store</span></li></ul></div>
        <div><h4>Visit the boutique</h4>
          <p>${esc(B.address)}<br>${esc(B.hours)}</p>
          <ul><li><a href="${waLink('Hi GoodThreads!')}" target="_blank" rel="noopener">WhatsApp +91 90305 03062</a></li>
          <li><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a></li>
          <li><a href="mailto:${B.email}">${B.email}</a></li></ul></div>
      </div>
      <div class="ftr-bottom"><div class="pay-row" aria-label="Payment methods"><span class="pay">UPI</span><span class="pay">GPay</span><span class="pay">PhonePe</span><span class="pay">Visa</span><span class="pay">Mastercard</span><span class="pay">RuPay</span><span class="pay">COD</span></div>
      <span>© 2026 GoodThreads by Bansal's · Design concept for GoodThreads · sample reviews</span></div>
    </div></footer>
    <a class="wa-float" href="${waLink("Hi GoodThreads! I have a question.")}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${I.wa}</a>
    <div class="scrim" id="scrim"></div>
    <aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawerTitle" aria-hidden="true">
      <div class="drawer-hd"><h2 id="drawerTitle">Your trousseau</h2><button class="ico" id="drawerClose" aria-label="Close bag">${I.close}</button></div>
      <div class="drawer-body" id="drawerBody"></div>
      <div class="drawer-ft" id="drawerFt"></div>
    </aside>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
    $('#drawerClose').onclick = closeAll;
    $('#scrim').onclick = closeAll;
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
  }

  // ---- drawer ----
  let lastFocus = null;
  function shipHTML(t) {
    if (t.subtotal === 0) return '';
    const done = t.toFreeShip <= 0;
    return `<div class="ship ${done ? 'done' : ''}"><p>${done ? '✓ You have unlocked <b>free delivery</b>.' : `Add <b>${fmt(t.toFreeShip)}</b> more for free shipping.`}</p>
      <div class="ship-bar" role="progressbar" aria-label="Progress to free shipping" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t.freeShipProgress * 100)}"><i style="width:${t.freeShipProgress * 100}%"></i></div></div>`;
  }
  function renderDrawer() {
    const body = $('#drawerBody'); if (!body) return;
    const its = C.items(), t = C.totals();
    $('#drawerTitle').textContent = `Your trousseau${its.length ? ` (${C.count()})` : ''}`;
    if (!its.length) {
      body.innerHTML = `<div class="empty" style="padding:40px 0"><h2>Your bag is empty</h2><p>Begin with the pieces our customers love most.</p></div>
        <div class="grid">${D.products.filter(p => p.bestseller).slice(0, 4).map(p => card(p)).join('')}</div>`;
      $('#drawerFt').innerHTML = `<a class="btn btn-line btn-block" href="shop.html">Explore the collection</a>`;
      return;
    }
    body.innerHTML = shipHTML(t) + its.map(l => `<div class="mini">
      <a href="product.html?id=${l.id}"><img src="${IMG(l.product.thumb)}" alt="${esc(l.product.name)}" width="72" height="90" loading="lazy"></a>
      <div><h3>${esc(l.product.name)}</h3><p class="meta">Size ${esc(l.size || '-')} · ${fmt(l.product.price)}</p>
        <div class="mini-row"><div class="qty"><button data-q="-1" data-k="${esc(l.key)}" aria-label="Decrease quantity">−</button><output>${l.qty}</output><button data-q="1" data-k="${esc(l.key)}" aria-label="Increase quantity" ${l.qty >= Math.min(10, l.product.stock[l.size] || 10) ? 'disabled' : ''}>+</button></div>
        <button class="xbtn" data-rm="${esc(l.key)}">Remove</button></div></div></div>`).join('');
    $('#drawerFt').innerHTML = `<div class="drawer-sum"><span>Subtotal${t.discount ? ' (after coupon)' : ''}</span><b>${fmt(t.subtotal - t.discount)}</b></div>
      <div class="drawer-sum"><span>Shipping</span><span>${t.shipping ? fmt(t.shipping) : 'Free'}</span></div>
      <button class="btn btn-gold btn-block" data-checkout>Checkout · ${fmt(t.total)}</button>
      <a class="btn btn-line btn-block" href="cart.html">View bag &amp; offers</a>`;
  }
  function openDrawer() {
    lastFocus = document.activeElement;
    renderDrawer();
    $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on');
    document.body.style.overflow = 'hidden';
    setTimeout(() => $('#drawerClose').focus(), 50);
  }
  function closeAll() {
    const dr = $('#drawer'); if (dr && dr.classList.contains('on')) { dr.classList.remove('on'); dr.setAttribute('aria-hidden', 'true'); }
    $$('.sheet.on').forEach(s => { s.classList.remove('on'); setTimeout(() => s.remove(), 500); });
    const sc = $('#scrim'); if (sc) sc.classList.remove('on');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  // ---- sheet (bottom sheet on mobile, modal on desktop) ----
  function sheet(title, html, onMount) {
    $$('.sheet').forEach(s => s.remove());
    lastFocus = document.activeElement;
    const s = document.createElement('div');
    s.className = 'sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); s.setAttribute('aria-label', title);
    s.innerHTML = `<div class="sheet-hd"><h2>${esc(title)}</h2><button class="ico" data-close aria-label="Close">${I.close}</button></div><div class="sheet-body">${html}</div>`;
    document.body.appendChild(s);
    $('#scrim').classList.add('on'); document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => requestAnimationFrame(() => s.classList.add('on')));
    s.querySelector('[data-close]').onclick = closeAll;
    setTimeout(() => s.querySelector('[data-close]').focus(), 60);
    if (onMount) onMount(s);
    return s;
  }

  function toast(html, ms = 3200) {
    const t = $('#toast'); if (!t) return;
    t.innerHTML = html; t.classList.add('on');
    clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), ms);
  }

  // ---- booking (bridal appointment) ----
  function booking(product) {
    const days = [];
    for (let i = 1; days.length < 10; i++) { const d = new Date(); d.setDate(d.getDate() + i); days.push(d); }
    const slots = ['11:00 AM', '1:00 PM', '3:00 PM', '5:00 PM', '6:30 PM'];
    const st = { mode: 'In the boutique', day: 0, slot: null };
    sheet('Book a bridal appointment', `
      <p class="note" style="margin-bottom:18px">${product ? `For <b style="color:var(--cham)">${esc(product.name)}</b>. ` : ''}A private hour with our bridal team: try pieces, take measurements and plan alterations. Free, no obligation.</p>
      <div class="book-step"><span class="lbl">How would you like to meet?</span>
        <div class="chip-row" role="radiogroup" aria-label="Appointment type">
          <button class="chip" role="radio" aria-checked="true" data-mode="In the boutique">${'In the boutique'}</button>
          <button class="chip" role="radio" aria-checked="false" data-mode="Video consultation">Video consultation</button></div></div>
      <div class="book-step"><span class="lbl">Pick a day</span><div class="chip-row" role="radiogroup" aria-label="Day">
        ${days.map((d, i) => `<button class="chip date-chip" role="radio" aria-checked="${i === 0}" data-day="${i}"><small>${d.toLocaleDateString('en-IN', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-IN', { month: 'short' })}</small></button>`).join('')}</div></div>
      <div class="book-step"><span class="lbl">Pick a time</span><div class="chip-row" role="radiogroup" aria-label="Time" style="flex-wrap:wrap">
        ${slots.map(s => `<button class="chip" role="radio" aria-checked="false" data-slot="${s}">${s}</button>`).join('')}</div></div>
      <div class="field" style="margin-bottom:16px"><label for="bkName">Your name (optional)</label><input class="input" id="bkName" autocomplete="name"></div>
      <a class="btn btn-gold btn-block" id="bkGo" href="#" target="_blank" rel="noopener">${I.wa} Request this slot on WhatsApp</a>
      <p class="note" style="margin-top:12px;text-align:center">Our team confirms every slot personally on WhatsApp within a few hours. ${esc(B.hours)}.</p>`, s => {
      const go = s.querySelector('#bkGo');
      const update = () => {
        const d = days[st.day].toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
        const name = s.querySelector('#bkName').value.trim();
        go.href = waLink(`Hi GoodThreads! I'd like to book a bridal appointment.\nType: ${st.mode}\nDay: ${d}\nTime: ${st.slot || 'any time'}${product ? `\nPiece: ${product.name}` : ''}${name ? `\nName: ${name}` : ''}`);
      };
      s.addEventListener('click', e => {
        const b = e.target.closest('[role=radio]'); if (!b) return;
        const grp = b.parentElement; $$('[role=radio]', grp).forEach(x => x.setAttribute('aria-checked', x === b));
        if (b.dataset.mode) st.mode = b.dataset.mode; if (b.dataset.day) st.day = +b.dataset.day; if (b.dataset.slot) st.slot = b.dataset.slot;
        update();
      });
      s.querySelector('#bkName').addEventListener('input', update);
      update();
    });
  }

  function checkoutDemo() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return;
    const t = C.totals();
    sheet('Checkout', `<p class="kicker">Demo</p>
      <p style="font:italic 400 24px/1.3 var(--display);margin:10px 0 14px">Checkout would continue to Shopify / the payment gateway.</p>
      <p class="note">In the live store: guest checkout with phone + OTP (no account needed), UPI first (GPay, PhonePe, Paytm), cards, RuPay and Cash on Delivery with no extra fee. Your total stays <b style="color:var(--cham)">${fmt(t.total)}</b>, with nothing added later.</p>
      <div class="pay-row" style="margin:18px 0"><span class="pay">UPI</span><span class="pay">GPay</span><span class="pay">PhonePe</span><span class="pay">Visa</span><span class="pay">Mastercard</span><span class="pay">RuPay</span><span class="pay">COD</span></div>
      <button class="btn btn-gold btn-block" data-close2>Back to the store</button>`, s => { s.querySelector('[data-close2]').onclick = closeAll; });
  }

  // ---- global delegation ----
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-wish]');
    if (w) {
      e.preventDefault();
      const on = C.wishToggle(w.dataset.wish), p = C.byId(w.dataset.wish);
      $$(`[data-wish="${w.dataset.wish}"]`).forEach(b => { b.setAttribute('aria-pressed', on); if (b.classList.contains('heart')) b.setAttribute('aria-label', `${on ? 'Remove from' : 'Add to'} wishlist: ${p.name}`); });
      toast(on ? `Saved to your wishlist. <a href="shop.html?wish=1">View</a>` : 'Removed from your wishlist.');
      return;
    }
    const q = e.target.closest('[data-q]');
    if (q && q.closest('#drawer')) { const l = C.items().find(x => x.key === q.dataset.k); if (l) C.setQty(l.key, l.qty + (+q.dataset.q)); return; }
    const rm = e.target.closest('[data-rm]');
    if (rm && rm.closest('#drawer')) { C.remove(rm.dataset.rm); return; }
    if (e.target.closest('[data-checkout]')) { checkoutDemo(); return; }
    const bk = e.target.closest('[data-book]');
    if (bk) { e.preventDefault(); booking(bk.dataset.book ? C.byId(bk.dataset.book) : null); }
  });

  // ---- cart badge ----
  let lastCount = C.count();
  function badge() {
    const b = $('#bagCount'); if (!b) return;
    const n = C.count();
    b.textContent = n; b.classList.toggle('on', n > 0);
    if (n > lastCount) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
    lastCount = n;
    $('#bagBtn').setAttribute('aria-label', `Open bag, ${n} item${n === 1 ? '' : 's'}`);
  }
  C.onChange(() => { badge(); if ($('#drawer') && $('#drawer').classList.contains('on')) renderDrawer(); });

  // ---- reveal on scroll ----
  function reveal(root = document) {
    const els = $$('[data-reveal]:not(.in)', root);
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(e => io.observe(e));
  }

  header(); footer(); badge();
  document.addEventListener('DOMContentLoaded', () => reveal());

  window.GTV = { D, C, Z, B, S, IMG, fmt, esc, $, $$, I, card, stars, priceHTML, off, sortSizes, waLink, pin, sheet, toast, openDrawer, closeAll, booking, checkoutDemo, reveal, shipHTML, reduced, ORDER, NS };
})();
