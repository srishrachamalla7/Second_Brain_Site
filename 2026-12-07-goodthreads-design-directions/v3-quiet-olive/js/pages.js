(function () {
  const { $, $$, esc, img, fmt, ICON, card, heartBtn, priceHTML, stars, sortSizes, lowStock, waLink, toast, modal, drawer, shipHTML, lineHTML, lineEvents, checkoutDemo, sizeModal, fittingModal, reveal, complete, D, C } = QO;
  const P = D.products, page = document.body.dataset.page, qs = new URLSearchParams(location.search);
  const retail = P.filter(p => p.category !== 'Bridal');
  const grid = (list, cls = '') => `<div class="grid ${cls}">${list.map((p, i) => card(p, { showLow: true })).join('')}</div>`;

  const pages = {
    home() {
      /* hero */
      const ids = ['golden-bloom-anarkali-set', 'olive-rangoli-anarkali-set', 'emerald-noor-sharara-set', 'rosewater-bloom-kurti-set'];
      const hs = ids.map(id => C.byId(id)).filter(Boolean);
      const reel = (D.videos || []).find(v => v.productId && C.byId(v.productId));
      const items = reel ? [hs[0], { reel }].concat(hs.slice(1)) : hs.slice();
      const rm0 = matchMedia('(prefers-reduced-motion:reduce)').matches;
      const minP = Math.min(...retail.map(p => p.price));
      $('#hero').innerHTML = `<div class="h-img" aria-label="Featured pieces">${items.map((p, i) => p.reel ? `<div class="slide" data-reel><video muted playsinline loop preload="none" poster="${img(p.reel.poster)}" src="${img(p.reel.src)}" aria-label="${esc(p.reel.title)}"></video>${rm0 ? `<button class="vplay" aria-label="Play video: ${esc(p.reel.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>` : ''}</div>` : `<div class="slide ${i ? '' : 'cur'}"><img src="${img(p.images[0])}" alt="${esc(p.name)}" width="1080" height="1350" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join('')}
        <div class="h-ctl"><button id="hp" aria-label="Previous look">${ICON.l}</button><span id="hn">01 / 0${items.length}</span><div class="bar"><i id="hb"></i></div><button id="hx" aria-label="Next look">${ICON.r}</button></div></div>
      <div class="h-txt"><span class="eyebrow">The winter edit</span><h1>Everyday elegance, <em>cut with care.</em></h1>
      <div class="h-cap"><span class="fade" id="hc"></span></div>
      <div class="h-act"><a class="btn" href="shop.html">Shop the collection <span class="arr">→</span></a><a class="link" href="#bridal">Bridal, by appointment</a></div>
      <p class="muted" style="font-size:13px">Ready-to-wear from ${fmt(minP)} · Sizes XS to 5XL · Free alterations in Hanamkonda</p></div>`;
      const sl = $$('.slide'), hc = $('#hc'), hb = $('#hb'), rm = matchMedia('(prefers-reduced-motion:reduce)').matches;
      let cur = 0, timer, busy = false;
      const cap = i => { const p = items[i]; hc.style.opacity = 0; setTimeout(() => { hc.innerHTML = p.reel ? `<a href="product.html?id=${esc(p.reel.productId)}"><b>${esc(p.reel.title)}</b></a><br><span class="muted">Shop this look</span>` : `<a href="product.html?id=${p.id}"><b>${esc(p.name)}</b></a><br><span class="muted">from ${fmt(p.price)}</span>`; hc.style.opacity = 1; }, 250); };
      const run = () => { hb.classList.remove('run'); void hb.offsetWidth; if (!rm) hb.classList.add('run'); clearTimeout(timer); if (!rm) timer = setTimeout(() => go(cur + 1), 6000); };
      function go(n, first) {
        n = (n + items.length) % items.length; if (busy && !first) return; busy = true;
        const old = sl[cur], nw = sl[n]; if (!first) { old.classList.add('out'); }
        nw.classList.remove('cur'); nw.classList.add('in'); const ni = nw.querySelector('img'); if (ni) ni.loading = 'eager';
        cap(n); $('#hn').textContent = `0${n + 1} / 0${items.length}`;
        setTimeout(() => { sl.forEach(s => s.className = 'slide'); nw.className = 'slide cur'; busy = false; }, rm ? 0 : 1300);
        cur = n; run(); vsync();
      }
      const vid = $('.slide video'), vbtn = $('.vplay'); let hin = true;
      function vsync() { if (!vid) return; const on = sl[cur] && sl[cur].contains(vid) && hin && !rm && !document.hidden; if (on) vid.play().catch(() => {}); else vid.pause(); }
      if (vid) {
        new IntersectionObserver(([e]) => { hin = e.isIntersecting; vsync(); }, { threshold: .3 }).observe($('.h-img'));
        document.addEventListener('visibilitychange', vsync);
        if (vbtn) vbtn.onclick = () => { if (vid.paused) { vid.play().catch(() => {}); vbtn.classList.add('off'); } else { vid.pause(); vbtn.classList.remove('off'); } };
      }
      go(0, true);
      $('#hp').onclick = () => go(cur - 1); $('#hx').onclick = () => go(cur + 1);
      $('.h-img').addEventListener('pointerenter', () => { clearTimeout(timer); hb.style.animationPlayState = 'paused'; });
      $('.h-img').addEventListener('pointerleave', () => { hb.style.animationPlayState = ''; run(); });
      let sx = 0; $('.h-img').addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
      $('.h-img').addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 40) go(cur + (d < 0 ? 1 : -1)); });

      /* category index */
      const rep = c => { const p = P.find(x => x.category === c); return p ? p.images[0] : ''; };
      $('#idx').innerHTML = D.categories.map(c => `<a href="shop.html?cat=${encodeURIComponent(c)}" data-img="${img(rep(c))}"><span class="n">${c}</span><span class="c">${P.filter(p => p.category === c).length} pieces</span><img src="${img(P.find(x => x.category === c).thumb)}" alt="" loading="lazy" width="52" height="64"></a>`).join('');
      const peek = document.createElement('div'); peek.className = 'peek'; peek.innerHTML = D.categories.map(c => `<img alt="" src="${img(rep(c))}">`).join(''); document.body.appendChild(peek);
      const pi = $$('img', peek);
      $$('#idx a').forEach((a, i) => {
        a.addEventListener('mouseenter', () => { peek.classList.add('on'); pi.forEach((m, j) => m.classList.toggle('on', j === i)); });
        a.addEventListener('mouseleave', () => peek.classList.remove('on'));
        a.addEventListener('mousemove', e => { peek.style.left = e.clientX + 140 + 'px'; peek.style.top = e.clientY + 'px'; peek.style.transform = 'translate(-50%,-50%) scale(1)'; });
        a.addEventListener('mouseleave', () => peek.style.transform = 'translate(-50%,-50%) scale(.9)');
      });
      $('#occ').innerHTML = D.occasions.map(o => `<a class="chip" href="shop.html?occ=${encodeURIComponent(o)}">${o}</a>`).join('');
      const bs = retail.filter(p => p.bestseller).slice(0, 4);
      $('#best').innerHTML = grid(bs, 'g4');
      const nw = retail.filter(p => p.isNew && !bs.includes(p)).slice(0, 4);
      $('#fresh').innerHTML = grid(nw, 'g4');

      /* size ladder */
      const rows = GTSize.chart.sizes;
      $('#ladder').innerHTML = rows.map(r => `<button data-s="${r.size}" aria-pressed="false">${r.size}</button>`).join('');
      const rd = $('#lread');
      $$('#ladder button').forEach(b => { const f = () => { const r = rows.find(x => x.size === b.dataset.s); $$('#ladder button').forEach(x => x.classList.toggle('on', x === b)); rd.textContent = `Size ${r.size}: bust ${r.bust}", waist ${r.waist}", hip ${r.hip}"  (${r.cm.bust} / ${r.cm.waist} / ${r.cm.hip} cm)`; }; b.onclick = f; b.onfocus = f; b.onmouseenter = f; });
      $('#diaries').innerHTML = D.customers.map(c => `<figure class="dia" style="margin:0"><div class="ph"><img src="${img(c.img)}" alt="${esc(c.name)}, ${esc(c.city)}" loading="lazy" width="540" height="720"></div><p>“${esc(c.quote)}”</p><small>${esc(c.name)} · ${esc(c.city)}</small></figure>`).join('');
      $('#insta').innerHTML = D.customers.map(c => `<a href="https://instagram.com/${D.brand.instagram}" rel="noopener" aria-label="GoodThreads on Instagram"><img src="${img(c.img)}" alt="" loading="lazy" width="300" height="300"></a>`).join('');
      $('#fit-b').onclick = () => fittingModal();
      reveal();
    },

    shop() {
      const st = { cat: qs.get('cat') || '', occ: qs.get('occ') || '', neu: !!qs.get('new'), size: false, sort: 'feat' };
      const mine = () => GTSize.mySize();
      const draw = () => {
        let l = P.filter(p => (!st.cat || p.category === st.cat) && (!st.occ || p.occasion.includes(st.occ)) && (!st.neu || p.isNew));
        if (st.size && mine()) l = l.filter(p => p.stock[mine()] > 0);
        if (st.sort === 'lo') l.sort((a, b) => a.price - b.price); else if (st.sort === 'hi') l.sort((a, b) => b.price - a.price);
        else if (st.sort === 'new') l.sort((a, b) => (b.isNew | 0) - (a.isNew | 0)); else l.sort((a, b) => (b.bestseller | 0) - (a.bestseller | 0) || (a.category === 'Bridal') - (b.category === 'Bridal'));
        $('#ttl').innerHTML = st.neu ? 'New <em>arrivals</em>' : st.cat ? esc(st.cat) : st.occ ? esc(st.occ) : 'All <em>pieces</em>';
        $('#cnt').textContent = `${l.length} piece${l.length === 1 ? '' : 's'}`;
        $('#sg').innerHTML = l.length ? grid(l) : `<div class="empty"><h3>Nothing here yet.</h3><p class="muted" style="margin:8px 0 20px">Try another size or clear the filters.</p><button class="btn" id="clr">Clear filters</button></div>`;
        const c = $('#clr'); if (c) c.onclick = () => { Object.assign(st, { cat: '', occ: '', neu: false, size: false }); sync(); };
        reveal($('#sg'));
      };
      const sync = () => {
        $('#cats').innerHTML = [''].concat(D.categories).map(c => `<button class="chip" aria-pressed="${st.cat === c && !st.neu}" data-c="${esc(c)}">${c || 'All'}</button>`).join('');
        $$('#cats .chip').forEach(b => b.onclick = () => { st.cat = b.dataset.c; st.neu = false; sync(); });
        $('#occsel').value = st.occ; $('#szb').setAttribute('aria-pressed', st.size);
        $('#szb').textContent = mine() ? `In my size: ${mine()}` : 'In my size';
        const a = $('#cats .chip[aria-pressed=true]'); a && a.scrollIntoView({ block: 'nearest', inline: 'center' });
        draw();
      };
      $('#occsel').innerHTML = '<option value="">All occasions</option>' + D.occasions.map(o => `<option>${o}</option>`).join('');
      $('#occsel').onchange = e => { st.occ = e.target.value; sync(); };
      $('#sortsel').onchange = e => { st.sort = e.target.value; draw(); };
      $('#szb').onclick = () => { if (mine()) { st.size = !st.size; sync(); } else sizeModal(null, 'find', () => { st.size = true; sync(); }); };
      $('#szc').onclick = () => sizeModal(null, 'find', () => { st.size = true; sync(); });
      sync();
    },

    product() {
      const p = C.byId(qs.get('id')) || P[0];
      document.title = `${p.name} | GoodThreads by Bansal's`;
      const bridal = p.category === 'Bridal', fit = GTSize.fitSummary(p), sizes = sortSizes(p.sizes);
      let sel = null;
      const my = GTSize.mySize(); if (my && p.stock[my] > 0) sel = my;
      const imgs = p.images;
      const reel = (D.videos || []).find(v => v.productId === p.id), nGal = imgs.length + (reel ? 1 : 0);
      const rmv = matchMedia('(prefers-reduced-motion:reduce)').matches;
      const buyHTML = `<div class="buy"><button class="btn" id="add">Add to bag</button>${heartBtn(p.id)}</div>`;
      $('#pdp').innerHTML = `<div class="gal-w"><div class="gal" id="gal" tabindex="0" aria-label="Product photos">${imgs.map((s, i) => `<button data-i="${i}" aria-label="Zoom photo ${i + 1}"><img src="${img(s)}" alt="${esc(p.name)}, view ${i + 1}" width="1080" height="1350" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join('')}${reel ? `<div class="vtile" id="vtile"><video muted playsinline loop preload="none" poster="${img(reel.poster)}" src="${img(reel.src)}" aria-label="${esc(reel.title)}"></video>${rmv ? `<button class="vplay" aria-label="Play video"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></button>` : ''}<span class="vcap">${esc(reel.title)}</span></div>` : ''}</div>
        <span class="gal-n" id="galn">1 / ${nGal}</span><div class="gal-dots" id="dots">${Array.from({ length: nGal }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
      <div class="info"><div class="eyebrow">${esc(p.category)} · ${esc(p.color)}</div><h1>${esc(p.name)}</h1>${priceHTML(p)}<div class="tax">MRP inclusive of all taxes.</div>
        <div class="rate"><span class="stars" aria-hidden="true">${stars(p.rating)}</span><span>${p.rating} · <a class="link" href="#revs">${p.reviewCount} reviews</a></span></div>
        <p class="muted" style="font-size:13px;margin-top:4px">${esc(fit.text)}</p>
        <div class="blk"><div class="blk-h"><b id="szh">Select size</b><span style="display:flex;gap:16px"><button class="link" id="findsz">Find my size</button><button class="link" id="chart">Size chart</button></span></div>
          <div class="sz" id="sz" role="group" aria-labelledby="szh">${sizes.map(s => { const n = p.stock[s]; return `<button data-s="${s}" class="${n > 0 ? '' : 'so'}" aria-pressed="false" aria-label="${s}${n > 0 ? '' : ', sold out, tap to be notified'}">${s}</button>`; }).join('')}</div>
          <div class="note" id="note" aria-live="polite"></div><div id="notify"></div></div>
        ${buyHTML}
        ${bridal ? `<div class="blk"><button class="btn ghost block" id="fit">Book a fitting or video consultation</button></div>` : ''}
        <a class="tl" style="margin-top:16px;min-height:44px" href="${waLink(`Hi GoodThreads, I have a question about "${p.name}" (${fmt(p.price)}).`)}" rel="noopener"><span class="ib" style="width:28px;height:28px;color:var(--olive-d)">${ICON.wa.replace('<svg', '<svg style="fill:currentColor;stroke:none"')}</span>Ask about this piece on WhatsApp</a>
        <div class="blk"><div class="blk-h"><b>Delivery estimate</b></div><form class="pin" id="pinf"><input class="in-f" id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" aria-label="Pincode"><button class="in-b" type="submit">Check</button></form><div class="note" id="dnote" aria-live="polite"></div></div>
        <div class="pills"><div>${ICON.swap}${D.settings.returnDays}-day easy exchange</div><div>${ICON.cash}Cash on delivery available</div><div>${ICON.lock}Secure UPI and cards</div><div>${ICON.truck}Ships pan-India</div>${p.alterations !== false ? `<div>${ICON.needle}Free alterations at our Hanamkonda boutique</div>` : ''}</div>
        <div class="acc">
          <details open><summary>Details</summary><div class="bd"><p>${esc(p.desc)}</p><dl style="margin-top:14px"><dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Work</dt><dd>${esc(p.work)}</dd><dt>Includes</dt><dd>${esc(p.pieces)}</dd></dl></div></details>
          <details><summary>Fit and size</summary><div class="bd"><p>${esc(p.fit)}</p><div class="fitbar"><i style="width:${fit.pctTrue}%"></i></div><p>${esc(fit.text)}.</p></div></details>
          <details><summary>Care</summary><div class="bd">${esc(p.care)}</div></details>
          <details><summary>Delivery and exchange</summary><div class="bd">Ships pan-India. Easy exchange within ${D.settings.returnDays} days of delivery. Free shipping above ${fmt(D.settings.freeShipAt)}, otherwise ${fmt(D.settings.shippingFee)}.</div></details>
          <details id="revs"><summary>Reviews (${p.reviewCount})</summary><div class="bd">${(p.reviews || []).map(r => `<div class="rev"><span class="stars">${stars(r.rating)}</span><p>${esc(r.text)}</p><div class="who">${esc(r.name)} · wore ${esc(r.size)} · ${esc(r.fit)}</div></div>`).join('')}</div></details>
        </div></div>`;
      $('#look').innerHTML = `<div class="sec-h"><h2>Complete <em>the look</em></h2></div>${grid(complete(p), 'g4')}`;
      document.body.insertAdjacentHTML('beforeend', `<div class="bar-sticky" id="sbar"><div class="t"><b>${fmt(p.price)}</b><span id="sbs">Select a size</span></div><button class="btn" id="add2">Add to bag</button></div>`);
      document.body.classList.add('has-bar');

      /* gallery */
      const gal = $('#gal'), dots = $$('#dots i');
      gal.addEventListener('scroll', () => { const i = Math.round(gal.scrollLeft / gal.clientWidth); dots.forEach((d, j) => d.classList.toggle('on', j === i)); $('#galn').textContent = `${i + 1} / ${nGal}`; }, { passive: true });
      $$('#gal button[data-i]').forEach(b => b.onclick = () => lightbox(+b.dataset.i));
      const pv = $('#vtile video');
      if (pv) {
        if (!rmv) new IntersectionObserver(([e]) => { if (e.isIntersecting && !document.hidden) pv.play().catch(() => {}); else pv.pause(); }, { threshold: .5 }).observe(pv);
        const pb = $('#vtile .vplay'); if (pb) pb.onclick = () => { if (pv.paused) { pv.play().catch(() => {}); pb.classList.add('off'); } else { pv.pause(); pb.classList.remove('off'); } };
      }
      function lightbox(i) {
        const d = document.createElement('dialog'); d.className = 'lb'; let z = false;
        d.innerHTML = `<div class="lb-in" id="lbi"><img alt="${esc(p.name)}"></div><div class="lb-ctl"><span id="lbn"></span><button class="ib" aria-label="Close">${ICON.x}</button></div>${imgs.length > 1 ? `<button class="ib lb-nav p" aria-label="Previous">${ICON.l}</button><button class="ib lb-nav n" aria-label="Next">${ICON.r}</button>` : ''}`;
        document.body.appendChild(d); d.showModal();
        const im = $('img', d), box = $('#lbi', d);
        const show = n => { i = (n + imgs.length) % imgs.length; im.src = img(imgs[i]); $('#lbn', d).textContent = `${i + 1} / ${imgs.length}  ·  tap to zoom`; box.classList.remove('z'); z = false; };
        show(i);
        im.onclick = e => { z = !z; box.classList.toggle('z', z); if (z) { const r = im.getBoundingClientRect(); box.scrollLeft = (im.clientWidth - box.clientWidth) * ((e.clientX - r.left) / r.width) * 0 + (e.offsetX / r.width) * im.clientWidth - box.clientWidth / 2; box.scrollTop = (e.offsetY / r.height) * im.clientHeight - box.clientHeight / 2; } };
        $('.ib[aria-label=Close]', d).onclick = () => { d.close(); d.remove(); };
        d.addEventListener('close', () => d.remove());
        const pv = $('.lb-nav.p', d), nx = $('.lb-nav.n', d); if (pv) { pv.onclick = () => show(i - 1); nx.onclick = () => show(i + 1); }
        d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1); });
      }

      /* sizes */
      const note = $('#note');
      function paint() {
        $$('#sz button').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === sel));
        const n = sel ? p.stock[sel] : 0; $('#notify').innerHTML = '';
        $('#szh').textContent = sel ? `Size ${sel}` : 'Select size';
        $('#sbs').textContent = sel ? `Size ${sel}` : 'Select a size';
        if (!sel) { note.className = 'note'; note.textContent = my && p.stock[my] === 0 ? `Your usual size ${my} is sold out in this piece.` : ''; return; }
        if (n === 0) {
          note.className = 'note warn'; note.textContent = `${sel} is sold out.`;
          $('#notify').innerHTML = `<form class="notify"><input aria-label="Phone or email" placeholder="WhatsApp number or email" required><button type="submit">Notify me</button></form>`;
          $('#notify form').onsubmit = e => { e.preventDefault(); $('#notify').innerHTML = `<div class="note ok">Thank you. We will message you when ${sel} is back. (Demo)</div>`; };
        } else if (n <= 3) { note.className = 'note warn'; note.textContent = `Only ${n} left in ${sel}.`; }
        else { note.className = 'note ok'; note.textContent = 'In stock, ships in 1 to 2 days.'; }
      }
      $$('#sz button').forEach(b => b.onclick = () => { sel = b.dataset.s; paint(); });
      paint();
      const open = () => sizeModal(p, 'find', s => { if (p.stock[s] !== undefined) { sel = s; paint(); } else { note.className = 'note warn'; note.textContent = `${s} is not made in this piece. Message us for options.`; } });
      $('#findsz').onclick = open; $('#chart').onclick = () => sizeModal(p, 'chart');
      const add = () => {
        if (!sel || !p.stock[sel]) { $('#sz').classList.remove('shake'); void $('#sz').offsetWidth; $('#sz').classList.add('shake'); note.className = 'note warn'; note.textContent = sel ? `${sel} is sold out. Pick another size or tap Notify me.` : 'Please select a size first.'; $('#sz').scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
        C.add(p.id, { size: sel }); drawer(true, 'bag');
      };
      $('#add').onclick = add; $('#add2').onclick = add;
      const bar = $('#sbar'), buy = $('#add');
      new IntersectionObserver(([e]) => bar.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(buy);
      if ($('#fit')) $('#fit').onclick = () => fittingModal(p);
      $('#pinf').onsubmit = e => { e.preventDefault(); const r = GTDelivery.estimate($('#pin').value, p); $('#dnote').className = 'note ' + (r.ok ? 'ok' : 'warn'); $('#dnote').textContent = r.text; };
      reveal();
    },

    cart() {
      const root = $('#cartroot');
      let open = false, msg = '', pinMsg = '';
      const render = () => {
        const its = C.items(), t = C.totals(), saved = C.savedItems();
        if (!its.length) {
          root.innerHTML = `<div class="empty"><h3 class="serif" style="font-size:56px">Your bag is empty.</h3><p class="muted" style="margin:10px 0 26px">Start with what customers reorder most.</p><a class="btn" href="shop.html">Continue shopping</a></div>
          <div class="sec-h" style="margin-top:50px"><h2>Bestsellers</h2></div>${grid(retail.filter(p => p.bestseller).slice(0, 4), 'g4')}${savedHTML(saved)}`;
          wireSaved(); reveal(root); $('#cbar')?.remove(); return;
        }
        const lines = its.map(l => { const p = l.product; return lineHTML(l).replace(/<div class="sub">[^]*?<\/div>/, `<div class="sub"><label class="sr" for="s-${esc(l.key)}">Size</label><select class="sel sel-sm" id="s-${esc(l.key)}" data-size>${sortSizes(p.sizes).map(s => `<option ${s === l.size ? 'selected' : ''} ${p.stock[s] > 0 ? '' : 'disabled'}>${s}</option>`).join('')}</select> ${p.alterations ? '<span style="margin-left:6px">Free alterations</span>' : ''}</div>`); }).join('');
        const first = its[0].product;
        root.innerHTML = `<div class="cart"><div id="lines">${shipHTML(t)}${lines}${savedHTML(saved)}</div>
        <aside><div class="sheet"><h3>Summary</h3><div class="sum">
          <div class="r"><span>MRP total</span><span>${fmt(t.mrpTotal)}</span></div>
          <div class="r g"><span>Savings on MRP</span><span>− ${fmt(t.mrpTotal - t.subtotal)}</span></div>
          ${t.discount ? `<div class="r g"><span>Coupon ${esc(t.coupon)}</span><span>− ${fmt(t.discount)}</span></div>` : ''}
          <div class="r"><span>Shipping</span><span>${t.shipping ? fmt(t.shipping) : 'Free'}</span></div>
          <div class="r t"><span>Total</span><span>${fmt(t.total)}</span></div></div>
          ${t.savings > 0 ? `<p class="g" style="color:var(--olive-d);font-size:13px;margin-top:10px">You save ${fmt(t.savings)} on this order.</p>` : ''}
          <div class="coupon">${t.coupon ? `<span class="muted" style="font-size:13px">Coupon ${esc(t.coupon)} applied · </span><button class="link" id="rmc">Remove</button>` : `<button class="link" id="cpt" aria-expanded="${open}">Have a coupon code?</button>${open ? `<form class="row" id="cpf"><input class="in-f" id="cpi" aria-label="Coupon code" placeholder="Code" autocapitalize="characters"><button class="in-b" type="submit">Apply</button></form>` : ''}`}<div class="note ${msg.startsWith('ok:') ? 'ok' : 'warn'}" aria-live="polite">${esc(msg.replace(/^ok:/, ''))}</div></div>
          <form class="pin" id="pinf" style="margin-top:6px"><input class="in-f" id="pin" inputmode="numeric" maxlength="6" placeholder="Delivery pincode" aria-label="Pincode"><button class="in-b" type="submit">Check</button></form><div class="note ${pinMsg.startsWith('Delivery') ? 'ok' : 'warn'}">${esc(pinMsg)}</div>
          <button class="btn block" id="co" style="margin-top:14px">Checkout · ${fmt(t.total)}</button>
          <div class="pay"><span>UPI</span><span>Cards</span><span>COD</span><span>${D.settings.returnDays}-day exchange</span><span>Secure</span></div></div></aside></div>
        <section class="look" style="padding-top:60px"><div class="sec-h"><h2>Complete <em>the look</em></h2></div>${grid(complete(first), 'g4')}</section>`;
        $('#cbar')?.remove();
        document.body.insertAdjacentHTML('beforeend', `<div class="cart-bar" id="cbar"><div class="t">Total<b>${fmt(t.total)}</b></div><button class="btn" id="co2">Checkout</button></div>`);
        $('#co2').onclick = checkoutDemo;
        $('#co').onclick = checkoutDemo;
        const cpt = $('#cpt'); if (cpt) cpt.onclick = () => { open = !open; render(); setTimeout(() => $('#cpi')?.focus(), 30); };
        const cpf = $('#cpf'); if (cpf) cpf.onsubmit = e => { e.preventDefault(); const r = C.applyCoupon($('#cpi').value.trim()); msg = (r.ok ? 'ok:' : '') + r.message; if (!r.ok) render(); };
        const rmc = $('#rmc'); if (rmc) rmc.onclick = () => { msg = ''; C.removeCoupon(); };
        $('#pinf').onsubmit = e => { e.preventDefault(); pinMsg = GTDelivery.estimate($('#pin').value, first).text; render(); };
        $$('[data-size]', root).forEach(s => s.onchange = () => { const key = s.closest('.ln').dataset.key, l = C.items().find(x => x.key === key); C.remove(key); C.add(l.id, { size: s.value, qty: l.qty }); });
        wireSaved(); reveal(root);
      };
      const savedHTML = s => s.length ? `<div class="saved"><div class="blk-h"><b>Saved for later</b></div>${s.map(p => `<div class="ln"><a class="ph" href="product.html?id=${esc(p.id)}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="150" height="188"></a><div><a class="nm" href="product.html?id=${esc(p.id)}">${esc(p.name)}</a><div class="sub">${fmt(p.price)}</div><div class="acts"><button data-move="${esc(p.id)}">Move to bag</button></div></div></div>`).join('')}</div>` : '';
      const wireSaved = () => $$('[data-move]', root).forEach(b => b.onclick = () => { C.moveToCart(b.dataset.move); });
      lineEvents(root);
      C.onChange(render); render();
    }
  };
  pages[page] && pages[page]();
})();
