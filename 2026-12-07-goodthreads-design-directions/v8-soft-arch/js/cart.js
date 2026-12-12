(function () {
  const { $, $$, esc, off, sortSizes, I, card, reveal, shipBar, checkoutDemo } = SA;
  const C = GTCart, D = GT_DATA, root = $('#cartRoot');
  document.body.classList.add('has-cartbar');
  const pinKey = 'v8-soft-arch:pin';
  let couponOpen = false, cmsg = '', dmsg = '';

  const line = l => {
    const p = l.product, sizes = sortSizes(p.sizes);
    return `<div class="line big" data-key="${esc(l.key)}"><a class="th" href="product.html?id=${p.id}"><img src="${GT_IMG(p.thumb)}" alt="${esc(p.name)}" width="96" height="128" loading="lazy"></a>
    <div><a class="nm" href="product.html?id=${p.id}">${esc(p.name)}</a>
      <div class="meta">${C.fmt(p.price)}${off(p) ? ` <s>${C.fmt(p.mrp)}</s>` : ''}</div>
      ${l.size ? '' : '<div class="need">Please choose a size</div>'}
      <div class="ctrls"><label class="sr" for="sz-${esc(l.key)}">Size</label><select class="sel" id="sz-${esc(l.key)}" data-size="${esc(l.key)}">${l.size ? '' : '<option value="">Size</option>'}${sizes.map(s => `<option ${s === l.size ? 'selected' : ''} ${(p.stock[s] ?? 1) === 0 ? 'disabled' : ''}>${s}${(p.stock[s] ?? 1) === 0 ? ' (sold out)' : ''}</option>`).join('')}</select>
      <div class="qty"><button data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity">+</button></div>
      <b class="ltot">${C.fmt(l.lineTotal)}</b></div>
      <button class="sfl" data-sfl="${esc(l.key)}">Save for later</button></div>
    <button class="rm" data-rm="${esc(l.key)}" aria-label="Remove ${esc(p.name)}">${I.x}</button></div>`;
  };

  function suggestions(its) {
    const have = new Set(its.map(l => l.id)), cats = new Set(its.map(l => l.product.category));
    return D.products.filter(p => !have.has(p.id) && p.category !== 'Bridal' && !cats.has(p.category)).concat(D.products.filter(p => !have.has(p.id) && p.category !== 'Bridal' && cats.has(p.category))).slice(0, 4);
  }

  function render() {
    const its = C.items(), t = C.totals(), saved = C.savedItems();
    if (!its.length) {
      const best = D.products.filter(p => p.bestseller && p.category !== 'Bridal').slice(0, 4);
      root.innerHTML = `<div class="empty"><div class="ghost"></div><h3>Your bag is empty</h3><p>Soft colours are waiting for you.</p><a class="btn" href="shop.html">Start shopping</a></div>
      ${saved.length ? savedHTML(saved) : ''}
      <section class="sec"><div class="sec-head c"><span class="eyebrow">Start with a favourite</span><h2>Bestsellers</h2></div><div class="grid">${best.map(card).join('')}</div></section>`;
      document.body.classList.remove('has-cartbar'); reveal(root); return;
    }
    document.body.classList.add('has-cartbar');
    const mrpDisc = t.mrpTotal - t.subtotal;
    const sizeless = its.some(l => !l.size);
    root.innerHTML = `<div class="cartwrap">
    <div class="cartcol">${shipBar(t)}${its.map(line).join('')}
      ${saved.length ? savedHTML(saved) : ''}</div>
    <aside class="sumcard" aria-label="Order summary"><h3>Order summary</h3>
      <div class="r"><span>Bag value (MRP)</span><span>${C.fmt(t.mrpTotal)}</span></div>
      ${mrpDisc > 0 ? `<div class="r save"><span>Discount on MRP</span><span>− ${C.fmt(mrpDisc)}</span></div>` : ''}
      ${t.discount ? `<div class="r save"><span>Coupon ${esc(t.coupon)} <button class="link" data-rmc style="border:0;font-size:.82rem;padding:6px;margin:-6px 0">Remove</button></span><span>− ${C.fmt(t.discount)}</span></div>` : ''}
      <div class="r"><span>Shipping</span><span>${t.shipping ? C.fmt(t.shipping) : 'Free'}</span></div>
      <div class="r tot"><span>Total</span><b>${C.fmt(t.total)}</b></div>
      ${t.savings > 0 ? `<p class="msg ok" style="margin:0;font-weight:600">You are saving ${C.fmt(t.savings)} on this order.</p>` : ''}
      <details class="cpn" ${couponOpen ? 'open' : ''}><summary>Have a coupon code?</summary><form id="cpf" novalidate><input class="inp" id="cpi" placeholder="Enter code" aria-label="Coupon code" autocapitalize="characters"><button class="btn sm" type="submit">Apply</button></form><div class="msg ${cmsg.startsWith('!') ? 'err' : 'ok'}" aria-live="polite">${esc(cmsg.replace(/^!/, ''))}</div></details>
      <div><label for="cpin" style="font-weight:600;font-size:.9rem;display:block;margin-bottom:8px">Delivery estimate</label><form class="dlv" id="cdl" novalidate><input class="inp" id="cpin" inputmode="numeric" maxlength="6" placeholder="Pincode" value="${esc(localStorage.getItem(pinKey) || '')}"><button class="btn soft sm" type="submit">Check</button></form><div class="msg ${dmsg.startsWith('!') ? 'err' : 'ok'}" id="dm" aria-live="polite">${esc(dmsg.replace(/^!/, ''))}</div></div>
      <button class="btn" id="ck">Checkout · ${C.fmt(t.total)}</button>
      <div class="msg err" id="cke" aria-live="polite">${sizeless ? 'Choose a size for every item to continue.' : ''}</div>
      <div class="paynote"><span>UPI</span><span>Cards</span><span>Cash on delivery</span><span>7-day exchange</span></div>
    </aside></div>
    <section class="sec"><div class="sec-head c"><span class="eyebrow">Complete the look</span><h2>You may <em>also love</em></h2></div><div class="grid">${suggestions(its).map(card).join('')}</div></section>
    <div class="cartbar"><div><b>${C.fmt(t.total)}</b><small>${t.shipping ? 'Add ' + C.fmt(t.toFreeShip) + ' for free shipping' : 'Free shipping'}</small></div><button class="btn" id="ck2">Checkout</button></div>`;
    reveal(root);
  }
  const savedHTML = s => `<div class="blk" style="margin-top:20px"><h4 class="eyebrow" style="margin-bottom:14px">Saved for later</h4><div class="lines" style="display:grid;gap:12px">${s.map(p => `<div class="line big"><a class="th" href="product.html?id=${p.id}"><img src="${GT_IMG(p.thumb)}" alt="" width="96" height="128" loading="lazy"></a><div><a class="nm" href="product.html?id=${p.id}">${esc(p.name)}</a><div class="meta">${C.fmt(p.price)}</div><button class="btn soft sm" data-mv="${p.id}">Move to bag</button></div></div>`).join('')}</div></div>`;

  root.addEventListener('click', e => {
    const q = e.target.closest('[data-q]'); if (q) { const l = C.items().find(x => x.key === q.dataset.q); if (l) C.setQty(l.key, l.qty + +q.dataset.d); return; }
    const rm = e.target.closest('[data-rm]'); if (rm) return C.remove(rm.dataset.rm);
    const sf = e.target.closest('[data-sfl]'); if (sf) return C.saveForLater(sf.dataset.sfl);
    const mv = e.target.closest('[data-mv]'); if (mv) return C.moveToCart(mv.dataset.mv);
    if (e.target.closest('[data-rmc]')) { cmsg = ''; return C.removeCoupon(); }
    if (e.target.closest('#ck,#ck2')) {
      const bad = C.items().find(l => !l.size);
      if (bad) { const el = $(`[data-key="${CSS.escape(bad.key)}"]`); el && el.scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#cke') && ($('#cke').textContent = 'Choose a size for every item to continue.'); return; }
      checkoutDemo();
    }
  });
  root.addEventListener('change', e => {
    const s = e.target.closest('[data-size]'); if (!s || !s.value) return;
    const l = C.items().find(x => x.key === s.dataset.size); if (!l) return;
    C.remove(l.key); C.add(l.id, { size: s.value, qty: l.qty });
  });
  root.addEventListener('submit', e => {
    e.preventDefault();
    if (e.target.id === 'cpf') {
      const v = $('#cpi').value.trim(); if (!v) return;
      const r = C.applyCoupon(v); couponOpen = true; cmsg = (r.ok ? '' : '!') + r.message; render();
    }
    if (e.target.id === 'cdl') {
      const r = GTDelivery.estimate($('#cpin').value); dmsg = (r.ok ? '' : '!') + r.text; if (r.ok) localStorage.setItem(pinKey, $('#cpin').value.trim()); render();
    }
  });
  root.addEventListener('toggle', e => { if (e.target.classList.contains('cpn')) couponOpen = e.target.open; }, true);
  C.onChange(render);
  if (localStorage.getItem(pinKey)) { const r = GTDelivery.estimate(localStorage.getItem(pinKey)); dmsg = r.ok ? r.text : ''; }
  render();
})();
