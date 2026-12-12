(function () {
  const { $, $$, esc, pad, img, card, I, price, toast, dlg, closeBtn, shipBar, reveal, sortSizes } = GT;
  const D = GT_DATA, P = D.products, C = GTCart;
  const main = $('main');
  document.title = "Your bag · GoodThreads by Bansal's";
  let couponOpen = false, couponMsg = null;
  const pinKey = 'v1-editorial:pin';

  function suggestions(items) {
    const inBag = new Set(items.map(l => l.id));
    const occ = new Set(items.flatMap(l => l.product.occasion));
    const bridal = items.some(l => l.product.category === 'Bridal');
    return P.filter(p => !inBag.has(p.id) && (bridal ? p.category === 'Bridal' : p.category !== 'Bridal'))
      .sort((a, b) => (b.occasion.filter(o => occ.has(o)).length + (b.bestseller | 0)) - (a.occasion.filter(o => occ.has(o)).length + (a.bestseller | 0))).slice(0, 4);
  }
  const today = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  function line(l, i) {
    const p = l.product, ok = sortSizes(p.sizes.filter(s => (p.stock[s] || 0) > 0));
    const max = l.size ? (p.stock[l.size] || 9) : 9;
    return `<article class="l-item"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" width="96" height="120" alt="${esc(p.name)}"></a>
      <div><span class="no">No. ${pad(i + 1)} · ${esc(p.category)}</span><h2><a href="product.html?id=${p.id}">${esc(p.name)}</a></h2>
      <p class="spec">${esc(p.fabric)} · ${esc(p.color)}</p>
      <div class="l-ctl"><div class="sel"><label for="s-${i}">Size</label><select id="s-${i}" data-size="${esc(l.key)}">${ok.concat(l.size && !ok.includes(l.size) ? [l.size] : []).map(s => `<option${s === l.size ? ' selected' : ''}>${s}</option>`).join('')}</select></div>
      <div class="qty"><button data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity of ${esc(p.name)}">−</button><output aria-live="polite">${l.qty}</output><button data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity of ${esc(p.name)}"${l.qty >= max ? ' disabled style="opacity:.35"' : ''}>+</button></div></div>
      ${l.size && (p.stock[l.size] || 0) > 0 && p.stock[l.size] <= 3 ? `<p style="font-size:13px;color:var(--clay-d)">Only ${p.stock[l.size]} left in ${l.size}</p>` : ''}
      <div class="l-sub"><button class="tlink" data-save="${esc(l.key)}">Save for later</button><button class="tlink" data-rm="${esc(l.key)}">Remove</button></div>
      <div class="l-price"><span>${C.fmt(l.lineTotal)}</span>${p.mrp ? `<s>${C.fmt(p.mrp * l.qty)}</s>` : ''}</div></div></article>`;
  }

  function render() {
    const items = C.items(), t = C.totals(), saved = C.savedItems();
    if (!items.length) {
      const best = P.filter(p => p.bestseller && p.category !== 'Bridal').slice(0, 4);
      main.innerHTML = `<div class="wrap"><div class="cart-h"><h1 class="it">Your bag</h1><div class="meta">Nothing here yet</div></div>
        <div class="empty" style="padding:70px 0 40px"><h3 class="it">An empty page.</h3><p>Your bag is waiting for its first look. Start with what everyone is asking for.</p><p style="margin-top:20px"><a class="btn" href="shop.html">Browse the collection</a></p></div>
        ${saved.length ? savedHTML(saved) : ''}
        <div class="look-h"><p class="kicker">Bestsellers</p><h2 class="it" style="margin-top:10px">Start here</h2></div><div class="grid" style="padding-bottom:90px">${best.map((p, i) => card(p, i)).join('')}</div></div>`;
      document.querySelector('.sticky-bar')?.remove(); document.body.classList.remove('has-sticky'); reveal(); return;
    }
    const sug = suggestions(items);
    main.innerHTML = `<div class="wrap"><div class="cart-h"><h1 class="it">Your bag</h1><div class="meta">Receipt of ${today}<br>${C.count()} ${C.count() === 1 ? 'piece' : 'pieces'}</div></div>
    <div class="cart-wrap"><div>
      <div class="ship-wrap">${shipBar(t)}</div>
      <div class="ledger">${items.map(line).join('')}</div>
      ${saved.length ? savedHTML(saved) : ''}
    </div>
    <aside class="receipt" aria-label="Order summary"><span class="no">GoodThreads by Bansal's</span><h2 class="it">Order summary</h2>
      <div class="rc">
        <div class="r"><span>Total MRP</span><span>${C.fmt(t.mrpTotal)}</span></div>
        <div class="r"><span>Discount on MRP</span><span>− ${C.fmt(t.mrpTotal - t.subtotal)}</span></div>
        ${t.discount ? `<div class="r save"><span>Coupon ${esc(t.coupon)}</span><span>− ${C.fmt(t.discount)}</span></div>` : ''}
        <div class="r"><span>Shipping</span><span>${t.shipping ? C.fmt(t.shipping) : 'Free'}</span></div>
        <div class="r tot"><span>Total</span><span>${C.fmt(t.total)}</span></div>
        <small>Inclusive of all taxes. You save ${C.fmt(t.savings)} on this order.</small>
      </div>
      <div class="coupon-wrap coupon">${t.coupon ? `<div class="applied"><span>${esc(t.coupon)} applied</span><button class="tlink" id="c-rm" style="padding:0 10px">Remove</button></div>` :
        `<details${couponOpen ? ' open' : ''} id="c-det"><summary>Have a coupon code?</summary><form id="c-form"><label class="sr" for="c-in">Coupon code</label><input id="c-in" placeholder="Enter code" autocomplete="off"><button class="btn ghost" type="submit">Apply</button></form><p class="codes">Try WELCOME10, FESTIVE500 or BRIDE15.</p></details>`}
        <p class="msg ${couponMsg ? (couponMsg.ok ? 'ok' : 'bad') : ''}" role="status">${couponMsg ? esc(couponMsg.message) : ''}</p></div>
      <div class="cart-deliv"><div class="deliv"><div class="opt-h"><span class="kicker">Delivery estimate</span></div><form id="pin-form"><label class="sr" for="pin">Pincode</label><input id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" value="${esc(localStorage.getItem(pinKey) || '')}"><button class="btn ghost" type="submit">Check</button></form><p id="pin-out" aria-live="polite"></p></div></div>
      <button class="btn block" id="checkout" style="margin-top:18px;min-height:56px">Checkout · ${C.fmt(t.total)}</button>
      <div class="pay" aria-label="Payment options"><span>UPI</span><span>Cards</span><span>Net banking</span><span>Cash on delivery</span></div>
      <div class="rc-trust"><span>${I.lock.replace('class="ico"', 'class="ico" style="width:16px;height:16px;vertical-align:-3px"')} Secure payment · 7-day easy exchange</span><span>Free alterations at our Hanamkonda boutique</span></div>
    </aside></div>
    <div class="look-h"><p class="kicker">Complete the look</p><h2 class="it" style="margin-top:10px">You might also love</h2></div>
    <div class="grid" style="padding-bottom:90px">${sug.map((p, i) => card(p, i)).join('')}</div></div>
    <div class="sticky-bar cart-bar"><div class="sp"><b>${C.fmt(t.total)}</b><span>${t.shipping ? C.fmt(t.toFreeShip) + ' away from free shipping' : 'Free shipping'}</span></div><button class="btn" id="checkout2">Checkout</button></div>`;
    document.body.classList.add('has-sticky');
    bind(); reveal();
    const pin = $('#pin'); if (pin && pin.value) pinCheck();
  }

  function savedHTML(saved) {
    return `<section class="saved"><h2 class="it">Saved for later</h2>${saved.map(p => `<article class="l-item"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" width="72" height="90" alt="${esc(p.name)}"></a><div><h2 style="font-size:20px"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h2><p class="spec">${C.fmt(p.price)}</p><div class="l-sub"><button class="tlink" data-move="${p.id}">Move to bag</button></div></div></article>`).join('')}</section>`;
  }

  function pinCheck() {
    const items = C.items(), r = GTDelivery.estimate($('#pin').value, items.some(l => l.product.category === 'Bridal') ? items.find(l => l.product.category === 'Bridal').product : items[0] && items[0].product);
    const o = $('#pin-out'); o.textContent = r.text; o.style.color = r.ok ? 'var(--olive-d)' : 'var(--clay-d)';
    if (r.ok) localStorage.setItem(pinKey, $('#pin').value.trim());
  }

  const co = dlg('modal', `${closeBtn}<p class="kicker">Demo</p><h2 class="it" style="margin-top:8px">Checkout, next.</h2><p style="margin:10px 0 18px">Demo: checkout would continue to Shopify / payment gateway. Nothing is charged here.</p><button class="btn block" data-close>Back to my bag</button>`);
  function bind() {
    $$('[data-q]').forEach(b => b.onclick = () => { const l = C.items().find(x => x.key === b.dataset.q); if (l) C.setQty(l.key, l.qty + +b.dataset.d); });
    $$('[data-rm]').forEach(b => b.onclick = () => { C.remove(b.dataset.rm); toast('Removed from your bag'); });
    $$('[data-save]').forEach(b => b.onclick = () => { C.saveForLater(b.dataset.save); toast('Saved for later'); });
    $$('[data-move]').forEach(b => b.onclick = () => { const p = GT.byId(b.dataset.move); const s = sortSizes(p.sizes.filter(z => (p.stock[z] || 0) > 0))[0]; C.moveToCart(b.dataset.move); });
    $$('[data-size]').forEach(s => s.onchange = () => { const l = C.items().find(x => x.key === s.dataset.size); if (!l) return; C.remove(l.key); C.add(l.id, { size: s.value, qty: l.qty }); });
    const f = $('#c-form'); if (f) { $('#c-det').addEventListener('toggle', e => couponOpen = e.target.open); f.onsubmit = e => { e.preventDefault(); couponMsg = C.applyCoupon($('#c-in').value.trim()); couponOpen = !couponMsg.ok; render(); }; }
    const rm = $('#c-rm'); if (rm) rm.onclick = () => { C.removeCoupon(); couponMsg = null; render(); };
    $('#pin-form').onsubmit = e => { e.preventDefault(); pinCheck(); };
    $('#checkout').onclick = $('#checkout2').onclick = () => { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); };
  }
  C.onChange(() => { clearTimeout(render.t); render.t = setTimeout(() => { if (!co.open) render(); }, 0); });
  render();
})();
