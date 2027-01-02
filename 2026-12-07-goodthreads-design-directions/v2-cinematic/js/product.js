/* Product page */
(function () {
  const G = window.GTV;
  const { D, C, Z, B, S, IMG, fmt, esc, $, $$, I, card, stars, priceHTML, off, sortSizes, waLink, pin, sheet, toast, openDrawer, closeAll, NS, reveal } = G;
  const P = D.products;
  const id = new URLSearchParams(location.search).get('id');
  const p = C.byId(id) || P.find(x => x.bestseller) || P[0];
  const bridal = p.category === 'Bridal';
  const sil = Z.silhouette(p);
  const fit = Z.fitSummary(p);
  const sizes = sortSizes(p.sizes);
  const inStock = s => (p.stock[s] || 0) > 0;
  let sel = null;
  const my = Z.mySize();
  if (my && sizes.includes(my) && inStock(my)) sel = my;
  let unit = localStorage.getItem(NS + 'unit') || 'in';

  document.title = `${p.name} · GoodThreads by Bansal's`;

  // gallery images (bridal pieces get two craft-detail frames, labelled)
  const gal = p.images.map(src => ({ src, cap: '' }));
  if (bridal) gal.push({ src: 'img/stock/fabric-zari-1.webp', cap: 'Craft detail' }, { src: 'img/stock/fabric-embroidery-2.webp', cap: 'Zardozi detail' });
  const modelLine = (p.fit.match(/Model[^.]*\./) || [''])[0];
  const fitNote = { anarkali: 'Flared anarkali, fitted at the bust, with a full sweep from the waist.', aline: 'A-line kurti, relaxed through the hip.', straight: 'Straight cut with about 2.5" ease at the bust. Choose your usual size.', fitted: 'Close fit. Size up if you are between sizes.' }[sil];
  const waMsg = () => `Hi GoodThreads! I'm looking at *${p.name}* (${p.id})${sel ? ` in size ${sel}` : ''}, ${fmt(p.price)}.\n${location.href}\nMy question: `;

  $('#pdp').innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${encodeURIComponent(p.category)}">${esc(p.category)}</a> / <span>${esc(p.name)}</span></nav>
    <div class="gal-col">
      <div class="gal" id="gal">
        <div class="gal-thumbs" role="tablist" aria-label="Product images">${gal.map((g, i) => `<button role="tab" aria-label="Image ${i + 1}" aria-current="${i === 0}" data-go="${i}"><img src="${IMG(g.src)}" alt="" width="84" height="105" loading="lazy"></button>`).join('')}</div>
        <div class="gal-main" id="galMain">
          <div class="gal-track" id="galTrack" tabindex="0" aria-label="Product images, swipe to browse">${gal.map((g, i) => `<figure class="gal-slide" data-i="${i}"><img src="${IMG(g.src)}" alt="${esc(p.name)}${g.cap ? ', ' + g.cap.toLowerCase() : `, view ${i + 1}`}" width="1080" height="1350" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}>${g.cap ? `<figcaption>${g.cap}</figcaption>` : ''}</figure>`).join('')}</div>
          <div class="lens" id="lens" aria-hidden="true"></div>
          <span class="gal-count" id="galCount">1 / ${gal.length}</span>
          <button class="heart" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="${C.wishHas(p.id) ? 'Remove from' : 'Add to'} wishlist: ${esc(p.name)}">${I.heart}</button>
        </div>
      </div>
      <div class="gal-dots" id="galDots">${gal.map((g, i) => `<button aria-label="Go to image ${i + 1}" aria-current="${i === 0}" data-go="${i}"></button>`).join('')}</div>
      ${modelLine ? `<p class="model-info">${esc(modelLine)} Tap the image to zoom.</p>` : `<p class="model-info">Tap the image to zoom. Colours shot in daylight.</p>`}
    </div>
    <div class="info">
      <p class="kicker">${esc(p.category)}${p.isNew ? ' <span class="c kicker">· New</span>' : ''}</p>
      <h1>${esc(p.name)}</h1>
      <div class="rate-line"><span class="stars" aria-hidden="true">${stars(p.rating)}</span><a href="#reviews">${p.rating} · ${p.reviewCount} reviews</a><span>${bridal ? 'Altered to fit, included' : esc(fit.text)}</span></div>
      <div class="pdp-price">${priceHTML(p).replace('<b>', '<b aria-label="Price">')}</div>
      <p class="tax">Inclusive of all taxes${p.mrp && p.mrp > p.price ? ` · You save ${fmt(p.mrp - p.price)}` : ''}${p.pieces ? ` · ${esc(p.pieces)}` : ''}</p>

      <div class="blk" id="sizeBlk">
        <div class="blk-hd"><span class="lbl" id="sizeLbl">Size</span>
          <div class="blk-links"><button id="openChart">${I.ruler} Size chart</button><button id="openFms">${I.spark} Find my size</button></div></div>
        <div class="sizes" role="radiogroup" aria-labelledby="sizeLbl" id="sizes">${sizes.map(s => `<button class="chip size-chip${inStock(s) ? '' : ' out'}" role="radio" aria-checked="false" data-size="${s}" aria-label="${s}${inStock(s) ? '' : ', sold out, tap to get notified'}">${s}${s === my ? '<span class="mine">You</span>' : ''}</button>`).join('')}</div>
        <p class="size-msg" id="sizeMsg" aria-live="polite"></p>
        <div class="notify" id="notify"></div>
        ${bridal ? '' : `<div class="fit-scale" aria-label="Fit from reviews: ${esc(fit.text)}"><div class="bar"><i style="left:${50 + Math.max(-1, Math.min(1, fit.bias)) * 40}%"></i></div><div class="lab"><span>Runs small</span><span>True to size</span><span>Runs large</span></div></div>`}
      </div>

      <div class="buy">
        <button class="btn btn-gold" id="addBtn">Add to bag · ${fmt(p.price)}</button>
        <button class="heart-btn" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button>
      </div>
      <div class="buy-2"><a class="btn btn-wa" id="waAsk" target="_blank" rel="noopener">${I.wa} Ask about this piece</a></div>
      ${bridal ? `<div class="bridal-box"><h3>Book a fitting</h3><p>Try it in our Hanamkonda salon or over a video call. We take your measurements and alter it for you, free.</p><button class="btn btn-gold btn-block" data-book="${p.id}">${I.cal} Book a fitting / video consultation</button></div>` : ''}
      <div class="alter-note">${I.needle}<p><b>Free alterations at our Hanamkonda boutique.</b> Sleeve, length and side seams (1.5" extra seam allowance). Shopping from afar? Your local tailor can let it out by one size.</p></div>

      <div class="blk">
        <label class="lbl" for="pinIn" style="display:block;margin-bottom:10px">Delivery date</label>
        <form class="inline-form" id="pinForm"><input class="input" id="pinIn" inputmode="numeric" maxlength="6" placeholder="Enter pincode" autocomplete="postal-code" value="${esc(pin.get())}"><button class="btn btn-line" type="submit">Check</button></form>
        <p class="del-out" id="delOut" aria-live="polite"></p>
      </div>
      <div class="ptrust">
        <div>${I.swap}<span>${S.returnDays}-day easy exchange</span></div><div>${I.cash}<span>COD available</span></div>
        <div>${I.lock}<span>Secure UPI &amp; cards</span></div><div>${I.truck}<span>Ships pan-India</span></div>
      </div>

      <div class="acc">
        <details open><summary>The piece</summary><div class="acc-c"><p>${esc(p.desc)}</p><dl>
          <dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Work</dt><dd>${esc(p.work)}</dd><dt>Set</dt><dd>${esc(p.pieces)}</dd><dt>Colour</dt><dd>${esc(p.color)}</dd><dt>Occasion</dt><dd>${esc(p.occasion.join(', '))}</dd></dl></div></details>
        <details><summary>Size &amp; fit</summary><div class="acc-c"><p>${esc(p.fit)} ${esc(fitNote)}</p><p>Seam allowance: ${Z.chart.seamAllowance}" at the side seams, so it can be let out by one size.</p><button class="textlink" data-chart>Open the size chart</button></div></details>
        <details><summary>Care</summary><div class="acc-c"><p>${esc(p.care)}</p></div></details>
        <details><summary>Shipping &amp; exchange</summary><div class="acc-c"><p>Delivered in ${p.deliveryDays[0]}–${p.deliveryDays[1]} days. Free delivery on orders over ${fmt(S.freeShipAt)} (otherwise ${fmt(S.shippingFee)}). Cash on delivery on every order with no extra fee.</p><p><b style="color:var(--cham)">${S.returnDays}-day easy exchange:</b> if the size is not right, we will swap it. Tags intact, unworn. ${bridal ? 'Altered bridal pieces are exchanged only for fit corrections, which are free.' : ''}</p></div></details>
        <details><summary>Alterations</summary><div class="acc-c"><p>Free basic alterations at our boutique (${esc(B.address)}): sleeve length, kurta length and side seams. ${bridal ? 'Bridal pieces include a fitting session and final alterations.' : 'Custom length on request: tell us on WhatsApp after ordering.'}</p></div></details>
      </div>
    </div>`;

  // ---------- gallery ----------
  const track = $('#galTrack'), slides = $$('.gal-slide', track);
  let cur = 0;
  const setCur = i => { cur = i; $('#galCount').textContent = `${i + 1} / ${gal.length}`; $$('[data-go]').forEach(b => b.setAttribute('aria-current', +b.dataset.go === i)); };
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); if (i !== cur) setCur(i); }, { passive: true });
  $$('[data-go]').forEach(b => b.onclick = () => track.scrollTo({ left: track.clientWidth * +b.dataset.go, behavior: 'smooth' }));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const i = Math.max(0, Math.min(gal.length - 1, cur + (e.key === 'ArrowRight' ? 1 : -1))); track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' }); } });
  // desktop hover lens
  const main = $('#galMain'), lens = $('#lens');
  if (matchMedia('(hover: hover) and (min-width: 1000px)').matches) {
    main.addEventListener('mousemove', e => {
      const r = track.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return main.classList.remove('zoom');
      lens.style.backgroundImage = `url("${IMG(gal[cur].src)}")`;
      lens.style.backgroundPosition = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
      main.classList.add('zoom');
    });
    main.addEventListener('mouseleave', () => main.classList.remove('zoom'));
  }
  // lightbox (tap to open, tap image to 2x, pinch on touch)
  const lb = $('#lightbox');
  function openLb(i) {
    lb.innerHTML = `<button class="ico lb-close" aria-label="Close zoom">${I.close}</button><div class="lb-track">${gal.map(g => `<div class="lb-slide"><img src="${IMG(g.src)}" alt="${esc(p.name)}"></div>`).join('')}</div><p class="lb-hint">Tap to zoom · swipe to browse</p>`;
    lb.classList.add('on'); document.body.style.overflow = 'hidden';
    const t = lb.querySelector('.lb-track'); requestAnimationFrame(() => { t.scrollLeft = t.clientWidth * i; });
    lb.querySelector('.lb-close').onclick = closeLb; lb.querySelector('.lb-close').focus();
    t.addEventListener('click', e => { const sl = e.target.closest('.lb-slide'); if (!sl || e.target.tagName !== 'IMG') return; const r = e.target.getBoundingClientRect(); const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; sl.classList.toggle('z'); if (sl.classList.contains('z')) { sl.scrollLeft = fx * sl.scrollWidth - sl.clientWidth / 2; sl.scrollTop = fy * sl.scrollHeight - sl.clientHeight / 2; } });
  }
  function closeLb() { lb.classList.remove('on'); lb.innerHTML = ''; document.body.style.overflow = ''; track.focus(); }
  lb.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
  track.addEventListener('click', e => { const s = e.target.closest('.gal-slide'); if (s) openLb(+s.dataset.i); });

  // ---------- sizes ----------
  const sizeMsg = $('#sizeMsg'), notify = $('#notify');
  function renderSize() {
    $$('#sizes [data-size]').forEach(b => b.setAttribute('aria-checked', b.dataset.size === sel));
    if (sel) {
      const n = p.stock[sel];
      sizeMsg.innerHTML = n <= 3 ? `<span class="low">Only ${n} left in ${sel}.</span>` : `<span class="ok">${sel} is in stock.</span>`;
      $('#sizeLbl').innerHTML = `Size: <b>${sel}</b>`;
    } else { sizeMsg.textContent = my && sizes.includes(my) && !inStock(my) ? `Your size ${my} is sold out in this piece. Tap it to be notified.` : 'Select your size.'; $('#sizeLbl').textContent = 'Size'; }
    $('#sbPrice').textContent = fmt(p.price);
    $('#sbSize').textContent = sel ? `Size ${sel} · ${p.name}` : p.name;
    $('#sbAdd').textContent = sel ? 'Add to bag' : 'Select size';
    $('#waAsk').href = waLink(waMsg());
  }
  $('#sizes').addEventListener('click', e => {
    const b = e.target.closest('[data-size]'); if (!b) return;
    const s = b.dataset.size;
    if (!inStock(s)) {
      notify.classList.add('on');
      notify.innerHTML = `<p style="margin:0 0 10px;font-size:13px"><b>${s}</b> is sold out. We restock popular sizes often. Want a WhatsApp message when it is back?</p><a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${waLink(`Hi GoodThreads! Please notify me when *${p.name}* is back in size ${s}.`)}">${I.wa} Notify me on WhatsApp</a>`;
      return;
    }
    notify.classList.remove('on'); sel = s; renderSize();
  });

  function add() {
    if (!sel) {
      sizeMsg.innerHTML = '<span class="err">Please choose a size first.</span>';
      $('#sizeBlk').scrollIntoView({ behavior: 'smooth', block: 'center' });
      const sz = $('#sizes'); sz.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 });
      return;
    }
    C.add(p.id, { size: sel });
    openDrawer();
  }
  $('#addBtn').onclick = add; $('#sbAdd').onclick = add;

  // sticky bar when the main CTA is off-screen
  const sb = $('#stickyBuy');
  new IntersectionObserver(([en]) => sb.classList.toggle('on', !en.isIntersecting), { threshold: 0 }).observe($('#addBtn'));

  // pincode
  function checkPin(v, quiet) {
    const r = GTDelivery.estimate(v, p);
    $('#delOut').innerHTML = r.ok ? `${I.truck.replace('<svg', '<svg style="width:16px;height:16px;vertical-align:-3px;color:var(--gold);margin-right:6px"')}Delivered to ${esc(r.city)} by <b>${GTDelivery.fmtDate(r.from)} – ${GTDelivery.fmtDate(r.to)}</b>. COD available · free exchange.` : (quiet ? '' : `<span class="err">${r.text}</span>`);
    if (r.ok) pin.set(v);
  }
  $('#pinForm').onsubmit = e => { e.preventDefault(); checkPin($('#pinIn').value); };
  if (pin.get()) checkPin(pin.get(), true);

  // ---------- size chart ----------
  function chart() {
    let tab = 'body';
    const hl = sel || Z.mySize();
    const cv = v => unit === 'cm' ? Math.round(v * 2.54) : v;
    const len = { anarkali: Z.chart.typicalLengths.anarkali, aline: Z.chart.typicalLengths.kurti, straight: Z.chart.typicalLengths.kurta, fitted: Z.chart.typicalLengths.kurta }[sil];
    const rows = Z.chart.sizes.filter(r => sizes.includes(r.size));
    const body = () => {
      if (tab === 'measure') return `<div class="measure">
        <svg viewBox="0 0 140 220" aria-hidden="true" fill="none" stroke="#C6A15B" stroke-width="1"><circle cx="60" cy="22" r="13" stroke="#F1E4CC" opacity=".6"/><path d="M60 35v8M34 50c8-6 44-6 52 0l6 54M34 50l-6 54M40 50c-2 30 0 50-6 70l-6 90M80 50c2 30 0 50 6 70l6 90" stroke="#F1E4CC" opacity=".45"/><path d="M36 62h48" /><path d="M40 92h40" stroke-dasharray="3 3"/><path d="M34 120h52"/><path d="M38 48h44" stroke-dasharray="2 2"/><text x="90" y="64" fill="#E2C38A" font-size="8">Bust</text><text x="84" y="94" fill="#E2C38A" font-size="8">Waist</text><text x="90" y="122" fill="#E2C38A" font-size="8">Hip</text><text x="84" y="44" fill="#E2C38A" font-size="8">Shoulder</text></svg>
        <dl><div><dt>Bust</dt><dd>Around the fullest part of the bust, tape level under the arms.</dd></div>
        <div><dt>Waist</dt><dd>Around your natural waist, just above the navel. Keep a finger under the tape.</dd></div>
        <div><dt>Hip</dt><dd>Around the fullest part of the hips, feet together.</dd></div>
        <div><dt>Shoulder</dt><dd>From one shoulder seam to the other, across the back.</dd></div>
        <div><dt>No tape?</dt><dd>Lay a kurta that fits you well flat, measure across the chest and double it. Or WhatsApp us a photo and we will help.</dd></div></dl></div>`;
      const g = tab === 'garment';
      const head = g ? ['Size', 'Bust', 'Waist', 'Hip', 'Shoulder', 'Length'] : ['Size', 'Bust', 'Waist', 'Hip', 'Shoulder'];
      return `<div class="tbl-wrap"><table class="tbl"><caption class="sr-only">${g ? 'Garment' : 'Body'} measurements in ${unit === 'in' ? 'inches' : 'centimetres'}</caption><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>
        ${rows.map(r => { const m = g ? Z.garment(r, sil) : r; return `<tr class="${r.size === hl ? 'hl' : ''}"><td>${r.size}${r.size === hl ? ' ✓' : ''}</td><td>${cv(m.bust)}</td><td>${cv(m.waist)}</td><td>${cv(m.hip)}</td><td>${cv(m.shoulder)}</td>${g ? `<td>${cv(len)}</td>` : ''}</tr>`; }).join('')}</tbody></table></div>
        <p class="note" style="margin-top:12px">${g ? `Garment = your body measurement plus ease for this ${sil === 'aline' ? 'A-line' : sil} cut. Pant length ${cv(Z.chart.typicalLengths.pantLength)}${unit}, dupatta ${Z.chart.typicalLengths.dupatta} in.` : esc(fitNote)} Side seams have ${Z.chart.seamAllowance}" extra for alterations.</p>`;
    };
    sheet('Size chart', `<div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="body">Body</button><button role="tab" aria-selected="false" data-tab="garment">Garment</button><button role="tab" aria-selected="false" data-tab="measure">How to measure</button></div>
      <div class="sc-tools"><span class="note">${hl ? `Highlighted: ${hl === sel ? 'your selected size' : 'your saved size'}` : 'Values for ' + esc(p.name)}</span><div class="seg" role="group" aria-label="Units"><button data-u="in" aria-pressed="${unit === 'in'}">in</button><button data-u="cm" aria-pressed="${unit === 'cm'}">cm</button></div></div>
      <div id="scBody">${body()}</div>
      <button class="btn btn-line btn-block" style="margin-top:18px" id="scFms">${I.spark} Not sure? Find my size</button>`, s => {
      const re = () => { s.querySelector('#scBody').innerHTML = body(); };
      s.addEventListener('click', e => {
        const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; $$('[data-tab]', s).forEach(x => x.setAttribute('aria-selected', x === t)); re(); }
        const u = e.target.closest('[data-u]'); if (u) { unit = u.dataset.u; localStorage.setItem(NS + 'unit', unit); $$('[data-u]', s).forEach(x => x.setAttribute('aria-pressed', x === u)); re(); }
      });
      s.querySelector('#scFms').onclick = fms;
    });
  }
  $('#openChart').onclick = chart;
  document.addEventListener('click', e => { if (e.target.closest('[data-chart]')) chart(); });

  // ---------- find my size ----------
  function fms() {
    const st = { mode: 'meas', fitPref: 'regular', bust: 36, waist: 30, hip: 39, usual: 'M', brand: 'Biba' };
    const disp = v => unit === 'cm' ? Math.round(v * 2.54) + ' cm' : v + '"';
    const stepper = (k, label) => `<div class="stepper"><span>${label}</span><div class="qty"><button data-st="${k}" data-d="-1" aria-label="Decrease ${label}">−</button><output id="o-${k}">${disp(st[k])}</output><button data-st="${k}" data-d="1" aria-label="Increase ${label}">+</button></div></div>`;
    sheet('Find my size', `
      <p class="note" style="margin-bottom:16px">Three quick questions. We will remember your size across the store.</p>
      <div class="book-step"><span class="lbl">1 · How do you know your size?</span><div class="seg" role="group"><button data-mode="meas" aria-pressed="true">My measurements</button><button data-mode="usual" aria-pressed="false">My usual size</button></div></div>
      <div class="book-step" id="fmsMeas"><span class="lbl" style="display:flex;justify-content:space-between;align-items:center">2 · Your body measurements <span class="seg"><button data-u2="in" aria-pressed="${unit === 'in'}">in</button><button data-u2="cm" aria-pressed="${unit === 'cm'}">cm</button></span></span>
        <div class="steppers">${stepper('bust', 'Bust')}${stepper('waist', 'Waist')}${stepper('hip', 'Hip')}</div></div>
      <div class="book-step" id="fmsUsual" hidden><span class="lbl">2 · Your usual size elsewhere</span>
        <div class="sizes" style="margin-bottom:12px">${G.ORDER.map(s => `<button class="chip size-chip" data-us="${s}" aria-pressed="${s === 'M'}">${s}</button>`).join('')}</div>
        <label class="sr-only" for="brandSel">Brand</label><select class="select" id="brandSel">${Object.keys(Z.chart.usualSizeMap).map(b => `<option>${b}</option>`).join('')}</select></div>
      <div class="book-step"><span class="lbl">3 · How do you like it to fit?</span><div class="seg" role="group"><button data-fp="snug" aria-pressed="false">Snug</button><button data-fp="regular" aria-pressed="true">Regular</button><button data-fp="relaxed" aria-pressed="false">Relaxed</button></div></div>
      <button class="btn btn-gold btn-block" id="fmsGo">Find my size</button>
      <div id="fmsOut" aria-live="polite"></div>`, s => {
      s.addEventListener('click', e => {
        const t = e.target;
        const m = t.closest('[data-mode]'); if (m) { st.mode = m.dataset.mode; $$('[data-mode]', s).forEach(x => x.setAttribute('aria-pressed', x === m)); s.querySelector('#fmsMeas').hidden = st.mode !== 'meas'; s.querySelector('#fmsUsual').hidden = st.mode !== 'usual'; }
        const fp = t.closest('[data-fp]'); if (fp) { st.fitPref = fp.dataset.fp; $$('[data-fp]', s).forEach(x => x.setAttribute('aria-pressed', x === fp)); }
        const us = t.closest('[data-us]'); if (us) { st.usual = us.dataset.us; $$('[data-us]', s).forEach(x => x.setAttribute('aria-pressed', x === us)); }
        const u2 = t.closest('[data-u2]'); if (u2) { unit = u2.dataset.u2; localStorage.setItem(NS + 'unit', unit); $$('[data-u2]', s).forEach(x => x.setAttribute('aria-pressed', x === u2)); ['bust', 'waist', 'hip'].forEach(k => s.querySelector('#o-' + k).textContent = disp(st[k])); }
        const sp = t.closest('[data-st]'); if (sp) { const k = sp.dataset.st; st[k] = Math.max(24, Math.min(60, st[k] + (+sp.dataset.d) * (unit === 'cm' ? 0.5 : 1))); s.querySelector('#o-' + k).textContent = disp(st[k]); }
        if (t.closest('#fmsGo')) {
          const args = st.mode === 'meas' ? { bust: st.bust, waist: st.waist, hip: st.hip } : { usualSize: st.usual, usualBrand: s.querySelector('#brandSel').value };
          const r = Z.find(Object.assign(args, { fitPref: st.fitPref, silhouette: sil, reviewBias: fit.bias }));
          const out = s.querySelector('#fmsOut');
          if (!r || !r.size) { out.innerHTML = `<div class="fms-result"><p>${esc(r ? r.note : 'Please enter your measurements.')}</p><a class="btn btn-wa btn-block" target="_blank" rel="noopener" href="${waLink(`Hi GoodThreads! I need help with sizing for *${p.name}*.`)}">${I.wa} WhatsApp us</a></div>`; return; }
          const avail = sizes.includes(r.size) && inStock(r.size);
          out.innerHTML = `<div class="fms-result"><span class="kicker">Your size</span><span class="big">${r.size}</span><p class="note">${esc(r.note)}${avail ? '' : ` ${r.size} is ${sizes.includes(r.size) ? 'sold out' : 'not made'} in this piece; we will still remember it for the rest of the store.`}</p>
            <button class="btn btn-gold btn-block" id="fmsUse">${avail ? `Select ${r.size} &amp; remember it` : `Remember ${r.size}`}</button></div>`;
          out.querySelector('#fmsUse').onclick = () => {
            Z.setMySize(r.size);
            $$('#sizes .mine').forEach(x => x.remove());
            const chip = $(`#sizes [data-size="${r.size}"]`); if (chip) chip.insertAdjacentHTML('beforeend', '<span class="mine">You</span>');
            if (avail) sel = r.size;
            renderSize(); closeAll(); toast(`Saved: your size is ${r.size}. We will remember it.`);
          };
        }
      });
    });
  }
  $('#openFms').onclick = fms;

  // ---------- reviews ----------
  const hist = [5, 4, 3, 2, 1].map(n => p.reviews.filter(r => r.rating === n).length);
  $('#revs').innerHTML = `<div class="rev-sum"><p class="kicker">Reviews</p><h2 id="revH" class="sr-only">Reviews</h2><span class="rev-big">${p.rating}<small> / 5</small></span><span class="stars" aria-label="${p.rating} out of 5">${stars(p.rating)}</span><span class="note">${p.reviewCount} reviews · ${bridal ? 'altered to fit' : esc(fit.text)}</span>
      ${bridal ? '' : `<div class="fit-scale"><div class="bar"><i style="left:${50 + Math.max(-1, Math.min(1, fit.bias)) * 40}%"></i></div><div class="lab"><span>Small</span><span>True</span><span>Large</span></div></div>`}
      <a class="btn btn-line" style="margin-top:16px" target="_blank" rel="noopener" href="${waLink(`Hi GoodThreads! A question about *${p.name}*: `)}">Ask a question</a></div>
    <div class="rev-list">${p.reviews.map(r => `<article class="rev"><div class="rev-hd"><b>${esc(r.name)} <span class="note" style="font-weight:400">· Verified buyer</span></b><span class="stars" aria-label="${r.rating} out of 5">${stars(r.rating)}</span></div><p>${esc(r.text)}</p><div class="rev-fit"><span>Size bought: ${esc(r.size)}</span><span>Fit: ${esc(r.fit)}</span></div></article>`).join('')}
      <p class="note" style="padding-top:14px;border-top:1px solid var(--line-2)">Showing ${p.reviews.length} of ${p.reviewCount}. Sample reviews for this design concept.</p></div>`;

  // ---------- complete the look ----------
  const sim = P.filter(x => x.id !== p.id && x.occasion.some(o => p.occasion.includes(o)))
    .sort((a, b) => (a.category === p.category) - (b.category === p.category) || b.rating - a.rating).slice(0, 4);
  $('#ctl').innerHTML = sim.map(x => card(x, { reveal: true })).join('');

  renderSize(); reveal();
})();
