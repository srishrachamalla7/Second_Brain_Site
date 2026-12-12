/* GoodThreads · Reels & Chat — app shell, stories, reels, sheets, pages */
(function () {
'use strict';
const D = GT_DATA, C = GTCart, SZ = GTSize, P = D.products, B = D.brand;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const img = GT_IMG, fmt = C.fmt, byId = C.byId;
const NS = (window.GT_NS || 'v6-reels') + ':';
const page = document.body.dataset.page;
const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
const ORDER = SZ.chart.sizes.map(s => s.size);
const sortSizes = a => a.slice().sort((x, y) => ORDER.indexOf(x) - ORDER.indexOf(y));
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(NS + k)) ?? d; } catch (e) { return d; } }, set: (k, v) => localStorage.setItem(NS + k, JSON.stringify(v)) };
const pct = p => p.mrp && p.mrp > p.price ? Math.round((1 - p.price / p.mrp) * 100) : 0;
const wa = msg => `https://wa.me/${B.whatsapp}?text=${encodeURIComponent(msg)}`;
const waProduct = p => wa(`Hi GoodThreads! I'd like to ask about "${p.name}" (${fmt(p.price)}). Is it available?`);
const total = n => Math.round(n);

/* ---------------- icons ---------------- */
const IC = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 9.5V20h14V9.5"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  reels: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M10.2 8.6v6.8l5.4-3.4z" fill="currentColor"/>',
  bag: '<path d="M5.5 8h13l-1 12h-11z"/><path d="M9 8V7a3 3 0 016 0v1"/>',
  heart: '<path d="M12 20s-7.5-4.6-9-9.5C2 7 4.5 4.5 7.5 4.5c2 0 3.5 1 4.5 2.6 1-1.6 2.5-2.6 4.5-2.6 3 0 5.5 2.5 4.5 6C19.5 15.4 12 20 12 20z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  share: '<path d="M12 3.5v11"/><path d="M8 7.5l4-4 4 4"/><path d="M5 12.5V20h14v-7.5"/>',
  wa: '<path d="M3.5 20.5l1.4-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.2-1.1z"/><path d="M9.2 8.4c0 3.4 2.8 6.2 6.2 6.2l1-1.4-2-1-.9.8c-1-.4-1.9-1.3-2.3-2.3l.8-.9-1-2z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  vol: '<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4.5 4.5 0 010 6"/>',
  mute: '<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M17 9.5l4 5M21 9.5l-4 5"/>',
  filter: '<path d="M4 7h16M7 12h10M10 17h4"/>',
  truck: '<path d="M2.5 6.5h11v9h-11z"/><path d="M13.5 9.5h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.8"/><circle cx="17" cy="17" r="1.8"/>',
  swap: '<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.1 8-7.5 9.5-4.4-1.5-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2.2 2.2L15.5 10"/>',
  cod: '<rect x="3" y="6.5" width="18" height="11" rx="2.5"/><circle cx="12" cy="12" r="2.6"/>',
  scissors: '<circle cx="6.5" cy="7" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><path d="M8.5 8.5l11 8M8.5 15.5l11-8"/>',
  pin: '<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 10-13 0C5.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
  ig: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.8" cy="7.3" r=".6" fill="currentColor"/>',
  check: '<path d="M5 12.5l4.2 4.2L19 7"/>',
  tape: '<rect x="3" y="8" width="18" height="8" rx="1.5"/><path d="M7 8v3M10.5 8v4M14 8v3M17.5 8v4"/>',
  hand: '<path d="M7 11V6.5a1.5 1.5 0 013 0V11m0-5.5a1.5 1.5 0 013 0V11m0-4.5a1.5 1.5 0 013 0V13m-9-2l-1.2-1.4a1.5 1.5 0 00-2.3 1.9L7 16.5c1 2.2 2.8 4 5.5 4 3.3 0 5-2 5-5V9a1.5 1.5 0 013 0"/>'
};
const I = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;

/* ---------------- tiny UI kit ---------------- */
let zTop = 200;
function toast(msg, label, fn) {
  $$('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast fx'; t.setAttribute('role', 'status');
  t.innerHTML = `<div><span>${msg}</span>${label ? `<button type="button">${label}</button>` : ''}</div>`;
  if (label) $('button', t).onclick = () => { t.remove(); fn && fn(); };
  t.style.zIndex = 300; document.body.appendChild(t);
  setTimeout(() => t.remove(), 3800);
}
function lockScroll(on) { document.documentElement.style.overflow = on ? 'hidden' : ''; }
let locks = 0;
const lock = on => { locks += on ? 1 : -1; lockScroll(locks > 0); };

function openSheet({ title, body, foot, tall, cls }) {
  const z = ++zTop;
  const scrim = document.createElement('div'); scrim.className = 'scrim'; scrim.style.zIndex = z;
  const el = document.createElement('div'); el.className = 'sheet fx ' + (tall ? 'tall ' : '') + (cls || ''); el.style.zIndex = z + 1; zTop++;
  el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', title || 'Panel');
  el.innerHTML = `<div class="grab" data-grab><i></i></div><div class="sh-h"><h3>${title || ''}</h3><button class="iconbtn" data-close aria-label="Close">${I('x')}</button></div><div class="sh-b">${body || ''}</div>${foot ? `<div class="sh-f">${foot}</div>` : ''}`;
  document.body.append(scrim, el); lock(true);
  requestAnimationFrame(() => requestAnimationFrame(() => { scrim.classList.add('in'); el.classList.add('in'); }));
  let closed = false;
  const api = {
    el, body: $('.sh-b', el), foot: $('.sh-f', el),
    close() {
      if (closed) return; closed = true; scrim.classList.remove('in'); el.classList.remove('in'); lock(false);
      document.removeEventListener('keydown', esc);
      setTimeout(() => { scrim.remove(); el.remove(); }, 360);
    }
  };
  const esc = e => { if (e.key === 'Escape' && zTop && el.style.zIndex == Math.max(...$$('.sheet').map(s => +s.style.zIndex))) api.close(); };
  document.addEventListener('keydown', esc);
  scrim.onclick = api.close; $('[data-close]', el).onclick = api.close;
  // drag to close
  const g = $('[data-grab]', el); let y0 = null, dy = 0;
  g.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; el.style.transition = 'none'; }, { passive: true });
  g.addEventListener('touchmove', e => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); el.style.transform = `translateY(${dy}px)`; }, { passive: true });
  g.addEventListener('touchend', () => { el.style.transition = ''; el.style.transform = ''; if (dy > 90) api.close(); y0 = null; dy = 0; });
  g.addEventListener('click', () => {});
  return api;
}

/* ---------------- cards ---------------- */
function card(p, opts) {
  opts = opts || {};
  const tag = p.bestseller ? '<span class="tg o">Bestseller</span>' : p.isNew ? '<span class="tg">New</span>' : '';
  const d = pct(p);
  return `<article class="card"><div class="im"><a href="product.html?id=${p.id}" aria-label="${p.name}"><img src="${img(p.thumb)}" alt="${p.name}" width="480" height="600" ${opts.eager ? '' : 'loading="lazy"'}></a>${tag}
  <button class="heart ${C.wishHas(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save ${p.name}" aria-pressed="${C.wishHas(p.id)}">${I('heart')}</button>
  <button class="add" data-add="${p.id}" aria-label="Quick add ${p.name} to bag">${I('plus')}</button></div>
  <a href="product.html?id=${p.id}"><div class="nm">${p.name}</div>
  <div class="price"><b>${fmt(p.price)}</b>${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}${d ? `<em>${d}% off</em>` : ''}</div></a></article>`;
}
const grid = (list, o) => `<div class="grid">${list.map(p => card(p, o)).join('')}</div>`;

