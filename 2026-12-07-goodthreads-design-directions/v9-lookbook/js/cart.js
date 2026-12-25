/* Cart: "Your looks", grouped by the lookbook outfit each piece comes from. */
(function () {
  const { $, $$, esc, IMG, I, card, priceHTML, sortSizes, toast, modal, closeAll, store, waLink, POLICY, shipBar } = LB;
  const D = GT_DATA, C = GTCart, DL = GTDelivery;
  const root = $('#cartRoot'), bar = $('#cbar');
  const pad = n => String(n).padStart(2, '0');

  function lineHTML(l) {
    const p = l.product, ss = sortSizes(p.sizes), st = l.size ? p.stock[l.size] : null;
    return `<div class="line"><a href="product.html?id=${p.id}"><img src="${IMG(p.thumb || p.images[0])}" alt="${esc(p.name)}" width="88" height="110" loading="lazy"></a><div>
      <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
      <div>${priceHTML(p)}</div>
      <div class="ctl">
        <label class="sr" for="s-${esc(l.key)}">Size</label>
        <select id="s-${esc(l.key)}" data-size="${esc(l.key)}">${l.size ? '' : '<option value="">Pick size</option>'}${ss.map(s => `<option value="${s}" ${s === l.size ? 'selected' : ''} ${p.stock[s] > 0 ? '' : 'disabled'}>Size ${s}${p.stock[s] > 0 ? '' : ' (sold out)'}</option>`).join('')}</select>
        <div class="qty" role="group" aria-label="Quantity"><button data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity">−</button><span aria-live="polite">${l.qty}</span><button data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity" ${l.qty >= 10 ? 'disabled' : ''}>+</button></div>
      </div>
      ${st != null && st > 0 && st <= 3 ? `<div class="low">Only ${st} left in ${l.size}</div>` : ''}
      <div class="acts"><button class="link" data-rm="${esc(l.key)}">Remove</button><button class="link" data-save="${esc(l.key)}">Save for later</button></div>
    </div></div>`;
  }

  function render() {
    const its = C.items(), t = C.totals(), saved = C.savedItems();
    if (!its.length) {
      bar.hidden = true; document.body.classList.remove('has-bar');
      root.innerHTML = `<div class="empty" style="text-align:left;padding:20px 0 10px"><p class="disp" style="font-size:36px;margin:0 0 6px">Your bag is waiting for a look.</p><p style="margin:0 0 18px">Swipe through the lookbook, tap a piece, add your size.</p><a class="btn" href="index.html#lookbook">Open the lookbook</a> <a class="btn ghost" href="shop.html">Shop all</a></div>
        ${saved.length ? savedHTML(saved) : ''}
        <section class="sec" style="padding-top:30px"><div class="sec-h"><div><span class="eyebrow">Start here</span><h2>Most loved</h2></div></div><div class="grid4">${D.products.filter(p => p.bestseller).slice(0, 4).map(p => card(p)).join('')}</div></section>`;
      bind(); return;
    }
    // group by look
    const groups = new Map();
    its.forEach(l => { const lk = LOOK_OF(l.id), k = lk ? 'L' + lk.n : 'single'; if (!groups.has(k)) groups.set(k, { lk, lines: [] }); groups.get(k).lines.push(l); });
    const ordered = [...groups.entries()].sort((a, b) => (a[0] === 'single') - (b[0] === 'single') || (a[1].lk ? a[1].lk.n : 0) - (b[1].lk ? b[1].lk.n : 0));
    const nLooks = ordered.filter(([k]) => k !== 'single').length;
    const pin = store.get('pin', ''), slow = its.some(l => l.product.category === 'Bridal');
    const est = pin ? DL.estimate(pin, slow ? { category: 'Bridal' } : null) : null;
    const inCart = new Set(its.map(l => l.id));
    const sugg = [...ordered.map(([, g]) => g.lk && C.byId(g.lk.pair)), ...D.products.filter(p => p.bestseller)].filter(p => p && !inCart.has(p.id) && p.category !== 'Bridal').filter((p, i, a) => a.indexOf(p) === i).slice(0, 4);
    const waMsg = 'Hi! I have a question about my bag: ' + its.map(l => `${l.product.name} (${l.size || '-'}) x${l.qty}`).join(', ');

    root.innerHTML = `<p class="note" style="margin:0">${C.count()} piece${C.count() === 1 ? '' : 's'}${nLooks ? ` · ${nLooks} look${nLooks === 1 ? '' : 's'} from the lookbook` : ''}</p>
    ${shipBar(t)}
    <div class="cart">
      <div>
        ${ordered.map(([k, g]) => `<section class="group" aria-label="${g.lk ? 'Look ' + g.lk.n : 'Single pieces'}">
          <div class="group-h">${g.lk ? `<b class="n">${pad(g.lk.n)}</b><div><span class="eyebrow">Look ${pad(g.lk.n)} · ${esc(g.lk.occ)}</span><strong>${esc(g.lk.title)}</strong></div><a href="index.html#look-${g.lk.n}">View look</a>` : `<div><span class="eyebrow">Your picks</span><strong>Single pieces</strong></div>`}</div>
          ${g.lines.map(lineHTML).join('')}</section>`).join('')}
        ${saved.length ? savedHTML(saved) : ''}
      </div>
      <aside class="sum" aria-labelledby="sumH">
        <h2 id="sumH">Order summary</h2>
        <dl>
          <dt>MRP total</dt><dd>${C.fmt(t.mrpTotal)}</dd>
          ${t.mrpTotal > t.subtotal ? `<dt>Discount on MRP</dt><dd class="sv">−${C.fmt(t.mrpTotal - t.subtotal)}</dd>` : ''}
          <dt>Subtotal</dt><dd>${C.fmt(t.subtotal)}</dd>
          ${t.discount ? `<dt>Coupon ${esc(t.coupon)} <button class="link" id="rmCp" style="font-size:12px;min-height:24px">remove</button></dt><dd class="sv">−${C.fmt(t.discount)}</dd>` : ''}
          <dt>Delivery</dt><dd>${t.shipping ? C.fmt(t.shipping) : '<span class="sv">Free</span>'}</dd>
          <dt>COD fee</dt><dd>${D.settings.codFee ? C.fmt(D.settings.codFee) : '₹0'}</dd>
          <dt class="tot">Total <small style="font-weight:500;color:var(--smoke-d)">incl. GST</small></dt><dd class="tot">${C.fmt(t.total)}</dd>
        </dl>
        <p class="sv" style="font-size:13px;margin:10px 0 0">You save ${C.fmt(t.savings)} on this order.</p>
        <details class="coupon" ${t.discount ? '' : ''}><summary class="link" style="list-style:none;cursor:pointer;display:inline-flex;align-items:center">Have a coupon?</summary>
          <form class="cp" id="cpF"><label class="sr" for="cpI">Coupon code</label><input id="cpI" placeholder="Enter code" autocomplete="off"><button class="btn ghost">Apply</button></form>
          <div class="offers">${Object.entries(D.settings.coupons).map(([c, v]) => `<button data-cp="${c}"><span><b>${c}</b> · ${esc(v.label)}</span><span>Apply</span></button>`).join('')}</div>
          <div class="cmsg" id="cpMsg" aria-live="polite"></div>
        </details>
        <div style="margin-top:16px;border-top:1px solid var(--line);padding-top:14px">
          <form class="pin" id="pinF"><label class="sr" for="pin">Delivery pincode</label><input id="pin" inputmode="numeric" maxlength="6" placeholder="Pincode for delivery date" value="${esc(pin)}"><button class="btn ghost">Check</button></form>
          <p class="pinres" id="pinRes">${est && est.ok ? `<b>Delivered by ${DL.fmtDate(est.to)}</b> to ${esc(est.city)} · COD available` : 'Enter your pincode for a delivery date.'}</p>
        </div>
        <button class="btn block" id="checkout" style="margin-top:12px">Checkout · ${C.fmt(t.total)}</button>
        <p class="guest">Guest checkout · no account needed · login with phone OTP</p>
        <div class="pay" aria-label="Payment methods"><span class="u">UPI</span><span class="u">GPay</span><span class="u">PhonePe</span><span class="u">Paytm</span><span>Visa</span><span>Mastercard</span><span>RuPay</span><span>Net banking</span><span>COD</span></div>
        <div class="trow" style="margin-top:14px"><div>${I.lock}<span>Secure payments</span></div><div>${I.swap}<span>7-day easy exchange</span></div><div>${I.cash}<span>COD available</span></div><div>${I.truck}<span>Ships from Telangana</span></div></div>
        <p class="note" style="margin-top:12px">${POLICY} <a target="_blank" rel="noopener" href="${waLink(waMsg)}">Questions? WhatsApp us</a></p>
      </aside>
    </div>
    ${sugg.length ? `<section style="margin:10px 0 60px"><div class="sec-h" style="margin-bottom:14px"><div><span class="eyebrow">Styled alongside your looks</span><h2 style="font-size:40px">Complete the look</h2></div></div><div class="grid4">${sugg.map(p => card(p)).join('')}</div></section>` : ''}`;
    bar.hidden = false; document.body.classList.add('has-bar');
    bar.innerHTML = `<button class="btn" data-checkout>Checkout · ${C.fmt(t.total)}</button><small>Guest checkout · COD &amp; UPI</small>`;
    bind();
  }
  function savedHTML(saved) {
    return `<section class="saved"><h2 class="eyebrow" style="margin:0 0 4px">Saved for later (${saved.length})</h2>${saved.map(p => `<div class="line"><img src="${IMG(p.thumb || p.images[0])}" alt="" loading="lazy"><div><b style="font-size:13px">${esc(p.name)}</b><br>${priceHTML(p)}</div><button class="btn ghost" style="min-height:40px;padding:0 12px" data-move="${p.id}">Move to bag</button></div>`).join('')}</section>`;
  }
  function bind() {
    $$('[data-q]', root).forEach(b => b.onclick = () => { const l = C.items().find(x => x.key === b.dataset.q); l && C.setQty(l.key, l.qty + +b.dataset.d); });
    $$('[data-rm]', root).forEach(b => b.onclick = () => { C.remove(b.dataset.rm); toast('Removed from bag'); });
    $$('[data-save]', root).forEach(b => b.onclick = () => { C.saveForLater(b.dataset.save); toast('Saved for later'); });
    $$('[data-move]', root).forEach(b => b.onclick = () => { const id = b.dataset.move; const mine = GTSize.mySize(), p = C.byId(id); C.moveToCart(id); const l = C.items().find(x => x.id === id && !x.size); if (l && mine && p.stock[mine] > 0) { C.remove(l.key); C.add(id, { size: mine, qty: l.qty }); } toast('Moved to bag'); });
    $$('[data-size]', root).forEach(s => s.onchange = () => { const l = C.items().find(x => x.key === s.dataset.size); if (!l) return; C.remove(l.key); C.add(l.id, { size: s.value, color: l.color, qty: l.qty }); toast(`Size changed to ${s.value}`); });
    const cpF = $('#cpF'), msg = $('#cpMsg');
    const apply = code => { const r = C.applyCoupon(code); if (r.ok) toast(`${code.toUpperCase()} applied: ${r.message}`); else if (msg) { msg.textContent = r.message; msg.style.color = 'var(--terra-d)'; } };
    if (cpF) cpF.onsubmit = e => { e.preventDefault(); apply($('#cpI').value.trim()); };
    $$('[data-cp]', root).forEach(b => b.onclick = () => apply(b.dataset.cp));
    const rm = $('#rmCp'); if (rm) rm.onclick = () => C.removeCoupon();
    const pf = $('#pinF'); if (pf) pf.onsubmit = e => { e.preventDefault(); const v = $('#pin').value.trim(), r = DL.estimate(v, C.items().some(l => l.product.category === 'Bridal') ? { category: 'Bridal' } : null); if (r.ok) { store.set('pin', v); render(); } else $('#pinRes').textContent = r.text; };
    const co = $('#checkout'); if (co) co.onclick = checkout;
  }
  function checkout() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return;
    const t = C.totals();
    modal('Almost there', `<p>This is a design concept, so checkout stops here.</p><p>On the live site, this button continues to <b>Shopify checkout</b> with phone OTP, UPI intent buttons, cards and cash on delivery. The total you'd pay is exactly <b>${C.fmt(t.total)}</b>, no surprises.</p><button class="btn block" data-close2>Back to my bag</button>`, b => { $('[data-close2]', b).onclick = closeAll; });
  }
  bar.addEventListener('click', e => { if (e.target.closest('[data-checkout]')) checkout(); });
  C.onChange(render);
  render();
})();
