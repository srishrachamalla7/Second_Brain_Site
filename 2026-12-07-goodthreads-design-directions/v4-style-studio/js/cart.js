/* Design 04 · Cart: stylist check, tape-measure free-shipping bar, inline size/qty, coupon chips, summary, delivery. */
(function () {
  'use strict';
  const G = window.GT4, D = window.GT_DATA, { $, $$, esc, img, fmt, I } = G;
  const box = $('#cartPage');
  let couponOpen = false, couponMsg = '';

  function deliveryLine(its) {
    const pin = G.store.get('pin', '');
    if (!pin) return `<div class="deliv c-deliv" data-note="delivery"><label for="cpin">${I.truck} When will it arrive?</label><div class="pin-row"><input id="cpin" inputmode="numeric" maxlength="6" placeholder="6-digit pincode" autocomplete="postal-code"><button class="btn btn-line btn-sm" id="cpinBtn">Check</button></div><p class="pin-out" aria-live="polite"></p></div>`;
    const slow = its.reduce((a, l) => (l.product.deliveryDays[1] > a.deliveryDays[1] ? l.product : a), its[0].product);
    const r = GTDelivery.estimate(pin, slow);
    return `<div class="deliv c-deliv" data-note="delivery"><p>${I.truck} <b>Arrives ${GTDelivery.fmtDate(r.from)} – ${GTDelivery.fmtDate(r.to)}</b> to ${esc(r.city)} (${esc(pin)}) · COD available <button class="link" id="pinChange">Change</button></p></div>`;
  }
  function stylistCheck(its) {
    const my = GTSize.mySize();
    const odd = my ? its.filter(l => l.size && l.size !== my) : [];
    if (!my) return `<div class="scheck" data-note="scheck">${I.spark}<p><b>Stylist check:</b> not sure of a size? <button class="link" id="scFind">Find my size</button> and we'll check every piece in your bag.</p></div>`;
    if (odd.length) return `<div class="scheck warn" data-note="scheck">${I.spark}<p><b>Stylist check:</b> your saved size is <b>${my}</b>, but ${odd.map(l => `${esc(l.product.name)} is in <b>${esc(l.size)}</b>`).join(', ')}. If that's on purpose, ignore this. Otherwise change it below.</p></div>`;
    return `<div class="scheck ok" data-note="scheck">${I.spark}<p><b>Stylist check:</b> every piece is in your size, <b>${my}</b>. Exchanges are free for 7 days if anything feels off.</p></div>`;
  }
  function line(l) {
    const p = l.product, pc = G.off(p), sizes = G.sortSizes(p.sizes), n = p.stock[l.size];
    return `<li class="ln" data-key="${esc(l.key)}">
      <a class="ln-img" href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="480" height="600" loading="lazy"></a>
      <div class="ln-b">
        <a class="ln-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
        <p class="ln-meta">${esc(G.colorName(p))} · ${esc(p.fabric)}</p>
        <div class="ln-ctl">
          <label class="sel sel-sm"><span class="vh">Size</span><select data-size>${sizes.map(z => `<option value="${z}"${z === l.size ? ' selected' : ''}${p.stock[z] > 0 ? '' : ' disabled'}>Size ${z}${p.stock[z] > 0 ? '' : ' (sold out)'}</option>`).join('')}</select></label>
          <div class="qty" role="group" aria-label="Quantity"><button data-q="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button data-q="1" aria-label="Increase quantity">+</button></div>
        </div>
        ${n > 0 && n <= 3 ? `<p class="low">Only ${n} left in ${esc(l.size)}</p>` : ''}
        <div class="ln-act"><button class="link" data-save>Save for later</button><button class="link" data-rm>Remove</button></div>
      </div>
      <div class="ln-p"><b>${fmt(l.lineTotal)}</b>${pc ? `<s>${fmt(p.mrp * l.qty)}</s>` : ''}</div>
    </li>`;
  }
  function render() {
    const its = GTCart.items(), t = GTCart.totals(), saved = GTCart.savedItems();
    if (!its.length) {
      const best = D.products.filter(p => p.bestseller).slice(0, 4);
      box.innerHTML = `<section class="c-empty"><p class="eyebrow">Your bag</p><h1 class="h1">Your bag is empty, for now.</h1><p class="muted">Let the stylist pick for you, or start with what everyone is loving.</p><div class="btn-row"><a class="btn btn-ink" href="index.html#studio">${I.spark} Take the style quiz</a><a class="btn btn-line" href="shop.html">Browse the rail</a></div></section>
        ${saved.length ? `<section class="sec"><h2 class="h3">Saved for later</h2><div class="grid grid-4">${saved.map(p => G.card(p)).join('')}</div></section>` : ''}
        <section class="sec" data-note="empty-best"><div class="sec-head"><p class="eyebrow">Most loved</p><h2 class="h2">Start with a bestseller</h2></div><div class="grid grid-4">${best.map(p => G.card(p)).join('')}</div></section>`;
      G.Compare.sync(); return;
    }
    const cu = D.settings.coupons;
    const inCart = new Set(its.map(l => l.id));
    const sug = D.products.filter(p => !inCart.has(p.id) && p.category !== 'Bridal')
      .map(p => ({ p, s: (G.Edit.matchOf(p) || { pct: 0 }).pct + (p.bestseller ? 10 : 0) + (p.price <= 2699 ? 5 : 0) })).sort((a, b) => b.s - a.s).slice(0, 3).map(x => x.p);
    box.innerHTML = `
      <div class="c-head"><p class="eyebrow">Your bag</p><h1 class="h1">${GTCart.count()} piece${GTCart.count() > 1 ? 's' : ''}, nearly yours.</h1></div>
      <div class="c-grid">
        <div class="c-main">
          ${G.shipBar(t)}
          ${stylistCheck(its)}
          <ul class="lines" data-note="lines">${its.map(line).join('')}</ul>
          ${deliveryLine(its)}
          ${saved.length ? `<section class="saved"><h2 class="h3">Saved for later</h2><ul>${saved.map(p => `<li><img src="${img(p.thumb)}" alt="" width="48" height="60" loading="lazy"><a href="product.html?id=${p.id}">${esc(p.name)}</a><b>${fmt(p.price)}</b><button class="link" data-move="${p.id}">Move to bag</button></li>`).join('')}</ul></section>` : ''}
        </div>
        <aside class="c-side">
          <div class="summary" data-note="summary">
            <h2 class="h3">Order summary</h2>
            <dl>
              <div><dt>MRP total</dt><dd>${fmt(t.mrpTotal)}</dd></div>
              ${t.mrpTotal > t.subtotal ? `<div class="save"><dt>Discount on MRP</dt><dd>−${fmt(t.mrpTotal - t.subtotal)}</dd></div>` : ''}
              ${t.discount ? `<div class="save"><dt>Coupon ${esc(t.coupon)} <button class="link" id="rmCoupon">Remove</button></dt><dd>−${fmt(t.discount)}</dd></div>` : ''}
              <div><dt>Shipping</dt><dd>${t.shipping ? fmt(t.shipping) : '<span class="free">Free</span>'}</dd></div>
              <div><dt>Cash on delivery fee</dt><dd>${D.settings.codFee ? fmt(D.settings.codFee) : '<span class="free">Free</span>'}</dd></div>
              <div class="tot"><dt>Total <small>incl. GST</small></dt><dd>${fmt(t.total)}</dd></div>
            </dl>
            ${t.savings > 0 ? `<p class="saving">You save ${fmt(t.savings)} on this order</p>` : ''}
            <div class="coupon" data-note="coupon">
              ${couponOpen ? `<div class="cp-chips">${Object.entries(cu).map(([k, c]) => `<button class="cp-chip" data-code="${k}"><b>${k}</b><span>${esc(c.label)}</span></button>`).join('')}</div>
                <div class="pin-row"><label class="vh" for="cpCode">Coupon code</label><input id="cpCode" placeholder="Enter code" autocapitalize="characters"><button class="btn btn-line btn-sm" id="cpApply">Apply</button></div>`
                : `<button class="link" id="cpOpen">Have a coupon? ${Object.keys(cu).length} offers available</button>`}
              ${couponMsg ? `<p class="cp-msg" role="status">${couponMsg}</p>` : ''}
            </div>
            <button class="btn btn-ink btn-big co-btn" data-co>${I.lock} Checkout · ${fmt(t.total)}</button>
            <p class="guest">Guest checkout, no account needed. Phone OTP only.</p>
            <ul class="pay" aria-label="Payment options"><li>UPI</li><li>GPay</li><li>PhonePe</li><li>Paytm</li><li>RuPay</li><li>Visa</li><li>Mastercard</li><li>COD</li></ul>
            <ul class="trust-row sm"><li>${I.swap}7-day easy exchange</li><li>${I.lock}Secure payments</li><li>${I.cash}COD available</li><li>${I.truck}Ships from Hanamkonda</li></ul>
            <a class="link wa-link" target="_blank" rel="noopener" href="${G.wa('Hi! I have a question about my bag: ' + its.map(l => `${l.product.name} (${l.size}) x${l.qty}`).join(', '))}">${I.wa} Questions? WhatsApp us your bag</a>
          </div>
        </aside>
      </div>
      <section class="sec" data-note="xsell"><div class="sec-head"><p class="eyebrow">Your stylist would add</p><h2 class="h2">Complete the look</h2></div><div class="rail cards-rail">${sug.map(p => G.card(p)).join('')}</div></section>
      <div class="cbar"><div><span>Total</span><b>${fmt(t.total)}</b></div><button class="btn btn-ink" data-co>Checkout</button></div>`;
    bind(its);
    G.Compare.sync();
  }
  function bind(its) {
    $$('.ln', box).forEach(li => {
      const key = li.dataset.key, l = its.find(x => x.key === key);
      $$('[data-q]', li).forEach(b => b.onclick = () => { const q = l.qty + +b.dataset.q; if (q > 0 && l.size && q > l.product.stock[l.size]) { G.toast(`Only ${l.product.stock[l.size]} in ${l.size}`); return; } GTCart.setQty(key, q); });
      $('[data-size]', li).onchange = e => { const z = e.target.value; GTCart.remove(key); GTCart.add(l.id, { size: z, qty: l.qty }); G.toast(`Changed to size ${z}`); };
      $('[data-rm]', li).onclick = () => { GTCart.remove(key); G.toast(`Removed ${esc(l.product.name)}`); };
      $('[data-save]', li).onclick = () => { GTCart.saveForLater(key); G.toast('Saved for later'); };
    });
    $$('[data-move]', box).forEach(b => b.onclick = () => { const p = G.byId(b.dataset.move), z = GTSize.mySize(); if (z && p.stock[z] > 0) { localStorage.setItem(window.GT_NS + ':saved', JSON.stringify(GTCart.savedItems().filter(x => x.id !== p.id).map(x => x.id))); GTCart.add(p.id, { size: z }); } else location.href = 'product.html?id=' + p.id; });
    $$('[data-co]', box).forEach(b => b.onclick = G.goCheckout);
    const o = $('#cpOpen'); if (o) o.onclick = () => { couponOpen = true; render(); setTimeout(() => $('#cpCode') && $('#cpCode').focus(), 30); };
    const ap = code => { const r = GTCart.applyCoupon(code); couponMsg = r.ok ? `<span class="ok">${esc(code.toUpperCase())} applied: ${esc(r.message)}</span>` : `<span class="err">${esc(r.message)}</span>`; if (r.ok) couponOpen = false; render(); };
    $$('[data-code]', box).forEach(b => b.onclick = () => ap(b.dataset.code));
    const a = $('#cpApply'); if (a) a.onclick = () => ap($('#cpCode').value.trim());
    const rc = $('#rmCoupon'); if (rc) rc.onclick = () => { GTCart.removeCoupon(); couponMsg = ''; };
    const cb = $('#cpinBtn'); if (cb) cb.onclick = () => { const v = $('#cpin').value.trim(), r = GTDelivery.estimate(v); if (!r.ok) { $('.pin-out').innerHTML = `<span class="err">${esc(r.text)}</span>`; return; } G.store.set('pin', v); render(); };
    const pc = $('#pinChange'); if (pc) pc.onclick = () => { localStorage.removeItem(window.GT_NS + ':pin'); render(); };
    const sf = $('#scFind'); if (sf) sf.onclick = () => G.sizeFinder(() => render());
  }
  GTCart.onChange(render);
  render();
})();