/* ---------------- size tools ---------------- */
function sizeFinder(p, done) {
  const sh = openSheet({
    title: 'Find my size', tall: false,
    body: `<p class="note" style="margin-bottom:14px">Two quick ways. We remember your size on every page.</p>
    <div class="fld"><span class="lb">Your measurements (inches)</span><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">
      <label><span class="sr">Bust</span><input class="inp" inputmode="decimal" id="fb" placeholder="Bust"></label>
      <label><span class="sr">Waist</span><input class="inp" inputmode="decimal" id="fw" placeholder="Waist"></label>
      <label><span class="sr">Hip</span><input class="inp" inputmode="decimal" id="fh" placeholder="Hip"></label></div></div>
    <p class="note" style="margin:-8px 0 14px;text-align:center">or</p>
    <div class="fld"><label for="fu">Your usual size in other brands</label><select class="inp" id="fu"><option value="">Not sure</option>${['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL'].map(s => `<option>${s}</option>`).join('')}</select></div>
    <div class="fld"><span class="lb">How do you like it to fit?</span><div class="seg" role="group" id="ff"><button type="button" data-v="snug">Snug</button><button type="button" class="on" data-v="regular">Regular</button><button type="button" data-v="relaxed">Relaxed</button></div></div>
    <div id="fres" aria-live="polite"></div>`,
    foot: '<button class="btn olive" id="fgo">Find my size</button>'
  });
  let pref = 'regular'; let found = null;
  $$('#ff button', sh.el).forEach(b => b.onclick = () => { pref = b.dataset.v; $$('#ff button', sh.el).forEach(x => x.classList.toggle('on', x === b)); });
  $('#fgo', sh.el).onclick = () => {
    if (found) { SZ.setMySize(found); sh.close(); toast(`Size ${found} saved`); done && done(found); return; }
    const v = id => parseFloat($(id, sh.el).value) || 0;
    const r = SZ.find({ bust: v('#fb'), waist: v('#fw'), hip: v('#fh'), usualSize: $('#fu', sh.el).value, fitPref: pref, silhouette: p ? SZ.silhouette(p) : 'straight', reviewBias: p ? SZ.fitSummary(p).bias : 0 });
    const out = $('#fres', sh.el);
    if (!r) { out.innerHTML = '<p class="low">Add your bust, waist and hip, or pick your usual size.</p>'; return; }
    if (!r.size) { out.innerHTML = `<p class="note"><b>${r.note}</b></p><a class="btn wa block" style="margin-top:10px" href="${wa('Hi! I need a made-to-measure size above 5XL.')}">${I('wa')} Chat with us</a>`; return; }
    found = r.size;
    out.innerHTML = `<div class="sum" style="margin:0"><div class="acc" style="font-size:30px">Your size: <b>${r.size}</b></div><p class="note" style="margin-top:4px">${r.note}${r.alt ? ` Or choose <b>${r.alt}</b>.` : ''}</p></div>`;
    $('#fgo', sh.el).textContent = `Use size ${r.size}`;
  };
}
function sizeChart(p, onPick) {
  let unit = 'in', tab = 'body'; const mine = SZ.mySize(); const sil = SZ.silhouette(p);
  const sh = openSheet({ title: 'Size chart', tall: true, body: '<div id="sc"></div>' });
  const rows = () => SZ.chart.sizes.filter(s => !p || p.sizes.includes(s.size));
  const draw = () => {
    const f = v => unit === 'in' ? (+v).toString().replace(/\.0$/, '') : Math.round(v * 2.54);
    const data = rows().map(r => tab === 'body' ? r : Object.assign({ size: r.size }, SZ.garment(r, sil)));
    $('#sc', sh.el).innerHTML = `<div style="display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap;margin-bottom:14px"><div class="seg"><button class="${tab === 'body' ? 'on' : ''}" data-t="body">Body</button><button class="${tab === 'garment' ? 'on' : ''}" data-t="garment">Garment</button></div><div class="seg"><button class="${unit === 'in' ? 'on' : ''}" data-u="in">inches</button><button class="${unit === 'cm' ? 'on' : ''}" data-u="cm">cm</button></div></div>
    <table class="table"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr></thead><tbody>${data.map(r => `<tr class="${r.size === mine ? 'hl' : ''}"><td>${r.size}${r.size === mine ? ' ●' : ''}</td><td>${f(r.bust)}</td><td>${f(r.waist)}</td><td>${f(r.hip)}</td><td>${f(r.shoulder)}</td></tr>`).join('')}</tbody></table>
    <p class="note" style="margin-top:10px">${tab === 'body' ? 'Body measurements: where your body measures.' : 'Garment measurements include ease for a comfortable fit.'} Side seams carry 1.5" extra, so alterations are easy.</p>
    <h4 class="acc" style="font-size:20px;margin:22px 0 8px;font-weight:400">How to measure</h4>
    <ol class="note" style="padding-left:18px;line-height:1.7"><li><b>Bust:</b> around the fullest part, tape level.</li><li><b>Waist:</b> around the narrowest part, above the navel.</li><li><b>Hip:</b> around the fullest part, about 8" below the waist.</li><li>Not between sizes? Pick the larger one. We alter free in Hanamkonda.</li></ol>
    <button class="btn olive block" style="margin-top:14px" id="scf">${I('tape')} Find my size for me</button>`;
    $$('[data-t]', sh.el).forEach(b => b.onclick = () => { tab = b.dataset.t; draw(); });
    $$('[data-u]', sh.el).forEach(b => b.onclick = () => { unit = b.dataset.u; draw(); });
    $('#scf', sh.el).onclick = () => { sh.close(); sizeFinder(p, onPick); };
  };
  draw();
}

function quickAdd(p, after) {
  let sel = null; const mine = SZ.mySize();
  if (mine && p.stock[mine] > 0) sel = mine;
  const sh = openSheet({
    title: 'Choose size',
    body: `<div style="display:flex;gap:12px;margin-bottom:16px"><img src="${img(p.thumb)}" alt="" width="64" height="80" style="width:64px;height:80px;border-radius:12px;object-fit:cover"><div><div style="font-weight:500;line-height:1.3">${p.name}</div><div class="price"><b>${fmt(p.price)}</b>${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}</div></div></div>
    <div class="sizes" id="qs" role="radiogroup" aria-label="Size"></div><div id="qlow"></div><div id="qnot"></div>
    <div class="sizehd" style="margin-top:16px"><span class="note">${SZ.fitSummary(p).text}</span><span class="acts"><button class="link" id="qf">Find my size</button><button class="link" id="qc">Size chart</button></span></div>`,
    foot: `<button class="btn olive" id="qgo">Add to bag</button>`
  });
  const draw = () => {
    $('#qs', sh.el).innerHTML = sortSizes(p.sizes).map(s => { const out = !(p.stock[s] > 0); return `<button class="sz ${s === sel ? 'on' : ''} ${out ? 'out' : ''} ${s === SZ.mySize() ? 'mine' : ''}" role="radio" aria-checked="${s === sel}" data-s="${s}" ${out ? 'aria-label="' + s + ' sold out"' : ''}>${s}</button>`; }).join('');
    const l = sel && p.stock[sel] <= 3 && p.stock[sel] > 0 ? `<p class="low">Only ${p.stock[sel]} left in ${sel}</p>` : '';
    $('#qlow', sh.el).innerHTML = l;
    $$('.sz', sh.el).forEach(b => b.onclick = () => {
      const s = b.dataset.s;
      if (!(p.stock[s] > 0)) { notifyBox($('#qnot', sh.el), p, s); return; }
      sel = s; $('#qnot', sh.el).innerHTML = ''; draw();
    });
  };
  draw();
  $('#qf', sh.el).onclick = () => sizeFinder(p, s => { if (p.stock[s] > 0) { sel = s; draw(); } });
  $('#qc', sh.el).onclick = () => sizeChart(p, s => { if (p.stock[s] > 0) { sel = s; draw(); } });
  $('#qgo', sh.el).onclick = () => {
    if (!sel) { $('#qlow', sh.el).innerHTML = '<p class="low">Please pick a size first.</p>'; return; }
    C.add(p.id, { size: sel }); sh.close(); toast('Added to bag', 'View bag', openBag); after && after(sel);
  };
}
function notifyBox(el, p, s) {
  el.innerHTML = `<div class="notify"><b>${s} is sold out.</b> We will WhatsApp you when it is back.<div class="pin" style="margin-top:8px"><input class="inp" inputmode="tel" placeholder="WhatsApp number" aria-label="WhatsApp number" style="height:44px"><button class="btn sm olive" data-n>Notify me</button></div></div>`;
  $('[data-n]', el).onclick = () => { el.innerHTML = `<div class="notify ok">${I('check')} Done. We will message you when ${s} is back (demo).</div>`; };
}

/* ---------------- looks / suggestions ---------------- */
function looks(base, n) {
  const exclude = new Set(C.items().map(l => l.id).concat(base ? [base.id] : []));
  let pool = P.filter(p => !exclude.has(p.id) && p.category !== 'Bridal');
  if (base) {
    const same = pool.filter(p => p.category !== base.category && p.occasion.some(o => base.occasion.includes(o)));
    const rest = pool.filter(p => !same.includes(p));
    pool = same.concat(rest.filter(p => p.category === base.category));
    if (pool.length < n) pool = pool.concat(rest);
  } else pool = pool.filter(p => p.bestseller).concat(pool);
  const seen = new Set(), out = [];
  pool.forEach(p => { if (!seen.has(p.id) && out.length < n) { seen.add(p.id); out.push(p); } });
  return out;
}

