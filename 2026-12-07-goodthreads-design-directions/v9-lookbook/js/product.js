/* PDP: horizontal gallery + zoom, sizes, size chart, find my size, delivery, pieces of the look, reviews. */
(function () {
  const { $, $$, esc, IMG, I, card, priceHTML, pct, sortSizes, toast, modal, closeAll, store, waLink, POLICY, reduced } = LB;
  const D = GT_DATA, C = GTCart, Z = GTSize, DL = GTDelivery;
  const id = new URLSearchParams(location.search).get('id');
  const p = C.byId(id) || D.products[0];
  document.title = `${p.name} · GoodThreads by Bansal's`;
  const look = LOOK_OF(p.id), sil = Z.silhouette(p), fit = Z.fitSummary(p);
  const sizes = sortSizes(p.sizes), mine = Z.mySize();
  let sel = sizes.includes(mine) && p.stock[mine] > 0 ? mine : null;
  const bridal = p.category === 'Bridal';
  store.set('recent', [p.id, ...store.get('recent', []).filter(x => x !== p.id)].slice(0, 8));

  /* gallery slides: photos + a fabric close-up crop */
  const slides = p.images.map((s, i) => ({ src: s, alt: `${p.name}, view ${i + 1}` }));
  if (!bridal) slides.splice(Math.min(2, slides.length), 0, { src: p.images[0], alt: `Fabric and ${p.work} close-up`, crop: '50% 32%', lbl: 'Fabric close-up' });

  const reel = (D.videos || []).find(v => v.productId === p.id);
  if (reel) slides.splice(Math.min(2, slides.length), 0, { video: reel });

  const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
  const pieceNames = String(p.pieces).split(/,|&| with /).map(s => s.replace(/\(.*?\)/, '').trim()).filter(Boolean);
  const kindOf = n => /kurt/i.test(n) ? 'kurta' : /bottom/i.test(n) ? 'bottom' : /dupatta/i.test(n) ? 'dupatta' : /blouse/i.test(n) ? 'blouse' : /lehenga/i.test(n) ? 'lehenga' : 'piece';
  const origin = { kurta: '50% 34%', bottom: '48% 88%', dupatta: '72% 48%', blouse: '58% 30%', lehenga: '55% 78%', piece: '50% 50%' };
  if (look) look.spots.forEach(([k, x, y]) => { if (!origin['_' + k]) { origin[k] = `${x}% ${y}%`; origin['_' + k] = 1; } });

  $('#pdp').innerHTML = `
  <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${encodeURIComponent(p.category)}">${esc(p.category)}</a> / <span aria-current="page">${esc(p.name)}</span></nav>
  <div class="pdp">
    <div>
      <div class="gal">
        <div class="gal-track" id="gal" aria-label="Product photos">${slides.map((s, i) => s.video ? `<div class="vtile" data-vtile role="group" aria-label="Video: ${esc(s.video.title)}"><video muted playsinline loop preload="none" poster="${IMG(s.video.poster)}" data-src="${IMG(s.video.src)}"></video><button class="vplay" aria-label="Play video: ${esc(s.video.title)}">${I.play || '&#9654;'}</button><span class="lbl">Watch it move</span></div>` : `<button class="${s.crop ? 'crop' : ''}" style="${s.crop ? `--o:${s.crop}` : ''}" data-z="${slides.slice(0, i).filter(x => !x.video).length}" aria-label="Zoom photo ${i + 1} of ${slides.length}"><img src="${IMG(s.src)}" alt="${esc(s.alt)}" width="1080" height="1350" ${i > 1 ? 'loading="lazy"' : ''}>${s.lbl ? `<span class="lbl">${s.lbl}</span>` : ''}</button>`).join('')}</div>
        <button class="ibtn heart" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button>
        <div class="gal-ui"><div class="bar" aria-hidden="true"><i id="galBar"></i></div><span class="lb-count" id="galN">1 / ${slides.length}</span>
          <div class="gal-arrows"><button id="gPrev" aria-label="Previous photo">${I.left}</button><button id="gNext" aria-label="Next photo">${I.right}</button></div></div>
      </div>
      <p class="model">${esc(p.fit)} ${bridal ? '' : 'Colour shot in daylight; screens can vary slightly.'}</p>
    </div>

    <div class="info">
      <span class="eyebrow">${look ? `Look ${String(look.n).padStart(2, '0')} · ` : ''}${esc(p.category)}</span>
      <h1>${esc(p.name)}</h1>
      <div class="rate"><span class="stars" aria-hidden="true">${stars(p.rating)}</span><a href="#reviews">${p.rating} · ${p.reviewCount} reviews</a><span>·</span><span>${fit.text}</span></div>
      <div class="pr">${priceHTML(p)}</div>
      <div class="tax">Inclusive of all taxes</div>
      ${p.mrp > p.price ? `<div class="save">You save ${C.fmt(p.mrp - p.price)}</div>` : ''}

      <div class="blk" style="margin-top:14px" id="fit">
        <div class="blk-h"><b>Size</b><span class="links"><button class="link" id="chartBtn">Size chart</button><button class="link" id="findBtn">Find my size</button></span></div>
        <div class="sz" id="sz" role="group" aria-label="Choose size">${sizes.map(s => `<button data-s="${s}" class="${p.stock[s] > 0 ? '' : 'out'}" aria-pressed="false">${s}<span class="sr">${p.stock[s] > 0 ? '' : ', sold out'}</span></button>`).join('')}</div>
        <div class="szmsg" id="szMsg" aria-live="polite"></div>
        <div id="notify"></div>
        <div class="atc"><button class="btn" id="atc">Add to bag</button><button class="ibtn heart" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button></div>
        <a class="btn wa block" style="margin-top:10px" target="_blank" rel="noopener" id="waAsk">${I.wa.replace('<svg', '<svg width="18" height="18"')} Ask about this piece</a>
      </div>

      ${bridal ? `<div class="bridal-cta"><h3>Book a fitting</h3><p>Bridal pieces are altered to your measurements. Visit the boutique with your family, or let us fit you over video.</p><div class="row">
        <a class="btn light" target="_blank" rel="noopener" href="${waLink(`Hi! I'd like to book a boutique fitting for ${p.name}. My wedding date is: `)}">Boutique fitting</a>
        <a class="btn ghost" style="color:var(--bone);border-color:#55534d" target="_blank" rel="noopener" href="${waLink(`Hi! I'd like a video consultation for ${p.name}. My wedding date is: `)}">Video consultation</a></div></div>` : ''}

      <div class="blk">
        <div class="blk-h"><b>Delivery</b></div>
        <form class="pin" id="pinF"><label class="sr" for="pin">Pincode</label><input id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" autocomplete="postal-code"><button class="btn ghost">Check</button></form>
        <div class="pinres" id="pinRes" aria-live="polite">Ships in ${p.deliveryDays[0]}–${p.deliveryDays[1]} days. Telangana is fastest.</div>
      </div>

      <div class="trow">
        <div>${I.swap}<span>7-day easy exchange</span></div><div>${I.cash}<span>COD available</span></div>
        <div>${I.lock}<span>Secure UPI &amp; cards</span></div><div>${I.truck}<span>Ships pan-India</span></div>
      </div>
      <div class="alt" style="margin-top:12px">${I.needle}<span><b>Free alterations at our Hanamkonda boutique.</b><br>Sleeve, length and side seams (1.5" extra on each side). ${bridal ? 'A fitting session is included.' : 'Or ask your own tailor; the extra seam is there for it.'}</span></div>

      <div class="acc" style="margin-top:18px">
        <details open><summary>Details</summary><div class="ab"><p style="margin-top:0">${esc(p.desc)}</p><dl><dt>Set</dt><dd>${esc(p.pieces)}</dd><dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Work</dt><dd>${esc(p.work)}</dd><dt>Colour</dt><dd>${esc(p.color)}</dd><dt>Occasion</dt><dd>${p.occasion.map(o => `<a href="shop.html?occ=${encodeURIComponent(o)}">${esc(o)}</a>`).join(', ')}</dd></dl></div></details>
        <details><summary>Size &amp; fit</summary><div class="ab">${esc(p.fit)} ${{ anarkali: 'Anarkali cut: fitted at the bust, full flare from the waist. Choose by bust.', aline: 'A-line: relaxed at the hip. Choose by bust and waist.', straight: 'Straight cut with about 2.5" ease at the bust. Choose your usual size.', fitted: 'Close fit. Size up if you are between sizes.' }[sil]} Pant has an elasticated waist.</div></details>
        <details><summary>Care</summary><div class="ab">${esc(p.care)}</div></details>
        <details><summary>Shipping &amp; exchange</summary><div class="ab">Free delivery over ${C.fmt(D.settings.freeShipAt)} (otherwise ${C.fmt(D.settings.shippingFee)}). Cash on delivery available. ${POLICY}</div></details>
      </div>
    </div>
  </div>`;

  /* ---------- below the fold ---------- */
  const others = D.products.filter(x => x.id !== p.id && x.category !== 'Bridal' === !bridal);
  const pair = look && C.byId(look.pair);
  const similar = [pair, ...others.filter(x => x.category === p.category), ...others.filter(x => x.occasion.some(o => p.occasion.includes(o)))].filter(Boolean).filter((x, i, a) => a.indexOf(x) === i && x.id !== p.id).slice(0, 4);
  const qa = bridal ? [['Can the blouse be stitched to my measurements?', 'Yes. Choose the unstitched option and we stitch it after your fitting.'], ['How early should I order?', 'Six to eight weeks before the wedding gives time for one fitting and alterations.']]
    : [['Is the dupatta included?', p.pieces.includes('dupatta') ? 'Yes, the dupatta is part of the set.' : 'This piece is sold without a dupatta.'], ['Is the kurta lined?', 'Yes, lined where it matters, so it is not see-through in daylight.']];
  $('#pdpMore').innerHTML = `
  <section class="sec" aria-labelledby="pcH" style="padding-bottom:20px">
    <div class="sec-h"><div><span class="eyebrow">Shop the look</span><h2 id="pcH">${pieceNames.length > 1 ? `This look in ${pieceNames.length} pieces` : 'The piece'}</h2></div></div>
    <div class="pieces">${pieceNames.map((n, i) => { const k = kindOf(n), [t, d] = PIECE_COPY(k, p); return `<div class="piece"><div class="pimg"><img src="${IMG(p.images[0])}" alt="" loading="lazy" style="--o:${origin[k]}"></div><div class="t"><span class="n">${String(i + 1).padStart(2, '0')}</span><b>${k === 'piece' ? esc(n.charAt(0).toUpperCase() + n.slice(1)) : esc(t.replace('The ', '').replace(/^./, c => c.toUpperCase()))}</b><small>${k === 'piece' ? esc(p.fabric) : esc(d)}</small></div></div>`; }).join('')}</div>
    <p class="note" style="margin-top:10px">All ${pieceNames.length > 1 ? pieceNames.length + ' pieces come together as one set' : 'in one'} at ${C.fmt(p.price)}.</p>
    ${look ? `<a class="seen" href="index.html#look-${look.n}"><b>${String(look.n).padStart(2, '0')}</b><span>Seen in the lookbook<br><strong class="disp" style="font-size:22px;font-weight:400">${esc(look.title)}</strong> →</span></a>` : ''}
  </section>
  <section class="sec" id="reviews" aria-labelledby="rvH" style="padding-top:30px">
    <div class="sec-h"><div><span class="eyebrow">Sample reviews</span><h2 id="rvH">What she said</h2></div></div>
    <div class="rsum"><div class="big">${p.rating}</div><div><div class="stars" aria-label="${p.rating} out of 5">${stars(p.rating)}</div><div class="note">${p.reviewCount} reviews · ${fit.text}</div>
      <div class="fitbar" aria-hidden="true"><i style="left:${50 + Math.max(-1, Math.min(1, fit.bias)) * 40}%"></i></div><div class="fitlbl"><span>Runs small</span><span>True to size</span><span>Runs large</span></div></div></div>
    <div class="revs">${p.reviews.map(r => `<article class="rev"><div class="top"><b>${esc(r.name)}</b><span class="stars" aria-label="${r.rating} stars">${stars(r.rating)}</span></div><p>${esc(r.text)}</p><div class="fit">Bought ${esc(r.size)} · Fit: ${esc(r.fit)} · Verified buyer</div></article>`).join('')}</div>
    <div class="qa" style="margin-top:22px"><h3 class="eyebrow" style="margin:0 0 6px">Questions</h3>${qa.map(([q, a]) => `<div><b>${esc(q)}</b>${esc(a)}<br><small>Answered by the GoodThreads team</small></div>`).join('')}</div>
  </section>
  <section class="sec" aria-labelledby="ctH" style="padding-top:20px">
    <div class="sec-h"><div><span class="eyebrow">${pair ? 'Styled alongside in the lookbook' : 'You may also like'}</span><h2 id="ctH">Complete the look</h2></div></div>
    <div class="grid4">${similar.map(x => card(x)).join('')}</div>
  </section>`;

  $('#sbar').innerHTML = `<img src="${IMG(p.thumb || p.images[0])}" alt=""><div class="t"><b>${esc(p.name)}</b><span id="sbSz">${C.fmt(p.price)}</span></div><button class="btn" id="sbAtc">Add to bag</button>`;

  /* ---------- gallery ---------- */
  const gal = $('#gal'), gb = [...gal.children];
  const galUpd = () => { const w = gb[0].offsetWidth + 6, i = Math.min(gb.length - 1, Math.round(gal.scrollLeft / w)); $('#galN').textContent = `${i + 1} / ${gb.length}`; const bar = $('#galBar'); bar.style.setProperty('--w', 100 / gb.length + '%'); bar.style.setProperty('--x', i * 100 + '%'); };
  gal.addEventListener('scroll', () => requestAnimationFrame(galUpd), { passive: true }); galUpd();
  const step = d => gal.scrollBy({ left: d * (gb[0].offsetWidth + 6), behavior: reduced ? 'auto' : 'smooth' });
  $('#gPrev').onclick = () => step(-1); $('#gNext').onclick = () => step(1);
  gal.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
  gb.forEach(b => { if (b.dataset.z != null) b.onclick = () => zoom(+b.dataset.z); });

  /* her reel in the gallery: plays only while its tile is mostly on screen */
  const vt = $('[data-vtile]', gal);
  if (vt) {
    const v = $('video', vt), pb = $('.vplay', vt); let off = false;
    const start = () => { if (!v.src) v.src = v.dataset.src; v.play().then(() => { pb.hidden = true; }).catch(() => {}); };
    pb.hidden = !reduced;
    new IntersectionObserver(es => { if (es[0].isIntersecting) { if (!reduced && !off) start(); } else { v.pause(); if (!reduced) pb.hidden = true; off = false; } }, { root: gal, threshold: .6 }).observe(vt);
    pb.onclick = () => { off = false; start(); };
    v.onclick = () => { if (v.paused) start(); else { off = true; v.pause(); pb.hidden = false; } };
  }

  function zoom(i) {
    const z = document.createElement('div');
    z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'Zoomed photo'); z.setAttribute('aria-modal', 'true');
    z.style.cssText = 'position:fixed;inset:0;z-index:150;background:#111;display:flex;flex-direction:column';
    z.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;color:#f4f1ea;padding:6px 8px 6px 18px"><span class="lb-count" id="zN"></span><button class="ibtn" style="color:#f4f1ea" aria-label="Close zoom">${I.x}</button></div>
      <div id="zT" style="flex:1;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none">${slides.filter(s => !s.video).map(s => `<div style="flex:0 0 100%;scroll-snap-align:start;overflow:hidden;display:grid;place-items:center;touch-action:pan-x pan-y pinch-zoom"><img src="${IMG(s.src)}" alt="${esc(s.alt)}" style="max-height:100%;max-width:100%;object-fit:contain;transition:transform .3s;cursor:zoom-in;${s.crop ? `transform:scale(2.6);transform-origin:${s.crop}` : ''}"></div>`).join('')}</div>
      <p style="color:#a9a69d;text-align:center;font-size:12px;margin:8px 0 14px">Tap to zoom · swipe for more</p>`;
    document.body.appendChild(z); document.body.style.overflow = 'hidden';
    const zt = $('#zT', z), cl = $('button', z), N = () => { $('#zN', z).textContent = `${Math.round(zt.scrollLeft / zt.clientWidth) + 1} / ${slides.filter(s => !s.video).length}`; };
    zt.scrollLeft = i * zt.clientWidth; N(); zt.addEventListener('scroll', N, { passive: true });
    $$('img', z).forEach(im => {
      let on = false;
      im.onclick = e => { on = !on; const r = im.getBoundingClientRect(); im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; im.style.transform = on ? 'scale(2.4)' : ''; im.style.cursor = on ? 'zoom-out' : 'zoom-in'; };
      im.onmousemove = e => { if (!on) return; const r = im.parentElement.getBoundingClientRect(); im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
    });
    const close = () => { z.remove(); document.body.style.overflow = ''; removeEventListener('keydown', key); gb[i] && gb[i].focus({ preventScroll: true }); };
    const key = e => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') zt.scrollBy({ left: zt.clientWidth }); if (e.key === 'ArrowLeft') zt.scrollBy({ left: -zt.clientWidth }); };
    cl.onclick = close; addEventListener('keydown', key); cl.focus();
  }

  /* ---------- sizes ---------- */
  function sizeUpd() {
    $$('#sz button').forEach(b => {
      b.setAttribute('aria-pressed', b.dataset.s === sel);
      const m = b.querySelector('.mine'); m && m.remove();
      if (b.dataset.s === Z.mySize()) b.insertAdjacentHTML('afterbegin', '<span class="mine">YOURS</span>');
    });
    const st = sel ? p.stock[sel] : null, msg = $('#szMsg'), nf = $('#notify');
    msg.innerHTML = !sel ? (Z.mySize() && !sizes.includes(Z.mySize()) ? `Your saved size (${Z.mySize()}) is not made in this design.` : 'Select a size.') : st === 0 ? `${sel} is sold out.` : st <= 3 ? `<span class="low">Only ${st} left in ${sel}.</span>` : `${sel} is in stock and ready to ship.`;
    nf.innerHTML = st === 0 ? `<form class="notify" id="nfF"><label class="sr" for="nfP">Phone or WhatsApp number</label><input id="nfP" inputmode="tel" placeholder="WhatsApp number" required><button class="btn ghost">Notify me</button></form>` : '';
    if (st === 0) $('#nfF').onsubmit = e => { e.preventDefault(); const v = $('#nfP').value.trim(); if (!/^\+?\d[\d\s]{8,13}$/.test(v)) { toast('Please enter a valid number'); return; } store.set('notify', [...store.get('notify', []), { id: p.id, size: sel, v }]); nf.innerHTML = `<p class="szmsg">We'll WhatsApp you when ${sel} is back.</p>`; };
    const dis = sel && st === 0;
    $('#atc').disabled = dis; $('#atc').textContent = dis ? 'Sold out in ' + sel : sel ? `Add to bag · ${sel}` : 'Add to bag';
    $('#sbAtc').textContent = sel && !dis ? `Add · ${sel}` : 'Add to bag'; $('#sbAtc').disabled = dis;
    $('#sbSz').textContent = `${C.fmt(p.price)}${sel ? ' · Size ' + sel : ''}`;
    $('#waAsk').href = waLink(`Hi! I'm looking at ${p.name}${sel ? ` in size ${sel}` : ''} (${location.href.split('#')[0]}). My question: `);
  }
  $$('#sz button').forEach(b => b.onclick = () => { sel = b.dataset.s; sizeUpd(); });
  function add() {
    if (!sel) { toast('Choose your size first'); $('#fit').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); $('#sz').animate && $('#sz').animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'translateX(0)' }], { duration: 300 }); return; }
    if (!p.stock[sel]) return;
    C.add(p.id, { size: sel }); toast(`Added to bag · ${sel}`); setTimeout(() => LB.open('#mini'), 250);
  }
  $('#atc').onclick = add; $('#sbAtc').onclick = add;
  sizeUpd();

  /* sticky bar when the main button is off screen */
  const sbar = $('#sbar');
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < 0; sbar.classList.toggle('on', on); sbar.setAttribute('aria-hidden', !on); document.body.classList.toggle('has-bar', on); }).observe($('#atc'));

  /* ---------- delivery ---------- */
  const pinI = $('#pin');
  function pinCheck(v) { const r = DL.estimate(v, p); $('#pinRes').innerHTML = r.ok ? `<b>Delivered by ${DL.fmtDate(r.to)}</b> to ${esc(r.city)} (${v}).<br>COD available · Need it by a date? <a target="_blank" rel="noopener" href="${waLink(`Hi! I need ${p.name} delivered to ${v} by: `)}">WhatsApp us</a>` : r.text; if (r.ok) store.set('pin', v); }
  $('#pinF').onsubmit = e => { e.preventDefault(); pinCheck(pinI.value.trim()); };
  const savedPin = store.get('pin', ''); if (savedPin) { pinI.value = savedPin; pinCheck(savedPin); }

  /* ---------- size chart ---------- */
  let unit = store.get('unit', 'in');
  const lengths = Z.chart.typicalLengths, kurtaLen = sil === 'anarkali' ? lengths.anarkali : sil === 'aline' ? lengths.kurti : lengths.kurta;
  function chart(tab = 'body') {
    const cv = v => unit === 'in' ? v : Math.round(v * 2.54);
    const rows = Z.chart.sizes.filter(r => sizes.includes(r.size)), hl = sel || Z.mySize();
    const body = `<div class="tbl"><table><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr></thead><tbody>${rows.map(r => `<tr class="${r.size === hl ? 'hl' : ''}"><td>${r.size}</td><td>${unit === 'in' ? r.bust : r.cm.bust}</td><td>${unit === 'in' ? r.waist : r.cm.waist}</td><td>${unit === 'in' ? r.hip : r.cm.hip}</td><td>${unit === 'in' ? r.shoulder : r.cm.shoulder}</td></tr>`).join('')}</tbody></table></div><p class="note">Body measurements: measure yourself, not a garment. ${hl ? `Highlighted: ${hl}.` : ''}</p>`;
    const garm = `<div class="tbl"><table><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Kurta length</th><th>Pant length</th></tr></thead><tbody>${rows.map(r => { const g = Z.garment(r, sil); return `<tr class="${r.size === hl ? 'hl' : ''}"><td>${r.size}</td><td>${cv(g.bust)}</td><td>${cv(g.waist)}</td><td>${cv(g.hip)}</td><td>${cv(kurtaLen)}</td><td>${cv(lengths.pantLength)}</td></tr>`; }).join('')}</tbody></table></div><p class="note">Garment measurements (${sil} cut) include ease. Dupatta about ${lengths.dupatta}". Every kurta has ${Z.chart.seamAllowance}" extra seam at the sides for alterations.</p>`;
    const how = `<div class="howto"><svg viewBox="0 0 120 220" aria-hidden="true"><path d="M60 14a12 12 0 110 24 12 12 0 010-24zM40 46h40l8 50-8 4-4-30v40l10 100H66l-6-70-6 70H34l10-100V70l-4 30-8-4z" fill="#ECE7DC" stroke="#111" stroke-width="1"/><g stroke="#C0704D" stroke-width="2"><path d="M36 66h48"/><path d="M40 92h40"/><path d="M36 118h48"/></g><g font-size="8" fill="#111" font-family="Manrope"><text x="88" y="68">Bust</text><text x="84" y="94">Waist</text><text x="88" y="120">Hip</text></g></svg>
      <ol><li><b>Bust:</b> around the fullest part, tape level under the arms.</li><li><b>Waist:</b> at your natural waist, just above the navel.</li><li><b>Hip:</b> around the fullest part of the hips.</li><li><b>Shoulder:</b> seam to seam across the back.</li><li>No tape? Measure a kurta that fits you well, lying flat, and compare with the garment tab.</li></ol></div>`;
    modal('Size chart', `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div class="tabs" role="tablist">${[['body', 'Body'], ['garm', 'Garment'], ['how', 'How to measure']].map(([k, t]) => `<button role="tab" data-tab="${k}" aria-selected="${k === tab}">${t}</button>`).join('')}</div>
      <div class="unit" role="group" aria-label="Units"><button data-u="in" aria-pressed="${unit === 'in'}">in</button><button data-u="cm" aria-pressed="${unit === 'cm'}">cm</button></div></div>
      ${tab === 'body' ? body : tab === 'garm' ? garm : how}
      <p style="margin-top:14px"><button class="btn ghost block" id="toFind">Find my size in 3 taps</button></p>`, b => {
      $$('[data-tab]', b).forEach(x => x.onclick = () => chart(x.dataset.tab));
      $$('[data-u]', b).forEach(x => x.onclick = () => { unit = x.dataset.u; store.set('unit', unit); chart(tab); });
      $('#toFind', b).onclick = () => finder();
    });
  }
  $('#chartBtn').onclick = () => chart();

  /* ---------- find my size ---------- */
  const fs = { mode: 'meas', fitPref: 'regular', brand: 'Biba', usual: 'M' };
  function finder() {
    modal('Find my size', `
      <span class="step-l">1 · How would you like to find it?</span>
      <div class="opt" role="group"><button data-m="meas" aria-pressed="${fs.mode === 'meas'}">I know my measurements</button><button data-m="usual" aria-pressed="${fs.mode === 'usual'}">I know my usual size</button></div>
      <div id="fIn"></div>
      <span class="step-l">3 · How do you like your kurtas to fit?</span>
      <div class="opt three" role="group">${['snug', 'regular', 'relaxed'].map(f => `<button data-f="${f}" aria-pressed="${fs.fitPref === f}">${f[0].toUpperCase() + f.slice(1)}</button>`).join('')}</div>
      <button class="btn block" id="fGo" style="margin-top:8px">Show my size</button>
      <div id="fRes"></div>`, b => {
      const inputs = () => {
        $('#fIn', b).innerHTML = fs.mode === 'meas'
          ? `<span class="step-l">2 · Your measurements (${unit})</span><div class="fld">${['bust', 'waist', 'hip'].map(k => `<label>${k}<input type="number" inputmode="decimal" id="f_${k}" value="${fs[k] || ''}" placeholder="${unit === 'in' ? { bust: 36, waist: 30, hip: 39 }[k] : { bust: 91, waist: 76, hip: 99 }[k]}"></label>`).join('')}</div><p class="note">Units: <button class="link" id="fU">switch to ${unit === 'in' ? 'cm' : 'inches'}</button></p>`
          : `<span class="step-l">2 · Your usual size</span><div class="fld2"><label>Brand<select id="f_brand">${Object.keys(Z.chart.usualSizeMap).map(x => `<option ${x === fs.brand ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label>Size<select id="f_usual">${LB.ORDER.map(x => `<option ${x === fs.usual ? 'selected' : ''}>${x}</option>`).join('')}</select></label></div>`;
        const u = $('#fU', b); if (u) u.onclick = () => { unit = unit === 'in' ? 'cm' : 'in'; store.set('unit', unit); inputs(); };
      };
      inputs();
      $$('[data-m]', b).forEach(x => x.onclick = () => { fs.mode = x.dataset.m; $$('[data-m]', b).forEach(y => y.setAttribute('aria-pressed', y === x)); inputs(); });
      $$('[data-f]', b).forEach(x => x.onclick = () => { fs.fitPref = x.dataset.f; $$('[data-f]', b).forEach(y => y.setAttribute('aria-pressed', y === x)); });
      $('#fGo', b).onclick = () => {
        let q = { fitPref: fs.fitPref, silhouette: sil, reviewBias: fit.bias };
        if (fs.mode === 'meas') {
          const g = k => { const v = parseFloat($('#f_' + k, b).value); fs[k] = v || ''; return v ? (unit === 'cm' ? v / 2.54 : v) : 0; };
          Object.assign(q, { bust: g('bust'), waist: g('waist'), hip: g('hip') });
          if (!q.bust && !q.waist && !q.hip) { $('#fRes', b).innerHTML = '<p class="szmsg">Enter at least your bust.</p>'; return; }
        } else { fs.brand = $('#f_brand', b).value; fs.usual = $('#f_usual', b).value; Object.assign(q, { usualSize: fs.usual, usualBrand: fs.brand }); }
        const r = Z.find(q);
        if (!r || !r.size) { $('#fRes', b).innerHTML = `<div class="result"><p style="margin:0">${esc(r ? r.note : 'We could not work that out.')}</p><a class="btn wa" style="margin-top:12px" target="_blank" rel="noopener" href="${waLink(`Hi! Please help me with my size for ${p.name}.`)}">WhatsApp us</a></div>`; return; }
        const offered = sizes.includes(r.size), inStock = offered && p.stock[r.size] > 0;
        $('#fRes', b).innerHTML = `<div class="result" aria-live="polite"><span class="eyebrow">We recommend</span><div class="big">${r.size}</div><p style="margin:6px 0">${esc(r.note)}</p><p class="note">${fit.text}. We'll remember ${r.size} on every page.</p>
          ${!offered ? `<p class="szmsg">This design isn't made in ${r.size}. <a href="shop.html?mine=1">See pieces in ${r.size}</a></p>` : !inStock ? `<p class="szmsg">${r.size} is sold out right now; we can notify you.</p>` : ''}
          <button class="btn block" id="fSel" style="margin-top:10px">${offered ? `Select ${r.size}` : `Save ${r.size} as my size`}</button>
          <p class="note" style="margin-top:10px">Still unsure? <a target="_blank" rel="noopener" href="${waLink(`Hi! My measurements are bust ${q.bust || '-'}, waist ${q.waist || '-'}, hip ${q.hip || '-'} in. Which size of ${p.name} should I take?`)}">WhatsApp your measurements</a></p></div>`;
        $('#fSel', b).onclick = () => { Z.setMySize(r.size); if (offered) sel = r.size; closeAll(); sizeUpd(); toast(`Your size ${r.size} is saved`); };
      };
    });
  }
  $('#findBtn').onclick = finder;
  if (location.hash === '#fit') setTimeout(() => { $('#fit').scrollIntoView({ block: 'center' }); finder(); }, 300);
})();
