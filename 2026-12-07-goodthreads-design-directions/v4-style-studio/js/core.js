/* GoodThreads · Design 04 "The Style Studio": shared core (header, footer, cards, colour map, style engine,
   compare, mini-bag, sheets, size finder, reels). Pages add their own code in home.js / shop.js / product.js / cart.js. */
(function () {
  'use strict';
  const D = window.GT_DATA, NS = (window.GT_NS || 'v4') + ':';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const img = p => window.GT_IMG(p);
  const fmt = n => GTCart.fmt(n);
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem(NS + k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { localStorage.setItem(NS + k, JSON.stringify(v)); }
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SIZE_ORDER = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  const sortSizes = a => a.slice().sort((x, y) => SIZE_ORDER.indexOf(x) - SIZE_ORDER.indexOf(y));
  const byId = id => D.products.find(p => p.id === id);
  const WA = D.brand.whatsapp;
  const wa = msg => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const off = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  const goCheckout = () => { location.href = '../checkout/?ns=' + encodeURIComponent(window.GT_NS); };

  /* ---------- icons ---------- */
  const I = {
    bag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    cmp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M17 4v16M3 8h8M13 16h8"/></svg>',
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>',
    spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/></svg>',
    swap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>',
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    cash: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Z"/><circle cx="12" cy="10" r="2"/></svg>',
    scissors: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.5"/><circle cx="6" cy="17" r="2.5"/><path d="M8 8.5 20 18M8 15.5 20 6"/></svg>',
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M8 5v14l11-7z"/></svg>',
    star: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>'
  };

  /* ---------- colour map: product colour name -> swatch, hue order, mood ---------- */
  const COLORS = {
    Red: { hex: '#B3122E', mood: 'bright', alt: 'jewel' }, Cherry: { hex: '#8E2A55', mood: 'jewel', alt: 'bright' },
    Maroon: { hex: '#6E1423', mood: 'jewel', alt: 'earthy' }, Rani: { hex: '#C2185B', mood: 'bright', alt: 'jewel' },
    Magenta: { hex: '#B0207A', mood: 'bright', alt: 'jewel' }, Gulabi: { hex: '#E79AB5', mood: 'pastel', alt: 'bright' },
    Rose: { hex: '#D7909F', mood: 'pastel', alt: 'earthy' }, Blush: { hex: '#EFC4C4', mood: 'pastel' },
    Rust: { hex: '#B5532C', mood: 'earthy', alt: 'bright' }, Kesariya: { hex: '#E8792B', mood: 'bright' },
    Chocolate: { hex: '#6B4330', mood: 'earthy' }, Mustard: { hex: '#D69E1F', mood: 'bright', alt: 'earthy' },
    Golden: { hex: '#D9B44A', mood: 'bright', alt: 'jewel' }, Sona: { hex: '#D4AF37', mood: 'bright', alt: 'jewel' },
    Haldi: { hex: '#E8BE1E', mood: 'bright', alt: 'pastel' }, Yellow: { hex: '#EBCB4F', mood: 'bright', alt: 'pastel' },
    Citron: { hex: '#C6D24E', mood: 'bright', alt: 'pastel' }, Olive: { hex: '#6E7B3A', mood: 'earthy', alt: 'jewel' },
    Green: { hex: '#3F8A5A', mood: 'jewel', alt: 'earthy' }, Emerald: { hex: '#1E7A55', mood: 'jewel' },
    Mint: { hex: '#A6DCC6', mood: 'pastel' }, Peacock: { hex: '#1F5F8B', mood: 'jewel' },
    Purple: { hex: '#6B3FA0', mood: 'jewel' }, Taupe: { hex: '#9C8B7A', mood: 'earthy', alt: 'pastel' },
    Ivory: { hex: '#EFE6D2', mood: 'pastel', alt: 'earthy' }, Ebony: { hex: '#2B2A2C', mood: 'jewel', alt: 'earthy' }, Multicolour: { hex: '#E5D8C3', mood: 'pastel', alt: 'earthy', multi: true }
  };
  // a few colour names in the catalogue describe the embroidery, not the base: map those to what the eye sees
  const COLOR_FIX = { 'ebony-rose-trail-suit': 'Ebony' };
  const colorName = p => COLOR_FIX[p.id] || p.color;
  const colorOf = p => COLORS[colorName(p)] || { hex: '#999', mood: 'earthy' };
  function hueOf(hex) {
    const n = parseInt(hex.slice(1), 16), r = (n >> 16) / 255, g = (n >> 8 & 255) / 255, b = (n & 255) / 255;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2, s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    let h = 0; if (d) { h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; }
    return { h, s, l };
  }
  // hue order for the spectrum band; low-saturation neutrals go to the end
  function spectrum() {
    const names = [...new Set(D.products.map(colorName))].filter(n => COLORS[n]);
    return names.map(n => { const c = hueOf(COLORS[n].hex); return { name: n, hex: COLORS[n].hex, multi: COLORS[n].multi, key: (c.s < .28 || COLORS[n].multi) ? 1000 + (1 - c.l) : (c.h + 20) % 360, count: D.products.filter(p => colorName(p) === n).length }; })
      .sort((a, b) => a.key - b.key);
  }
  const MOODS = {
    pastel: { label: 'Soft pastels', adj: 'Soft pastel', sw: ['#F2C9CF', '#CFE6D9', '#F4E2B8', '#E6DCF0'] },
    bright: { label: 'Bright & festive', adj: 'Bright', sw: ['#C2185B', '#E8792B', '#E8BE1E', '#B0207A'] },
    jewel: { label: 'Deep jewel tones', adj: 'Jewel-toned', sw: ['#1E7A55', '#1F5F8B', '#6B3FA0', '#6E1423'] },
    earthy: { label: 'Earthy neutrals', adj: 'Earthy', sw: ['#B5532C', '#6B4330', '#9C8B7A', '#6E7B3A'] }
  };

  /* ---------- style engine: her answers -> match % + reason ---------- */
  const OCC = {
    everyday: { label: 'Everyday & office', short: 'Everyday', tags: ['Everyday', 'Office', 'Brunch'], phrase: 'easy for every day' },
    festive: { label: 'Festive & pooja', short: 'Festive', tags: ['Festive'], phrase: 'made for festive days' },
    guest: { label: 'Wedding guest & sangeet', short: 'Wedding guest', tags: ['Wedding Guest', 'Sangeet'], phrase: 'wedding-guest ready' },
    bride: { label: 'My own wedding', short: 'Bridal', tags: ['Wedding', 'Reception'], phrase: 'bridal' }
  };
  const SIL = {
    flare: { label: 'Anarkali flare', short: 'Flared', word: 'flared' },
    straight: { label: 'Straight suit', short: 'Straight', word: 'straight-cut' },
    coord: { label: 'Co-ord & easy sets', short: 'Easy sets', word: 'easy to wear' },
    any: { label: 'Surprise me', short: 'Surprise me', word: '' }
  };
  function occScore(p, o) {
    const t = p.occasion || [], tags = OCC[o].tags;
    if (t.some(x => tags.includes(x))) return 1;
    if (o === 'guest') return t.includes('Festive') ? .55 : .15;
    if (o === 'festive') return t.includes('Wedding Guest') || t.includes('Sangeet') ? .8 : .2;
    if (o === 'bride') return t.includes('Wedding Guest') || t.includes('Sangeet') ? .35 : .05;
    if (o === 'everyday') return t.includes('Festive') ? .45 : .1;
    return .2;
  }
  function silScore(p, s) {
    const c = p.category;
    const M = {
      flare: { 'Anarkali Sets': 1, Bridal: .9, 'Sharara Sets': .7, 'Kurti Sets': .55, 'Co-ord Sets': .25, 'Suit Sets': .3, 'Plus Size': .3 },
      straight: { 'Suit Sets': 1, 'Plus Size': .95, 'Kurti Sets': .75, 'Sharara Sets': .45, 'Co-ord Sets': .4, 'Anarkali Sets': .2, Bridal: .1 },
      coord: { 'Co-ord Sets': 1, 'Kurti Sets': .85, 'Suit Sets': .35, 'Plus Size': .35, 'Sharara Sets': .3, 'Anarkali Sets': .15, Bridal: 0 }
    };
    if (s === 'any') return .75;
    return (M[s] && M[s][c]) != null ? M[s][c] : .3;
  }
  function moodScore(p, m) { const c = colorOf(p); return c.mood === m ? 1 : c.alt === m ? .55 : .1; }
  const inSize = (p, size) => !size || (p.stock && p.stock[size] > 0);
  function match(p, a) {
    if (!a || !a.occ) return null;
    if (!inSize(p, a.size)) return null;
    if (a.occ !== 'bride' && p.category === 'Bridal') return null;
    const o = occScore(p, a.occ), m = a.mood ? moodScore(p, a.mood) : .6, s = a.sil ? silScore(p, a.sil) : .6;
    const score = .36 * o + .3 * m + .26 * s + .08 * ((p.rating || 4) - 3.5) / 1.5;
    const pct = Math.max(41, Math.min(98, Math.round(48 + 50 * score)));
    const bits = [];
    if (a.mood && m === 1) bits.push(MOODS[a.mood].adj); else if (a.mood && m > .5) bits.push(MOODS[a.mood].adj.toLowerCase() + '-leaning');
    if (a.sil && a.sil !== 'any' && s >= .7) bits.push(SIL[a.sil].word);
    if (bits.length < 2) bits.push(`${p.work.toLowerCase()} on ${p.fabric.toLowerCase()}`);
    if (bits.length < 2) bits.push(o >= .8 ? OCC[a.occ].phrase : 'a fresh pick outside your usual');
    let reason = bits.join(', ');
    reason = reason.charAt(0).toUpperCase() + reason.slice(1);
    if (a.size) { reason += `, in your size ${a.size}`; if (p.stock[a.size] <= 3) reason += ` (only ${p.stock[a.size]} left)`; }
    return { pct, reason, o, m, s };
  }
  function buildEdit(a, n = 6) {
    const all = D.products.map(p => ({ p, m: match(p, a) })).filter(x => x.m).sort((x, y) => y.m.pct - x.m.pct || (y.p.bestseller - x.p.bestseller));
    const top = all.slice(0, n);
    // a good stylist balances the edit: make sure the shape she asked for is represented (up to 2 pieces)
    if (a.sil && a.sil !== 'any') {
      all.filter(x => x.m.s >= .9 && x.m.o >= .5).slice(0, 2).forEach(x => {
        if (top.includes(x)) return;
        for (let j = top.length - 1; j >= 2; j--) if (top[j].m.s < .7) { top[j] = x; break; }
      });
      top.sort((x, y) => y.m.pct - x.m.pct);
    }
    return top;
  }
  const Edit = {
    get: () => store.get('edit', null),
    save(a) { const e = buildEdit(a); store.set('edit', { a, ids: e.map(x => x.p.id), at: Date.now() }); if (a.size) GTSize.setMySize(a.size); return e; },
    clear: () => localStorage.removeItem(NS + 'edit'),
    matchOf(p) { const e = Edit.get(); return e ? match(p, e.a) : null; },
    summary(a) { return [OCC[a.occ] && OCC[a.occ].short, a.mood && MOODS[a.mood].label, a.sil && SIL[a.sil].label, a.size ? 'Size ' + a.size : 'Any size'].filter(Boolean); }
  };
  const viewed = { list: () => store.get('viewed', []), add(id) { const v = viewed.list().filter(x => x !== id); v.unshift(id); store.set('viewed', v.slice(0, 20)); } };

  /* ---------- header / footer / floating help ---------- */
  function header() {
    const h = $('#hdr'); if (!h) return;
    const page = document.body.dataset.page;
    const link = (href, t, k) => `<a href="${href}"${page === k ? ' aria-current="page"' : ''}>${t}</a>`;
    h.innerHTML = `
    <div class="annc" data-note="annc"><span>Free delivery above ${fmt(D.settings.freeShipAt)}</span><i aria-hidden="true">·</i><span>7-day easy exchange</span><i aria-hidden="true" class="hide-s">·</i><span class="hide-s">COD available</span></div>
    <header class="hdr">
      <button class="icon-btn menu-btn" aria-label="Open menu" aria-expanded="false">${I.menu}</button>
      <a class="logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><img src="${img(D.brand.logo)}" alt="GoodThreads by Bansal's" width="96" height="48"></a>
      <nav class="nav" aria-label="Main">${link('shop.html', 'Shop all', 'shop')}${link('shop.html?sort=new', 'New in')}${link('shop.html?cat=Plus%20Size', 'Plus size')}${link('shop.html?cat=Bridal', 'Bridal')}${link('index.html#colours', 'By colour')}</nav>
      <div class="hdr-r">
        <a class="edit-pill" href="index.html#studio" data-note="edit-pill">${I.spark}<span class="ep-t">Your edit</span><b class="ep-s"></b></a>
        <a class="icon-btn hide-s" href="shop.html?wish=1" aria-label="Wishlist">${I.heart}<span class="dot wish-n" hidden></span></a>
        <button class="icon-btn bag-btn" aria-label="Open bag" data-note="bag">${I.bag}<span class="count" hidden>0</span></button>
      </div>
    </header>
    <div class="mnav" hidden><nav aria-label="Mobile">
      <a href="index.html#studio">${I.spark} Take the style quiz</a><a href="shop.html">Shop all</a><a href="shop.html?sort=new">New in</a>
      ${D.categories.map(c => `<a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a>`).join('')}
      <a href="shop.html?wish=1">Wishlist</a><a href="cart.html">Your bag</a>
      <a href="${wa('Hi GoodThreads! I would like some styling help.')}" target="_blank" rel="noopener">${I.wa} Ask the stylist on WhatsApp</a></nav></div>`;
    const mb = $('.menu-btn', h), mn = $('.mnav', h);
    mb.onclick = () => { const o = mn.hidden; mn.hidden = !o; mb.setAttribute('aria-expanded', o); mb.innerHTML = o ? I.x : I.menu; document.body.classList.toggle('lock', o); };
    $('.bag-btn', h).onclick = () => Drawer.open();
    refreshHeader();
    GTCart.onChange(refreshHeader);
  }
  function refreshHeader() {
    const n = GTCart.count(), c = $('.hdr .count'); if (c) { c.textContent = n; c.hidden = !n; }
    const w = $('.wish-n'); if (w) w.hidden = !GTCart.wishItems().length;
    const e = Edit.get(), s = GTSize.mySize(), ep = $('.ep-s');
    if (ep) { ep.textContent = s ? s : ''; ep.hidden = !s; }
    const t = $('.ep-t'); if (t) t.textContent = e ? 'Your edit' : 'Style quiz';
  }
  function footer() {
    const f = $('#ftr'); if (!f) return;
    const b = D.brand;
    f.innerHTML = `
    <div class="trust" data-note="trust">
      <div>${I.swap}<b>7-day easy exchange</b><span>Size not right? We swap it.</span></div>
      <div>${I.cash}<b>Cash on delivery</b><span>Pay when it arrives</span></div>
      <div>${I.lock}<b>Secure UPI & cards</b><span>GPay, PhonePe, RuPay, Visa</span></div>
      <div>${I.truck}<b>Ships pan-India</b><span>From Hanamkonda, Telangana</span></div>
    </div>
    <footer class="ftr">
      <div class="f-brand"><img src="${img(b.logo)}" alt="GoodThreads by Bansal's" width="120" height="60" loading="lazy"><p><b>GoodThreads by Bansal's</b><br>Ready-to-wear Indian sets, sizes S to 5XL, styled for you in Hanamkonda.</p></div>
      <div><h3>Visit</h3><p>${esc(b.address)}</p><p>${esc(b.hours)}</p></div>
      <div><h3>Talk to us</h3><p><a href="https://wa.me/${b.whatsapp}" target="_blank" rel="noopener">WhatsApp +91 90305 03062</a></p><p><a href="https://instagram.com/${b.instagram}" target="_blank" rel="noopener">Instagram @${b.instagram}</a></p><p><a href="mailto:${b.email}">${b.email}</a></p></div>
      <div><h3>Shop</h3><p><a href="shop.html">All pieces</a></p><p><a href="index.html#studio">Style quiz</a></p><p><a href="shop.html?cat=Bridal">Bridal by appointment</a></p><p><a href="cart.html">Your bag</a></p></div>
      <p class="f-small">Returns: 7-day easy exchange on unworn pieces with tags. Free basic alterations at our Hanamkonda boutique. © ${new Date().getFullYear()} GoodThreads by Bansal's. <span class="concept">Design concept for GoodThreads · sample reviews</span></p>
    </footer>`;
  }
  function waFloat() {
    const page = document.body.dataset.page;
    const a = document.createElement('a');
    a.className = 'wa-float'; a.target = '_blank'; a.rel = 'noopener'; a.dataset.note = 'wa';
    a.href = wa('Hi GoodThreads! Could your stylist help me choose an outfit?');
    a.setAttribute('aria-label', 'Ask the stylist on WhatsApp');
    a.innerHTML = I.wa + '<span>Ask the stylist</span>';
    if (page === 'product' || page === 'cart') a.classList.add('raised');
    document.body.appendChild(a);
  }

  /* ---------- toast ---------- */
  let tt;
  function toast(msg) {
    let t = $('.toast'); if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.innerHTML = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2600);
  }

  /* ---------- sheet (bottom sheet on mobile, dialog on desktop) ---------- */
  function sheet(html, { cls = '', label = 'Dialog', onClose } = {}) {
    const last = document.activeElement;
    const w = document.createElement('div'); w.className = 'sheet-wrap ' + cls;
    w.innerHTML = `<div class="sheet-scrim"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(label)}"><button class="icon-btn sheet-x" aria-label="Close">${I.x}</button><div class="sheet-in">${html}</div></div>`;
    document.body.appendChild(w); document.body.classList.add('lock');
    requestAnimationFrame(() => w.classList.add('on'));
    const close = () => { w.classList.remove('on'); document.body.classList.remove('lock'); setTimeout(() => w.remove(), 300); document.removeEventListener('keydown', key); onClose && onClose(); last && last.focus && last.focus(); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'Tab') { const f = $$('button,a[href],input,select,[tabindex="0"]', w).filter(x => !x.disabled && x.offsetParent); if (!f.length) return; const i = f.indexOf(document.activeElement); if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); } } };
    document.addEventListener('keydown', key);
    $('.sheet-scrim', w).onclick = close; $('.sheet-x', w).onclick = close;
    setTimeout(() => $('.sheet-x', w).focus(), 60);
    return { el: w, close };
  }

  /* ---------- Find my size (uses GTSize.find) ---------- */
  function sizeFinder(onPick, product) {
    const sil = product ? GTSize.silhouette(product) : 'straight';
    const bias = product ? GTSize.fitSummary(product).bias : 0;
    const s = sheet(`
      <p class="eyebrow">Find my size</p><h2 class="h2">Two quick answers and we'll pick your size.</h2>
      <div class="seg" role="tablist"><button role="tab" aria-selected="true" data-m="usual">I know my usual size</button><button role="tab" aria-selected="false" data-m="meas">I know my measurements</button></div>
      <div class="fs-pane" data-p="usual">
        <label class="fld">Size I usually buy<select name="usual">${['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'].map(x => `<option${x === 'M' ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
        <label class="fld">At which brand?<select name="brand">${Object.keys(GTSize.chart.usualSizeMap).map(b => `<option>${b}</option>`).join('')}<option>Other</option></select></label>
      </div>
      <div class="fs-pane" data-p="meas" hidden>
        <div class="unit-row"><span>Measurements in</span><div class="seg sm"><button data-u="in" aria-pressed="true">inches</button><button data-u="cm" aria-pressed="false">cm</button></div></div>
        <div class="fld3"><label class="fld">Bust<input name="bust" inputmode="decimal" placeholder="36"></label><label class="fld">Waist<input name="waist" inputmode="decimal" placeholder="30"></label><label class="fld">Hip<input name="hip" inputmode="decimal" placeholder="39"></label></div>
        <p class="hint">Bust at the fullest point, waist just above the navel, hip at the fullest point. No tape? Measure a kurta that fits you well and add 2 inches.</p>
      </div>
      <p class="lbl">How do you like your kurtas to fit?</p>
      <div class="seg fitp"><button data-f="snug" aria-pressed="false">Snug</button><button data-f="regular" aria-pressed="true">Regular</button><button data-f="relaxed" aria-pressed="false">Relaxed</button></div>
      <button class="btn btn-ink fs-go">Find my size</button>
      <div class="fs-res" aria-live="polite"></div>
      <p class="hint">Not sure? <a href="${wa('Hi! Can you help me find my size? My measurements are: ')}" target="_blank" rel="noopener">WhatsApp us your measurements</a> and the boutique will confirm.</p>`, { label: 'Find my size', cls: 'sheet-narrow' });
    const el = s.el; let mode = 'usual', unit = 'in', fit = 'regular';
    $$('[data-m]', el).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('[data-m]', el).forEach(x => x.setAttribute('aria-selected', x === b)); $$('.fs-pane', el).forEach(p => p.hidden = p.dataset.p !== mode); });
    $$('[data-u]', el).forEach(b => b.onclick = () => { unit = b.dataset.u; $$('[data-u]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $$('[data-f]', el).forEach(b => b.onclick = () => { fit = b.dataset.f; $$('[data-f]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); });
    $('.fs-go', el).onclick = () => {
      const q = { fitPref: fit, silhouette: sil, reviewBias: bias };
      if (mode === 'usual') { q.usualSize = $('[name=usual]', el).value; q.usualBrand = $('[name=brand]', el).value; }
      else { const f = unit === 'cm' ? 1 / 2.54 : 1; ['bust', 'waist', 'hip'].forEach(k => { const v = parseFloat($(`[name=${k}]`, el).value); if (v) q[k] = Math.round(v * f * 10) / 10; }); }
      const r = GTSize.find(q), out = $('.fs-res', el);
      if (!r) { out.innerHTML = '<p class="err">Add at least one measurement.</p>'; return; }
      if (!r.size) { out.innerHTML = `<p>${esc(r.note)}</p>`; return; }
      out.innerHTML = `<div class="fs-card"><span>We recommend</span><b>${r.size}</b><p>${esc(r.note)}</p>${product ? `<p class="muted">${esc(GTSize.fitSummary(product).text)}.</p>` : ''}<button class="btn btn-brass fs-use">Use size ${r.size}</button></div>`;
      $('.fs-use', el).onclick = () => { GTSize.setMySize(r.size); refreshHeader(); onPick && onPick(r.size); s.close(); toast(`Saved: your size is <b>${r.size}</b>. We'll remember it.`); };
    };
  }

  /* ---------- product card ---------- */
  function card(p, { eager = false, showMatch = true } = {}) {
    const m = showMatch ? Edit.matchOf(p) : null, my = GTSize.mySize(), c = colorOf(p), pc = off(p);
    const low = my && p.stock[my] > 0 && p.stock[my] <= 3 ? `<span class="low">Only ${p.stock[my]} left in ${my}</span>` : '';
    const badge = m ? `<span class="badge b-match" title="${esc(m.reason)}">${m.pct}% match</span>` : p.isNew ? '<span class="badge">New</span>' : p.bestseller ? '<span class="badge b-loved">Most loved</span>' : '';
    const cmp = Compare.has(p.id);
    return `<article class="card" data-id="${p.id}">
      <a class="c-media" href="product.html?id=${p.id}" aria-label="${esc(p.name)}">
        <img src="${img(p.thumb)}" alt="${esc(p.name)} in ${esc(colorName(p).toLowerCase())}" width="480" height="600" ${eager ? '' : 'loading="lazy"'} decoding="async">
        ${p.images[1] && p.category !== 'Bridal' ? `<img class="c-alt" src="${img(p.images[1])}" alt="" width="480" height="600" loading="lazy" decoding="async">` : ''}
      </a>${badge}
      <button class="c-heart" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${GTCart.wishHas(p.id)}">${I.heart}</button>
      <button class="c-cmp" aria-label="Compare ${esc(p.name)}" aria-pressed="${cmp}">${I.cmp}<span>${cmp ? 'Comparing' : 'Compare'}</span></button>
      <div class="c-body">
        <a class="c-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
        <div class="price"><b>${fmt(p.price)}</b>${pc ? `<s>${fmt(p.mrp)}</s><em>${pc}% off</em>` : ''}</div>
        <div class="c-meta"><i class="sw${c.multi ? ' multi' : ''}" style="--c:${c.hex}"></i>${esc(colorName(p))} · ${esc(p.fabric)}</div>
        ${m ? `<p class="c-why">${esc(m.reason)}</p>` : ''}${low}
      </div></article>`;
  }
  function bindCards(root = document) {
    root.addEventListener('click', e => {
      const h = e.target.closest('.c-heart');
      if (h) { e.preventDefault(); const id = h.closest('[data-id]').dataset.id, on = GTCart.wishToggle(id); h.setAttribute('aria-pressed', on); toast(on ? 'Saved to your wishlist' : 'Removed from wishlist'); return; }
      const c = e.target.closest('.c-cmp');
      if (c) { e.preventDefault(); Compare.toggle(c.closest('[data-id]').dataset.id); }
    });
  }

  /* ---------- compare (any 2 pieces) ---------- */
  const Compare = {
    ids: () => store.get('compare', []).filter(byId),
    has: id => Compare.ids().includes(id),
    toggle(id) {
      let ids = Compare.ids();
      if (ids.includes(id)) ids = ids.filter(x => x !== id);
      else { ids.push(id); if (ids.length > 2) { const gone = byId(ids.shift()); toast(`Swapped out ${esc(gone.name)}: compare holds 2 pieces`); } }
      store.set('compare', ids); Compare.sync();
      if (ids.length === 2) Compare.open();
    },
    sync() {
      const ids = Compare.ids();
      $$('.c-cmp').forEach(b => { const on = ids.includes(b.closest('[data-id]').dataset.id); b.setAttribute('aria-pressed', on); $('span', b).textContent = on ? 'Comparing' : 'Compare'; });
      $$('[data-cmp-btn]').forEach(b => { const on = ids.includes(b.dataset.cmpBtn); b.setAttribute('aria-pressed', on); b.lastChild.textContent = on ? ' Comparing' : ' Compare'; });
      let t = $('.cmp-tray');
      document.body.classList.toggle('has-tray', ids.length > 0);
      if (!ids.length) { t && t.classList.remove('on'); return; }
      if (!t) { t = document.createElement('div'); t.className = 'cmp-tray'; t.setAttribute('role', 'region'); t.setAttribute('aria-label', 'Compare tray'); document.body.appendChild(t); }
      const slot = id => { const p = byId(id); return p ? `<span class="ct-slot"><img src="${img(p.thumb)}" alt="" width="40" height="50"><button aria-label="Remove ${esc(p.name)} from compare" data-rm="${id}">${I.x}</button></span>` : '<span class="ct-slot ct-empty">+</span>'; };
      t.innerHTML = `${slot(ids[0])}${slot(ids[1])}<p>${ids.length === 1 ? 'Pick one more to compare' : 'Ready to compare'}</p><button class="btn btn-ink btn-sm" ${ids.length < 2 ? 'disabled' : ''} data-open>Compare</button>`;
      t.classList.add('on');
      $$('[data-rm]', t).forEach(b => b.onclick = () => Compare.toggle(b.dataset.rm));
      $('[data-open]', t).onclick = () => Compare.open();
    },
    open() {
      const ps = Compare.ids().map(byId); if (ps.length < 2) return;
      const pin = store.get('pin', '506001'), my = GTSize.mySize();
      const del = p => { const r = GTDelivery.estimate(pin, p); return r.ok ? `${GTDelivery.fmtDate(r.from)} – ${GTDelivery.fmtDate(r.to)}` : ''; };
      const fitTxt = p => ({ anarkali: 'Flared, fitted at the bodice', aline: 'A-line, easy at the hip', straight: 'Straight, relaxed', fitted: 'Fitted' }[GTSize.silhouette(p)]) + '. ' + GTSize.fitSummary(p).text + '.';
      const cheaper = ps[0].price === ps[1].price ? -1 : ps[0].price < ps[1].price ? 0 : 1;
      const rows = [
        ['Price', p => `<b>${fmt(p.price)}</b>${off(p) ? ` <s>${fmt(p.mrp)}</s> <em>${off(p)}% off</em>` : ''}`],
        ['Fabric', p => esc(p.fabric)], ['Work', p => esc(p.work)], ['In the set', p => esc(p.pieces)],
        ['Fit', p => esc(fitTxt(p))], ['Colour', p => `<i class="sw${colorOf(p).multi ? ' multi' : ''}" style="--c:${colorOf(p).hex}"></i> ${esc(colorName(p))} · ${MOODS[colorOf(p).mood].label}`],
        ['Sizes in stock', p => `<span class="cmp-sizes">${sortSizes(p.sizes).map(z => `<i class="${p.stock[z] > 0 ? '' : 'out'}${z === my ? ' mine' : ''}">${z}</i>`).join('')}</span>`],
        ['Delivery to ' + pin, p => esc(del(p))], ['Best for', p => esc((p.occasion || []).join(', '))],
        ['Rating', p => `${p.rating} ★ (${p.reviewCount})`]
      ];
      const m = ps.map(p => Edit.matchOf(p));
      const s = sheet(`<p class="eyebrow">Side by side</p><h2 class="h2">Compare your two picks</h2>
        <div class="cmp-grid">
          ${ps.map((p, i) => `<div class="cmp-head"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="480" height="600"></a>${m[i] ? `<span class="badge b-match">${m[i].pct}% match</span>` : ''}<a class="cmp-name" href="product.html?id=${p.id}">${esc(p.name)}</a>${i === cheaper ? '<span class="cmp-flag">Lower price</span>' : ''}</div>`).join('')}
          ${rows.map(([l, f]) => `<div class="cmp-l">${l}</div>${ps.map(p => `<div class="cmp-v">${f(p)}</div>`).join('')}`).join('')}
          ${ps.map(p => `<div class="cmp-act">${my && p.stock[my] > 0 ? `<button class="btn btn-ink btn-sm" data-add="${p.id}">Add in ${my}</button>` : `<a class="btn btn-ink btn-sm" href="product.html?id=${p.id}">Choose size</a>`}</div>`).join('')}
        </div>
        <button class="link cmp-clear">Clear compare</button>`, { label: 'Compare two pieces', cls: 'sheet-wide' });
      $$('[data-add]', s.el).forEach(b => b.onclick = () => { GTCart.add(b.dataset.add, { size: my }); s.close(); Drawer.open(b.dataset.add); });
      $('.cmp-clear', s.el).onclick = () => { store.set('compare', []); Compare.sync(); s.close(); };
    }
  };

  /* ---------- mini-bag drawer ---------- */
  const Drawer = {
    open(justAdded) {
      const its = GTCart.items(), t = GTCart.totals();
      const p = justAdded && byId(justAdded);
      const s = sheet(`<p class="eyebrow">${p ? 'Added to your bag' : 'Your bag'}</p><h2 class="h2">${its.length ? `${GTCart.count()} piece${GTCart.count() > 1 ? 's' : ''} in your bag` : 'Your bag is empty'}</h2>
        ${its.length ? `${shipBar(t)}<ul class="mini">${its.map(l => `<li><img src="${img(l.product.thumb)}" alt="" width="60" height="75"><div><a href="product.html?id=${l.id}">${esc(l.product.name)}</a><span>Size ${esc(l.size || '–')} · Qty ${l.qty}</span></div><b>${fmt(l.lineTotal)}</b></li>`).join('')}</ul>
        <div class="mini-tot"><span>Subtotal</span><b>${fmt(t.subtotal - t.discount)}</b></div>
        <div class="mini-act"><a class="btn btn-line" href="cart.html">View bag</a><button class="btn btn-ink" data-co>Checkout</button></div>`
        : `<p class="muted">Take the style quiz and we'll find pieces in your size.</p><a class="btn btn-ink" href="index.html#studio">Take the style quiz</a>`}`, { label: 'Your bag', cls: 'sheet-side' });
      const co = $('[data-co]', s.el); if (co) co.onclick = goCheckout;
    }
  };
  function shipBar(t) {
    const pct = Math.round(t.freeShipProgress * 100);
    return `<div class="ship" data-note="ship"><p>${t.toFreeShip > 0 ? `Add <b>${fmt(t.toFreeShip)}</b> more for free shipping` : '<b>You have unlocked free shipping</b>'}</p><div class="tape" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Progress to free shipping"><span style="width:${pct}%"></span></div></div>`;
  }

  /* ---------- reels: autoplay only in view, max 2 at once, reduced-motion = poster + play ---------- */
  const playing = [];
  function playV(v) { if (playing.includes(v)) return; while (playing.length >= 2) { const o = playing.shift(); o.pause(); } const pr = v.play(); playing.push(v); if (pr && pr.catch) pr.catch(() => { }); }
  function pauseV(v) { v.pause(); const i = playing.indexOf(v); if (i > -1) playing.splice(i, 1); }
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (v.dataset.manual) return; e.isIntersecting && e.intersectionRatio >= .55 ? playV(v) : pauseV(v); }), { threshold: [0, .55, 1] }) : null;
  function reel(v, { cls = '' } = {}) {
    return `<div class="reel ${cls}"><video muted playsinline loop preload="none" poster="${img(v.poster)}" src="${img(v.src)}" aria-label="${esc(v.title)}" width="404" height="720"></video><button class="reel-play" aria-label="Play video: ${esc(v.title)}">${I.play}</button></div>`;
  }
  function bindReels(root = document) {
    $$('.reel', root).forEach(r => {
      const v = $('video', r), b = $('.reel-play', r);
      if (reduce || !vio) { r.classList.add('paused'); v.dataset.manual = '1'; }
      else vio.observe(v);
      v.addEventListener('play', () => r.classList.remove('paused')); v.addEventListener('pause', () => r.classList.add('paused'));
      b.onclick = () => { v.dataset.manual = '1'; v.paused ? playV(v) : pauseV(v); };
      r.classList.add('paused');
    });
  }

  /* ---------- reveal on scroll ---------- */
  function reveals() {
    if (reduce || !('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv').forEach(e => io.observe(e));
  }

  window.GT4 = { $, $$, esc, img, fmt, store, reduce, I, COLORS, MOODS, OCC, SIL, colorOf, spectrum, match, buildEdit, Edit, viewed, sortSizes, byId, wa, off,
    colorName, card, bindCards, Compare, Drawer, shipBar, sheet, sizeFinder, toast, reel, bindReels, reveals, goCheckout, refreshHeader, SIZE_ORDER };

  header(); footer(); waFloat(); bindCards();
  document.addEventListener('DOMContentLoaded', () => { Compare.sync(); reveals(); });
})();