/* ---------------- bag (cart) ---------------- */
function cartMarkup(sheet) {
  const its = C.items(), t = C.totals();
  if (!its.length) {
    return { main: `<div class="empty">${I('bag')}<h3>Your bag is empty</h3><p>Saved something in reels? Start with our bestsellers.</p><a class="btn olive" href="shop.html">Browse the shop</a></div><div class="sec" style="padding-top:6px"><div class="sh" style="padding-left:0"><h2>Bestsellers</h2></div>${grid(looks(null, 4), { eager: false })}</div>`, foot: '' };
  }
  const ship = t.toFreeShip > 0
    ? `Add <b>${fmt(t.toFreeShip)}</b> more for <b>free shipping</b>`
    : `You have unlocked <b>free shipping</b>`;
  const lines = its.map(l => { const p = l.product; return `<div class="line" data-key="${l.key}"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${p.name}" width="84" height="105"></a>
  <div><h4>${p.name}</h4><div class="price"><b>${fmt(p.price)}</b>${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}</div>
  <div class="ctl"><label><span class="sr">Size</span><select class="sel" data-size aria-label="Size for ${p.name}">${sortSizes(p.sizes).filter(s => p.stock[s] > 0 || s === l.size).map(s => `<option ${s === l.size ? 'selected' : ''}>${s}</option>`).join('')}</select></label>
  <div class="qty" role="group" aria-label="Quantity"><button data-q="-1" aria-label="Decrease quantity">−</button><span>${l.qty}</span><button data-q="1" aria-label="Increase quantity">+</button></div></div>
  <div class="acts"><button data-save>Save for later</button><button data-rm>Remove</button></div></div></div>`; }).join('');
  const saved = C.savedItems();
  const sv = saved.length ? `<div class="saved"><h3>Saved for later</h3>${saved.map(p => `<div class="line"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${p.name}" width="64" height="80"></a><div><h4>${p.name}</h4><div class="price"><b>${fmt(p.price)}</b></div><div class="acts"><button data-mv="${p.id}">Move to bag</button></div></div></div>`).join('')}</div>` : '';
  const pin = store.get('pin', '');
  const est = pin ? GTDelivery.estimate(pin, its[0].product) : null;
  const look = looks(its[0].product, 3);
  const main = `<div class="ship" role="status"><div>${ship}</div><div class="pb"><i style="width:${Math.round(t.freeShipProgress * 100)}%"></i></div></div>
  ${lines}
  <details class="cpn" ${t.coupon ? 'open' : ''}><summary class="link" style="list-style:none;min-height:44px;display:flex;align-items:center;cursor:pointer">${t.coupon ? `Coupon ${t.coupon} applied` : 'Have a coupon code?'}</summary>
  <div class="row"><input class="inp" id="cpi" placeholder="WELCOME10" aria-label="Coupon code" style="text-transform:uppercase"><button class="btn sage sm" id="cpa" style="min-height:48px">Apply</button></div><div class="m" id="cpm" aria-live="polite">${t.coupon ? `<span class="ok">Saved ${fmt(t.discount)}. </span><button class="link" id="cpr">Remove</button>` : '<span class="note">Try WELCOME10, FESTIVE500 or BRIDE15</span>'}</div></details>
  <div class="fld" style="margin-top:12px"><label for="cpin">Delivery estimate</label><div class="pin"><input class="inp" id="cpin" inputmode="numeric" maxlength="6" placeholder="Pincode" value="${pin}"><button class="btn sage sm" id="cpg" style="min-height:48px">Check</button></div><p class="note" id="cpo" style="margin-top:6px">${est ? (est.ok ? est.text : est.text) : 'Enter your pincode for delivery dates.'}</p></div>
  <div class="sum"><div class="r"><span>Bag total (MRP)</span><span>${fmt(t.mrpTotal)}</span></div><div class="r"><span>Discount on MRP</span><span>− ${fmt(t.mrpTotal - t.subtotal)}</span></div>${t.discount ? `<div class="r"><span>Coupon ${t.coupon}</span><span>− ${fmt(t.discount)}</span></div>` : ''}<div class="r"><span>Shipping</span><span>${t.shipping ? fmt(t.shipping) : 'Free'}</span></div><div class="r sv"><span>You save</span><span>${fmt(t.savings)}</span></div><div class="r t"><span>Total</span><span>${fmt(t.total)}</span></div><p class="note" style="margin-top:6px">Inclusive of all taxes. No hidden charges.</p>
  <div class="pay"><span>UPI</span><span>Cards</span><span>Net banking</span><span>Cash on delivery</span></div></div>
  ${sv}
  ${look.length ? `<div class="sec" style="padding-top:12px"><div class="sh" style="padding:0 0 10px"><h2>Complete the look</h2></div><div class="grid" style="padding:0">${look.slice(0, 2).map(p => card(p)).join('')}</div></div>` : ''}`;
  const foot = `<div class="tt">Total<b>${fmt(t.total)}</b></div><button class="btn olive" data-checkout>Checkout ${I('back').replace('<svg', '<svg style="transform:rotate(180deg)"')}</button>`;
  return { main, foot };
}
function mountCart(mainEl, footEl, sheetApi) {
  const render = () => {
    if (!mainEl.isConnected) return false;
    const y = mainEl.scrollTop; const m = cartMarkup(!!sheetApi);
    mainEl.innerHTML = m.main; if (footEl) { footEl.innerHTML = m.foot; footEl.style.display = m.foot ? '' : 'none'; }
    mainEl.scrollTop = y; return true;
  };
  render();
  let live = true;
  C.onChange(() => { if (live) live = render(); });
  const handle = e => {
    const t = e.target.closest('button,select'); if (!t) return;
    const line = t.closest('.line[data-key]'), key = line && line.dataset.key;
    if (t.dataset.q) { const l = C.items().find(x => x.key === key); C.setQty(key, l.qty + (+t.dataset.q)); }
    else if (t.hasAttribute('data-rm')) C.remove(key);
    else if (t.hasAttribute('data-save')) { C.saveForLater(key); toast('Saved for later'); }
    else if (t.dataset.mv) C.moveToCart(t.dataset.mv);
    else if (t.id === 'cpa') { const r = C.applyCoupon($('#cpi', mainEl).value.trim()); if (!r.ok) { const m = $('#cpm', mainEl); if (m) m.innerHTML = `<span class="low">${r.message}</span>`; } }
    else if (t.id === 'cpr') C.removeCoupon();
    else if (t.id === 'cpg') { const r = GTDelivery.estimate($('#cpin', mainEl).value, (C.items()[0] || {}).product); if (r.ok) store.set('pin', $('#cpin', mainEl).value.trim()); $('#cpo', mainEl).textContent = r.text; }
  };
  mainEl.addEventListener('click', handle);
  mainEl.addEventListener('change', e => {
    const s = e.target.closest('[data-size]'); if (!s) return;
    const key = s.closest('.line').dataset.key, l = C.items().find(x => x.key === key);
    C.remove(key); C.add(l.id, { size: s.value, qty: l.qty, color: l.color });
  });
  if (footEl) footEl.addEventListener('click', e => { if (e.target.closest('[data-checkout]')) checkout(); });
}
function openBag() {
  if (page === 'cart') return;
  const sh = openSheet({ title: 'Your bag', tall: true, body: '', foot: '<div></div>' });
  sh.foot.style.alignItems = 'center'; sh.foot.className = 'sh-f';
  sh.foot.style.cssText = 'gap:12px';
  const a = document.createElement('a'); a.href = 'cart.html'; a.className = 'link'; a.textContent = 'Full bag'; a.style.cssText = 'align-self:center;flex:none';
  const f = document.createElement('div'); f.style.cssText = 'display:flex;gap:12px;align-items:center;flex:1'; f.className = 'cartbar-in';
  sh.foot.innerHTML = ''; sh.foot.append(a, f);
  const style = document.createElement('style'); style.textContent = '.cartbar-in .tt{font-size:12px;color:var(--ink2);line-height:1.2}.cartbar-in .tt b{display:block;font-size:19px;color:var(--ink)}.cartbar-in .btn{flex:1}'; sh.el.append(style);
  mountCart(sh.body, f, sh);
  sh.body.addEventListener('click', e => { if (e.target.closest('a')) sh.close(); });
}
function checkout() { location.href='../checkout/?ns='+encodeURIComponent(window.GT_NS); return; 
  const t = C.totals(); const its = C.items();
  const msg = `Hi GoodThreads! I'd like to order:\n` + its.map(l => `• ${l.product.name} (${l.size || 'size?'}) x${l.qty}`).join('\n') + `\nTotal ${fmt(t.total)}`;
  openSheet({
    title: 'Demo checkout',
    body: `<p class="dmo"><b>Design concept.</b> On the live store this button continues to Shopify checkout with UPI, cards, net banking and cash on delivery. No payment is taken here.</p><div class="sum"><div class="r t" style="border:0;margin:0;padding:0"><span>Total</span><span>${fmt(t.total)}</span></div></div><p class="dmo">Prefer to chat? Many of our customers order on WhatsApp and our team confirms size and delivery.</p>`,
    foot: `<a class="btn wa" href="${wa(msg)}" target="_blank" rel="noopener">${I('wa')} Order on WhatsApp</a>`
  });
}
function openWishlist() {
  const w = C.wishItems();
  openSheet({ title: `Saved (${w.length})`, tall: true, body: w.length ? grid(w).replace('padding:0 12px', '') : `<div class="empty">${I('heart')}<h3>Nothing saved yet</h3><p>Tap the heart on any reel or product.</p></div>` });
}

/* ---------------- search overlay ---------------- */
function openSearch() {
  const el = document.createElement('div'); el.className = 'search fx'; el.style.zIndex = 105; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Search');
  el.innerHTML = `<div class="sbar"><label>${I('search')}<input id="sq" type="search" placeholder="Search anarkali, rani, festive…" aria-label="Search products" autocomplete="off"></label><button class="iconbtn" data-x aria-label="Close search">${I('x')}</button></div><div class="sres" id="sr"></div>`;
  document.body.appendChild(el); lock(true);
  requestAnimationFrame(() => el.classList.add('in'));
  const close = () => { el.classList.remove('in'); lock(false); document.removeEventListener('keydown', esc); setTimeout(() => el.remove(), 360); };
  const esc = e => e.key === 'Escape' && close();
  document.addEventListener('keydown', esc); $('[data-x]', el).onclick = close;
  const q = $('#sq', el), out = $('#sr', el);
  const idle = () => { out.innerHTML = `<h4>Trending</h4><div class="qr" style="margin:0">${['Anarkali', 'Festive', 'Plus size', 'Sharara', 'Co-ord', 'Rani', 'Wedding guest'].map(s => `<a href="#" data-t="${s}" style="color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--line)">${s}</a>`).join('')}</div><h4>Shop by category</h4>${D.categories.map(c => `<a class="srow" href="shop.html?cat=${encodeURIComponent(c)}"><img src="${img(P.find(p => p.category === c).thumb)}" alt="" width="48" height="60"><b>${c}</b></a>`).join('')}`; };
  const run = () => {
    const s = q.value.trim().toLowerCase(); if (!s) return idle();
    const r = P.filter(p => (p.name + ' ' + p.category + ' ' + p.color + ' ' + p.occasion.join(' ') + ' ' + p.fabric + ' ' + p.work).toLowerCase().includes(s));
    out.innerHTML = r.length ? r.slice(0, 8).map(p => `<a class="srow" href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="" width="48" height="60"><div><b>${p.name}</b><span>${fmt(p.price)} · ${p.category}</span></div></a>`).join('') + `<a class="btn olive block" style="margin-top:12px" href="shop.html?q=${encodeURIComponent(s)}">See all ${r.length} results</a>` : `<div class="empty"><h3>No match for "${s.replace(/</g, '')}"</h3><p>Try a colour, fabric or occasion, or ask us.</p><a class="btn wa" href="${wa('Hi! I am looking for: ' + s)}">${I('wa')} Ask on WhatsApp</a></div>`;
  };
  q.addEventListener('input', run); idle();
  out.addEventListener('click', e => { const t = e.target.closest('[data-t]'); if (t) { e.preventDefault(); q.value = t.dataset.t; run(); q.focus(); } });
  setTimeout(() => q.focus(), 380);
}

