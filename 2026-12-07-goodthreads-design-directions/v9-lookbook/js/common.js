/* GoodThreads · The Lookbook: shared UI (header, footer, mini-bag, size picker, cards, toast). */
(function () {
  const D = window.GT_DATA, C = window.GTCart, Z = window.GTSize;
  const B = D.brand, NS = window.GT_NS + ':';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IMG = p => window.GT_IMG ? GT_IMG(p) : '../shared/' + p;
  const ORDER = Z.chart.sizes.map(s => s.size);
  const sortSizes = arr => arr.slice().sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  const pct = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const priceHTML = p => `<span class="price">${C.fmt(p.price)}${p.mrp && p.mrp > p.price ? `<s>${C.fmt(p.mrp)}</s><span class="off">${pct(p)}% off</span>` : ''}</span>`;
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(NS + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => localStorage.setItem(NS + k, JSON.stringify(v)) };
  const POLICY = '7-day easy exchange on unworn pieces with tags intact. Free reverse pickup across India; bridal pieces are altered to fit instead.';
  const waLink = msg => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const I = {
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h18M3 12h12M3 17h18"/></svg>',
    bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 13H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plus: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>',
    left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 5l7 7-7 7"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.2 2.2 2.2 0 00.1-1.2c0-.1-.2-.2-.4-.3z"/></svg>',
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 6h12v10H2zM14 9h4l3 3v4h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/></svg>',
    swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    cash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="6" width="20" height="12" rx="1"/><circle cx="12" cy="12" r="2.5"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
    needle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 20L19 5M16 4l4 4"/><path d="M7 13c-3 1-4 4-1 5"/></svg>'
  };

  /* ---------- header / footer ---------- */
  const page = document.body.dataset.page;
  const navItems = [['index.html#lookbook', 'Lookbook', 'home'], ['shop.html', 'Shop all', 'shop'], ['shop.html?occ=Festive', 'Festive', ''], ['shop.html?cat=Plus%20Size', 'Plus size', ''], ['shop.html?cat=Bridal', 'Bridal', '']];
  const logo = `<a class="logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><span class="logo-crop"><img src="${IMG(B.logo.replace('.png', '.webp'))}" alt="GoodThreads by Bansal's" width="1997" height="1009"></span></a>`;
  function header() {
    const h = $('#site-header'); if (!h) return;
    h.outerHTML = `<a class="skip" href="#main">Skip to content</a>
    <div class="ann" role="note">Free delivery over <b>&nbsp;${C.fmt(D.settings.freeShipAt)}&nbsp;</b> · COD · 7-day easy exchange</div>
    <header class="hdr" id="hdr"><div class="hdr-in">
      <button class="ibtn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="menu">${I.menu}</button>
      ${logo}
      <nav aria-label="Main">${navItems.map(([h, t, p]) => `<a href="${h}"${p && p === page ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <span class="sp"></span>
      <a class="ibtn" href="shop.html?focus=search" aria-label="Search">${I.search}</a>
      <a class="ibtn" href="shop.html?wish=1" aria-label="Wishlist">${I.heart}<span class="badge" id="wishBadge"></span></a>
      <button class="ibtn" id="bagBtn" aria-label="Open bag">${I.bag}<span class="badge" id="bagBadge"></span></button>
    </div></header>
    <div class="scrim" id="scrim"></div>
    <aside class="sheet left" id="menu" aria-label="Menu" aria-hidden="true">
      <div class="sheet-h">${logo}<button class="ibtn" data-close aria-label="Close menu">${I.x}</button></div>
      <div class="sheet-b"><nav class="mnav">
        <a href="index.html#lookbook">The Lookbook <small>10 LOOKS</small></a>
        <a href="shop.html">Shop all <small>${D.products.length}</small></a>
        <a href="shop.html?cat=Suit%20Sets">Suit sets</a><a href="shop.html?cat=Anarkali%20Sets">Anarkali</a>
        <a href="shop.html?cat=Kurti%20Sets">Kurti sets</a><a href="shop.html?cat=Plus%20Size">Plus size <small>TO 5XL</small></a>
        <a href="shop.html?cat=Bridal">Bridal <small>BY APPOINTMENT</small></a><a href="cart.html">Your bag</a></nav>
        <div class="mnav-foot"><p>${esc(B.address)}<br>${esc(B.hours)}</p><p><a href="${waLink('Hi GoodThreads!')}" target="_blank" rel="noopener">WhatsApp +91 90305 03062</a></p></div>
      </div></aside>
    <aside class="sheet right mini" id="mini" aria-label="Your bag" aria-hidden="true">
      <div class="sheet-h"><h2>Your bag</h2><button class="ibtn" data-close aria-label="Close bag">${I.x}</button></div>
      <div class="sheet-b" id="miniBody"></div><div class="mini-f" id="miniFoot"></div></aside>
    <div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="modalT" aria-hidden="true"><div class="grab"></div>
      <div class="modal-h"><h2 id="modalT"></h2><button class="ibtn" data-close aria-label="Close">${I.x}</button></div><div class="modal-b" id="modalB"></div></div>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>
    <a class="wa-float" href="${waLink('Hi GoodThreads! I have a question.')}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${I.wa}</a>`;
    $('#menuBtn').onclick = () => open('#menu');
    $('#bagBtn').onclick = () => { if (page === 'cart') location.href = 'cart.html'; else open('#mini'); };
    $('#scrim').onclick = closeAll;
    $$('[data-close]').forEach(b => b.onclick = closeAll);
    addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
    const hdr = $('#hdr'); addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 10), { passive: true });
  }
  let lastFocus = null;
  function open(sel) {
    closeAll(true); lastFocus = document.activeElement;
    const el = $(sel); el.classList.add('on'); el.setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on');
    if (sel === '#menu') $('#menuBtn').setAttribute('aria-expanded', 'true');
    if (sel === '#mini') renderMini();
    setTimeout(() => { const f = el.querySelector('[data-close]'); f && f.focus({ preventScroll: true }); }, 60);
  }
  function closeAll(silent) {
    $$('.sheet.on,.modal.on').forEach(e => { e.classList.remove('on'); e.setAttribute('aria-hidden', 'true'); });
    const s = $('#scrim'); s && s.classList.remove('on');
    const m = $('#menuBtn'); m && m.setAttribute('aria-expanded', 'false');
    if (silent !== true && lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); lastFocus = null; }
  }
  function modal(title, html, onMount) {
    open('#modal'); $('#modalT').textContent = title; $('#modalB').innerHTML = html; $('#modalB').scrollTop = 0;
    onMount && onMount($('#modalB'));
  }
  function footer() {
    const f = $('#site-footer'); if (!f) return;
    f.outerHTML = `<footer class="ftr"><div class="wrap">
      <div>${logo}<p style="margin-top:16px;max-width:34ch">Ready-to-wear Indian sets, cut and finished in our Hanamkonda studio. Sizes S–5XL in every design.</p></div>
      <div><h4>Visit</h4><p style="margin:0">${esc(B.address)}</p><p>${esc(B.hours)}</p></div>
      <div><h4>Talk to us</h4><ul><li><a href="${waLink('Hi GoodThreads!')}" target="_blank" rel="noopener">WhatsApp +91 90305 03062</a></li><li><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a></li><li><a href="mailto:${B.email}">${B.email}</a></li></ul></div>
      <div><h4>Shop</h4><ul><li><a href="index.html#lookbook">The Lookbook</a></li><li><a href="shop.html">All pieces</a></li><li><a href="shop.html?cat=Plus%20Size">Plus size</a></li><li><a href="shop.html?cat=Bridal">Bridal</a></li></ul></div>
      <div class="note"><span>Exchange: ${POLICY}</span><span>Design concept for GoodThreads · sample reviews</span></div>
    </div></footer>`;
  }

  /* ---------- badges ---------- */
  let lastCount = C.count();
  function badges() {
    const n = C.count(), b = $('#bagBadge'), w = $('#wishBadge'), wn = C.wishItems().length;
    if (b) { b.textContent = n; b.classList.toggle('on', n > 0); if (n > lastCount) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }
    if (w) { w.textContent = wn; w.classList.toggle('on', wn > 0); }
    $('#bagBtn') && $('#bagBtn').setAttribute('aria-label', `Open bag, ${n} item${n === 1 ? '' : 's'}`);
    lastCount = n;
  }

  /* ---------- toast ---------- */
  let tt; function toast(msg) { const t = $('#toast'); if (!t) return; t.innerHTML = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600); }

  /* ---------- cards ---------- */
  function card(p, o = {}) {
    const tag = p.category === 'Bridal' ? 'Bridal' : p.isNew ? 'New' : p.bestseller ? 'Most loved' : '';
    const img2 = p.images[1] || p.images[0];
    return `<article class="card"><div class="media">
      <a class="ph" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
        <img src="${IMG(p.thumb || p.images[0])}" alt="${esc(p.name)}" loading="lazy" width="540" height="675">
        <img src="${IMG(img2)}" alt="" loading="lazy" width="540" height="675">
      </a>
      ${tag ? `<span class="tagl">${tag}</span>` : ''}
      <button class="ibtn heart" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>
      <button class="qadd" data-add="${p.id}" aria-label="Quick add ${esc(p.name)}">${I.plus}</button></div>
      <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
      ${priceHTML(p)}
      <div class="meta">${p.sizes[0]}–${p.sizes[p.sizes.length - 1]} · ★ ${p.rating} (${p.reviewCount})</div>
    </article>`;
  }

  /* ---------- size picker (used by hotspots, cards, cross-sells) ---------- */
  function pickSize(id, opts = {}) {
    const p = C.byId(id); if (!p) return;
    const mine = Z.mySize(), sizes = sortSizes(p.sizes);
    let sel = sizes.includes(mine) && p.stock[mine] > 0 ? mine : null;
    modal('Choose your size', `
      <div class="pick-p"><img src="${IMG(p.thumb || p.images[0])}" alt=""><div><b>${esc(p.name)}</b><br>${priceHTML(p)}<br><span class="note">${esc(p.pieces)}</span></div></div>
      <div class="sz" role="group" aria-label="Size">${sizes.map(s => `<button data-s="${s}" class="${p.stock[s] > 0 ? '' : 'out'}" aria-pressed="${s === sel}" ${p.stock[s] > 0 ? '' : 'aria-disabled="true"'}>${s}${s === mine ? '<span class="mine">YOURS</span>' : ''}<span class="sr">${p.stock[s] > 0 ? '' : ' sold out'}</span></button>`).join('')}</div>
      <p class="szmsg" id="pkMsg"></p>
      <button class="btn block" id="pkAdd">Add to bag</button>
      <p class="note" style="margin-top:12px">Not sure? <a href="product.html?id=${p.id}#fit">Find my size</a> · Side seams have 1.5" extra for alterations.</p>`, b => {
      const msg = $('#pkMsg', b), addB = $('#pkAdd', b);
      const upd = () => {
        $$('.sz button', b).forEach(x => x.setAttribute('aria-pressed', x.dataset.s === sel));
        const st = sel ? p.stock[sel] : null;
        msg.innerHTML = !sel ? 'Pick a size to add.' : st === 0 ? `${sel} is sold out. <a href="${waLink(`Hi! Please notify me when ${p.name} is back in ${sel}.`)}" target="_blank" rel="noopener">Notify me on WhatsApp</a>` : st <= 3 ? `<span class="low">Only ${st} left in ${sel}</span>` : `${sel} is in stock.`;
        addB.disabled = !sel || st === 0;
      };
      $$('.sz button', b).forEach(x => x.onclick = () => { sel = x.dataset.s; upd(); });
      addB.onclick = () => { C.add(p.id, { size: sel }); closeAll(); toast(`Added ${esc(p.name)} · ${sel}`); if (page !== 'cart') setTimeout(() => open('#mini'), 250); opts.after && opts.after(); };
      upd();
    });
  }

  /* ---------- mini bag ---------- */
  function shipBar(t) {
    const done = t.toFreeShip <= 0;
    return `<div class="ship ${done ? 'done' : ''}"><p>${done ? '<b>You\'ve unlocked free delivery.</b>' : `Add <b>${C.fmt(t.toFreeShip)}</b> more for free delivery.`}</p><div class="tr" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t.freeShipProgress * 100)}" aria-label="Progress to free delivery"><i style="width:${t.freeShipProgress * 100}%"></i></div></div>`;
  }
  function renderMini() {
    const body = $('#miniBody'), foot = $('#miniFoot'); if (!body) return;
    const its = C.items(), t = C.totals();
    if (!its.length) { body.innerHTML = `<p class="disp" style="font-size:30px;margin:10px 0">Your bag is empty.</p><p>Start with a look you love.</p><a class="btn" href="index.html#lookbook">Open the lookbook</a>`; foot.innerHTML = ''; return; }
    body.innerHTML = shipBar(t) + its.map(l => `<div class="line"><img src="${IMG(l.product.thumb || l.product.images[0])}" alt="" width="64" height="80"><div><h3>${esc(l.product.name)}</h3><div class="note">Size ${l.size || '—'} · Qty ${l.qty}</div><div class="price">${C.fmt(l.lineTotal)}</div>
      <div class="acts"><button class="link" data-rm="${esc(l.key)}">Remove</button></div></div></div>`).join('');
    foot.innerHTML = `<div class="tt"><span>Subtotal</span><span>${C.fmt(t.subtotal - t.discount)}</span></div><span class="note">You save ${C.fmt(t.savings)} on MRP. Shipping ${t.shipping ? C.fmt(t.shipping) : 'free'}.</span><a class="btn block" href="cart.html">View bag &amp; checkout</a>`;
    $$('[data-rm]', body).forEach(b => b.onclick = () => C.remove(b.dataset.rm));
  }

  /* ---------- global delegation ---------- */
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-wish]');
    if (w) { e.preventDefault(); const on = C.wishToggle(w.dataset.wish); $$(`[data-wish="${w.dataset.wish}"]`).forEach(x => x.setAttribute('aria-pressed', on)); toast(on ? 'Saved to your wishlist' : 'Removed from wishlist'); return; }
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); pickSize(a.dataset.add); }
  });

  header(); footer(); badges();
  C.onChange(() => { badges(); if ($('#mini.on')) renderMini(); });

  window.LB = { $, $$, esc, IMG, I, card, priceHTML, pct, sortSizes, pickSize, toast, modal, open, closeAll, store, waLink, POLICY, reduced, shipBar, ORDER };
})();
