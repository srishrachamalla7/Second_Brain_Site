/* GoodThreads pitch: shared cart + wishlist engine (state and pricing only, no UI).
   Each version sets its own namespace before using it:
     <script>window.GT_NS = 'v3';</script>
     <script src="../shared/data.js"></script>
     <script src="../shared/cart.js"></script>
   API (window.GTCart):
     items()                      -> [{key, id, size, color, qty, product, lineTotal}]
     add(id, {size, color, qty})  -> adds or increases
     setQty(key, qty) / remove(key) / clear()
     count()                      -> total units
     applyCoupon(code)            -> {ok, message}
     removeCoupon()
     totals()                     -> {subtotal, mrpTotal, savings, discount, shipping, total,
                                      freeShipAt, toFreeShip, freeShipProgress (0..1), coupon}
     wishlist: wishToggle(id) -> bool, wishHas(id), wishItems() -> [product]
     saveForLater(key), savedItems(), moveToCart(id)
     onChange(fn)                 -> fn(state) after every change (also across tabs)
     fmt(n)                       -> "₹2,499"
*/
(function () {
  const NS = (window.GT_NS || 'gt') + ':';
  const D = window.GT_DATA || { products: [], settings: {} };
  const S = Object.assign({ freeShipAt: 2999, shippingFee: 99, coupons: {} }, D.settings || {});
  const byId = id => D.products.find(p => p.id === id);
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(NS + k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => { localStorage.setItem(NS + k, JSON.stringify(v)); emit(); };
  const listeners = [];
  function emit() { const s = { items: items(), totals: totals(), count: count() }; listeners.forEach(f => { try { f(s); } catch (e) { console.error(e); } }); }
  window.addEventListener('storage', e => { if (e.key && e.key.startsWith(NS)) emit(); });

  const keyOf = (id, size, color) => [id, size || '', color || ''].join('|');
  function raw() { return read('cart', []); }
  function items() {
    return raw().map(l => {
      const product = byId(l.id);
      return product ? Object.assign({}, l, { product, lineTotal: product.price * l.qty }) : null;
    }).filter(Boolean);
  }
  function add(id, o = {}) {
    const p = byId(id); if (!p) return;
    const size = o.size || null, color = o.color || null, qty = Math.max(1, o.qty || 1);
    const c = raw(), key = keyOf(id, size, color), ex = c.find(l => l.key === key);
    if (ex) ex.qty = Math.min(10, ex.qty + qty); else c.push({ key, id, size, color, qty });
    write('cart', c);
  }
  function setQty(key, qty) {
    let c = raw(); const l = c.find(x => x.key === key); if (!l) return;
    if (qty <= 0) c = c.filter(x => x.key !== key); else l.qty = Math.min(10, qty);
    write('cart', c);
  }
  const remove = key => write('cart', raw().filter(x => x.key !== key));
  const clear = () => write('cart', []);
  const count = () => raw().reduce((n, l) => n + l.qty, 0);

  function couponInfo(code) { return code ? S.coupons[String(code).toUpperCase()] : null; }
  function applyCoupon(code) {
    const c = couponInfo(code);
    if (!c) return { ok: false, message: 'That code is not valid.' };
    const t = totals(String(code).toUpperCase());
    if (c.minSubtotal && t.subtotal < c.minSubtotal) return { ok: false, message: `Add ${fmt(c.minSubtotal - t.subtotal)} more to use ${code.toUpperCase()}.` };
    write('coupon', String(code).toUpperCase());
    return { ok: true, message: c.label || 'Coupon applied.' };
  }
  const removeCoupon = () => write('coupon', null);

  function totals(forceCode) {
    const its = items();
    const subtotal = its.reduce((s, l) => s + l.lineTotal, 0);
    const mrpTotal = its.reduce((s, l) => s + (l.product.mrp || l.product.price) * l.qty, 0);
    const code = forceCode || read('coupon', null), c = couponInfo(code);
    let discount = 0;
    if (c && (!c.minSubtotal || subtotal >= c.minSubtotal)) {
      const base = c.category ? its.filter(l => l.product.category === c.category).reduce((s, l) => s + l.lineTotal, 0) : subtotal;
      discount = c.type === 'flat' ? Math.min(c.value, base) : Math.round(base * c.value / 100);
    }
    const after = subtotal - discount;
    const shipping = subtotal === 0 || after >= S.freeShipAt ? 0 : S.shippingFee;
    return {
      subtotal, mrpTotal, savings: mrpTotal - subtotal + discount, discount, shipping,
      total: after + shipping, freeShipAt: S.freeShipAt,
      toFreeShip: Math.max(0, S.freeShipAt - after),
      freeShipProgress: Math.min(1, after / S.freeShipAt),
      coupon: discount > 0 ? code : null
    };
  }

  // wishlist
  const wishRaw = () => read('wish', []);
  function wishToggle(id) { let w = wishRaw(); const has = w.includes(id); w = has ? w.filter(x => x !== id) : w.concat(id); write('wish', w); return !has; }
  const wishHas = id => wishRaw().includes(id);
  const wishItems = () => wishRaw().map(byId).filter(Boolean);

  // save for later
  function saveForLater(key) { const l = raw().find(x => x.key === key); if (!l) return; const s = read('saved', []); if (!s.includes(l.id)) s.push(l.id); localStorage.setItem(NS + 'saved', JSON.stringify(s)); remove(key); }
  const savedItems = () => read('saved', []).map(byId).filter(Boolean);
  function moveToCart(id) { localStorage.setItem(NS + 'saved', JSON.stringify(read('saved', []).filter(x => x !== id))); add(id, {}); }

  const fmt = n => '₹' + Math.round(n).toLocaleString('en-IN');

  window.GTCart = { items, add, setQty, remove, clear, count, applyCoupon, removeCoupon, totals,
    wishToggle, wishHas, wishItems, saveForLater, savedItems, moveToCart, onChange: f => listeners.push(f), fmt, byId };
})();