/* ---------------- stories ---------------- */
const pick = ids => ids.map(byId).filter(Boolean);
const STORIES = (() => {
  const mood = ['img/stock/mood-boutique-1.webp', 'img/stock/mood-tailor-1.webp', 'img/stock/fabric-hand-stitching-1.webp', 'img/stock/mood-styling-1.webp'];
  const bridal = P.filter(p => p.category === 'Bridal');
  const sl = (list, cap) => list.map(p => ({ img: p.images[0], p, cap: cap || p.name }));
  const VS = (D.videos || []).map(v => ({ img: v.poster, vid: v, p: v.productId ? byId(v.productId) : null, cap: v.title }));
  return [
    ...(VS.length ? [{ id: 'reels', label: 'Our reels', cover: VS[0].img, slides: VS }] : []),
    { id: 'new', label: 'New in', cover: P.find(p => p.isNew).thumb, slides: sl(P.filter(p => p.isNew && p.category !== 'Bridal').slice(0, 5), null).map((s, i) => Object.assign(s, { cap: ['Just landed', 'Fresh this week', 'New and ready to wear', 'Hot off the rack', 'Made by hand'][i] })) },
    { id: 'best', label: 'Bestsellers', cover: P.find(p => p.bestseller).thumb, slides: sl(P.filter(p => p.bestseller && p.category !== 'Bridal').slice(0, 5)).map((s, i) => Object.assign(s, { cap: ['Most loved', 'Back by demand', 'Sells out fast', 'Everyone asks for this', 'A true favourite'][i] })) },
    { id: 'festive', label: 'Festive', cover: P.find(p => p.occasion.includes('Festive') && p.category !== 'Plus Size').thumb, slides: sl(P.filter(p => p.occasion.includes('Festive') && p.category !== 'Bridal' && p.category !== 'Plus Size').slice(2, 7)).map((s, i) => Object.assign(s, { cap: ['Diwali glow', 'Mehendi mood', 'Sangeet ready', 'Haldi sunshine', 'Dress up, easy'][i] })) },
    { id: 'bridal', label: 'Bridal', cover: bridal[0].thumb, slides: bridal.map((p, i) => ({ img: p.images[0], p, cap: ['The red lehenga', 'Rose, softly', 'Reception ivory', 'Silk, forever'][i] || p.name })) },
    { id: 'plus', label: 'Plus size', cover: byId('plus-3').thumb, slides: sl(P.filter(p => p.category === 'Plus Size').slice(0, 4)).map((s, i) => Object.assign(s, { cap: ['S to 5XL, always', 'Cut for comfort', 'Made for you', 'Easy, elegant'][i] })) },
    { id: 'diaries', label: 'Customer diaries', cover: D.customers[0].img, slides: D.customers.map((c, i) => ({ img: c.img, p: looks(null, 5)[i], cap: `"${c.quote}" ${c.name}, ${c.city}` })) },
    { id: 'studio', label: 'Our studio', logo: true, cover: 'img/brand/logo.png', slides: mood.map((m, i) => ({ img: m, p: null, cap: ['Hanamkonda boutique', 'Stitched with care', 'Every seam by hand', 'Styled for you'][i], studio: true })) }
  ];
})();
function openStories(start) {
  const seen = store.get('seen', []);
  let si = start, ci = 0, raf, t0, paused = false, elapsed = 0, DUR = 5200;
  const el = document.createElement('div'); el.className = 'viewer fx'; el.style.zIndex = 160; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Stories');
  document.body.appendChild(el); lock(true);
  const mark = () => { const id = STORIES[si].id; if (!seen.includes(id)) { seen.push(id); store.set('seen', seen); $$(`[data-story="${si}"]`).forEach(b => b.classList.add('seen')); } };
  function show() {
    cancelAnimationFrame(raf); const S = STORIES[si], s = S.slides[ci]; elapsed = 0; t0 = performance.now();
    const p = s.p;
    el.innerHTML = `<div class="slide">${s.vid ? `<video class="bg" src="${img(s.vid.src)}" poster="${img(s.vid.poster)}" ${reduced ? '' : 'autoplay'} muted loop playsinline style="width:100%;height:100%;object-fit:cover"></video>` : `<img class="bg" src="${img(s.img)}" alt="${s.cap}">`}</div><div class="shade"></div>
    <div class="bars">${S.slides.map((_, i) => `<i><b style="width:${i < ci ? 100 : 0}%"></b></i>`).join('')}</div>
    <div class="vhead"><img src="${img(S.logo ? 'img/brand/logo.png' : S.cover)}" alt="" style="${S.logo ? 'object-fit:contain;padding:4px' : ''}"><b>${S.label}</b><small>GoodThreads</small><span class="sp"></span><button class="iconbtn" data-x aria-label="Close stories">${I('x')}</button></div>
    <button class="tap l" aria-label="Previous"></button><button class="tap r" aria-label="Next"></button>
    <div class="tag"><div class="cap">${s.cap}</div>${p ? `<div class="ptag"><a href="product.html?id=${p.id}" style="display:contents"><img src="${img(p.thumb)}" alt=""></a><div class="tx"><b>${p.name}</b><span>${fmt(p.price)}${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}</span></div><div class="go"><button class="mini" data-sadd="${p.id}">Add</button><a class="mini wa" href="${waProduct(p)}" aria-label="Ask on WhatsApp">${I('wa')}</a></div></div>` : `<div class="ptag"><div class="tx"><b>Visit us in Hanamkonda</b><span>${B.hours}</span></div><div class="go"><a class="mini" href="shop.html">Shop</a><a class="mini wa" href="${wa('Hi! I would like to visit the boutique.')}" aria-label="Chat on WhatsApp">${I('wa')}</a></div></div>`}</div>`;
    $('[data-x]', el).onclick = close;
    $('.tap.l', el).onclick = prev; $('.tap.r', el).onclick = next;
    const ad = $('[data-sadd]', el); if (ad) ad.onclick = () => { paused = true; quickAdd(byId(ad.dataset.sadd), () => { }); const obs = setInterval(() => { if (!$('.sheet')) { paused = false; t0 = performance.now() - elapsed; clearInterval(obs); } }, 300); };
    mark(); tick();
  }
  const bar = () => $$('.bars i b', el)[ci];
  function tick() {
    raf = requestAnimationFrame(now => {
      if (!paused) elapsed = now - t0; else t0 = now - elapsed;
      const b = bar(); if (b) b.style.width = Math.min(100, elapsed / DUR * 100) + '%';
      if (elapsed >= DUR) return next();
      tick();
    });
  }
  function next() { const S = STORIES[si]; if (ci < S.slides.length - 1) { ci++; show(); } else if (si < STORIES.length - 1) { si++; ci = 0; show(); } else close(); }
  function prev() { if (ci > 0) { ci--; show(); } else if (si > 0) { si--; ci = 0; show(); } else show(); }
  function close() { cancelAnimationFrame(raf); el.remove(); lock(false); document.removeEventListener('keydown', key); }
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') prev(); };
  document.addEventListener('keydown', key);
  // hold to pause, swipe down to close
  let y0 = null;
  el.addEventListener('pointerdown', e => { if (e.target.closest('.tag a,.tag button,[data-x]')) return; paused = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => el.addEventListener(ev, () => { if (!$('.sheet')) paused = false; }));
  el.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', e => { if (y0 != null && e.changedTouches[0].clientY - y0 > 110) close(); y0 = null; });
  show();
}

/* ---------------- reels ---------------- */
const REELS = (() => {
  const list = (D.videos || []).map(v => ({ type: 'video', v, p: v.productId ? byId(v.productId) : null, kicker: v.productId ? 'Her reel' : 'Behind the scenes', cap: v.title }));
  const bestNew = P.filter(p => p.category !== 'Bridal' && (p.bestseller || p.isNew));
  const rest = P.filter(p => p.category !== 'Bridal' && !bestNew.includes(p));
  const bridal = P.filter(p => p.category === 'Bridal');
  const caps = { 'Anarkali Sets': 'Twirl-worthy', 'Suit Sets': 'Suit up for the season', 'Kurti Sets': 'Easy everyday', 'Co-ord Sets': 'Co-ord goals', 'Sharara Sets': 'Sharara swagger', 'Plus Size': 'S to 5XL, always' };
  const prod = bestNew.concat(rest).slice(0, 15);
  prod.forEach((p, i) => {
    list.push({ type: 'img', p, kicker: p.bestseller ? 'Bestseller' : p.isNew ? 'New in' : p.category, cap: caps[p.category] || p.category });
    if (i === 4) list.push({ type: 'img', p: bridal[0], kicker: 'Bridal', cap: 'The red lehenga', big: true });
    if (i === 11 && bridal[1]) list.push({ type: 'img', p: bridal[1], kicker: 'Bridal', cap: 'Rose, softly', big: true });
  });
  return list;
})();
function openReels(start) {
  start = start || 0;
  const el = document.createElement('div'); el.className = 'reels fx'; el.style.zIndex = 140; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Reels');
  const slide = (r, i) => {
    const p = r.p, d = p ? pct(p) : 0, liked = p ? C.wishHas(p.id) : false;
    const media = r.type === 'video'
      ? `<video class="media" src="${img(r.v.src)}" poster="${img(r.v.poster)}" muted loop playsinline preload="${Math.abs(i - start) < 2 ? 'metadata' : 'none'}"></video>`
      : `<img class="media" src="${img(p.images[0])}" data-i="0" alt="${p.name}" ${Math.abs(i - start) < 2 ? '' : 'loading="lazy"'}>`;
    return `<section class="reel" data-i="${i}" aria-label="${p ? p.name : r.cap}">${media}<div class="shade"></div><div class="hits" style="position:absolute;inset:0;z-index:2" data-hit></div><div class="hearts"></div>
    <div class="rtop"><b>Reels</b>${r.type === 'video' ? `<button class="iconbtn" data-mute aria-label="Unmute">${I('mute')}</button>` : ''}<button class="iconbtn" data-close aria-label="Close reels">${I('x')}</button></div>
    <div class="rail">${p ? `<button class="${liked ? 'liked' : ''}" data-wish="${p.id}" aria-label="Save" aria-pressed="${liked}">${I('heart')}<span>Save</span></button>` : ''}<a href="${p ? waProduct(p) : wa('Hi! I saw your reel and would like some styling help.')}" target="_blank" rel="noopener" style="display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;font-weight:500;min-width:48px;min-height:48px;justify-content:center" aria-label="Chat on WhatsApp">${I('wa')}<span>Chat</span></a>${p ? `<button data-share="${p.id}" aria-label="Share">${I('share')}<span>Share</span></button><button data-add="${p.id}" aria-label="Add to bag">${I('bag')}<span>Bag</span></button>` : ''}</div>
    <div class="rbot"><div class="meta"><span class="pill">${r.kicker}</span><h3>${r.cap}</h3>${r.type === 'img' ? `<p>Tap the photo for more angles · double-tap to save</p>` : '<p>Tap to pause · hand-finished, ready to wear</p>'}</div>
    ${!p ? `<div class="ptag"><div class="tx"><b>Shop the collection</b><span>Ready to wear, S to 5XL</span></div><div class="go"><a class="mini" href="shop.html">Shop</a><a class="mini wa" href="${wa('Hi! I saw your reel and would like some styling help.')}" target="_blank" rel="noopener" aria-label="Ask on WhatsApp">${I('wa')}</a></div></div>` : `<div class="ptag"><a href="product.html?id=${p.id}" style="display:contents"><img src="${img(p.thumb)}" alt=""></a><div class="tx"><a href="product.html?id=${p.id}"><b>${p.name}</b></a><span>${fmt(p.price)}${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}${d ? ` · ${d}% off` : ''}</span></div><div class="go"><button class="mini" data-add="${p.id}">Add</button><a class="mini wa" href="${waProduct(p)}" target="_blank" rel="noopener" aria-label="Ask on WhatsApp">${I('wa')}</a></div></div>`}</div></section>`;
  };
  el.innerHTML = `<div class="feed">${REELS.map(slide).join('')}</div><div class="hint">Swipe up for more</div>`;
  $$('video').forEach(v => v.pause());
  document.body.appendChild(el); lock(true);
  const feed = $('.feed', el);
  const go = i => { const t = $$('.reel', el)[Math.max(0, Math.min(REELS.length - 1, i))]; feed.scrollTo({ top: t.offsetTop, behavior: reduced ? 'auto' : 'smooth' }); };
  feed.scrollTop = start * feed.clientHeight;
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = $('video', e.target); e.target.classList.toggle('act', e.isIntersecting);
    if (v) { if (e.isIntersecting && !reduced) v.play().catch(() => { }); else v.pause(); }
  }), { root: feed, threshold: .6 });
  $$('.reel', el).forEach(r => io.observe(r));
  const close = () => { io.disconnect(); el.remove(); lock(false); document.removeEventListener('keydown', key); };
  const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); } if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); } };
  const cur = () => Math.round(feed.scrollTop / feed.clientHeight);
  document.addEventListener('keydown', key);
  el.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return close();
    const m = e.target.closest('[data-mute]');
    if (m) { const v = $('video', m.closest('.reel')); v.muted = !v.muted; m.innerHTML = I(v.muted ? 'mute' : 'vol'); m.setAttribute('aria-label', v.muted ? 'Unmute' : 'Mute'); return; }
    const sh = e.target.closest('[data-share]'); if (sh) { shareProduct(byId(sh.dataset.share)); return; }
    const h = e.target.closest('[data-hit]');
    if (h) tapMedia(h.closest('.reel'), e);
  });
  // double-tap like / single tap next photo
  const last = new WeakMap();
  function tapMedia(reel, e) {
    const r = REELS[+reel.dataset.i], now = Date.now(), prev = last.get(reel) || 0;
    if (now - prev < 320) {
      clearTimeout(reel._t); last.set(reel, 0);
      if (r.p && !C.wishHas(r.p.id)) C.wishToggle(r.p.id); sync();
      const box = $('.hearts', reel), rc = box.getBoundingClientRect();
      box.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 24 24" style="left:${e.clientX - rc.left}px;top:${e.clientY - rc.top}px">${IC.heart}</svg>`);
      setTimeout(() => box.firstChild && box.firstChild.remove(), 950);
    } else {
      last.set(reel, now);
      reel._t = setTimeout(() => {
        if (r.type === 'video') { const v = $('video', reel); v.paused ? v.play() : v.pause(); return; }
        const im = $('img.media', reel), n = r.p.images.length, i = (+im.dataset.i + 1) % n; im.dataset.i = i;
        im.style.opacity = .3; im.src = img(r.p.images[i]); im.onload = () => { im.style.transition = 'opacity .35s'; im.style.opacity = 1; };
      }, 320);
    }
  }
  const sync = () => $$('.rail [data-wish]', el).forEach(b => { const on = C.wishHas(b.dataset.wish); b.classList.toggle('liked', on); b.setAttribute('aria-pressed', on); });
  el._sync = sync;
  setTimeout(() => $('.hint', el) && $('.hint', el).remove(), 4600);
  $('[data-close]', el).focus({ preventScroll: true });
}
function shareProduct(p) {
  const url = new URL('product.html?id=' + p.id, location.href).href;
  if (navigator.share) navigator.share({ title: p.name, text: p.name + ' at GoodThreads', url }).catch(() => { });
  else { (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('Link copied'), () => toast('Copy this link: ' + url)); }
}

