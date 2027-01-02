(function () {
  const { $, $$, esc, img, card, I, WA, price, offPct, toast, dlg, closeBtn, reveal, sortSizes } = GT;
  const D = GT_DATA, P = D.products, C = GTCart, B = D.brand;
  const id = new URLSearchParams(location.search).get('id');
  const p = P.find(x => x.id === id) || P[0];
  const sizes = sortSizes(p.sizes);
  const bridal = p.category === 'Bridal';
  const sil = GTSize.silhouette(p);
  const fit = GTSize.fitSummary(p);
  const left = s => p.stock[s] || 0;
  let chosen = null, notifySize = null;
  document.title = p.name + " · GoodThreads by Bansal's";

  const notes = {
    anarkali: ['Let the flare do the talking. Stack gold jhumkas, keep the hair loose, and wear it with flat juttis for a day that turns into dinner.', 'Pair it with oxidised silver and a potli. The silhouette does the work, so keep everything else quiet.'],
    aline: ['Wear the kurta with the dupatta draped over one shoulder and kolhapuris. Easy enough for a long lunch, polished enough for the office.', 'Swap the dupatta for a stole in winter and add statement earrings. A set that rewards a good hair day.'],
    straight: ['Clean lines, so let the embroidery lead. Add small studs, a sleek bun and block heels.', 'Wear it straight through the day: tuck the dupatta in a loose drape and carry a structured bag.'],
    fitted: ['Keep the accessories minimal and the posture proud.', 'Add a pair of jhumkas and let the cut do the rest.']
  };
  const note = bridal ? 'Reserve your fitting early. The blouse and waist can be set to your measurements, and the dupatta drape is best planned in person.' : notes[sil][p.id.length % 2];
  const stars = n => '★'.repeat(Math.round(n)) + '☆'.repeat(5 - Math.round(n));

  const looks = (() => {
    let l = P.filter(x => x.id !== p.id && (bridal ? x.category === 'Bridal' : x.category !== 'Bridal' && (p.category === 'Plus Size' || x.category !== 'Plus Size')));
    const score = x => (x.category !== p.category ? 2 : 0) + x.occasion.filter(o => p.occasion.includes(o)).length + (x.bestseller ? 1 : 0);
    return l.sort((a, b) => score(b) - score(a)).slice(0, 4);
  })();

  const reel = (D.videos || []).find(v => v.productId === p.id);
  const waMsg = `Hi GoodThreads! I have a question about "${p.name}" (${location.href}).`;
  const info = `
  <p class="kicker">${esc(p.category)} · ${esc(p.color)}</p>
  <h1>${esc(p.name)}</h1>
  <div class="pdp-price"><span class="p">${C.fmt(p.price)}</span>${offPct(p) ? `<s>${C.fmt(p.mrp)}</s><span class="off">${offPct(p)}% off</span>` : ''}</div>
  <p class="taxnote">Inclusive of all taxes.${offPct(p) ? ` You save ${C.fmt(p.mrp - p.price)}.` : ''}</p>
  <a class="rate" href="#reviews" style="text-decoration:none"><span class="st" aria-hidden="true">${stars(p.rating)}</span><span>${p.rating} · ${p.reviewCount} reviews</span></a>

  <div>
    <div class="opt-h"><span class="kicker">Select size</span><span class="kicker" style="color:var(--mute)" id="sz-state"></span></div>
    <div class="sizes" role="radiogroup" aria-label="Size" id="sizes">${sizes.map(s => `<button class="sz${left(s) ? '' : ' out'}" role="radio" aria-checked="false" data-s="${s}" aria-label="${s}${left(s) ? '' : ', sold out'}">${s}</button>`).join('')}</div>
    <div class="size-msg" id="size-msg" aria-live="polite"></div>
    <div class="size-tools"><button class="tlink" id="find-size">Find my size</button><button class="tlink" id="open-chart">Size chart</button></div>
  </div>

  <div class="buy"><button class="btn" id="add">Add to bag</button><button class="wish" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart.replace('class="ico"', '')}</button></div>
  ${bridal ? `<div class="bridal-box"><h3 class="it">Book a fitting</h3><p>Bridal pieces are fitted to you. Visit our Hanamkonda boutique, or take a video consultation from anywhere.</p><a class="btn light" target="_blank" rel="noopener" href="${WA(`Hi GoodThreads! I'd like to book a fitting / video consultation for "${p.name}".`)}">Book a fitting or video call</a></div>` : ''}
  <div class="trust-row"><div>${I.swap}<span>7-day easy exchange</span></div><div>${I.cod}<span>Cash on delivery available</span></div><div>${I.lock}<span>Secure UPI &amp; cards</span></div><div>${I.truck}<span>Ships pan-India</span></div></div>
  <div class="deliv"><div class="opt-h"><span class="kicker">Delivery estimate</span></div><form id="pin-form"><label class="sr" for="pin">Pincode</label><input id="pin" inputmode="numeric" maxlength="6" placeholder="Enter pincode" autocomplete="postal-code"><button class="btn ghost" type="submit">Check</button></form><p id="pin-out" aria-live="polite"></p></div>
  ${p.alterations ? `<div class="note-box">${I.needle.replace('class="ico"', 'class="ico" style="width:18px;height:18px;vertical-align:-3px;margin-right:6px"')}<b>Free alterations</b> at our Hanamkonda boutique. Bring it in and we will adjust the fit.</div>` : ''}
  <div class="note-box"><a target="_blank" rel="noopener" href="${WA(waMsg)}">Ask about this piece on WhatsApp</a>. We usually reply within the hour, 10 AM to 7 PM.</div>
  <div class="styling"><h2>Styling note</h2><p>${note}</p></div>
  <div><div class="opt-h"><span class="kicker">The fit</span></div><div class="fitbar"><span>${fit.text}.</span><i><b style="width:${fit.pctTrue}%"></b></i><span style="font-size:12.5px;color:var(--mute)">${p.fit}</span></div></div>
  <dl class="spec"><dt>Fabric</dt><dd>${esc(p.fabric)}</dd><dt>Work</dt><dd>${esc(p.work)}</dd><dt>Pieces</dt><dd>${esc(p.pieces)}</dd><dt>Colour</dt><dd>${esc(p.color)}</dd><dt>Fits</dt><dd>${esc(sizes[0])} to ${esc(sizes[sizes.length - 1])}</dd></dl>
  <div class="acc"><details><summary>Description</summary><div class="in">${esc(p.desc)}</div></details><details><summary>Care</summary><div class="in">${esc(p.care)}</div></details><details><summary>Shipping &amp; exchange</summary><div class="in">Ships pan-India; free above ${C.fmt(D.settings.freeShipAt)}, otherwise ${C.fmt(D.settings.shippingFee)}. Exchange within ${D.settings.returnDays} days of delivery for size or fit. Cash on delivery available.</div></details></div>`;

  $('main').innerHTML = `<div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html?category=${encodeURIComponent(p.category)}">${esc(p.category)}</a><span>/</span><span aria-current="page">${esc(p.name)}</span></nav>
    <div class="pdp">
      <div class="gal" data-r><div class="gal-track" id="track" tabindex="0" aria-label="Product photos">${p.images.map((s, i) => `<button type="button" data-i="${i}" aria-label="Zoom photo ${i + 1} of ${p.images.length}"><img src="${img(s)}" width="1080" height="1350" alt="${esc(p.name)}, view ${i + 1}"${i ? ' loading="lazy"' : ' fetchpriority="high"'}></button>`).join('')}${reel ? `<div class="reel-tile" data-note="reel">${GT.reelHTML(reel, 'tile')}</div>` : ''}</div>
        <div class="dots" id="dots" aria-hidden="true">${p.images.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}${reel ? '<i></i>' : ''}</div><span class="zoom-hint">Tap to zoom</span></div>
      <div class="pdp-info" id="info">${info}</div>
    </div>
    <section class="rev" id="reviews"><div><p class="kicker">Reader reviews</p><h2 class="it" style="margin:10px 0 18px">What they say</h2><div class="rev-sum"><b>${p.rating}</b><div><div style="color:var(--clay-d);letter-spacing:2px">${stars(p.rating)}</div><small style="color:var(--mute)">${p.reviewCount} reviews · ${fit.text}</small></div></div></div>
      <div class="rev-list">${p.reviews.map(r => `<div class="rev-item"><span class="st" aria-label="${r.rating} out of 5">${stars(r.rating)}</span><p>"${esc(r.text)}"</p><small>${esc(r.name)} · bought size ${esc(r.size)} · ${esc(r.fit)}</small></div>`).join('')}<small style="color:var(--mute);padding-top:12px;border-top:1px solid var(--hair)">Sample reviews for this design concept.</small></div></section>
    <div class="look-h" data-r><p class="kicker">${bridal ? 'More from the bridal edit' : 'Complete the look'}</p><h2 class="it" style="margin-top:10px">${bridal ? 'Also in the edit' : 'Wear it with'}</h2></div>
    <div class="grid" style="padding-bottom:90px">${looks.map((x, i) => card(x, i)).join('')}</div>
  </div>
  <div class="sticky-bar"><div class="sp"><b>${C.fmt(p.price)}</b><span id="sb-size">Select a size</span></div><button class="btn" id="add2">Add to bag</button></div>`;

  /* ----- size selection ----- */
  const msg = $('#size-msg');
  function setSize(s, silent) {
    chosen = left(s) ? s : null; notifySize = left(s) ? null : s;
    $$('.sz').forEach(b => b.setAttribute('aria-checked', b.dataset.s === s));
    $('#sz-state').textContent = s ? 'Size ' + s : '';
    $('#sb-size').textContent = chosen ? 'Size ' + chosen : 'Select a size';
    msg.className = 'size-msg';
    if (notifySize) {
      msg.innerHTML = `Size ${s} is sold out. <a class="tlink" target="_blank" rel="noopener" href="${WA(`Hi GoodThreads! Please let me know when "${p.name}" is back in size ${s}.`)}">Notify me</a>`;
    } else if (chosen) {
      const n = left(chosen); msg.classList.add('ok');
      msg.textContent = n <= 3 ? `Only ${n} left in ${chosen}` : `Size ${chosen} is in stock`;
    } else msg.textContent = '';
  }
  $('#sizes').addEventListener('click', e => { const b = e.target.closest('.sz'); if (b) setSize(b.dataset.s); });
  const mine = GTSize.mySize();
  if (mine && sizes.includes(mine) && left(mine)) setSize(mine);
  else {
    // honest low-stock hint across sizes
    const lows = sizes.filter(s => left(s) > 0 && left(s) <= 3);
    if (lows.length && lows.length < sizes.length) msg.textContent = 'Low stock: ' + lows.map(s => `${s} (${left(s)} left)`).join(', ');
  }
  function add(ev) {
    if (!chosen) {
      msg.className = 'size-msg'; msg.textContent = notifySize ? `Size ${notifySize} is sold out. Please pick another size.` : 'Please select a size first.';
      const sz = $('#sizes'); sz.classList.remove('shake'); void sz.offsetWidth; sz.classList.add('shake');
      $('#info').scrollIntoView({ block: 'start', behavior: GT.reduce ? 'auto' : 'smooth' }); return;
    }
    C.add(p.id, { size: chosen, qty: 1 }); GT.openBag();
  }
  $('#add').onclick = add; $('#add2').onclick = add;

  /* ----- gallery ----- */
  const track = $('#track'), dots = $$('#dots i');
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); dots.forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true });
  const lb = dlg('lightbox', `<div class="lb-bar"><span style="font:500 11px var(--sans);letter-spacing:.2em;text-transform:uppercase;padding-left:8px" id="lb-t"></span>${closeBtn}</div><div class="lb-scroll" id="lb-s"><img id="lb-i" alt=""></div><div class="lb-nav"><button class="ib" data-p aria-label="Previous photo"><svg class="ico" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><span id="lb-n"></span><button class="ib" data-n aria-label="Next photo"><svg class="ico" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></div>`);
  let cur = 0;
  function lbShow(i) { cur = (i + p.images.length) % p.images.length; const im = $('#lb-i', lb); im.src = img(p.images[cur]); im.alt = p.name + ' photo ' + (cur + 1); $('#lb-n', lb).textContent = `${cur + 1} / ${p.images.length}`; $('#lb-t', lb).textContent = 'Tap image to zoom'; $('#lb-s', lb).classList.remove('z'); }
  track.addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) { lbShow(+b.dataset.i); lb.showModal(); } });
  lb.addEventListener('click', e => {
    if (e.target.closest('[data-p]')) lbShow(cur - 1); else if (e.target.closest('[data-n]')) lbShow(cur + 1);
    else if (e.target.id === 'lb-i') {
      const s = $('#lb-s', lb), z = s.classList.toggle('z');
      if (z) { const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; requestAnimationFrame(() => { const w = e.target.getBoundingClientRect(); s.scrollLeft = fx * w.width - s.clientWidth / 2; s.scrollTop = fy * w.height - s.clientHeight / 2; }); setTimeout(() => { const w = e.target.getBoundingClientRect(); s.scrollLeft = fx * w.width - s.clientWidth / 2; s.scrollTop = fy * w.height - s.clientHeight / 2; }, 380); }
    }
  });
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lbShow(cur + 1); if (e.key === 'ArrowLeft') lbShow(cur - 1); });

  /* ----- pincode ----- */
  const pinKey = 'v1-editorial:pin';
  const pin = $('#pin'); pin.value = localStorage.getItem(pinKey) || '';
  function checkPin() { const r = GTDelivery.estimate(pin.value, p); $('#pin-out').textContent = r.text; $('#pin-out').style.color = r.ok ? 'var(--olive-d)' : 'var(--clay-d)'; if (r.ok) localStorage.setItem(pinKey, pin.value.trim()); }
  $('#pin-form').addEventListener('submit', e => { e.preventDefault(); checkPin(); });
  if (pin.value) checkPin();

  /* ----- size chart ----- */
  let unit = 'in', tab = 'body';
  const chartD = dlg('modal sheet', `${closeBtn}<h2 class="it">Size chart</h2><p style="font-size:14px;color:var(--mute)">Typical ready-made Indian sizing. Garment adds ease for a comfortable ${sil === 'anarkali' ? 'flare' : 'fit'}.</p>
    <div class="tabs" role="tablist"><button role="tab" data-t="body" aria-selected="true">Body</button><button role="tab" data-t="garment" aria-selected="false">Garment</button></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><span class="kicker" id="sc-cap"></span><div class="seg"><button data-u="in" aria-pressed="true">Inches</button><button data-u="cm" aria-pressed="false">cm</button></div></div>
    <div id="sc-t"></div>
    <h3 class="it" style="font-size:28px;margin-top:22px">How to measure</h3><ol class="measure"><li><b>1</b><span><strong>Bust.</strong> Around the fullest part of your chest, tape level under the arms.</span></li><li><b>2</b><span><strong>Waist.</strong> Around the narrowest part, usually just above the navel.</span></li><li><b>3</b><span><strong>Hip.</strong> Around the fullest part of your hips, feet together.</span></li></ol>
    <p style="font-size:13px;color:var(--mute);margin-top:12px">Between sizes? Choose the larger one, or ask us: we alter for free in store.</p>`);
  function drawChart() {
    const k = unit === 'cm' ? 2.54 : 1, f = v => unit === 'cm' ? Math.round(v * k) : (Math.round(v * 10) / 10);
    const my = GTSize.mySize();
    $('#sc-cap', chartD).textContent = tab === 'body' ? 'Your body measurements' : 'Garment measurements, this style';
    $('#sc-t', chartD).innerHTML = `<table class="sc"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr></thead><tbody>${GTSize.chart.sizes.map(r => { const m = tab === 'body' ? r : GTSize.garment(r, sil); const have = sizes.includes(r.size); return `<tr class="${have ? '' : 'na'}${my === r.size ? ' me' : ''}"><td>${r.size}</td><td>${f(m.bust)}</td><td>${f(m.waist)}</td><td>${f(m.hip)}</td><td>${f(m.shoulder)}</td></tr>`; }).join('')}</tbody></table><p style="font-size:12px;color:var(--mute);margin-top:8px">Greyed sizes are not made for this style.${my ? ' Highlighted: your saved size.' : ''}</p>`;
  }
  chartD.addEventListener('click', e => {
    const t = e.target.closest('[data-t]'), u = e.target.closest('[data-u]');
    if (t) { tab = t.dataset.t; $$('[data-t]', chartD).forEach(b => b.setAttribute('aria-selected', b === t)); drawChart(); }
    if (u) { unit = u.dataset.u; $$('[data-u]', chartD).forEach(b => b.setAttribute('aria-pressed', b === u)); drawChart(); }
  });
  $('#open-chart').onclick = () => { drawChart(); chartD.showModal(); };

  /* ----- find my size ----- */
  const brands = Object.keys(GTSize.chart.usualSizeMap);
  const fsD = dlg('modal sheet', `${closeBtn}<h2 class="it">Find my size</h2><p style="font-size:14px;color:var(--mute)">Two quick ways. We will remember your size on every page.</p>
    <div class="tabs" role="tablist"><button role="tab" data-m="meas" aria-selected="true">By measurements</button><button role="tab" data-m="usual" aria-selected="false">By usual size</button></div>
    <form class="form" id="fs-form"><div id="m-meas" class="two"><label class="fld"><span>Bust (in)</span><input name="bust" inputmode="decimal" placeholder="36"></label><label class="fld"><span>Waist (in)</span><input name="waist" inputmode="decimal" placeholder="30"></label><label class="fld"><span>Hip (in)</span><input name="hip" inputmode="decimal" placeholder="39"></label></div>
    <div id="m-usual" hidden style="display:none;gap:8px" class="form"><label class="fld"><span>Your usual size</span><select name="usual"><option value="">Choose</option>${['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL'].map(s => `<option>${s}</option>`).join('')}</select></label><label class="fld"><span>Brand you wear it in</span><select name="brand">${brands.map(b => `<option>${b}</option>`).join('')}</select></label></div>
    <label class="fld"><span>How do you like it to fit?</span><select name="pref"><option value="regular">Regular</option><option value="snug">Snug</option><option value="relaxed">Relaxed</option></select></label>
    <button class="btn block" type="submit">Find my size</button></form><div id="fs-out" aria-live="polite" style="margin-top:16px"></div>`);
  let mode = 'meas';
  fsD.addEventListener('click', e => { const t = e.target.closest('[data-m]'); if (!t) return; mode = t.dataset.m; $$('[data-m]', fsD).forEach(b => b.setAttribute('aria-selected', b === t)); $('#m-meas', fsD).style.display = mode === 'meas' ? '' : 'none'; $('#m-usual', fsD).style.display = mode === 'usual' ? 'grid' : 'none'; });
  $('#find-size').onclick = () => fsD.showModal();
  $('#fs-form', fsD).addEventListener('submit', e => {
    e.preventDefault(); const f = new FormData(e.target), out = $('#fs-out', fsD);
    const args = { silhouette: sil, fitPref: f.get('pref'), reviewBias: fit.bias };
    if (mode === 'meas') { ['bust', 'waist', 'hip'].forEach(k => { const v = parseFloat(f.get(k)); if (v) args[k] = v; }); } else { args.usualSize = f.get('usual'); args.usualBrand = f.get('brand'); }
    const r = (args.bust || args.waist || args.hip || args.usualSize) ? GTSize.find(args) : null;
    if (!r) { out.innerHTML = '<p style="color:var(--clay-d)">Please enter at least one measurement, or choose your usual size.</p>'; return; }
    if (!r.size) { out.innerHTML = `<div class="result"><p>${esc(r.note)} <a target="_blank" rel="noopener" href="${WA('Hi GoodThreads! I need a made-to-measure size for "'+p.name+'".')}">Message us on WhatsApp</a>.</p></div>`; return; }
    const avail = sizes.includes(r.size) && left(r.size);
    out.innerHTML = `<div class="result"><span class="kicker">We suggest</span><b>${r.size}</b><p style="font-size:14px">${esc(r.note || '')}</p>${avail ? `<button class="btn" id="use">Use size ${r.size}</button>` : (r.alt && sizes.includes(r.alt) && left(r.alt) ? `<button class="btn" id="use" data-alt="${r.alt}">${r.size} is sold out. Use ${r.alt}</button>` : '')}${avail ? '' : `<p style="color:var(--clay-d);font-size:14px">${r.size} is not in stock for this style. <a target="_blank" rel="noopener" href="${WA(`Hi GoodThreads! My size is ${r.size}. Can you help with "${p.name}"?`)}">Ask us on WhatsApp</a>.</p>`}</div>`;
    GTSize.setMySize(r.size);
    const u = $('#use', out); if (u) u.onclick = () => { const z = u.dataset.alt || r.size; GTSize.setMySize(z); setSize(z); fsD.close(); toast('Size ' + z + ' selected and remembered'); };
  });
  GT.initReels();
  reveal();
})();
