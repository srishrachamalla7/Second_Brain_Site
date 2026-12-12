/* Cart page: "Your trousseau" */
(function () {
  const { D, C, S, IMG, fmt, esc, $, $$, I, card, sortSizes, waLink, pin, shipHTML, reveal } = window.GTV;
  const P = D.products;
  const root = $('#cartRoot');
  let couponOpen = false, couponMsg = '', couponOk = false, delTxt = '';
  const quotes = P.flatMap(p => p.reviews.map(r => ({ r, p }))).filter(x => x.r.rating === 5 && x.r.text.length > 40);
  const q = quotes[new Date().getDate() % quotes.length];

  function delivery(its) {
    const v = pin.get(); if (!v) return '';
    const slow = its.find(l => l.product.category === 'Bridal') || its[0];
    const r = GTDelivery.estimate(v, slow.product);
    return r.ok ? `Delivered to ${esc(r.city)} (${esc(v)}) by <b>${GTDelivery.fmtDate(r.from)} – ${GTDelivery.fmtDate(r.to)}</b>. COD available.` : '';
  }

  function render() {
    const its = C.items(), t = C.totals(), saved = C.savedItems();
    document.body.classList.toggle('has-sticky', its.length > 0);
    const sc = $('#stickyCo');
    if (!its.length) {
      sc.hidden = true;
      root.innerHTML = `<header class="cart-hero center" style="text-align:center;padding:70px 0 10px"><p class="kicker">Your trousseau</p><h1>Waiting to be filled</h1><span class="rule c"></span><p>Nothing in your bag yet. Begin with what our customers love, or step into the bridal salon.</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:24px"><a class="btn btn-gold" href="shop.html">Shop the collection</a><a class="btn btn-line" href="shop.html?cat=Bridal">The bridal salon</a></div></header>
        ${saved.length ? savedHTML(saved) : ''}`;
      $('#ctlKick').textContent = 'Most loved';
      $('#cctlH').innerHTML = 'Our <em>bestsellers</em>';
      $('#cartCtl').innerHTML = P.filter(p => p.bestseller).slice(0, 4).map(p => card(p)).join('');
      reveal(); return;
    }
    if (!delTxt) delTxt = delivery(its);
    root.innerHTML = `
      <header class="cart-hero"><p class="kicker">GoodThreads by Bansal's</p><h1>Your trousseau</h1><p>${C.count()} piece${C.count() === 1 ? '' : 's'}, kept safe on this device.</p>
        <div class="cart-ship">${shipHTML(t)}</div></header>
      <div class="cart-layout">
        <div>
          <div class="lines">${its.map(lineHTML).join('')}</div>
          <div class="blk" style="margin-top:0">
            <label class="lbl" for="cpin" style="display:block;margin-bottom:10px">Delivery date</label>
            <form class="inline-form" id="pinForm"><input class="input" id="cpin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" value="${esc(pin.get())}" autocomplete="postal-code"><button class="btn btn-line" type="submit">Check</button></form>
            <p class="del-out" id="cdel" aria-live="polite">${delTxt}</p>
          </div>
          ${saved.length ? savedHTML(saved) : ''}
        </div>
        <aside class="summary" aria-labelledby="sumH">
          <h2 id="sumH">Order summary</h2>
          <div class="sum-row"><span>MRP total</span><b>${fmt(t.mrpTotal)}</b></div>
          ${t.mrpTotal > t.subtotal ? `<div class="sum-row save"><span>Discount on MRP</span><b>− ${fmt(t.mrpTotal - t.subtotal)}</b></div>` : ''}
          ${t.discount ? `<div class="sum-row save"><span>Coupon ${esc(t.coupon)}</span><b>− ${fmt(t.discount)}</b></div>` : ''}
          <div class="sum-row"><span>Shipping</span><b>${t.shipping ? fmt(t.shipping) : 'Free'}</b></div>
          <div class="sum-row"><span>Cash on delivery fee</span><b>${S.codFee ? fmt(S.codFee) : 'Free'}</b></div>
          <div class="sum-total"><span>Total</span><div><b>${fmt(t.total)}</b><small>Inclusive of GST · nothing added later</small></div></div>
          ${t.savings > 0 ? `<p class="you-save">You save ${fmt(t.savings)} on this order</p>` : ''}
          ${t.coupon ? `<div class="applied"><span>✓ ${esc(t.coupon)} applied</span><button class="xbtn" id="rmCoupon">Remove</button></div>` : `
          <div class="coupon-tog"><button class="textlink" id="cTog" aria-expanded="${couponOpen}" aria-controls="cBox">${couponOpen ? 'Hide coupons' : 'Have a coupon?'}</button></div>
          <div class="coupon-box${couponOpen ? ' on' : ''}" id="cBox">
            <form class="inline-form" id="cForm"><label class="sr-only" for="cIn">Coupon code</label><input class="input" id="cIn" placeholder="Enter code" autocapitalize="characters"><button class="btn btn-line" type="submit">Apply</button></form>
            <p class="note ${couponOk ? 'ok' : 'err'}" style="margin:8px 0 0;min-height:1em" aria-live="polite">${esc(couponMsg)}</p>
            <div class="coupon-chips">${Object.entries(S.coupons).map(([k, c]) => `<button class="coupon-chip" data-code="${k}"><span><b>${k}</b><br>${esc(c.label)}</span><span>Apply</span></button>`).join('')}</div>
          </div>`}
          <button class="btn btn-gold btn-block" style="margin-top:18px" data-checkout>Checkout · ${fmt(t.total)}</button>
          <p class="note" style="text-align:center;margin:8px 0 0">Guest checkout, no account needed</p>
          <div class="ptrust" style="margin-top:18px"><div>${I.lock}<span>Secure payments</span></div><div>${I.swap}<span>${S.returnDays}-day easy exchange</span></div><div>${I.cash}<span>COD available</span></div><div>${I.truck}<span>Ships from Hanamkonda</span></div></div>
          <div class="pay-row" style="margin-top:14px" aria-label="Payment methods"><span class="pay">UPI</span><span class="pay">GPay</span><span class="pay">PhonePe</span><span class="pay">Paytm</span><span class="pay">Visa</span><span class="pay">Mastercard</span><span class="pay">RuPay</span><span class="pay">COD</span></div>
          ${q ? `<p class="quote-card">“${esc(q.r.text)}”<small>${esc(q.r.name)} · bought ${esc(q.p.name)}</small></p>` : ''}
          <a class="btn btn-wa btn-block" style="margin-top:16px" target="_blank" rel="noopener" href="${waLink(`Hi GoodThreads! A question about my bag:\n${its.map(l => `• ${l.product.name} (${l.size}) × ${l.qty}`).join('\n')}`)}">${I.wa} Questions? WhatsApp us</a>
        </aside>
      </div>`;
    sc.hidden = false;
    sc.innerHTML = `<button class="btn btn-gold btn-block" data-checkout>Checkout · ${fmt(t.total)}</button><small>Guest checkout · UPI, cards or COD</small>`;

    // complete the look: same occasions, not already in bag, max 4
    const inBag = new Set(its.map(l => l.id));
    const occ = new Set(its.flatMap(l => l.product.occasion));
    const sug = P.filter(p => !inBag.has(p.id) && p.category !== 'Bridal' && p.occasion.some(o => occ.has(o))).sort((a, b) => b.rating - a.rating).slice(0, 4);
    $('#ctlKick').textContent = 'Complete the look';
    $('#cctlH').innerHTML = 'Pairs <em>beautifully with</em>';
    $('#cartCtl').innerHTML = sug.map(p => card(p)).join('');
    reveal();
  }

  function lineHTML(l) {
    const p = l.product, max = Math.min(10, p.stock[l.size] || 10), low = p.stock[l.size] <= 3;
    return `<article class="line">
      <a class="line-img" href="product.html?id=${p.id}"><img src="${IMG(p.thumb)}" alt="${esc(p.name)}" width="130" height="162" loading="lazy"></a>
      <div>
        <h3><a href="product.html?id=${p.id}">Your ${esc(p.name)}</a></h3>
        <p class="lmeta">${esc(p.category)} · ${esc(p.color)}${p.category === 'Bridal' ? ' · free fitting included' : ''}</p>
        <div class="line-ctrl">
          <label class="sr-only" for="sz-${esc(l.key)}">Size</label>
          <select class="select" id="sz-${esc(l.key)}" data-size-for="${esc(l.key)}">${sortSizes(p.sizes).map(s => `<option value="${s}" ${s === l.size ? 'selected' : ''} ${p.stock[s] > 0 ? '' : 'disabled'}>Size ${s}${p.stock[s] > 0 ? '' : ' (sold out)'}</option>`).join('')}</select>
          <div class="qty"><button data-cq="-1" data-k="${esc(l.key)}" aria-label="Decrease quantity">−</button><output aria-label="Quantity">${l.qty}</output><button data-cq="1" data-k="${esc(l.key)}" aria-label="Increase quantity" ${l.qty >= max ? 'disabled' : ''}>+</button></div>
        </div>
        ${low ? `<p class="low">Only ${p.stock[l.size]} left in ${esc(l.size)}.</p>` : ''}
        <div class="price line-price">${`<b>${fmt(l.lineTotal)}</b>`}${p.mrp && p.mrp > p.price ? `<s>${fmt(p.mrp * l.qty)}</s>` : ''}</div>
        <div class="line-acts"><button class="xbtn" data-save="${esc(l.key)}">Save for later</button><button class="xbtn" data-crm="${esc(l.key)}">Remove</button>${p.category === 'Bridal' ? `<button class="xbtn" data-book="${p.id}">Book fitting</button>` : ''}</div>
      </div></article>`;
  }
  function savedHTML(saved) {
    return `<div class="saved-list" style="margin-top:34px"><p class="kicker">Saved for later (${saved.length})</p>${saved.map(p => `<article class="line"><a class="line-img" href="product.html?id=${p.id}"><img src="${IMG(p.thumb)}" alt="${esc(p.name)}" width="70" height="88" loading="lazy"></a>
      <div><h3 style="font-size:17px"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><div class="price" style="margin:4px 0">${`<b>${fmt(p.price)}</b>`}</div><a class="xbtn" href="product.html?id=${p.id}">Choose size &amp; move to bag</a></div></article>`).join('')}</div>`;
  }

  root.addEventListener('click', e => {
    const t = e.target;
    const cq = t.closest('[data-cq]'); if (cq) { const l = C.items().find(x => x.key === cq.dataset.k); if (l) C.setQty(l.key, l.qty + (+cq.dataset.cq)); return; }
    const rm = t.closest('[data-crm]'); if (rm) { C.remove(rm.dataset.crm); return; }
    const sv = t.closest('[data-save]'); if (sv) { C.saveForLater(sv.dataset.save); return; }
    if (t.closest('#cTog')) { couponOpen = !couponOpen; render(); if (couponOpen) $('#cIn').focus(); return; }
    const cc = t.closest('[data-code]'); if (cc) { apply(cc.dataset.code); return; }
    if (t.closest('#rmCoupon')) { couponMsg = ''; C.removeCoupon(); }
  });
  root.addEventListener('change', e => {
    const s = e.target.closest('[data-size-for]'); if (!s) return;
    const l = C.items().find(x => x.key === s.dataset.sizeFor); if (!l || s.value === l.size) return;
    const qty = Math.min(l.qty, l.product.stock[s.value] || 1);
    C.remove(l.key); C.add(l.id, { size: s.value, color: l.color, qty });
  });
  root.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'cForm') apply($('#cIn').value.trim());
    if (e.target.id === 'pinForm') {
      const v = $('#cpin').value.trim(), r = GTDelivery.estimate(v, null);
      if (!r.ok) { $('#cdel').innerHTML = `<span class="err">${r.text}</span>`; return; }
      pin.set(v); delTxt = delivery(C.items()); $('#cdel').innerHTML = delTxt;
    }
  });
  function apply(code) {
    if (!code) { couponOk = false; couponMsg = 'Enter a code first.'; render(); return; }
    const r = C.applyCoupon(code);
    couponOk = r.ok; couponMsg = r.message;
    if (r.ok && !C.totals().coupon) { couponOk = false; couponMsg = `${code.toUpperCase()} applies only to bridal pieces.`; C.removeCoupon(); }
    if (!r.ok) render();
  }
  C.onChange(render);
  render();
})();