/* ---------------- global click delegation ---------------- */
document.addEventListener('click', e => {
  const w = e.target.closest('[data-wish]');
  if (w) { e.preventDefault(); const id = w.dataset.wish, on = C.wishToggle(id); toast(on ? 'Saved to wishlist' : 'Removed from wishlist'); return; }
  const a = e.target.closest('[data-add]');
  if (a) { e.preventDefault(); quickAdd(byId(a.dataset.add)); return; }
  const r = e.target.closest('[data-reel]'); if (r) { e.preventDefault(); openReels(+r.dataset.reel); return; }
  const s = e.target.closest('[data-story]'); if (s) { e.preventDefault(); openStories(+s.dataset.story); return; }
  if (e.target.closest('[data-search]')) { e.preventDefault(); openSearch(); return; }
  if (e.target.closest('[data-bag]')) { e.preventDefault(); openBag(); return; }
  if (e.target.closest('[data-wishlist]')) { e.preventDefault(); openWishlist(); return; }
});
C.onChange(() => {
  const n = C.count();
  $$('[data-badge]').forEach(b => { const had = b.textContent; b.textContent = n; b.hidden = !n; if (String(had) !== String(n)) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); } });
  $$('[data-wish]').forEach(b => { const on = C.wishHas(b.dataset.wish); b.classList.toggle('on', on && !b.closest('.rail')); b.classList.toggle('liked', on && !!b.closest('.rail')); b.setAttribute('aria-pressed', on); });
  const rr = $('.reels'); rr && rr._sync && rr._sync();
});

