/* v7 pages: home, shop, product, cart */
(function () {
  const V = window.V7, { $, $$, esc, fmt, card, OCC, occ, I, img, P, D } = V;
  const pages = {};

  /* reels: play in view, max 2 at once, still poster when reduced motion */
  const playing = new Set();
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting && en.intersectionRatio > .5) {
      if (reduce() || v.parentElement.classList.contains('is-still')) return;
      v.preload = 'auto';
      if (playing.size >= 2) { const o = playing.values().next().value; o.pause(); playing.delete(o); }
      playing.add(v); const pr = v.play(); pr && pr.catch(() => playing.delete(v));
    } else { v.pause(); playing.delete(v); }
  }), { threshold: [0, .6] }) : null;
  const videoTag = v => `<video muted playsinline loop preload="none" poster="${img(v.poster)}" src="${img(v.src)}" aria-label="${esc(v.title)}"></video><button class="vplay" aria-label="Play ${esc(v.title)}">&#9654;</button>`;
  function wireVideos(root) {
    $$('video', root).forEach(v => {
      v.muted = true; const box = v.parentElement, btn = $('.vplay', box);
      if (reduce()) box.classList.add('is-still');
      btn.onclick = () => { box.classList.remove('is-still'); v.preload = 'auto'; playing.add(v); v.play().catch(() => {}); };
      vio && vio.observe(v);
    });
  }
  const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- HOME ---------- */
  pages.home = function () {
    const grid = $('#occGrid');
    grid.innerHTML = OCC.map((o, i) => `<button class="occ" style="--c:${o.c}" data-o="${o.id}" aria-pressed="false"><img src="${img(o.img)}" alt="" style="object-position:${o.pos}" ${i < 3 ? '' : 'loading="lazy"'} width="300" height="430"><span class="occ-n">${o.items.length} pieces</span><span class="occ-ck">✓</span><span class="occ-t"><b>${esc(o.name)}</b><small>${esc(o.tag)}</small></span></button>`).join('');
    const mountWhen = () => { $('#whenSlot').innerHTML = V.plannerHTML(); V.bindPlanner($('#whenSlot')); $('#whenNote').textContent = V.noteText(); };
    const refresh = () => {
      const ev = V.getEv();
      $$('.occ', grid).forEach(b => b.setAttribute('aria-pressed', b.dataset.o === ev.occ));
      const o = occ(ev.occ), base = o ? o.items : P.filter(p => p.bestseller && p.category !== 'Bridal');
      const ok = V.inTime(base), late = base.length - ok.length;
      const list = (ev.date ? ok : base).slice().sort((a, b) => (b.bestseller - a.bestseller) || (b.rating - a.rating)).slice(0, 10);
      $('#readyH').innerHTML = o ? `Ready for your <em>${esc(o.name)}</em>` : 'Our bestsellers, to begin';
      $('#readySub').textContent = !o ? 'Pick an occasion above and this shelf changes to match.' :
        ev.date ? `${ok.length} of ${base.length} pieces reach ${ev.pin} before ${V.fmtLong(ev.date)}.` : `${base.length} pieces for ${o.name}. Add a date to see what arrives in time.`;
      $('#readyRail').innerHTML = list.length ? list.map(V.card).join('') : '<div class="empty" style="flex:1">Nothing lands in time for that date. Our boutique can help with a rush: WhatsApp us.</div>';
      $('#readyMore').innerHTML = `<a class="btn ghost" href="shop.html${o ? '?occ=' + o.id : ''}">See all${o ? ' ' + esc(o.name) : ''} →</a>`;
      $('#later').innerHTML = ev.date && late > 0 ? `<div class="later">${late} more ${late === 1 ? 'piece takes' : 'pieces take'} longer than your date. <a href="${V.waLink('Hi GoodThreads, I need an outfit for ' + (o ? o.name : 'an event') + ' on ' + V.fmtLong(ev.date) + '. Can you help with a rush?')}">Ask us about a rush order</a> or visit the boutique to try on.</div>` : '';
    };
    grid.addEventListener('click', e => {
      const b = e.target.closest('.occ'); if (!b) return;
      V.setEv({ occ: V.getEv().occ === b.dataset.o ? null : b.dataset.o });
      if (matchMedia('(max-width:899px)').matches && V.getEv().occ) setTimeout(() => $('#ready').scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' }), 150);
    });
    V.onEv(() => { refresh(); mountWhen(); });
    mountWhen(); refresh();

    const drawReels = () => {
      const o = occ(V.getEv().occ), vs = D.videos.slice();
      const hit = v => o && v.productId && o.items.some(p => p.id === v.productId);
      vs.sort((a, b) => hit(b) - hit(a));
      $('#moveH').innerHTML = o ? `See <em>${esc(o.name)}</em> move` : 'See it <em>move</em>';
      $('#moveP').textContent = o ? (vs.some(hit) ? 'Reels from our studio, pieces for your occasion first.' : 'Reels from our studio, for inspiration.') : 'Our own reels, shot in our own pieces.';
      $$('video', $('#reels')).forEach(v => { vio && vio.unobserve(v); playing.delete(v); });
      $('#reels').innerHTML = vs.map(v => `<div class="reel">${videoTag(v)}<div class="reel-t"><b>${esc(v.title)}</b>${v.productId ? `<a href="product.html?id=${v.productId}">Shop this look</a>` : ''}</div></div>`).join('');
      wireVideos($('#reels'));
    };
    drawReels(); V.onEv(drawReels);

    const cats = D.categories.map(c => ({ c, p: P.find(p => p.category === c) })).filter(x => x.p);
    $('#cats').innerHTML = cats.map(x => `<a class="cat" href="shop.html?cat=${encodeURIComponent(x.c)}"><img src="${img(x.p.thumb)}" alt="" width="120" height="120" loading="lazy">${esc(x.c)}</a>`).join('') + `<a class="cat" href="shop.html?under=3000"><img src="${img(P.find(p => p.id === 'design-1').thumb)}" alt="" width="120" height="120" loading="lazy">Under ₹3,000</a>`;
    const tabs = { best: P.filter(p => p.bestseller && p.category !== 'Bridal'), fresh: P.filter(p => p.isNew && p.category !== 'Bridal') };
    const drawTab = k => { $('#tabRail').innerHTML = tabs[k].map(V.card).join(''); $$('[data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === k)); };
    $$('[data-tab]').forEach(b => b.onclick = () => drawTab(b.dataset.tab)); drawTab('best');
    $('#ugc').innerHTML = D.customers.map(c => `<div><img src="${img(c.img)}" alt="${esc(c.name)} from ${esc(c.city)} wearing GoodThreads" width="200" height="266" loading="lazy"><p>“${esc(c.quote)}”<small>${esc(c.name)}, ${esc(c.city)}</small></p></div>`).join('');
    $('#bridalLink').href = V.waLink("Hi GoodThreads, I'd like to book a bridal fitting / video consultation.");
  };

  /* ---------- SHOP ---------- */
  pages.shop = function () {
    const qs = new URLSearchParams(location.search);
    const st = { occ: qs.get('occ') || V.getEv().occ || '', cat: qs.get('cat') || '', sort: 'rec', mine: false, arrive: false, wish: qs.get('wish') === '1', under: qs.get('under') };
    if (qs.get('occ') && occ(qs.get('occ')) && qs.get('occ') !== V.getEv().occ) V.setEv({ occ: qs.get('occ') });
    $('#occChips').innerHTML = `<button class="chip" data-o="" aria-pressed="false">All</button>` + OCC.map(o => `<button class="chip" data-o="${o.id}" style="--c:${o.c};--on:${o.on}" aria-pressed="false"><i class="dot" style="--c:${o.c}"></i>${esc(o.name)}</button>`).join('');
    $('#catSel').innerHTML = '<option value="">All categories</option>' + D.categories.map(c => `<option>${esc(c)}</option>`).join('');
    const draw = () => {
      const ev = V.getEv(), o = occ(st.occ), mine = GTSize.mySize();
      let l = (o ? o.items : P).slice();
      if (st.cat) l = l.filter(p => p.category === st.cat);
      if (st.wish) l = l.filter(p => GTCart.wishHas(p.id));
      if (st.under) l = l.filter(p => p.price < +st.under);
      if (st.mine && mine) l = l.filter(p => (p.stock || {})[mine] > 0);
      if (st.arrive && ev.date) l = V.inTime(l);
      const s = { price: (a, b) => a.price - b.price, priced: (a, b) => b.price - a.price, rating: (a, b) => b.rating - a.rating, new: (a, b) => b.isNew - a.isNew }[st.sort];
      if (s) l.sort(s); else l.sort((a, b) => (b.bestseller - a.bestseller) || (b.rating - a.rating));
      $$('#occChips .chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.o === (st.occ || '')));
      $('#catSel').value = st.cat;
      $('#h1').textContent = st.wish ? 'Your wishlist' : o ? o.name : 'All pieces';
      $('#h1p').textContent = st.wish ? 'Saved pieces, ready when you are.' : o ? o.tag + '.' : 'Ready-made Indian wear, sizes S to 5XL, made in Hanamkonda.';
      $('#mineBtn').textContent = mine ? `In my size (${mine})` : 'In my size'; $('#mineBtn').setAttribute('aria-pressed', st.mine);
      $('#arrBtn').hidden = !ev.date; $('#arrBtn').textContent = ev.date ? `Arrives before ${V.fmtLong(ev.date)}` : ''; $('#arrBtn').setAttribute('aria-pressed', st.arrive);
      $('#count').textContent = `${l.length} ${l.length === 1 ? 'piece' : 'pieces'}`;
      $('#grid').innerHTML = l.length ? l.map(V.card).join('') : `<div class="empty" style="grid-column:1/-1"><h3>Nothing matches yet</h3><p>Try another filter, or WhatsApp us and we will find it.</p><a class="btn ghost" href="${V.waLink('Hi GoodThreads, I am looking for an outfit.')}">Ask on WhatsApp</a></div>`;
    };
    $('#occChips').onclick = e => { const b = e.target.closest('.chip'); if (!b) return; st.occ = b.dataset.o; st.wish = false; st.under = null; V.setEv({ occ: st.occ || null }); };
    $('#catSel').onchange = e => { st.cat = e.target.value; draw(); };
    $('#sortSel').onchange = e => { st.sort = e.target.value; draw(); };
    $('#arrBtn').onclick = () => { st.arrive = !st.arrive; draw(); };
    $('#mineBtn').onclick = () => { if (!GTSize.mySize()) return V.findSize(P[0], () => { st.mine = true; draw(); }); st.mine = !st.mine; draw(); };
    V.onEv(() => { st.occ = V.getEv().occ || ''; draw(); });
    draw();
  };

  /* ---------- PRODUCT ---------- */
  pages.product = function () {
    const id = new URLSearchParams(location.search).get('id'), p = V.byId(id) || P[0];
    document.title = `${p.name} | GoodThreads by Bansal's`;
    const tags = V.perfectFor(p), fit = GTSize.fitSummary(p), isBridal = p.category === 'Bridal';
    let size = GTSize.mySize(); if (!(p.sizes || []).includes(size) || !(p.stock[size] > 0)) size = null;
    const order = GTSize.chart.sizes.map(s => s.size), sizes = p.sizes.slice().sort((a, b) => order.indexOf(a) - order.indexOf(b));
    const imgs = p.images.map(img), vid = D.videos.find(v => v.productId === p.id);
    const ico = (svg, extra) => svg.replace('<svg', `<svg ${extra}`);
    $('#pdp').innerHTML = `
      <div class="gal"><div class="gal-track" id="galT">${imgs.map((s, i) => `<button data-i="${i}" aria-label="Zoom photo ${i + 1} of ${imgs.length}"><img src="${s}" alt="${esc(p.name)}, photo ${i + 1}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join('')}${vid ? `<div class="vtile"><span class="vtag">See it move</span>${videoTag(vid)}</div>` : ''}</div><span class="gal-n" id="galN">1 / ${imgs.length + (vid ? 1 : 0)}</span><p class="gal-hint">Swipe for more · tap to zoom</p><p class="small">${esc(p.fit)}</p></div>
      <div class="info">
        <div class="perfect"><span>Perfect for:</span>${tags.map(o => `<a class="chip" href="shop.html?occ=${o.id}" style="--c:${o.c}"><i class="dot" style="--c:${o.c}"></i>${esc(o.name)}</a>`).join('')}</div>
        <h1>${esc(p.name)}</h1>
        <div class="rate"><span class="stars" aria-hidden="true">${'★'.repeat(Math.round(p.rating))}</span><b>${p.rating}</b><a href="#reviews" class="link small">${p.reviewCount} reviews</a></div>
        <div class="big-price"><span>${fmt(p.price)}</span>${p.mrp ? `<s>${fmt(p.mrp)}</s><span class="off">${V.pct(p)}% off</span>` : ''}</div><div class="small">Inclusive of all taxes</div>
        <div class="evcard" id="evcard"></div>
        <div class="sz-h"><span>Size</span><span class="links"><button class="link" id="findBtn">Find my size</button><button class="link" id="chartBtn">Size chart</button></span></div>
        <div class="sizes" id="sizes" role="group" aria-label="Choose size">${sizes.map(s => p.stock[s] > 0 ? `<button class="sz" data-s="${s}" aria-pressed="false">${s}</button>` : `<button class="sz out" data-n="${s}" aria-label="Size ${s} sold out, notify me">${s}<small>Notify me</small></button>`).join('')}</div>
        <div class="low" id="low"></div>
        <p class="small" style="margin:10px 0 0"><b>${fit.text}</b> (${fit.votes} reviews)</p>
        <div class="buy"><button class="btn" id="addBtn">Add to bag</button><button class="heart" data-wish="${p.id}" aria-pressed="${GTCart.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button></div>
        ${isBridal ? `<a class="btn ghost block" style="margin-bottom:10px" href="${V.waLink(`Hi GoodThreads, I'd like to book a fitting / video consultation for ${p.name}.`)}">Book a fitting or video consultation</a>` : ''}
        <a class="btn wa block" href="#" id="waAsk">${ico(I.wa, 'width="20" height="20" fill="#25D366"')} Ask about this piece</a>
        <div style="margin-top:18px"><b>Check delivery</b><div class="pin"><input class="inp" id="pin" inputmode="numeric" maxlength="6" placeholder="Pincode" value="${esc(V.getEv().pin || '')}" aria-label="Pincode"><button class="btn ghost" id="pinGo" style="min-height:46px;padding:0 20px">Check</button></div><div class="dlv" id="dlv"></div></div>
        <div class="trustrow"><div>${I.swap}7-day easy exchange</div><div>${I.cod}COD available</div><div>${I.lock}Secure UPI and cards</div><div>${I.truck}Ships pan-India</div></div>
        <div class="note">Free alterations at our Hanamkonda boutique. Side seams carry 1.5" extra.</div>
        <details class="acc" open><summary>Details</summary><div>${esc(p.desc)}<br><br><b>Fabric:</b> ${esc(p.fabric)} · <b>Work:</b> ${esc(p.work)}<br><b>Includes:</b> ${esc(p.pieces)}</div></details>
        <details class="acc"><summary>Care</summary><div>${esc(p.care)}</div></details>
        <details class="acc"><summary>Exchange and returns</summary><div>7-day easy exchange on every order. Pieces must be unworn with tags attached. Alterations done by us are free at the boutique.</div></details>
      </div>`;
    $('#reviews').innerHTML = `<h2 style="margin-bottom:10px">Reviews</h2><div class="fitbar" aria-hidden="true"><i style="width:${fit.pctTrue}%"></i></div><p class="small"><b>${fit.text}</b> · ${p.rating} average from ${p.reviewCount} reviews (sample content)</p>` + (p.reviews || []).map(r => `<div class="rev"><div class="stars" aria-label="${r.rating} stars">${'★'.repeat(r.rating)}</div><p style="margin:4px 0"><b>${esc(r.name)}</b>: ${esc(r.text)}</p><div class="meta">Bought size ${esc(r.size)} · ${esc(r.fit)}</div></div>`).join('');
    const t0 = tags[0], pool = (t0 ? t0.items : P).filter(x => x.id !== p.id && x.category !== p.category).concat(P.filter(x => x.id !== p.id && x.category === p.category));
    const look = [...new Set(pool)].filter(x => (x.category === 'Bridal') === isBridal).slice(0, 4);
    $('#looks').innerHTML = `<div class="sec-h"><div><h2>${t0 ? 'Also ready for ' + esc(t0.name) : 'You may also like'}</h2><p>Complete the look</p></div></div><div class="grid">${look.map(V.card).join('')}</div>`;

    // gallery + zoom
    const gt = $('#galT'); gt.addEventListener('scroll', () => { const i = Math.round(gt.scrollLeft / (gt.firstElementChild.offsetWidth + 8)); $('#galN').textContent = `${Math.min(i + 1, imgs.length + (vid ? 1 : 0))} / ${imgs.length + (vid ? 1 : 0)}`; }, { passive: true });
    wireVideos(gt);
    let zi = 0; const z = document.createElement('div'); z.className = 'zoom'; z.id = 'zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'Zoomed photo');
    z.innerHTML = '<button class="x" aria-label="Close">×</button><button class="nv pv" aria-label="Previous">‹</button><img alt=""><button class="nv nx" aria-label="Next">›</button>'; document.body.appendChild(z);
    const zimg = $('img', z), show = i => { zi = (i + imgs.length) % imgs.length; zimg.src = imgs[zi]; zimg.alt = `${p.name}, photo ${zi + 1}`; zimg.classList.remove('z'); };
    gt.onclick = e => { const b = e.target.closest('button[data-i]'); if (b) { show(+b.dataset.i); z.classList.add('on'); $('.x', z).focus(); } };
    $('.x', z).onclick = () => z.classList.remove('on'); $('.pv', z).onclick = () => show(zi - 1); $('.nx', z).onclick = () => show(zi + 1);
    zimg.onclick = e => { const r = zimg.getBoundingClientRect(); zimg.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; zimg.classList.toggle('z'); };

    // sizes
    const paint = () => {
      $$('#sizes .sz[data-s]').forEach(b => { b.setAttribute('aria-pressed', b.dataset.s === size); b.classList.toggle('me', b.dataset.s === GTSize.mySize() && b.dataset.s !== size); });
      const n = size ? p.stock[size] : 0; $('#low').textContent = size && n > 0 && n <= 3 ? `Only ${n} left in ${size}` : '';
      $('#waAsk').href = V.waLink(`Hi GoodThreads, I have a question about ${p.name} (${fmt(p.price)})${size ? ', size ' + size : ''}.`);
      $('#stickyBtn') && ($('#stickyBtn').textContent = size ? `Add to bag · ${size}` : 'Select size');
    };
    $('#sizes').onclick = e => { const b = e.target.closest('.sz'); if (!b) return; if (b.dataset.n) { V.toast(`Size ${b.dataset.n} is sold out. WhatsApp us and we will notify you.`); return; } size = b.dataset.s; paint(); };
    $('#findBtn').onclick = () => V.findSize(p, s => { size = p.stock[s] > 0 ? s : null; if (!size) V.toast(`${s} is sold out in this piece. WhatsApp us and we will notify you.`); paint(); });
    $('#chartBtn').onclick = () => V.sizeChart(p);
    const add = () => {
      if (!size) { const s = $('#sizes'); s.classList.remove('shake'); void s.offsetWidth; s.classList.add('shake'); s.scrollIntoView({ block: 'center', behavior: reduce() ? 'auto' : 'smooth' }); V.toast('Please choose a size'); return; }
      GTCart.add(p.id, { size }); V.openDrawer();
    };
    $('#addBtn').onclick = add;
    const sb = document.createElement('div'); sb.className = 'sticky-bar'; sb.innerHTML = `<div class="p">${fmt(p.price)}<small>${p.mrp ? 'MRP ' + fmt(p.mrp) : 'Free alterations'}</small></div><button class="btn" id="stickyBtn">Select size</button>`; document.body.appendChild(sb); document.body.classList.add('has-sticky');
    $('#stickyBtn').onclick = add;
    new IntersectionObserver(([en]) => sb.classList.toggle('on', !en.isIntersecting && en.boundingClientRect.top < 0), { threshold: 0 }).observe($('#addBtn'));

    const evcard = () => {
      const ev = V.getEv(), a = V.arrival(p), o = V.occ(ev.occ), d0 = V.iso(V.addDays(1));
      let h = `<b>${ev.date ? 'Your ' + esc(o ? o.name : 'event') + ' · ' + V.fmtLong(ev.date) : 'Got an event coming up?'}</b>`;
      if (ev.date && a.ok !== null) h += a.ok ? `<div class="ok">✓ Arrives by ${GTDelivery.fmtDate(a.to)}, before your event</div>` : `<div class="late">Arrives ${GTDelivery.fmtDate(a.to)}, after your event. <a href="${V.waLink(`Hi GoodThreads, can you rush ${p.name} for ${V.fmtLong(ev.date)}?`)}">Ask for a rush</a></div>`;
      else h += '<div class="small">Add the date and we will check it arrives in time.</div>';
      h += `<div class="row"><input class="inp" type="date" id="pdDate" min="${d0}" value="${ev.date || ''}" aria-label="Event date"><button class="link" id="pdPlan">${o ? 'Change occasion' : 'Pick occasion'}</button></div>`;
      $('#evcard').innerHTML = h; $('#pdDate').onchange = e => V.setEv({ date: e.target.value }); $('#pdPlan').onclick = V.openPlanner;
    };
    const dlv = () => { const r = GTDelivery.estimate($('#pin').value, p); $('#dlv').innerHTML = r.ok ? `<span style="color:var(--ok);font-weight:700">✓ ${esc(r.text)}</span>` : esc(r.text); if (r.ok && $('#pin').value !== V.getEv().pin) V.setEv({ pin: $('#pin').value }); };
    $('#pinGo').onclick = dlv; $('#pin').addEventListener('keydown', e => e.key === 'Enter' && dlv());
    V.onEv(() => { evcard(); if ($('#pin').value) dlv(); }); evcard(); dlv(); paint();
  };

  /* ---------- CART ---------- */
  pages.cart = function () {
    const root = $('#cartRoot'); let couponOpen = false, cmsg = '';
    const draw = () => {
      const its = GTCart.items(), t = GTCart.totals(), ev = V.getEv(), o = V.occ(ev.occ), saved = GTCart.savedItems();
      if (!its.length) {
        const best = P.filter(p => p.bestseller && p.category !== 'Bridal').slice(0, 4);
        root.innerHTML = `<div class="empty" style="margin-top:10px"><h2>Your bag is empty</h2><p>Tell us the occasion and we will do the rest.</p><button class="btn" id="eplan">What's the occasion?</button></div>
          ${saved.length ? `<h3 style="margin:28px 0 12px">Saved for later</h3><div class="grid">${saved.map(V.card).join('')}</div>` : ''}
          <div class="sec"><div class="sec-h"><h2>Bestsellers</h2></div><div class="grid">${best.map(V.card).join('')}</div></div>`;
        $('#eplan').onclick = V.openPlanner; return;
      }
      const miss = ev.date ? its.filter(l => V.arrival(l.product).ok === false) : [];
      const dmin = V.iso(V.addDays(1));
      const evBanner = ev.date ? `<div class="evline">${miss.length ? `<span style="color:var(--warn);font-weight:800">! ${miss.length} ${miss.length > 1 ? 'items' : 'item'} may arrive after ${o ? esc(o.name) : 'your event'}.</span>` : `<span style="color:var(--ok);font-weight:800">✓ Arrives before your ${o ? esc(o.name) : 'event'} on ${V.fmtLong(ev.date)}</span>`}<input class="inp" type="date" id="cDate" value="${ev.date}" min="${dmin}" aria-label="Event date"></div>`
        : `<div class="evline"><span><b>Dressing for an event?</b> Add the date and we will check delivery.</span><input class="inp" type="date" id="cDate" min="${dmin}" aria-label="Event date"></div>`;
      const worst = its.map(l => V.arrival(l.product)).filter(a => a.to).sort((a, b) => b.to - a.to)[0];
      const rel = P.filter(p => !its.some(l => l.id === p.id) && p.category !== 'Bridal' && (!o || o.items.includes(p))).slice(0, 4);
      root.innerHTML = `<div class="cart"><div>
        <div class="fs" role="status">${V.fsHTML(t)}</div>${evBanner}
        ${its.map(l => { const a = V.arrival(l.product), sizes = l.product.sizes.filter(s => l.product.stock[s] > 0 || s === l.size); return `<div class="line"><a href="product.html?id=${l.id}"><img src="${img(l.product.thumb)}" alt="${esc(l.product.name)}" width="96" height="128"></a><div><h3><a href="product.html?id=${l.id}" style="text-decoration:none">${esc(l.product.name)}</a></h3>
          <div class="price"><span>${fmt(l.lineTotal)}</span>${l.product.mrp ? `<s>${fmt(l.product.mrp * l.qty)}</s>` : ''}</div>
          ${a.ok === true ? `<div class="arr">✓ <span>Arrives before your event · by ${GTDelivery.fmtDate(a.to)}</span></div>` : a.ok === false ? `<div class="arr late">! <span>Arrives ${GTDelivery.fmtDate(a.to)}, after your event. <a href="${V.waLink('Hi GoodThreads, can you rush ' + l.product.name + ' for ' + V.fmtLong(ev.date) + '?')}">Ask for a rush</a></span></div>` : ''}
          <div class="ctl"><select class="sel" data-size="${l.key}" aria-label="Size">${sizes.map(s => `<option ${s === l.size ? 'selected' : ''}>${s}</option>`).join('')}</select>
          <div class="qty"><button data-q="${l.key}" data-d="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button data-q="${l.key}" data-d="1" aria-label="Increase quantity">+</button></div></div>
          <div class="acts"><button class="link" data-save="${l.key}">Save for later</button><button class="link" data-rm="${l.key}">Remove</button></div></div></div>`; }).join('')}
        ${saved.length ? `<h3 style="margin:28px 0 12px">Saved for later</h3><div class="grid" style="grid-template-columns:repeat(2,1fr)">${saved.map(p => `<div>${V.card(p)}<button class="btn ghost block" style="margin-top:8px;min-height:44px" data-move="${p.id}">Move to bag</button></div>`).join('')}</div>` : ''}
        ${rel.length ? `<div class="sec" style="padding-bottom:0"><div class="sec-h"><h2>${o ? 'Also ready for ' + esc(o.name) : 'Complete the look'}</h2></div><div class="grid" style="grid-template-columns:repeat(2,1fr)">${rel.map(V.card).join('')}</div></div>` : ''}
      </div>
      <aside class="sum"><h2>Order summary</h2>
        <div class="srow"><span>MRP total</span><span>${fmt(t.mrpTotal)}</span></div>
        <div class="srow sv"><span>You save</span><span>− ${fmt(t.savings)}</span></div>
        ${t.discount ? `<div class="srow sv"><span>Coupon ${esc(t.coupon)} <button class="link small" id="rmC">Remove</button></span><span>included above</span></div>` : ''}
        <div class="srow"><span>Subtotal</span><span>${fmt(t.subtotal - t.discount)}</span></div>
        <div class="srow"><span>Shipping</span><span>${t.shipping ? fmt(t.shipping) : 'Free'}</span></div>
        <div class="srow tot"><span>Total</span><span>${fmt(t.total)}</span></div><div class="small">Inclusive of GST. COD fee: ₹0.</div>
        <div class="coupon-l"><button class="link" id="cpBtn">Have a coupon?</button><div class="coupon-f ${couponOpen ? 'on' : ''}" id="cpF"><input class="inp" id="cpI" placeholder="WELCOME10" aria-label="Coupon code" style="text-transform:uppercase"><button class="btn ghost" id="cpGo" style="min-height:46px;padding:0 18px">Apply</button></div><div class="msg" id="cpM" role="status">${esc(cmsg)}</div>
        ${couponOpen ? `<div class="quick">${Object.keys(D.settings.coupons).map(c => `<button class="chip" data-cc="${c}" style="min-height:36px;font-size:12px">${c}</button>`).join('')}</div>` : ''}</div>
        <div style="border-top:1px solid var(--line);padding-top:12px"><b>Delivery</b><div class="pin"><input class="inp" id="cpin" inputmode="numeric" maxlength="6" value="${esc(ev.pin)}" aria-label="Pincode"><button class="btn ghost" id="cpinGo" style="min-height:46px;padding:0 18px">Update</button></div>
        <div class="dlv">${worst ? `Arrives by ${GTDelivery.fmtDate(worst.to)} to ${esc(ev.pin)}. COD available.` : ''}</div></div>
        <button class="btn block" id="co" style="margin-top:16px;min-height:54px">Checkout · ${fmt(t.total)}</button>
        <div class="pay"><span>UPI</span><span>Visa / Mastercard</span><span>RuPay</span><span>COD</span></div>
        <div class="trustrow" style="margin-bottom:0"><div>${I.swap}7-day easy exchange</div><div>${I.lock}Secure payment</div></div></aside></div>
      <div class="cbar"><div class="p">${fmt(t.total)}<small>${t.toFreeShip > 0 ? 'Add ' + fmt(t.toFreeShip) + ' for free shipping' : 'Free shipping unlocked'}</small></div><button class="btn" id="co2">Checkout</button></div>`;
      bind();
    };
    function bind() {
      $$('[data-q]', root).forEach(b => b.onclick = () => { const l = GTCart.items().find(x => x.key === b.dataset.q); GTCart.setQty(l.key, l.qty + +b.dataset.d); });
      $$('[data-rm]', root).forEach(b => b.onclick = () => GTCart.remove(b.dataset.rm));
      $$('[data-save]', root).forEach(b => b.onclick = () => { GTCart.saveForLater(b.dataset.save); V.toast('Saved for later'); });
      $$('[data-move]', root).forEach(b => b.onclick = () => { const p = V.byId(b.dataset.move), my = GTSize.mySize(), s = my && p.stock[my] > 0 ? my : p.sizes.find(z => p.stock[z] > 0); GTCart.moveToCart(p.id); const it = GTCart.items().find(l => l.id === p.id && !l.size); if (it) { GTCart.remove(it.key); GTCart.add(p.id, { size: s }); } });
      $$('[data-size]', root).forEach(s => s.onchange = () => { const l = GTCart.items().find(x => x.key === s.dataset.size); GTCart.remove(l.key); GTCart.add(l.id, { size: s.value, qty: l.qty }); });
      $('#cDate', root).onchange = e => V.setEv({ date: e.target.value });
      $('#cpBtn', root).onclick = () => { couponOpen = !couponOpen; draw(); if (couponOpen) $('#cpI').focus(); };
      const ap = c => { const r = GTCart.applyCoupon(c); cmsg = r.message; if (r.ok) couponOpen = false; draw(); };
      $('#cpGo', root).onclick = () => ap($('#cpI').value); $('#cpI', root).addEventListener('keydown', e => e.key === 'Enter' && ap(e.target.value));
      $$('[data-cc]', root).forEach(b => b.onclick = () => ap(b.dataset.cc));
      $('#rmC', root) && ($('#rmC', root).onclick = () => { GTCart.removeCoupon(); cmsg = ''; draw(); });
      $('#cpinGo', root).onclick = () => { const v = $('#cpin').value; /^[1-9]\d{5}$/.test(v) ? V.setEv({ pin: v }) : V.toast('Enter a valid 6-digit pincode'); };
      $('#co', root).onclick = $('#co2', root).onclick = V.checkoutModal;
    }
    GTCart.onChange(draw); V.onEv(draw); draw(); document.body.classList.add('has-sticky');
  };

  window.V7PAGE = () => { const n = document.body.dataset.page; pages[n] && pages[n](); };
})();
