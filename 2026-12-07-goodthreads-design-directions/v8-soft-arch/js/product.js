(function () {
  const { $, $$, esc, off, byId, sortSizes, wa, priceHTML, I, card, reveal, sheet, openDlg, closeDlg, openBag, sizeGuide, finder, reelHTML, reelInit } = SA;
  const C = GTCart, D = GT_DATA;
  const id = new URLSearchParams(location.search).get('id');
  const p = byId(id) || D.products[0];
  document.title = `${p.name} | GoodThreads by Bansal's`;
  document.body.classList.add('has-sticky');
  const sizes = sortSizes(p.sizes), fit = GTSize.fitSummary(p), bridal = p.category === 'Bridal';
  const url = location.href;
  let size = null, qty = 1;
  const mine = GTSize.mySize();
  if (mine && sizes.includes(mine) && (p.stock[mine] || 0) > 0) size = mine;
  const reel = D.videos.find(v => v.productId === p.id);
  const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
  const left = s => p.stock[s] ?? 9;

  const similar = (() => {
    const same = D.products.filter(x => x.id !== p.id && x.category === p.category);
    const other = D.products.filter(x => x.category !== p.category && x.category !== 'Bridal' && p.category !== 'Bridal');
    const i = D.products.indexOf(p);
    const pick = (a, n) => a.length ? Array.from({ length: Math.min(n, a.length) }, (_, k) => a[(i * 3 + k * 5) % a.length]) : [];
    const out = [...new Set([...pick(same, 2), ...pick(other, 4)])].slice(0, 4);
    for (const x of same) { if (out.length >= 4) break; if (!out.includes(x)) out.push(x); }
    return out;
  })();

  const html = `
  <nav class="crumb" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${encodeURIComponent(p.category)}">${esc(p.category)}</a></nav>
  <div class="pdp">
    <div class="gal">
      <button class="heart" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button>
      <div class="gtrack" id="gtrack" tabindex="0" aria-label="Product photos, swipe">${p.images.map((s, i) => `<button data-i="${i}" aria-label="Zoom photo ${i + 1} of ${p.images.length}"><img src="${GT_IMG(s)}" alt="${esc(p.name)}, view ${i + 1}" width="720" height="900" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join('')}${reel ? `<div class="vtile">${reelHTML(reel)}<span class="vcap">See it move</span></div>` : ''}</div>
      <div class="gdots" id="gdots">${p.images.map((_, i) => `<button data-d="${i}" aria-label="Photo ${i + 1}" ${i ? '' : 'aria-current="true"'}></button>`).join('')}${reel ? `<button data-d="${p.images.length}" aria-label="Video"></button>` : ''}</div>
      <div class="gthumbs" id="gthumbs">${p.images.map((s, i) => `<button data-d="${i}" aria-label="Show photo ${i + 1}" ${i ? '' : 'aria-current="true"'}><img src="${GT_IMG(s)}" alt="" loading="lazy"></button>`).join('')}${reel ? `<button data-d="${p.images.length}" aria-label="Show video"><img src="${GT_IMG(reel.poster)}" alt="" loading="lazy"></button>` : ''}</div>
    </div>
    <div class="pinfo">
      <span class="eyebrow">${esc(p.category)}</span>
      <h1>${esc(p.name)}</h1>
      <div class="rate"><span class="st" aria-hidden="true">${stars(p.rating)}</span><span>${p.rating} · <a href="#reviews">${p.reviewCount} reviews</a></span></div>
      <div class="pbig">${priceHTML(p)}</div>
      <p class="tax">Inclusive of all taxes${off(p) ? ` · you save ${C.fmt(p.mrp - p.price)}` : ''}</p>
      <div class="perfect" aria-label="Perfect for">${p.occasion.map(o => `<span>${esc(o)}</span>`).join('')}</div>

      <div class="blk">
        <div class="blk-h"><span>Size <span id="szName" style="font-weight:400;color:var(--muted)"></span></span><button id="guide">Size guide</button></div>
        <div class="szs" id="szs" role="group" aria-label="Choose size">${sizes.map(s => `<button class="sz ${left(s) === 0 ? 'so' : ''}" data-s="${s}" aria-pressed="false" aria-label="Size ${s}${left(s) === 0 ? ', sold out' : ''}">${s}</button>`).join('')}</div>
        <div id="szMsg" aria-live="polite"></div>
        <div class="mysz"><button class="btn soft sm" id="find">${I.spark.replace('<svg', '<svg class="ico" fill="none" stroke="currentColor" stroke-width="1.7"')} Find my size</button><span id="mysz"></span></div>
      </div>

      <div class="buyrow"><button class="btn" id="add">Add to bag</button><button class="heart" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button></div>

      <div class="blk sec-card fit"><b>Fit</b><div class="meter" aria-hidden="true"><i style="width:${fit.pctTrue}%"></i></div><p style="font-size:.92rem;color:var(--muted)">${esc(fit.text)}${fit.votes ? ` · ${fit.votes} reviews` : ''}. ${esc(p.fit)}</p></div>

      <div class="blk sec-card"><label for="pin" style="font-weight:600;display:block;margin-bottom:10px">Delivery estimate</label>
        <form class="dlv" id="dlv" novalidate><input class="inp" id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" autocomplete="postal-code"><button class="btn sm" type="submit">Check</button></form><div class="msg" id="dmsg" aria-live="polite"></div></div>

      <div class="trustrow"><div>${I.ex}<span>7-day easy exchange</span></div><div>${I.cod}<span>Cash on delivery available</span></div><div>${I.lock}<span>Secure UPI and cards</span></div><div>${I.truck}<span>Ships pan-India</span></div></div>
      ${p.alterations ? `<div class="alt-note">${I.needle}<span>Free alterations at our Hanamkonda boutique</span></div>` : ''}
      <div class="help">
        ${bridal ? `<a class="btn" target="_blank" rel="noopener" href="${wa(`Hi GoodThreads! I'd like to book a fitting or video consultation for "${p.name}" (${url}).`)}">Book a fitting or video consultation</a>` : ''}
        <a class="btn wa" target="_blank" rel="noopener" href="${wa(`Hi GoodThreads! I'd like to ask about "${p.name}" (${url}).`)}">${I.wa.replace('<svg', '<svg class="ico" style="fill:#fff"')} Ask about this piece on WhatsApp</a></div>

      <div class="blk">
        <details class="acc" open><summary>About this piece</summary><div class="ab"><p>${esc(p.desc)}</p><p style="margin-top:8px"><b>Fabric:</b> ${esc(p.fabric)}<br><b>Work:</b> ${esc(p.work)}<br><b>Includes:</b> ${esc(p.pieces)}</p></div></details>
        <details class="acc"><summary>Fabric &amp; care</summary><div class="ab">${esc(p.care)}</div></details>
        <details class="acc"><summary>Exchange &amp; delivery</summary><div class="ab">Easy exchange within ${D.settings.returnDays} days of delivery, in unworn condition. Free shipping over ${C.fmt(D.settings.freeShipAt)}, otherwise ${C.fmt(D.settings.shippingFee)}. Cash on delivery is available.</div></details>
      </div>
    </div>
  </div>

  <section class="sec" id="reviews" style="padding-bottom:30px"><div class="sec-head c"><span class="eyebrow">Reviews</span><h2>What she <em>said</em></h2><div class="rate"><span class="st">${stars(p.rating)}</span><span>${p.rating} from ${p.reviewCount} reviews</span></div></div>
    <div class="revs" style="max-width:760px;margin-inline:auto">${(p.reviews || []).map(r => `<article class="rev"><div class="top"><b>${esc(r.name)}</b><span class="st">${stars(r.rating)}</span></div><p>${esc(r.text)}</p><span class="fitchip">${esc(r.fit)} · bought ${esc(r.size)}</span></article>`).join('')}</div>
    <p class="tax" style="text-align:center;margin-top:14px;font-size:.78rem;color:var(--muted)">Sample reviews for the design concept.</p></section>

  <section class="sec" style="padding-top:30px"><div class="sec-head c"><span class="eyebrow">Complete the look</span><h2>Pairs <em>beautifully</em></h2></div><div class="grid">${similar.map(card).join('')}</div></section>

  <div class="sticky" id="sticky"><div class="pz"><b>${C.fmt(p.price)}</b><small>${off(p) ? `<s>${C.fmt(p.mrp)}</s> · ${off(p)}% off` : 'Incl. taxes'}</small></div><button class="btn" id="add2">Add to bag</button></div>`;
  $('#pdp').innerHTML = html;

  /* sizes */
  function setSize(s) {
    size = s;
    $$('.sz').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s));
    $('#szName').textContent = s ? '· ' + s : '';
    const m = $('#szMsg');
    if (!s) m.innerHTML = '';
    else if (left(s) === 0) m.innerHTML = `<p class="low" style="color:var(--muted)">${s} is sold out. <a class="link" target="_blank" rel="noopener" href="${wa(`Hi GoodThreads! Please let me know when "${p.name}" is back in size ${s}.`)}">Notify me</a></p>`;
    else if (left(s) <= 3) m.innerHTML = `<p class="low">Only ${left(s)} left in ${s}</p>`;
    else m.innerHTML = '';
    const ok = s && left(s) > 0;
    $$('#add,#add2').forEach(b => b.disabled = false);
    $('#mysz').textContent = GTSize.mySize() ? `Your saved size: ${GTSize.mySize()}` : '';
  }
  $('#szs').onclick = e => { const b = e.target.closest('[data-s]'); if (b) setSize(b.dataset.s); };
  setSize(size);

  function addToBag() {
    if (!size) {
      $('#szMsg').innerHTML = '<p class="low">Please choose a size first.</p>';
      $('#szs').scrollIntoView({ behavior: 'smooth', block: 'center' });
      $$('.sz').forEach(b => b.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-8px)' }, { transform: 'translateY(0)' }], { duration: 420, delay: Math.random() * 120 }));
      return;
    }
    if (left(size) === 0) { setSize(size); return; }
    C.add(p.id, { size, qty });
    openBag();
  }
  $('#add').onclick = $('#add2').onclick = addToBag;

  $('#guide').onclick = () => sizeGuide(p, s => setSize(s));
  $('#find').onclick = () => finder(p, s => setSize(s));

  /* delivery */
  const pinKey = 'v8-soft-arch:pin';
  $('#pin').value = localStorage.getItem(pinKey) || '';
  $('#dlv').onsubmit = e => {
    e.preventDefault();
    const r = GTDelivery.estimate($('#pin').value, p), m = $('#dmsg');
    m.className = 'msg ' + (r.ok ? 'ok' : 'err'); m.textContent = r.text;
    if (r.ok) localStorage.setItem(pinKey, $('#pin').value.trim());
  };
  if ($('#pin').value) $('#dlv').requestSubmit();

  /* gallery */
  const tr = $('#gtrack'), n = p.images.length, nAll = n + (reel ? 1 : 0);
  reelInit(tr);
  const go = i => { const w = tr.children[0].offsetWidth + 12; tr.scrollTo({ left: i * w, behavior: 'smooth' }); };
  const mark = i => $$('[data-d]').forEach(b => b.dataset.d == i ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
  tr.addEventListener('scroll', () => mark(Math.round(tr.scrollLeft / (tr.children[0].offsetWidth + 12))), { passive: true });
  $$('[data-d]').forEach(b => b.onclick = () => go(+b.dataset.d));
  tr.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const i = Math.round(tr.scrollLeft / (tr.children[0].offsetWidth + 12)) + (e.key === 'ArrowRight' ? 1 : -1); go(Math.max(0, Math.min(nAll - 1, i))); } });

  /* zoom lightbox */
  const lb = document.createElement('dialog'); lb.className = 'lb'; lb.setAttribute('aria-label', 'Zoomed photo');
  lb.innerHTML = `<div class="sc" id="lbsc"><img id="lbimg" alt=""></div><button class="xbtn" data-close aria-label="Close zoom">${I.x}</button><button class="nv pv" aria-label="Previous photo">‹</button><button class="nv nx" aria-label="Next photo">›</button><div class="cap">Tap the photo to zoom in or out</div>`;
  document.body.appendChild(lb);
  let li = 0;
  const show = i => { li = (i + n) % n; const im = $('#lbimg'); im.src = GT_IMG(p.images[li]); im.alt = `${p.name}, view ${li + 1}`; $('#lbsc').classList.remove('z'); };
  tr.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { show(+b.dataset.i); openDlg(lb); } });
  $('.pv', lb).onclick = () => show(li - 1); $('.nx', lb).onclick = () => show(li + 1);
  $('#lbimg').onclick = e => {
    const sc = $('#lbsc'), im = e.target, r = im.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    const z = sc.classList.toggle('z');
    if (z) requestAnimationFrame(() => { const r2 = im.getBoundingClientRect(); sc.scrollTo(fx * r2.width - sc.clientWidth / 2, fy * r2.height - sc.clientHeight / 2); });
  };
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(li + 1); if (e.key === 'ArrowLeft') show(li - 1); });

  reveal();
})();