/* ---------------- shell ---------------- */
function shell() {
  const app = $('#app');
  const inner = page !== 'home' && page !== 'product';
  const titles = { shop: 'Shop', cart: 'Your bag' };
  const top = $('#top');
  if (page === 'home') {
    top.innerHTML = `<a class="brand" href="index.html" aria-label="GoodThreads by Bansal's home"><img src="${img(B.logo)}" alt="" width="60" height="30"><span><b>GoodThreads</b><small>by Bansal's</small></span></a>
    <button class="iconbtn" data-wishlist aria-label="Saved items">${I('heart')}</button><a class="iconbtn" href="${wa('Hi GoodThreads!')}" aria-label="Chat on WhatsApp">${I('wa')}</a>`;
  } else if (page !== 'product') {
    top.innerHTML = `<a class="iconbtn" href="index.html" aria-label="Back to home">${I('back')}</a><span class="title">${titles[page] || ''}</span><button class="iconbtn" data-wishlist aria-label="Saved items">${I('heart')}</button><a class="iconbtn" href="index.html" aria-label="GoodThreads home"><img src="${img(B.logo)}" alt="" width="32" height="16" style="width:32px;height:auto"></a>`;
  } else top.remove();
  addEventListener('scroll', () => top.classList.toggle('scrolled', scrollY > 6), { passive: true });
  // tab bar
  if (page !== 'product' && page !== 'cart') {
    const on = n => page === n ? 'on' : '';
    const nav = document.createElement('nav'); nav.className = 'tabbar fx'; nav.setAttribute('aria-label', 'Main');
    nav.innerHTML = `<a href="index.html" class="${on('home')}">${I('home')}<span>Home</span></a><a href="shop.html" class="${on('shop')}">${I('grid')}<span>Shop</span></a>
    <button class="raised" data-search aria-label="Search"><span class="dot">${I('search')}</span><em>Search</em></button>
    <button data-reel="0" aria-label="Reels">${I('reels')}<span>Reels</span></button>
    <button data-bag aria-label="Bag" style="position:relative">${I('bag')}<span>Bag</span><i class="badge" data-badge hidden>0</i></button>`;
    document.body.appendChild(nav);
    const f = document.createElement('a'); f.className = 'wafab fx'; f.href = wa('Hi GoodThreads! I need help choosing.'); f.target = '_blank'; f.rel = 'noopener'; f.setAttribute('aria-label', 'Chat with us on WhatsApp'); f.innerHTML = I('wa'); f.style.left = 'auto'; f.style.width = '54px';
    document.body.appendChild(f);
  }
  // side panels
  $('#sideL').innerHTML = `<div class="in"><img class="lg" src="${img(B.logo)}" alt="GoodThreads by Bansal's"><h2>Shop the way<br>you scroll.</h2><p>Stories, reels and a WhatsApp chat away from your next favourite set. Made in Hanamkonda, sized S to 5XL.</p>
  <nav aria-label="Quick links"><a href="index.html" class="${page === 'home' ? 'on' : ''}">Home</a><a href="shop.html" class="${page === 'shop' ? 'on' : ''}">Shop all</a><button data-reel="0">Watch reels</button><button data-search>Search</button><button data-bag>Your bag</button><a href="shop.html?cat=Bridal">Bridal</a></nav></div>`;
  const mini = REELS.slice(0, 3).map((r, i) => `<button data-reel="${i}" aria-label="Open reel: ${r.cap}"><img src="${img(r.type === 'video' ? r.v.poster : r.p.thumb)}" alt="" loading="lazy"></button>`).join('');
  $('#sideR').innerHTML = `<div class="in"><div class="wcard"><b>Chat with a stylist</b><p>Size help, fit advice, video consultations. Usually reply within the hour (10 AM – 7 PM).</p><a class="btn wa block" href="${wa('Hi GoodThreads! I need help choosing.')}" target="_blank" rel="noopener">${I('wa')} WhatsApp us</a></div><div class="mini3">${mini}</div><p class="tiny">Best on your phone. This desktop view shows the app at phone width.</p></div>`;
  // footer
  const ft = $('#foot');
  ft.innerHTML = `<div class="foot"><img class="lg" src="${img(B.logo)}" alt="" width="72" height="36"><b class="acc">GoodThreads by Bansal's</b>
  <p>${I('pin').replace('class="ic "', 'class="ic" style="width:16px;height:16px;vertical-align:-3px"')} ${B.address}</p><p>${B.hours}</p>
  <p><a href="${wa('Hi GoodThreads!')}">WhatsApp +91 90305 03062</a></p><p><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Instagram @${B.instagram}</a></p>
  <div class="links"><a href="shop.html">Shop</a><a href="cart.html">Bag</a><a href="shop.html?cat=Bridal">Bridal</a><a href="shop.html?cat=Plus%20Size">Plus size</a></div>
  <p>7-day easy exchange · Cash on delivery · Ships pan-India · Free alterations at our boutique</p><p class="note">Design concept for GoodThreads · sample reviews</p></div>`;
  C.onChange(() => { }); // ensure listeners init
  const n = C.count(); $$('[data-badge]').forEach(b => { b.textContent = n; b.hidden = !n; });
}

/* ================= pages ================= */
const pages = {};

pages.home = function () {
  const m = $('#main');
  const seen = store.get('seen', []);
  const stories = `<div class="stories" role="list" aria-label="Stories">${STORIES.map((s, i) => `<button class="story ${seen.includes(s.id) ? 'seen' : ''} ${i === 0 ? 'pulse' : ''}" data-story="${i}" role="listitem" aria-label="Open story: ${s.label}"><span class="ring ${s.logo ? 'logo' : ''}"><i><img src="${img(s.cover)}" alt="" width="66" height="66" ${i > 3 ? 'loading="lazy"' : ''}></i></span><span class="l">${s.label}</span></button>`).join('')}</div>`;
  // hero reel card
  const H = [
    { p: byId('golden-bloom-anarkali-set') || P[0], t: 'Festive,<br>ready to wear.', s: 'New this week. Anarkali, sharara and suit sets in S to 5XL.', k: 'Reel · New in', reel: 'img' },
    { p: byId('golden-bloom-anarkali-set') || P[1], t: 'Made by hand,<br>in Hanamkonda.', s: 'Watch the fabric move. Free alterations at our boutique.', k: 'Reel · Golden Bloom', video: (D.videos || []).find(v => v.productId === 'golden-bloom-anarkali-set') || (D.videos || [])[0] },
    { p: P.find(p => p.category === 'Bridal'), t: 'Your bridal story<br>starts here.', s: 'New bridal line with video fittings from home.', k: 'Reel · Bridal', big: true }
  ];
  const slideHTML = (h, i) => {
    const p = h.p, ri = REELS.findIndex(r => h.video ? r.v === h.video : (r.p === p && r.type === 'img'));
    const media = h.video ? `<video class="media" data-hv src="${img(h.video.src)}" poster="${img(h.video.poster)}" muted loop playsinline preload="none" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover"></video>` : `<img class="media" src="${img(p.images[0])}" alt="${p.name}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>`;
    return `<div class="hslide" style="flex:none;width:100%;height:100%;scroll-snap-align:start;position:relative">${media}<div class="shade"></div>
    <div class="live"><i></i>${h.k}</div><button class="play" data-reel="${Math.max(ri, 0)}" aria-label="Open full-screen reels">${I('reels')}</button>
    <div class="body"><h1 class="acc">${h.t}</h1><p class="sub">${h.s}</p>
    <div class="ptag"><a href="product.html?id=${p.id}" style="display:contents"><img src="${img(p.thumb)}" alt=""></a><div class="tx"><b>${p.name}</b><span>${fmt(p.price)}${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}</span></div><div class="go"><button class="mini" data-add="${p.id}">Add</button><a class="mini wa" href="${waProduct(p)}" target="_blank" rel="noopener" aria-label="Ask on WhatsApp">${I('wa')}</a></div></div></div></div>`;
  };
  const hero = `<section class="herocard" aria-label="Featured reels"><div class="swipe" id="hs">${H.map(slideHTML).join('')}</div><div style="position:absolute;top:50px;left:14px;right:14px;display:flex;gap:5px;pointer-events:none" class="hbar">${H.map(() => '<i style="flex:1;height:3px;border-radius:2px;background:rgba(255,255,255,.35);overflow:hidden"><b style="display:block;height:100%;width:0;background:#fff"></b></i>').join('')}</div></section>`;
  const cats = D.categories.map(c => { const p = P.find(x => x.category === c); return `<a class="catcard" href="shop.html?cat=${encodeURIComponent(c)}"><div class="im"><img src="${img(p.thumb)}" alt="" width="112" height="140" loading="lazy"></div><span>${c}</span></a>`; }).join('');
  const reelCards = REELS.slice(0, 12).map((r, i) => `<button class="reelcard" data-reel="${i}" aria-label="Play reel: ${r.cap}"><img src="${img(r.type === 'video' ? r.v.poster : r.p.thumb)}" alt="" loading="lazy"><div class="shade"></div><span class="pl">${I('reels')}</span><div class="tx"><b>${r.cap}</b>${r.p ? fmt(r.p.price) : 'Watch'}</div></button>`).join('');
  const best = P.filter(p => p.bestseller && p.category !== 'Bridal').slice(0, 6);
  const newin = P.filter(p => p.isNew && p.category !== 'Bridal').slice(0, 4);
  const bridal = P.find(p => p.category === 'Bridal');
  const diaries = D.customers.map(c => `<div class="reelcard" role="listitem"><img src="${img(c.img)}" alt="${c.name} from ${c.city} wearing GoodThreads" loading="lazy"><div class="shade"></div><div class="tx"><b>${c.name}, ${c.city}</b>"${c.quote}"</div></div>`).join('');
  m.innerHTML = `${stories}${hero}
  <section class="sec"><div class="sh"><h2>Shop by category</h2><a href="shop.html">See all</a></div><div class="hscroll">${cats}</div></section>
  <section class="sec"><div class="sh"><h2>Trending reels</h2><button data-reel="0">Watch all</button></div><div class="hscroll">${reelCards}</div></section>
  <section class="sec"><div class="sh"><h2>What are you dressing for?</h2></div><div class="occ">${D.occasions.map(o => `<a href="shop.html?occ=${encodeURIComponent(o)}">${o}</a>`).join('')}</div></section>
  <section class="sec"><div class="sh"><h2>Bestsellers</h2><a href="shop.html?best=1">See all</a></div>${grid(best)}</section>
  <section class="banner" aria-label="Plus size promise"><h2>Sizes S to 5XL,<br>in every design.</h2><p>No separate "plus" section to hunt through. Every set is cut and stitched for you.</p><div class="sz">${['S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'].map(s => `<span>${s}</span>`).join('')}</div><a class="btn olive sm" href="shop.html?cat=Plus%20Size">Shop plus size</a><img src="${img(byId('plus-3').thumb)}" alt="" loading="lazy"></section>
  <section class="chatcard" aria-label="Chat with us"><div class="hd"><img src="${img(B.logo)}" alt=""><div><b>GoodThreads stylist</b><small>On WhatsApp · replies within the hour</small></div></div>
  <div class="bub">Hi! Tell me the occasion and your size, and I will send you 3 picks with photos.</div><div class="bub me">Sangeet next month, size L</div><div class="bub">Lovely! Here you go. Want to see them on a video call?</div>
  <div class="qr"><a href="${wa('Hi! Help me find my size.')}" target="_blank" rel="noopener">Find my size</a><a href="${wa('Hi! Please send me festive picks.')}" target="_blank" rel="noopener">Festive picks</a><a href="${wa('Hi! I want to book a video consultation.')}" target="_blank" rel="noopener">Video consult</a></div></section>
  <section class="sec"><div class="sh"><h2>New arrivals</h2><a href="shop.html?new=1">See all</a></div>${grid(newin)}</section>
  <section class="bridal" aria-label="Bridal"><img src="${img('img/stock/bridal-red-lehenga-1.webp')}" alt="Bride in a red lehenga" loading="lazy"><div class="shade"></div><div class="bd"><small>New · Bridal line</small><h2>Say yes to the dress, from home.</h2><div class="row"><a class="btn sm" style="background:#fff;color:var(--ink)" href="shop.html?cat=Bridal">See bridal</a><a class="btn wa sm" href="${wa('Hi! I would like to book a bridal video consultation.')}" target="_blank" rel="noopener">${I('wa')} Book a video call</a></div></div></section>
  <section class="sec diaries"><div class="sh"><h2>Customer diaries</h2><a href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">@${B.instagram}</a></div><div class="hscroll" role="list">${diaries}</div></section>
  <section class="story-b"><div class="ph"><img src="${img('img/stock/mood-boutique-1.webp')}" alt="Inside a boutique" loading="lazy"></div><div><h2>A boutique that<br>knows you.</h2><p>GoodThreads by Bansal's began on Hunter Road in Hanamkonda. Every set is ready to wear, finished by hand and altered free, right where you can walk in.</p></div></section>
  <div class="trust"><div>${I('swap')}7-day easy exchange</div><div>${I('cod')}Cash on delivery</div><div>${I('shield')}Secure UPI and cards</div><div>${I('truck')}Ships pan-India</div></div>`;
  // hero autoplay + bars
  const hs = $('#hs'), bars = $$('.hbar b'); let idx = 0, timer;
  const mark = () => { const i = Math.round(hs.scrollLeft / hs.clientWidth); idx = i; bars.forEach((b, j) => { b.style.transition = 'none'; b.style.width = j < i ? '100%' : '0'; }); if (!reduced) { requestAnimationFrame(() => requestAnimationFrame(() => { bars[i].style.transition = 'width 5.5s linear'; bars[i].style.width = '100%'; })); } else bars[i].style.width = '100%'; };
  const arm = () => { clearTimeout(timer); if (reduced || userTouched) return; timer = setTimeout(() => { hs.scrollTo({ left: ((idx + 1) % H.length) * hs.clientWidth, behavior: 'smooth' }); }, 5600); };
  let userTouched = false, st;
  hs.addEventListener('scroll', () => { clearTimeout(st); st = setTimeout(() => { mark(); arm(); }, 120); }, { passive: true });
  hs.addEventListener('pointerdown', () => { userTouched = true; clearTimeout(timer); });
  mark(); arm();
  const hv = $('[data-hv]', hs);
  if (hv && !reduced) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !$('.reels,.viewer')) hv.play().catch(() => { }); else hv.pause(); }), { root: hs, threshold: .6 }).observe(hv);
};

