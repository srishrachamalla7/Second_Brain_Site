/* v7 core: occasions, event state, header/footer, drawer, modals, cards, size helpers */
(function () {
  const D = GT_DATA, P = D.products, B = D.brand, fmt = GTCart.fmt;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const byId = id => P.find(p => p.id === id);
  const img = p => GT_IMG(p);
  const NS = 'v7-occasion:';

  const I = {
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.6 5.2 5.2 0 0 1 21.3 11C19 15.6 12 20 12 20z"/></svg>',
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M2 6h11v10H2zM13 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.6"/><circle cx="16.5" cy="17.5" r="1.6"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    cod: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="11" rx="2"/><circle cx="12" cy="12.5" r="2.5"/></svg>',
    cut: '<svg viewBox="0 0 24 24"><circle cx="6" cy="7" r="2.4"/><circle cx="6" cy="17" r="2.4"/><path d="M8 8.5L20 18M8 15.5L20 6"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.2-4.6-4-4.7-4.2-.1-.2-1.100-1.500-1.100-2.800s.7-2 1-2.300c.200-.300.500-.300.700-.300h.500c.200 0 .400 0 .600.500l.800 2c.100.200.100.300 0 .500l-.400.600c-.100.100-.300.300-.1.600.200.300.800 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.300.100.500.100.600-.100l.8-1c.200-.3.400-.200.600-.100l1.900.9c.300.100.500.200.500.300.100.200.100.800-.100 1.400z"/></svg>'
  };

  /* ---------------- occasions ---------------- */
  const has = (p, t) => (p.occasion || []).includes(t);
  const txt = p => p.name + ' ' + p.color;
  const bridal = p => p.category === 'Bridal';
  const OCC = [
    { id: 'haldi', name: 'Haldi', tag: 'Sunshine yellows and marigolds', c: '#E8B630', soft: '#FBF0CB', on: '#2b2410', img: 'img/stock/festive-haldi-yellow-1.webp', pos: '50% 62%',
      test: p => !bridal(p) && /yellow|kesariya|golden|mustard|citron|haldi|sona|sunhari|marigold/i.test(txt(p)) },
    { id: 'mehendi', name: 'Mehendi', tag: 'Fresh greens, easy to dance in', c: '#6B8E3D', soft: '#E4EDD6', on: '#fff', img: 'img/stock/bridal-mehendi-hands-1.webp', pos: '40% 50%',
      test: p => !bridal(p) && /green|mint|olive|emerald|pista|peacock|meadow/i.test(txt(p)) },
    { id: 'sangeet', name: 'Sangeet', tag: 'Twirl-ready, jewel-bright', c: '#7B4B94', soft: '#EEE3F3', on: '#fff', img: 'img/brand/emerald-noor-sharara-set-2.webp', pos: '50% 30%',
      test: p => !bridal(p) && (has(p, 'Sangeet') || ['Sharara Sets', 'Anarkali Sets'].includes(p.category) || /magenta|rani|gulabi|purple|cherry/i.test(txt(p))) },
    { id: 'guest', name: 'Wedding Guest', tag: 'Elegant, never upstaging the bride', c: '#828766', soft: '#E9EADF', on: '#fff', img: 'img/brand/golden-bloom-anarkali-set-2.webp', pos: '50% 25%',
      test: p => !bridal(p) && (has(p, 'Wedding Guest') || p.category === 'Anarkali Sets' || p.category === 'Sharara Sets' || (p.category === 'Suit Sets' && p.mrp >= 4899)) },
    { id: 'reception', name: 'Wedding & Reception', tag: 'Bridal lehengas and sarees', c: '#B03A48', soft: '#F5DEE1', on: '#fff', img: 'img/stock/bridal-red-lehenga-1.webp', pos: '50% 30%',
      test: p => bridal(p) || has(p, 'Wedding') || has(p, 'Reception') },
    { id: 'festive', name: 'Festive', tag: 'Diwali to Eid, pooja to parties', c: '#C9572B', soft: '#F8E3D8', on: '#fff', img: 'img/brand/rajwadi-peacock-suit-2.webp', pos: '50% 30%',
      test: p => !bridal(p) && has(p, 'Festive') },
    { id: 'office', name: 'Office', tag: 'Polished by 9 AM', c: '#4F5D6B', soft: '#E4E8EC', on: '#fff', img: 'img/brand/mint-buti-kurti-set-2.webp', pos: '50% 25%',
      test: p => !bridal(p) && (has(p, 'Office') || p.category === 'Co-ord Sets') },
    { id: 'everyday', name: 'Everyday & Brunch', tag: 'Soft, easy, repeat-worthy', c: '#D07F86', soft: '#F8E5E6', on: '#fff', img: 'img/brand/design-1-2.webp', pos: '50% 25%',
      test: p => !bridal(p) && (has(p, 'Everyday') || has(p, 'Brunch')) }
  ];
  OCC.forEach(o => { o.items = P.filter(o.test); });
  const occ = id => OCC.find(o => o.id === id);
  // "Perfect for" tags for a product
  const perfectFor = p => OCC.filter(o => o.items.includes(p) && o.id !== 'everyday').slice(0, 4).concat(OCC.filter(o => o.id === 'everyday' && o.items.includes(p)));

  /* ---------------- event state ---------------- */
  const rd = (k, d) => { try { return JSON.parse(localStorage.getItem(NS + k)) ?? d; } catch (e) { return d; } };
  let ev = rd('ev', { occ: null, date: '', pin: '506001' });
  const subs = [];
  function setEv(patch) {
    ev = Object.assign({}, ev, patch);
    localStorage.setItem(NS + 'ev', JSON.stringify(ev));
    applyTheme(); renderEvBar(); subs.forEach(f => f(ev));
  }
  const onEv = f => subs.push(f);
  const getEv = () => ev;
  function applyTheme() {
    const o = occ(ev.occ), r = document.documentElement.style;
    r.setProperty('--tint', o ? o.c : '#6d7256'); r.setProperty('--tint-soft', o ? o.soft : '#eceee2'); r.setProperty('--tint-on', o ? o.on : '#ffffff');
    document.body.dataset.occ = o ? o.id : '';
    const hero = $('#hero'); if (hero) hero.dataset.word = o ? o.name.split(' ')[0] : 'Occasion';
    const m = $('meta[name=theme-color]'); if (m) m.content = o ? o.c : '#6d7256';
  }
  const dateOf = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, m - 1, d); };
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = n => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
  const fmtLong = s => dateOf(s).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  // arrival: the delivery window's latest day must land at least one day before the event
  function arrival(p, e = ev) {
    const est = GTDelivery.estimate(e.pin || '506001', p);
    if (!est.ok) return { ok: null, est };
    const to = new Date(est.to); to.setHours(0, 0, 0, 0);
    const ok = e.date ? to <= new Date(dateOf(e.date).getTime() - 864e5) : null;
    return { ok, to, from: est.from, est };
  }
  const inTime = (list, e = ev) => list.filter(p => arrival(p, e).ok !== false);
  const evName = () => { const o = occ(ev.occ); return o ? o.name : 'your event'; };

  function arrLine(p) {
    if (!ev.date) return '';
    const a = arrival(p); if (a.ok === null) return '';
    return a.ok ? `<div class="arr">✓ <span>Arrives by ${GTDelivery.fmtDate(a.to)}, before your event</span></div>`
      : `<div class="arr late">! <span>Arrives ${GTDelivery.fmtDate(a.to)}, after your event</span></div>`;
  }

  /* ---------------- toast ---------------- */
  let tt; function toast(m) { let t = $('#toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

  /* ---------------- cards ---------------- */
  const pct = p => p.mrp ? Math.round((1 - p.price / p.mrp) * 100) : 0;
  function priceHTML(p) { return `<div class="price"><span>${fmt(p.price)}</span>${p.mrp ? `<s>${fmt(p.mrp)}</s><span class="off">${pct(p)}% off</span>` : ''}</div>`; }
  function card(p) {
    const tags = perfectFor(p), t = ev.occ && occ(ev.occ).items.includes(p) ? occ(ev.occ) : tags[0];
    const few = Object.values(p.stock || {}).filter(n => n > 0 && n <= 3).length;
    return `<article class="card"><a class="card-img" href="product.html?id=${p.id}" aria-label="${esc(p.name)}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="300" height="400" loading="lazy">
      ${t ? `<span class="tag"><i class="dot" style="--c:${t.c}"></i>${esc(t.name.split(' ')[0])}${p.isNew ? ' · New' : ''}</span>` : ''}</a>
      <button class="heart" data-wish="${p.id}" aria-pressed="${GTCart.wishHas(p.id)}" aria-label="Save ${esc(p.name)} to wishlist">${I.heart}</button>
      <div class="card-b"><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>${priceHTML(p)}${arrLine(p)}</div></article>`;
  }
  document.addEventListener('click', e => {
    const h = e.target.closest('[data-wish]'); if (!h) return;
    e.preventDefault(); const on = GTCart.wishToggle(h.dataset.wish);
    $$(`[data-wish="${h.dataset.wish}"]`).forEach(b => b.setAttribute('aria-pressed', on)); toast(on ? 'Saved to wishlist' : 'Removed from wishlist'); updBadges();
  });

  /* ---------------- modal / scrim ---------------- */
  function scrim() { let s = $('#scrim'); if (!s) { s = document.createElement('div'); s.id = 'scrim'; s.className = 'scrim'; document.body.appendChild(s); s.addEventListener('click', closeAll); } return s; }
  function closeAll() { $$('.modal.on,.drawer.on').forEach(m => m.classList.remove('on')); scrim().classList.remove('on'); $('#mnav') && $('#mnav').classList.remove('open'); document.body.style.overflow = ''; }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); $('#zoom') && $('#zoom').classList.remove('on'); } });
  function modal(html, cls = '') {
    let m = $('#modal'); if (!m) { m = document.createElement('div'); m.id = 'modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); document.body.appendChild(m); }
    m.className = 'modal ' + cls; m.innerHTML = `<button class="x" aria-label="Close">×</button>${html}`;
    $('.x', m).onclick = closeAll; scrim().classList.add('on'); requestAnimationFrame(() => m.classList.add('on'));
    const f = $('button:not(.x),input,select', m); f && setTimeout(() => f.focus({ preventScroll: true }), 50);
    return m;
  }

  /* ---------------- planner (occasion + date + pincode) ---------------- */
  function plannerHTML() {
    const d0 = iso(addDays(1)), qs = [['This weekend', 'weekend'], ['In 1 week', 7], ['In 2 weeks', 14], ['In a month', 30]];
    return `<div class="when" id="when"><h3>When is it?</h3>
      <div class="when-row"><label class="fld">Event date<input class="inp" type="date" id="evDate" min="${d0}" value="${ev.date || ''}"></label>
      <label class="fld">Deliver to pincode<input class="inp" id="evPin" inputmode="numeric" maxlength="6" value="${esc(ev.pin || '')}" placeholder="506001" aria-label="Delivery pincode"></label></div>
      <div class="quick">${qs.map(([l, v]) => `<button class="chip" data-q="${v}">${l}</button>`).join('')}${ev.date ? '<button class="chip" data-q="clear">Clear date</button>' : ''}</div>
      <p class="when-note" id="whenNote"></p></div>`;
  }
  function bindPlanner(root) {
    const date = $('#evDate', root), pin = $('#evPin', root);
    date.addEventListener('change', () => setEv({ date: date.value }));
    pin.addEventListener('change', () => { if (/^[1-9]\d{5}$/.test(pin.value)) setEv({ pin: pin.value }); else toast('Enter a valid 6-digit pincode'); });
    $$('[data-q]', root).forEach(b => b.onclick = () => {
      const q = b.dataset.q; let d;
      if (q === 'clear') return setEv({ date: '' });
      if (q === 'weekend') { d = addDays(1); while (d.getDay() !== 6) d.setDate(d.getDate() + 1); } else d = addDays(+q);
      setEv({ date: iso(d) });
    });
  }
  function noteText() {
    if (!ev.date) return 'Add your date and we will show only what reaches you in time.';
    return `Showing pieces that reach ${esc(ev.pin)} by ${fmtLong(iso(new Date(dateOf(ev.date).getTime() - 864e5)))}, a day before your event. Sundays are not delivery days.`;
  }
  function openPlanner() {
    const body = `<h3>What's the occasion?</h3><p class="small" style="margin:0">We'll tint the shop and check delivery against your date.</p>
      <div class="opt-grid">${OCC.map(o => `<button class="opt" style="--c:${o.c}" data-o="${o.id}" aria-pressed="${ev.occ === o.id}"><i class="dot" style="--c:${o.c}"></i>${esc(o.name)}</button>`).join('')}</div>${plannerHTML()}
      <button class="btn block" id="pdone" style="margin-top:14px">Show my pieces</button>`;
    const m = modal(body);
    $$('[data-o]', m).forEach(b => b.onclick = () => { setEv({ occ: ev.occ === b.dataset.o ? null : b.dataset.o }); $$('[data-o]', m).forEach(x => x.setAttribute('aria-pressed', x.dataset.o === ev.occ)); });
    bindPlanner(m); $('#whenNote', m).textContent = noteText();
    $('#pdone', m).onclick = () => { closeAll(); if (!/index|^$/.test(document.body.dataset.page || '')) { if (document.body.dataset.page === 'shop') return; location.href = 'shop.html' + (ev.occ ? '?occ=' + ev.occ : ''); } };
  }
  function renderEvBar() {
    const bar = $('#evbar'); if (!bar) return;
    if (!ev.occ && !ev.date) { bar.hidden = true; return; }
    const o = occ(ev.occ);
    bar.hidden = false;
    bar.innerHTML = `<div class="wrap"><i class="dot" style="--c:${o ? o.c : '#6d7256'}"></i><span>Shopping for ${o ? `<b>${esc(o.name)}</b>` : 'your event'}${ev.date ? ` on <b>${fmtLong(ev.date)}</b>` : ''}</span><button class="link" id="evChange">Change</button><button class="link" id="evClear" style="margin-left:auto">Clear</button></div>`;
    $('#evChange').onclick = openPlanner; $('#evClear').onclick = () => setEv({ occ: null, date: '' });
  }

  /* ---------------- header / footer / drawer ---------------- */
  function chrome() {
    document.body.insertAdjacentHTML('afterbegin', `<a class="sr" href="#main">Skip to content</a>
    <div class="ann">Free shipping above <b>${fmt(D.settings.freeShipAt)}</b> · 7-day easy exchange · COD available</div>
    <header class="hdr"><div class="wrap hdr-in">
      <button class="ib menu-btn" id="menuBtn" aria-label="Menu">${I.menu}</button>
      <a class="logo" href="index.html" aria-label="GoodThreads by Bansal's, home"><img src="${img(B.logo)}" alt="GoodThreads by Bansal's" width="89" height="45"></a>
      <nav class="nav" aria-label="Main"><a href="shop.html">All pieces</a><a href="shop.html?occ=haldi">Haldi</a><a href="shop.html?occ=mehendi">Mehendi</a><a href="shop.html?occ=sangeet">Sangeet</a><a href="shop.html?occ=reception">Bridal</a><a href="shop.html?occ=office">Office</a></nav>
      <span class="hdr-sp"></span>
      <button class="ib" id="planBtn" aria-label="Choose occasion and date"><svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg></button>
      <a class="ib" href="shop.html?wish=1" aria-label="Wishlist">${I.heart}<span class="badge" id="wBadge"></span></a>
      <button class="ib" id="bagBtn" aria-label="Open bag">${I.bag}<span class="badge" id="cBadge"></span></button>
    </div><div id="evbar" class="evbar" hidden></div></header>
    <nav class="mnav" id="mnav" aria-label="Menu"><button class="x" id="mx" aria-label="Close menu">×</button><a href="index.html">Home</a><a href="shop.html">All pieces</a>${OCC.slice(0, 6).map(o => `<a href="shop.html?occ=${o.id}">${o.name}</a>`).join('')}<a href="cart.html">Bag</a></nav>`);
    document.body.insertAdjacentHTML('beforeend', `<footer class="foot"><div class="wrap">
      <div><img src="${img(B.logo)}" alt="GoodThreads by Bansal's" width="56" height="56"><p>${esc(B.tagline)}.</p><p>Ready-made Indian wear, sizes S to 5XL, finished in Hanamkonda.</p></div>
      <div><h4>Shop by occasion</h4>${OCC.slice(0, 5).map(o => `<a href="shop.html?occ=${o.id}">${o.name}</a>`).join('')}</div>
      <div><h4>Help</h4><a href="cart.html">Your bag</a><a href="shop.html?wish=1">Wishlist</a><p>7-day easy exchange on every order. Free alterations at our boutique.</p></div>
      <div><h4>Visit and talk to us</h4><p>${esc(B.address)}</p><p>${esc(B.hours)}</p><a href="https://wa.me/${B.whatsapp}">WhatsApp +91 90305 03062</a><a href="https://instagram.com/${B.instagram}">Instagram @${B.instagram}</a></div>
      <small style="grid-column:1/-1">Design concept for GoodThreads · sample reviews</small></div></footer>
    <a class="wa-fab" href="https://wa.me/${B.whatsapp}?text=${encodeURIComponent('Hi GoodThreads, I need help choosing an outfit.')}" aria-label="Chat on WhatsApp">${I.wa}</a>
    <aside class="drawer" id="drawer" aria-label="Your bag"></aside>`);
    $('#menuBtn').onclick = () => $('#mnav').classList.add('open'); $('#mx').onclick = () => $('#mnav').classList.remove('open');
    $('#planBtn').onclick = openPlanner; $('#bagBtn').onclick = openDrawer;
    renderEvBar(); updBadges();
  }
  function updBadges() { const c = GTCart.count(), w = GTCart.wishItems().length; $('#cBadge') && ($('#cBadge').textContent = c || ''); $('#wBadge') && ($('#wBadge').textContent = w || ''); }
  function fsHTML(t) {
    return t.toFreeShip > 0 ? `<b>Add ${fmt(t.toFreeShip)} more for free shipping</b><div class="bar"><i style="width:${Math.round(t.freeShipProgress * 100)}%"></i></div>` : `<b>✓ You've unlocked free shipping</b><div class="bar"><i style="width:100%"></i></div>`;
  }
  function renderDrawer() {
    const d = $('#drawer'); if (!d) return; const its = GTCart.items(), t = GTCart.totals();
    d.innerHTML = `<div class="dr-h"><h3>Your bag (${GTCart.count()})</h3><button class="x" style="position:static" id="drx" aria-label="Close bag">×</button></div>
    <div class="dr-b">${its.length ? `<div class="fs">${fsHTML(t)}</div>` + its.map(l => `<div class="mini"><img src="${img(l.product.thumb)}" alt=""><div><b>${esc(l.product.name)}</b><span>${l.size ? 'Size ' + l.size + ' · ' : ''}Qty ${l.qty} · ${fmt(l.lineTotal)}</span>${arrLine(l.product)}</div></div>`).join('') : '<p>Your bag is empty. Pick an occasion and we will find something lovely.</p><a class="btn" href="shop.html">Shop the occasion</a>'}</div>
    ${its.length ? `<div class="dr-f"><div class="srow tot"><span>Total</span><span>${fmt(t.total)}</span></div><a class="btn block" href="cart.html">View bag and checkout</a></div>` : ''}`;
    $('#drx').onclick = closeAll;
  }
  function openDrawer() { renderDrawer(); scrim().classList.add('on'); $('#drawer').classList.add('on'); }
  GTCart.onChange(() => { updBadges(); renderDrawer(); });

  /* ---------------- find my size + size chart ---------------- */
  function findSize(p, cb) {
    const sil = GTSize.silhouette(p);
    const m = modal(`<h3>Find my size</h3><p class="small" style="margin:0 0 8px">Takes 20 seconds. We'll remember it on every page.</p>
      <div class="seg" role="group"><button data-t="m" aria-pressed="true">My measurements</button><button data-t="u" aria-pressed="false">My usual size</button></div>
      <div id="fm"><div class="when-row"><label class="fld">Bust (in)<input class="inp" id="fb" inputmode="decimal" placeholder="36"></label><label class="fld">Waist (in)<input class="inp" id="fw" inputmode="decimal" placeholder="30"></label><label class="fld">Hip (in)<input class="inp" id="fh" inputmode="decimal" placeholder="39"></label></div></div>
      <div id="fu" hidden><div class="when-row"><label class="fld">Usual size<select class="inp" id="us">${['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'].map(s => `<option>${s}</option>`).join('')}</select></label><label class="fld">Brand<select class="inp" id="ub"><option value="">Other</option>${Object.keys(GTSize.chart.usualSizeMap).map(b => `<option>${b}</option>`).join('')}</select></label></div></div>
      <label class="fld" style="margin-top:10px">Fit preference<select class="inp" id="fp"><option value="regular">Regular</option><option value="snug">Snug</option><option value="relaxed">Relaxed, more room</option></select></label>
      <button class="btn block" id="fgo" style="margin-top:14px">Find my size</button><div id="fres" aria-live="polite"></div>`);
    let tab = 'm';
    $$('.seg button', m).forEach(b => b.onclick = () => { tab = b.dataset.t; $$('.seg button', m).forEach(x => x.setAttribute('aria-pressed', x === b)); $('#fm', m).hidden = tab !== 'm'; $('#fu', m).hidden = tab !== 'u'; });
    $('#fgo', m).onclick = () => {
      const o = { fitPref: $('#fp', m).value, silhouette: sil, reviewBias: GTSize.fitSummary(p).bias };
      if (tab === 'm') { o.bust = +$('#fb', m).value || 0; o.waist = +$('#fw', m).value || 0; o.hip = +$('#fh', m).value || 0; } else { o.usualSize = $('#us', m).value; o.usualBrand = $('#ub', m).value; }
      const r = GTSize.find(o), res = $('#fres', m);
      if (!r) { res.innerHTML = '<div class="res">Please enter at least one measurement.</div>'; return; }
      if (!r.size) { res.innerHTML = `<div class="res">${esc(r.note)}</div>`; return; }
      res.innerHTML = `<div class="res"><div class="small">We suggest</div><b>${r.size}</b><p style="margin:6px 0 10px">${esc(r.note)}</p><button class="btn block" id="use">Use size ${r.size}</button></div>`;
      $('#use', m).onclick = () => { GTSize.setMySize(r.size); closeAll(); toast('Saved: your size is ' + r.size); cb && cb(r.size); };
    };
  }
  function sizeChart(p) {
    const sil = GTSize.silhouette(p), mine = GTSize.mySize();
    const m = modal(`<h3>Size chart</h3>
      <div class="seg"><button data-u="in" aria-pressed="true">Inches</button><button data-u="cm" aria-pressed="false">cm</button></div>
      <div class="seg" style="margin-left:6px"><button data-k="body" aria-pressed="true">Body</button><button data-k="garment" aria-pressed="false">Garment</button></div>
      <div class="tbl" id="tbl"></div><p class="small">Side seams carry 1.5" extra for alterations. Free alterations at our Hanamkonda boutique.</p>
      <details class="acc"><summary>How to measure</summary><div><b>Bust</b>: around the fullest part, tape level. <b>Waist</b>: narrowest part, usually above the navel. <b>Hip</b>: fullest part, about 8 inches below the waist. Keep the tape snug but not tight, and stand relaxed.</div></details>`);
    let u = 'in', k = 'body';
    const draw = () => {
      $('#tbl', m).innerHTML = `<table class="sz"><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr>${GTSize.chart.sizes.map(r => {
        const v = k === 'body' ? r : GTSize.garment(r, sil), f = x => u === 'in' ? +(+x).toFixed(1) : Math.round(x * 2.54);
        return `<tr class="${r.size === mine ? 'me' : ''}"><td>${r.size}</td><td>${f(v.bust)}</td><td>${f(v.waist)}</td><td>${f(v.hip)}</td><td>${f(v.shoulder)}</td></tr>`;
      }).join('')}</table>`;
    };
    $$('[data-u]', m).forEach(b => b.onclick = () => { u = b.dataset.u; $$('[data-u]', m).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    $$('[data-k]', m).forEach(b => b.onclick = () => { k = b.dataset.k; $$('[data-k]', m).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    draw();
  }
  function checkoutModal() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return; 
    modal(`<h3>Demo: checkout</h3><p>In the live store, checkout would continue to Shopify and the payment gateway (UPI, cards, COD). This is a design concept, so nothing is charged.</p><button class="btn block" onclick="document.querySelector('#modal .x').click()">Got it</button>`);
  }
  const waLink = txt => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(txt)}`;

  window.V7 = { D, P, OCC, occ, $, $$, esc, byId, img, I, fmt, card, priceHTML, pct, perfectFor, arrival, arrLine, inTime, fmtLong, iso, addDays, dateOf, getEv, setEv, onEv, evName,
    toast, modal, closeAll, plannerHTML, bindPlanner, noteText, openPlanner, openDrawer, findSize, sizeChart, checkoutModal, waLink, fsHTML, updBadges, applyTheme };
  document.addEventListener('DOMContentLoaded', () => { chrome(); applyTheme(); document.body.classList.add('ready'); (window.V7PAGE || (() => { }))(); });
})();
