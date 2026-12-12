/* Quiet Olive: shared shell (header, drawer, modals, cards, size helper). */
(function () {
  const D = GT_DATA, C = GTCart, B = D.brand, fmt = C.fmt;
  document.documentElement.classList.add('js');
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const img = GT_IMG, byId = C.byId;
  const ICON = {
    bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
    heart: '<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.6 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><path d="M4 9h16M4 15h16"/></svg>',
    x: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    l: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
    r: '<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
    swap: '<svg viewBox="0 0 24 24"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    truck: '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/></svg>',
    lock: '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>',
    cash: '<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="10" rx="1"/><circle cx="12" cy="12" r="2.4"/></svg>',
    needle: '<svg viewBox="0 0 24 24"><path d="M5 19L19 5M15 4l5 5M7 17l-2 2"/></svg>',
    pin: '<svg viewBox="0 0 24 24"><path d="M12 21s6-5.3 6-10a6 6 0 00-12 0c0 4.7 6 10 6 10z"/><circle cx="12" cy="11" r="2"/></svg>',
    wa: '<svg viewBox="0 0 24 24"><path d="M12 2.5a9.5 9.5 0 00-8.2 14.3L2.5 21.5l4.8-1.2A9.5 9.5 0 1012 2.5zm0 1.8a7.7 7.7 0 11-3.9 14.4l-.3-.2-2.8.7.8-2.7-.2-.3A7.7 7.7 0 0112 4.3zm-3 3.4c-.3 0-.6.1-.8.4-.4.5-.9 1.200-.5 2.300.5 1.400 2 3.100 3.800 4.100 1.400.8 2.300.9 3 .7.600-.2 1.200-.7 1.300-1.300 0-.2.100-.4 0-.5l-1.800-.9c-.2-.1-.4 0-.6.200l-.6.700c-.1.100-.3.200-.5.100-1.100-.5-2-1.300-2.600-2.400-.1-.2 0-.3.100-.5l.4-.5c.1-.2.100-.3 0-.5l-.7-1.600c-.1-.3-.3-.4-.6-.4z"/></svg>'
  };
  const waLink = msg => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
  const sizeIdx = s => GTSize.chart.sizes.findIndex(x => x.size === s);
  const sortSizes = a => [...a].sort((x, y) => sizeIdx(x) - sizeIdx(y));
  const lowStock = p => { const e = Object.entries(p.stock || {}).filter(([, v]) => v > 0 && v <= 3); return e.length ? e : null; };
  const priceHTML = p => `<div class="price"><span>${fmt(p.price)}</span>${p.mrp && p.mrp > p.price ? `<s>${fmt(p.mrp)}</s><span class="off">${Math.round((1 - p.price / p.mrp) * 100)}% off</span>` : ''}</div>`;
  const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));

  function card(p, opts = {}) {
    const second = p.images[1];
    const tag = p.category === 'Bridal' ? 'Bridal' : p.isNew ? 'New' : p.bestseller ? 'Bestseller' : '';
    const sm = my => my;
    return `<article class="card ${opts.cls || ''}">
      <a href="product.html?id=${esc(p.id)}" aria-label="${esc(p.name)}"><div class="ph">${tag ? `<span class="tag">${tag}</span>` : ''}
        <img class="i1" src="${img(p.thumb || p.images[0])}" alt="${esc(p.name)}" width="480" height="600" loading="${opts.eager ? 'eager' : 'lazy'}">
        ${second ? `<img class="i2" src="${img(second)}" alt="" width="1080" height="1350" loading="lazy">` : ''}</div></a>
      ${heartBtn(p.id)}
      <div class="meta"><a class="nm" href="product.html?id=${esc(p.id)}">${esc(p.name)}</a>${priceHTML(p)}${opts.showLow && lowStock(p) ? `<span class="low">Only ${lowStock(p)[0][1]} left in ${lowStock(p)[0][0]}</span>` : ''}</div></article>`;
  }
  function heartBtn(id) {
    const on = C.wishHas(id);
    return `<button class="ib heart" data-wish="${esc(id)}" aria-pressed="${on}" aria-label="Save to wishlist">${ICON.heart}</button>`;
  }

  /* ---- shell ---- */
  const page = document.body.dataset.page;
  const nav = [['Shop all', 'shop.html'], ['New', 'shop.html?new=1'], ['Festive', 'shop.html?occ=Festive'], ['Plus size', 'shop.html?cat=Plus%20Size'], ['Bridal', 'shop.html?cat=Bridal'], ['Our story', 'index.html#story']];
  const logoImg = `<img src="${img(B.logo)}" alt="${B.name} ${B.by}" width="120" height="61">`;
  $('#hdr').outerHTML = `<a class="skip" href="#main">Skip to content</a>
  <div class="ann"><span>Free shipping above ${fmt(D.settings.freeShipAt)}</span><span>Cash on delivery</span><span>${D.settings.returnDays}-day easy exchange</span></div>
  <header class="hdr" id="hdr"><div class="wrap hdr-in">
    <div class="nav-wrap"><button class="ib menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false">${ICON.menu}</button>
      <nav class="nav" aria-label="Main">${nav.slice(0, 5).map(n => `<a href="${n[1]}">${n[0]}</a>`).join('')}</nav></div>
    <a class="logo" href="index.html" aria-label="${B.name} ${B.by}, home">${logoImg}</a>
    <div class="hdr-r"><button class="ib" id="savedBtn" aria-label="Saved pieces">${ICON.heart}<span class="badge" id="wcount"></span></button>
      <button class="ib" id="bagBtn" aria-label="Open bag">${ICON.bag}<span class="badge" id="bcount"></span></button></div></div></header>
  <div class="mnav" id="mnav" aria-hidden="true"><div class="top">${logoImg.replace('<img', '<img style="height:40px;width:auto"')}<button class="ib" id="mClose" aria-label="Close menu">${ICON.x}</button></div>
    ${nav.map(n => `<a class="big" href="${n[1]}">${n[0]}</a>`).join('')}
    <div class="foot">${B.address}<br>${B.hours}</div></div>`;
  const f = $('#ftr');
  if (f) f.outerHTML = `<footer class="ftr"><div class="wrap"><div class="f-grid">
    <div><img src="${img(B.logo)}" alt="" width="150" height="76" style="height:64px;width:auto"><p class="big">${B.tagline}.</p>
      <a class="btn" href="${waLink('Hi GoodThreads, I would like some help choosing.')}">Chat on WhatsApp</a></div>
    <div><h4>Shop</h4><ul>${D.categories.map(c => `<li><a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a></li>`).join('')}</ul></div>
    <div><h4>Help</h4><ul><li><a href="shop.html">All pieces</a></li><li><a href="cart.html">Your bag</a></li><li><a href="index.html#story">Our story</a></li><li><a href="${waLink('Hi GoodThreads, I have a question about sizing.')}">Size help</a></li></ul></div>
    <div><h4>Visit</h4><ul><li><a href="${waLink('Hi GoodThreads')}">WhatsApp +91 90305 03062</a></li><li><a href="https://instagram.com/${B.instagram}" rel="noopener">Instagram @${B.instagram}</a></li><li style="padding-top:6px;font-size:14px">${B.address}</li><li style="font-size:14px">${B.hours}</li></ul></div></div>
    <div class="fine"><span>© ${B.name} ${B.by}</span><span>Design concept for GoodThreads · sample reviews</span></div></div></footer>`;
  document.body.insertAdjacentHTML('beforeend', `<a class="wa" href="${waLink('Hi GoodThreads, I am browsing your site and need help.')}" aria-label="Chat on WhatsApp" rel="noopener">${ICON.wa}</a>
  <div class="scrim" id="scrim"></div>
  <aside class="drawer" id="drawer" aria-label="Shopping bag" aria-hidden="true"><div class="dr-h"><div class="tabs"><button class="chip on" data-tab="bag">Bag</button><button class="chip" data-tab="saved">Saved</button></div><button class="ib" id="drClose" aria-label="Close">${ICON.x}</button></div>
    <div class="dr-b" id="drBody"></div><div class="dr-f" id="drFoot"></div></aside><div class="toast" id="toast" role="status"></div>`);
  $('#main') || (document.querySelector('main') || {}).setAttribute?.('id', 'main');
  $$('.nav a').forEach(a => { if (location.href.includes(a.getAttribute('href')) && a.getAttribute('href') !== 'shop.html') a.setAttribute('aria-current', 'page'); });
  addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', scrollY > 10), { passive: true });

  const mnav = $('#mnav');
  function menu(o) { mnav.classList.toggle('open', o); mnav.setAttribute('aria-hidden', !o); $('#menuBtn').setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; if (o) $('#mClose').focus(); }
  $('#menuBtn').onclick = () => menu(true); $('#mClose').onclick = () => menu(false);
  $$('a', mnav).forEach(a => a.addEventListener('click', () => menu(false)));

  function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2400); }

  /* ---- generic modal ---- */
  function modal(html, cls = '') {
    const d = document.createElement('dialog'); d.className = 'md ' + cls;
    d.innerHTML = `<button class="ib md-x" aria-label="Close">${ICON.x}</button><div class="md-in">${html}</div>`;
    document.body.appendChild(d); d.showModal();
    const close = () => { d.close(); d.remove(); };
    $('.md-x', d).onclick = close;
    d.addEventListener('click', e => { if (e.target === d) close(); });
    d.addEventListener('close', () => d.remove());
    d.close_ = close; return d;
  }

  /* ---- drawer ---- */
  let tab = 'bag', lastFocus = null;
  function drawer(o, t) {
    const dr = $('#drawer'); if (t) tab = t;
    if (o) { lastFocus = document.activeElement; renderDrawer(); }
    dr.classList.toggle('on', o); $('#scrim').classList.toggle('on', o); dr.setAttribute('aria-hidden', !o);
    if (o) setTimeout(() => $('#drClose').focus(), 50); else lastFocus && lastFocus.focus && lastFocus.focus();
  }
  function shipHTML(t) {
    const done = t.toFreeShip <= 0 && t.subtotal > 0;
    return `<div class="ship"><span>${t.subtotal === 0 ? `Free shipping above ${fmt(t.freeShipAt)}` : done ? '<b>You have free shipping.</b>' : `Add <b>${fmt(t.toFreeShip)}</b> more for free shipping`}</span><div class="tr" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(t.freeShipProgress * 100)}"><i style="width:${t.freeShipProgress * 100}%"></i></div></div>`;
  }
  function lineHTML(l, mini) {
    const p = l.product;
    return `<div class="ln" data-key="${esc(l.key)}"><a href="product.html?id=${esc(p.id)}" class="ph"><img src="${img(p.thumb)}" alt="${esc(p.name)}" loading="lazy" width="150" height="188"></a>
      <div><a class="nm" href="product.html?id=${esc(p.id)}">${esc(p.name)}</a>
      <div class="sub">${l.size ? 'Size ' + esc(l.size) : ''} ${p.alterations ? '· free alterations' : ''}</div>
      <div class="row"><div class="qty"><button data-q="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button data-q="1" aria-label="Increase quantity">+</button></div><b>${fmt(l.lineTotal)}</b></div>
      <div class="acts">${mini ? '' : `<button data-save>Save for later</button>`}<button data-rm>Remove</button></div></div></div>`;
  }
  function renderDrawer() {
    $$('.dr-h .chip').forEach(c => c.classList.toggle('on', c.dataset.tab === tab));
    const b = $('#drBody'), ft = $('#drFoot');
    if (tab === 'saved') {
      const w = C.wishItems();
      b.innerHTML = w.length ? w.map(p => `<div class="ln"><a href="product.html?id=${esc(p.id)}" class="ph"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="150" height="188"></a><div><a class="nm" href="product.html?id=${esc(p.id)}">${esc(p.name)}</a><div class="sub">${fmt(p.price)}</div><div class="acts"><a class="link" href="product.html?id=${esc(p.id)}">View</a><button data-unwish="${esc(p.id)}">Remove</button></div></div></div>`).join('') : `<div class="mini-e"><p>Nothing saved yet.</p><p class="muted" style="font-family:var(--sans);font-size:14px;margin-top:6px">Tap the heart on any piece to keep it here.</p></div>`;
      ft.style.display = 'none'; return;
    }
    ft.style.display = '';
    const its = C.items(), t = C.totals();
    if (!its.length) {
      b.innerHTML = `<div class="mini-e"><p>Your bag is empty.</p><p class="muted" style="font-family:var(--sans);font-size:14px;margin:6px 0 20px">Start with something people keep coming back for.</p><a class="btn" href="shop.html">Shop bestsellers</a></div>`; ft.style.display = 'none'; return;
    }
    b.innerHTML = shipHTML(t) + its.map(l => lineHTML(l, true)).join('');
    ft.innerHTML = `<div class="sum" style="margin-bottom:14px"><div class="r"><span>Subtotal</span><b>${fmt(t.subtotal)}</b></div><div class="r muted"><span>Shipping and discounts at checkout</span></div></div>
      <a class="btn block" href="cart.html">View bag and checkout</a>`;
  }
  function lineEvents(root, after) {
    root.addEventListener('click', e => {
      const ln = e.target.closest('.ln[data-key]'); if (!ln) return; const key = ln.dataset.key;
      const q = e.target.closest('[data-q]');
      if (q) { const l = C.items().find(x => x.key === key); C.setQty(key, l.qty + +q.dataset.q); }
      else if (e.target.closest('[data-rm]')) C.remove(key);
      else if (e.target.closest('[data-save]')) { C.saveForLater(key); toast('Saved for later'); }
      after && after();
    });
  }
  $('#drBody').addEventListener('click', e => { const u = e.target.closest('[data-unwish]'); if (u) { C.wishToggle(u.dataset.unwish); } });
  lineEvents($('#drBody'));
  $$('.dr-h .chip').forEach(c => c.onclick = () => { tab = c.dataset.tab; renderDrawer(); });
  $('#bagBtn').onclick = () => drawer(true, 'bag'); $('#savedBtn').onclick = () => drawer(true, 'saved');
  $('#drClose').onclick = () => drawer(false); $('#scrim').onclick = () => drawer(false);
  addEventListener('keydown', e => { if (e.key === 'Escape') { drawer(false); menu(false); } });

  function badges() {
    const n = C.count(), w = C.wishItems().length;
    $('#bcount').textContent = n; $('#bcount').classList.toggle('on', n > 0);
    $('#wcount').textContent = w; $('#wcount').classList.toggle('on', w > 0);
    $('#bagBtn').setAttribute('aria-label', `Open bag, ${n} item${n === 1 ? '' : 's'}`);
    $$('[data-wish]').forEach(b => b.setAttribute('aria-pressed', C.wishHas(b.dataset.wish)));
    if ($('#drawer').classList.contains('on')) renderDrawer();
  }
  C.onChange(badges); badges();
  document.addEventListener('click', e => {
    const w = e.target.closest('[data-wish]');
    if (w) { e.preventDefault(); const on = C.wishToggle(w.dataset.wish); toast(on ? 'Saved to your wishlist' : 'Removed from wishlist'); }
  });

  /* ---- scroll reveal ---- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .05 }) : null;
  function reveal(root = document) { $$('.rv,.rv-img', root).forEach(el => io ? io.observe(el) : el.classList.add('in')); }

  /* ---- checkout demo ---- */
  function checkoutDemo() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return; 
    const t = C.totals();
    modal(`<h3>Demo checkout</h3><p class="muted" style="margin:10px 0 18px">In the live build, checkout would continue to Shopify and a secure payment gateway (UPI, cards, COD). This is a design concept, so nothing is charged.</p><div class="sum"><div class="r"><span>Order total</span><b>${fmt(t.total)}</b></div></div><p style="margin-top:18px"><button class="btn block" onclick="this.closest('dialog').close_()">Back to bag</button></p>`);
  }

  /* ---- size helper modal (find my size + chart) ---- */
  function sizeModal(p, startTab, onPick) {
    const sil = p ? GTSize.silhouette(p) : 'straight', bias = p ? GTSize.fitSummary(p).bias : 0;
    let tabN = startTab || 'find', unit = 'in', basis = 'body', pick = null;
    const d = modal('', 'szm');
    const brands = Object.keys(GTSize.chart.usualSizeMap);
    const draw = () => {
      const cm = unit === 'cm', conv = v => cm ? Math.round(v * 2.54) : v;
      const my = pick || GTSize.mySize();
      let h = `<h3>Find your size</h3><p class="muted" style="font-size:13px">Free alterations at our Hanamkonda boutique if you are between sizes.</p>
      <div class="tabs"><button class="chip ${tabN === 'find' ? 'on' : ''}" data-t="find">Find my size</button><button class="chip ${tabN === 'chart' ? 'on' : ''}" data-t="chart">Size chart</button></div>`;
      if (tabN === 'find') {
        h += `<form id="sf"><div class="f-g"><label>Bust (in)<input name="bust" inputmode="decimal" placeholder="36"></label><label>Waist (in)<input name="waist" inputmode="decimal" placeholder="30"></label><label>Hip (in)<input name="hip" inputmode="decimal" placeholder="39"></label></div>
        <p class="lab" style="margin:14px 0 6px">No tape handy? Pick your usual size</p>
        <div class="f-g" style="grid-template-columns:1fr 1fr"><label>Usual size<select class="sel" name="usual" style="width:100%;margin-top:4px"><option value="">Choose</option>${GTSize.chart.sizes.map(s => `<option>${s.size}</option>`).join('')}</select></label>
        <label>Brand<select class="sel" name="brand" style="width:100%;margin-top:4px"><option value="">Any</option>${brands.map(b => `<option>${b}</option>`).join('')}</select></label></div>
        <p class="lab" style="margin:14px 0 6px">Fit preference</p><div class="tabs" style="margin-top:0">${['snug', 'regular', 'relaxed'].map((f, i) => `<label class="chip ${i === 1 ? 'on' : ''}" style="cursor:pointer"><input type="radio" name="fit" value="${f}" ${i === 1 ? 'checked' : ''} class="sr">${f[0].toUpperCase() + f.slice(1)}</label>`).join('')}</div>
        <button class="btn block" type="submit">Find my size</button></form><div id="sres" aria-live="polite"></div>`;
      } else {
        h += `<div class="tabs" style="margin-top:0"><button class="chip ${basis === 'body' ? 'on' : ''}" data-b="body">Body</button><button class="chip ${basis === 'garment' ? 'on' : ''}" data-b="garment">Garment</button><span style="flex:1"></span><button class="chip ${unit === 'in' ? 'on' : ''}" data-u="in">in</button><button class="chip ${unit === 'cm' ? 'on' : ''}" data-u="cm">cm</button></div>
        <div style="overflow-x:auto"><table class="sc"><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr>
        ${GTSize.chart.sizes.filter(s => !p || p.sizes.includes(s.size) || true).map(s => { const r = basis === 'garment' ? GTSize.garment(s, sil) : s; return `<tr class="${my === s.size ? 'me' : ''}"><td><b>${s.size}</b></td><td>${conv(r.bust)}</td><td>${conv(r.waist)}</td><td>${conv(r.hip)}</td><td>${conv(r.shoulder)}</td></tr>`; }).join('')}</table></div>
        <ol class="how"><li><b>Bust:</b> around the fullest part, tape level at the back.</li><li><b>Waist:</b> at your natural waist, the narrowest point.</li><li><b>Hip:</b> around the fullest part of your hips.</li><li>Between sizes? Choose the larger. Side seams have ${GTSize.chart.seamAllowance}" extra, and alterations at our boutique are free.</li></ol>`;
      }
      $('.md-in', d).innerHTML = h; bind();
    };
    const bind = () => {
      $$('[data-t]', d).forEach(b => b.onclick = () => { tabN = b.dataset.t; draw(); });
      $$('[data-b]', d).forEach(b => b.onclick = () => { basis = b.dataset.b; draw(); });
      $$('[data-u]', d).forEach(b => b.onclick = () => { unit = b.dataset.u; draw(); });
      $$('input[name=fit]', d).forEach(r => r.onchange = () => $$('label.chip', d).forEach(l => l.classList.toggle('on', l.querySelector('input').checked)));
      const f = $('#sf', d);
      if (f) f.onsubmit = e => {
        e.preventDefault(); const v = Object.fromEntries(new FormData(f));
        const r = GTSize.find({ bust: +v.bust || 0, waist: +v.waist || 0, hip: +v.hip || 0, usualSize: v.usual || undefined, usualBrand: v.brand || undefined, fitPref: v.fit, silhouette: sil, reviewBias: bias });
        const out = $('#sres', d);
        if (!r) { out.innerHTML = `<div class="res">Add your bust, waist and hip, or choose a usual size.</div>`; return; }
        if (!r.size) { out.innerHTML = `<div class="res">${esc(r.note)} <a class="link" href="${waLink('Hi GoodThreads, I need a made-to-measure size.')}">WhatsApp us</a></div>`; return; }
        out.innerHTML = `<div class="res"><span class="lab">We suggest</span><br><b>${r.size}</b>${r.alt ? ` <span class="muted">or ${r.alt}</span>` : ''}<p style="margin:8px 0 14px;font-size:13px">${esc(r.note)}</p><button class="btn" id="usez">Use size ${r.size}</button></div>`;
        $('#usez', d).onclick = () => { GTSize.setMySize(r.size); onPick && onPick(r.size); d.close_(); toast(`Size ${r.size} saved for every page`); };
      };
    };
    draw(); return d;
  }

  /* ---- bridal fitting modal ---- */
  function fittingModal(p) {
    const d = modal(`<h3>Book a fitting</h3><p class="muted" style="font-size:13px">${p ? esc(p.name) + '. ' : ''}Bridal pieces are altered to you. Choose how you would like to start.</p>
    <form id="ff"><div class="opts"><label><input type="radio" name="m" value="in-store at our Hanamkonda boutique" checked><span><b>In-store fitting</b><br><span class="muted">Hunter Road, Hanamkonda. 10 AM to 7 PM, every day.</span></span></label>
    <label><input type="radio" name="m" value="by video consultation"><span><b>Video consultation</b><br><span class="muted">We show you the piece live on WhatsApp video.</span></span></label></div>
    <label class="lab">Preferred day<input class="in-f" style="width:100%;margin-top:4px" name="day" placeholder="e.g. Saturday afternoon"></label>
    <button class="btn block" style="margin-top:16px" type="submit">Request on WhatsApp</button></form>`);
    $('#ff', d).onsubmit = e => { e.preventDefault(); const v = Object.fromEntries(new FormData(e.target)); window.open(waLink(`Hi GoodThreads, I would like to book a fitting ${v.m}${p ? ' for ' + p.name : ''}${v.day ? '. Preferred time: ' + v.day : ''}.`), '_blank', 'noopener'); d.close_(); };
  }

  /* ---- tiny helpers for pages ---- */
  const complete = (p, n = 4) => {
    const pool = D.products.filter(x => x.id !== p.id && x.category !== 'Bridal');
    const a = pool.filter(x => x.category !== p.category && x.occasion.some(o => p.occasion.includes(o)));
    const b = pool.filter(x => !a.includes(x) && x.bestseller);
    return [...a, ...b, ...pool].filter((x, i, ar) => ar.indexOf(x) === i).slice(0, n);
  };
  window.QO = { $, $$, esc, img, fmt, ICON, card, heartBtn, priceHTML, stars, sortSizes, lowStock, waLink, toast, modal, drawer, shipHTML, lineHTML, lineEvents, checkoutDemo, sizeModal, fittingModal, reveal, complete, D, C };
  reveal();
})();