pages.shop = function () {
  const q = new URLSearchParams(location.search);
  const st = { cat: q.get('cat') || '', occ: q.get('occ') || '', q: q.get('q') || '', sort: 'rec', mine: false, isnew: !!q.get('new'), best: !!q.get('best') };
  const m = $('#main');
  m.innerHTML = `<div class="shophead"><div class="chips" id="cc" role="group" aria-label="Category"></div><div class="row" style="margin-top:8px"><span class="count" id="cnt" aria-live="polite"></span><button class="chip filterbtn" id="fb">${I('filter').replace('class="ic "', 'class="ic" style="width:18px;height:18px"')} Filter &amp; sort</button></div></div><div id="res" style="padding-top:8px"></div>`;
  const list = () => {
    let r = P.slice();
    if (st.cat) r = r.filter(p => p.category === st.cat);
    if (st.occ) r = r.filter(p => p.occasion.includes(st.occ));
    if (st.q) r = r.filter(p => (p.name + ' ' + p.category + ' ' + p.color + ' ' + p.occasion.join(' ') + ' ' + p.fabric).toLowerCase().includes(st.q.toLowerCase()));
    if (st.isnew) r = r.filter(p => p.isNew); if (st.best) r = r.filter(p => p.bestseller);
    const my = SZ.mySize(); if (st.mine && my) r = r.filter(p => p.stock[my] > 0);
    if (st.sort === 'lo') r.sort((a, b) => a.price - b.price); else if (st.sort === 'hi') r.sort((a, b) => b.price - a.price);
    else if (st.sort === 'new') r.sort((a, b) => (b.isNew | 0) - (a.isNew | 0)); else if (st.sort === 'pop') r.sort((a, b) => b.reviewCount - a.reviewCount);
    else r.sort((a, b) => (a.category === 'Bridal') - (b.category === 'Bridal'));
    return r;
  };
  const nFilters = () => (st.occ ? 1 : 0) + (st.mine ? 1 : 0) + (st.sort !== 'rec' ? 1 : 0) + (st.isnew ? 1 : 0) + (st.best ? 1 : 0);
  const draw = () => {
    $('#cc').innerHTML = ['', ...D.categories].map(c => `<button class="chip ${st.cat === c ? 'on' : ''}" data-c="${c}">${c || 'All'}</button>`).join('');
    const r = list();
    $('#cnt').textContent = `${r.length} ${r.length === 1 ? 'piece' : 'pieces'}${st.occ ? ' · ' + st.occ : ''}${st.q ? ' · "' + st.q.replace(/</g, '') + '"' : ''}`;
    const fb = $('#fb'); $('i', fb) && $('i', fb).remove(); if (nFilters()) fb.insertAdjacentHTML('beforeend', `<i>${nFilters()}</i>`);
    $('#res').innerHTML = r.length ? grid(r, { eager: false }) : `<div class="empty"><h3>No pieces match</h3><p>Try fewer filters, or tell us what you need.</p><a class="btn wa" href="${wa('Hi! I could not find what I want on the site.')}">${I('wa')} Ask on WhatsApp</a></div>`;
    $$('#cc .chip').forEach(b => b.onclick = () => { st.cat = b.dataset.c; draw(); b.scrollIntoView({ inline: 'center', block: 'nearest' }); history.replaceState(null, '', st.cat ? '?cat=' + encodeURIComponent(st.cat) : 'shop.html'); });
  };
  draw();
  const on = $('#cc .on'); on && st.cat && on.scrollIntoView({ inline: 'center', block: 'nearest' });
  $('#fb').onclick = () => {
    const sh = openSheet({ title: 'Filter & sort', body: '<div id="fs"></div>', foot: '<button class="btn sage" id="fc">Clear</button><button class="btn olive" id="fa"></button>' });
    const paint = () => {
      const my = SZ.mySize();
      $('#fs', sh.el).innerHTML = `<div class="fld"><span class="lb">Sort by</span><div class="qr" style="margin:0">${[['rec', 'Recommended'], ['new', 'New first'], ['pop', 'Most reviewed'], ['lo', 'Price: low to high'], ['hi', 'Price: high to low']].map(([v, l]) => `<button class="chip ${st.sort === v ? 'on' : ''}" data-s="${v}">${l}</button>`).join('')}</div></div>
      <div class="fld"><span class="lb">Occasion</span><div class="qr" style="margin:0">${D.occasions.map(o => `<button class="chip ${st.occ === o ? 'on' : ''}" data-o="${o}">${o}</button>`).join('')}</div></div>
      <div class="fld"><span class="lb">In my size</span><div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><button class="chip ${st.mine && my ? 'on' : ''}" data-m>${my ? 'Only size ' + my : 'Set my size'}</button><button class="link" data-fs>${my ? 'Change' : 'Find my size'}</button></div><p class="note" style="margin-top:6px">Shows only what is in stock in your size.</p></div>`;
      $$('[data-s]', sh.el).forEach(b => b.onclick = () => { st.sort = b.dataset.s; paint(); draw(); });
      $$('[data-o]', sh.el).forEach(b => b.onclick = () => { st.occ = st.occ === b.dataset.o ? '' : b.dataset.o; paint(); draw(); });
      $('[data-m]', sh.el).onclick = () => { if (!SZ.mySize()) return sizeFinder(null, () => { st.mine = true; paint(); draw(); }); st.mine = !st.mine; paint(); draw(); };
      $('[data-fs]', sh.el).onclick = () => sizeFinder(null, () => { st.mine = true; paint(); draw(); });
      $('#fa', sh.el).textContent = `Show ${list().length} pieces`;
    };
    paint(); $('#fa', sh.el).onclick = sh.close;
    $('#fc', sh.el).onclick = () => { Object.assign(st, { occ: '', sort: 'rec', mine: false, isnew: false, best: false }); paint(); draw(); };
  };
};

pages.product = function () {
  const id = new URLSearchParams(location.search).get('id');
  const p = byId(id) || P[0]; document.title = p.name + ' · GoodThreads by Bansal\'s';
  const m = $('#main'); const sizes = sortSizes(p.sizes);
  let sel = null; const mine = SZ.mySize(); if (mine && p.stock[mine] > 0) sel = mine;
  const d = pct(p), fs = SZ.fitSummary(p), bridal = p.category === 'Bridal';
  const avg = p.rating.toFixed(1);
  const pin = store.get('pin', '');
  const sim = looks(p, 4);
  const pv = (D.videos || []).find(v => v.productId === p.id);
  m.innerHTML = `<div class="pdp-top"><a href="javascript:history.length>1?history.back():location.href='shop.html'" onclick="event.preventDefault();history.length>1?history.back():location.href='shop.html'" aria-label="Back">${I('back')}</a><div class="r"><button data-share="${p.id}" aria-label="Share">${I('share')}</button><button data-bag aria-label="Open bag" style="position:relative">${I('bag')}<i class="badge" data-badge hidden>0</i></button></div></div>
  <div class="gal"><div class="track" id="trk" tabindex="0" aria-label="Product photos">${p.images.map((s, i) => `<img src="${img(s)}" alt="${p.name}, photo ${i + 1}" width="1080" height="1350" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} data-z="${i}">`).join('')}${pv ? `<div class="vtile"><video data-pv src="${img(pv.src)}" poster="${img(pv.poster)}" muted loop playsinline preload="none" aria-label="${pv.title}"></video><span class="vbadge">See it move</span></div>` : ''}</div><div class="dts" id="dts">${p.images.concat(pv ? [0] : []).map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><div class="ct">${I('search').replace('class="ic "', 'class="ic" style="width:14px;height:14px"')} Tap to zoom</div></div>
  <div class="pinfo"><div style="display:flex;justify-content:space-between;align-items:center"><span class="stars"><i>★</i> ${avg} · ${p.reviewCount} reviews</span><span class="note">${p.category}</span></div>
  <h1>${p.name}</h1><div class="big"><b>${fmt(p.price)}</b>${p.mrp ? `<s>${fmt(p.mrp)}</s>` : ''}${d ? `<em>${d}% off</em>` : ''}</div><div class="tax">MRP incl. of all taxes${p.mrp ? '' : ''}</div>
  <div class="fitbar"><div class="bar"><i style="width:${fs.pctTrue}%"></i></div><span>${fs.text}</span></div>
  <div class="sizehd"><span>Select size</span><span class="acts"><button class="link" id="ffs">Find my size</button><button class="link" id="fsc">Size chart</button></span></div>
  <div class="sizes" id="szs" role="radiogroup" aria-label="Size"></div><div id="slow"></div><div id="snot"></div>
  ${p.alterations ? `<div class="alter">${I('scissors')}<span>Free alterations at our Hanamkonda boutique</span></div>` : ''}
  ${bridal ? `<div class="fitting"><h3>Book a fitting or video consultation</h3><p>Try it in our boutique, or see it live over video with a stylist. No obligation.</p><a class="btn wa block" href="${wa(`Hi! I'd like to book a fitting / video consultation for "${p.name}".`)}" target="_blank" rel="noopener">${I('wa')} Book on WhatsApp</a></div>` : ''}
  <div class="block"><label class="lb" for="pin" style="font-weight:600;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);display:block;margin-bottom:8px">Delivery</label><div class="pin"><input class="inp" id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" value="${pin}"><button class="btn sage sm" id="pgo" style="min-height:48px">Check</button></div><p class="note" id="pout" style="margin-top:8px" aria-live="polite"></p></div>
  <div class="trustrow"><div>${I('swap')}7-day easy exchange</div><div>${I('cod')}COD available</div><div>${I('shield')}Secure UPI &amp; cards</div><div>${I('truck')}Ships pan-India</div></div>
  <a class="btn wa block" style="margin-top:16px" href="${waProduct(p)}" target="_blank" rel="noopener">${I('wa')} Ask about this piece</a>
  <div class="acord"><details open><summary>Details</summary><div class="in"><p>${p.desc}</p><p style="margin-top:8px"><b>Fabric:</b> ${p.fabric} · <b>Work:</b> ${p.work}<br><b>Includes:</b> ${p.pieces}<br><b>Colour:</b> ${p.color}</p></div></details>
  <details><summary>Fit &amp; care</summary><div class="in"><p>${p.fit}</p><p style="margin-top:8px">${p.care}</p></div></details>
  <details><summary>Delivery &amp; exchange</summary><div class="in"><p>Ships in ${p.deliveryDays[0]}-${p.deliveryDays[1]} working days. Easy 7-day exchange on unworn pieces with tags. Cash on delivery available.</p></div></details></div>
  <section class="block"><div style="display:flex;justify-content:space-between;align-items:baseline"><h2 class="acc" style="font-size:24px;font-weight:400">Reviews</h2><span class="stars"><i>★</i> ${avg} · ${p.reviewCount}</span></div>
  ${p.reviews.map(r => `<div class="rev"><div class="t"><b>${r.name}</b><span class="stars"><i>${'★'.repeat(r.rating)}</i></span></div><p>${r.text}</p><span class="f">Bought ${r.size} · ${r.fit}</span></div>`).join('')}${p.sample ? '<p class="note" style="margin-top:8px">Sample reviews for this design concept.</p>' : ''}</section>
  <section class="block"><h2 class="acc" style="font-size:24px;font-weight:400;margin-bottom:12px">Complete the look</h2><div class="grid" style="padding:0">${sim.map(x => card(x)).join('')}</div></section></div>`;
  const draw = () => {
    $('#szs').innerHTML = sizes.map(s => { const out = !(p.stock[s] > 0); return `<button class="sz ${s === sel ? 'on' : ''} ${out ? 'out' : ''} ${s === SZ.mySize() ? 'mine' : ''}" role="radio" aria-checked="${s === sel}" data-s="${s}" ${out ? `aria-label="${s}, sold out"` : ''}>${s}</button>`; }).join('');
    $('#slow').innerHTML = sel && p.stock[sel] > 0 && p.stock[sel] <= 3 ? `<p class="low">Only ${p.stock[sel]} left in ${sel}</p>` : (SZ.mySize() ? `<p class="note" style="margin-top:8px">● Your size: ${SZ.mySize()}</p>` : '');
    $$('#szs .sz').forEach(b => b.onclick = () => { const s = b.dataset.s; if (!(p.stock[s] > 0)) return notifyBox($('#snot'), p, s); sel = s; $('#snot').innerHTML = ''; draw(); });
  };
  draw();
  $('#ffs').onclick = () => sizeFinder(p, s => { if (p.stock[s] > 0) { sel = s; draw(); } else { toast(`${s} is sold out in this design`); draw(); } });
  $('#fsc').onclick = () => sizeChart(p, s => { if (p.stock[s] > 0) { sel = s; draw(); } draw(); });
  const doPin = () => { const r = GTDelivery.estimate($('#pin').value, p); $('#pout').innerHTML = r.ok ? `${I('truck').replace('class="ic "', 'class="ic" style="width:18px;height:18px;vertical-align:-4px"')} ${r.text}` : `<span class="low">${r.text}</span>`; if (r.ok) store.set('pin', $('#pin').value.trim()); };
  $('#pgo').onclick = doPin; if (pin) doPin();
  // gallery dots + zoom
  const trk = $('#trk'), dts = $$('#dts i');
  trk.addEventListener('scroll', () => { const i = Math.round(trk.scrollLeft / trk.clientWidth); dts.forEach((x, j) => x.classList.toggle('on', i === j)); }, { passive: true });
  trk.addEventListener('click', e => { const t = e.target.closest('[data-z]'); if (t) zoom(p, +t.dataset.z); });
  const pvEl = $('[data-pv]', trk);
  if (pvEl && !reduced) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) pvEl.play().catch(() => { }); else pvEl.pause(); }), { root: trk, threshold: .6 }).observe(pvEl);
  else if (pvEl) pvEl.parentNode.addEventListener('click', () => pvEl.paused ? pvEl.play() : pvEl.pause());
  // buy bar
  const bar = document.createElement('div'); bar.className = 'buybar fx';
  bar.innerHTML = `<button class="sq h ${C.wishHas(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-label="Save to wishlist" aria-pressed="${C.wishHas(p.id)}">${I('heart')}</button><a class="sq" href="${waProduct(p)}" target="_blank" rel="noopener" aria-label="Ask on WhatsApp">${I('wa')}</a><button class="btn olive" id="addb">Add to bag · ${fmt(p.price)}</button>`;
  document.body.appendChild(bar);
  $('#addb').onclick = () => {
    if (!sel) { $('#szs').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#slow').innerHTML = '<p class="low">Please pick a size first.</p>'; if (!reduced) $('#szs').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
    C.add(p.id, { size: sel }); toast('Added to bag', 'View bag', openBag);
  };
  const lbl = $('#addb'); // label feedback
  C.onChange(() => { const n = C.items().filter(l => l.id === p.id).reduce((a, l) => a + l.qty, 0); lbl.textContent = n ? `In bag (${n}) · Add another` : `Add to bag · ${fmt(p.price)}`; });
};
function zoom(p, i) {
  const z = document.createElement('div'); z.className = 'zoom'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'Zoom');
  z.innerHTML = `<button class="x" aria-label="Close zoom">${I('x')}</button><div class="zc"><img src="${img(p.images[i])}" alt="${p.name} zoomed"></div><div class="zh">Tap to zoom · swipe to look around</div>`;
  document.body.appendChild(z); lock(true);
  const close = () => { z.remove(); lock(false); document.removeEventListener('keydown', k); }, k = e => e.key === 'Escape' && close();
  document.addEventListener('keydown', k);
  $('.x', z).onclick = close;
  $('img', z).onclick = e => { const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; z.classList.toggle('z'); const c = $('.zc', z); if (z.classList.contains('z')) { requestAnimationFrame(() => { c.scrollLeft = fx * c.scrollWidth - c.clientWidth / 2; c.scrollTop = fy * c.scrollHeight - c.clientHeight / 2; }); } };
}

pages.cart = function () {
  const m = $('#main');
  m.innerHTML = '<div class="pd" id="cm" style="padding-bottom:100px"></div>';
  const bar = document.createElement('div'); bar.className = 'cartbar fx'; document.body.appendChild(bar);
  mountCart($('#cm'), bar);
};

/* ---------------- boot ---------------- */
shell();
(pages[page] || pages.home)();
})();
