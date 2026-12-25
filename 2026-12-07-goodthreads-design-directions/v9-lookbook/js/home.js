/* Home: the sideways lookbook + the store below it. */
(function () {
  const { $, $$, esc, IMG, I, card, priceHTML, pickSize, waLink, reduced } = LB;
  const D = GT_DATA, C = GTCart;
  const P = id => C.byId(id);
  const L = LOOKS.filter(l => P(l.id));
  const pad = n => String(n).padStart(2, '0');
  const track = $('#lbTrack'), sec = $('#lookbook'), hdr = $('#hdr');

  /* ---------- build panels ---------- */
  const fanImgs = [L[5], L[1], L[0]].map(l => P(l.id).images[0]);
  let html = `<section class="lb-panel cover" id="look-0" aria-label="Cover">
    <div class="cover-t">
      <span class="eyebrow">GoodThreads · Winter Festive '26</span>
      <h1 class="disp">The Look<em>book</em></h1>
      <p class="lead">Ten looks from our Hanamkonda studio. Tap the dots on each look to see the pieces, and add your size without leaving the page.</p>
    </div>
    <div class="fan fan-in" aria-hidden="true">${fanImgs.map((s, i) => `<figure><img src="${IMG(s)}" alt="" width="1080" height="1350" ${i < 2 ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join('')}<span class="tag">10 looks · S–5XL</span></div>
    <div class="cover-b"><button class="swipe-hint" data-go="1">Start the lookbook <span class="ln"></span></button><span class="meta">Swipe →</span></div>
  </section>`;
  L.forEach((l, i) => {
    const p = P(l.id), n = i + 1;
    const spots = l.spots.map(([k, x, y, lab], j) => `<button class="spot" style="left:${x}%;top:${y}%" data-look="${n}" data-spot="${j}" aria-expanded="false" aria-label="Piece ${j + 1}: ${esc(PIECE_COPY(k, p, lab)[0])}"><span>${j + 1}</span></button>`).join('');
    const pair = P(l.pair);
    const reel = (D.videos || []).find(v => v.productId === l.id);
    const detail = l.detail ? IMG('img/brand/' + l.detail + '.webp') : null;
    html += `<section class="lb-panel look${reel ? ' has-reel mv' : ''}" id="look-${n}" style="--a:${l.a}" aria-label="Look ${n} of ${L.length}: ${esc(l.title)}">
      <div class="lk-frame">
        <div class="lk-layer"><img src="${IMG(p.images[0])}" alt="${esc(p.name)}, ${esc(l.title)}" width="1080" height="1350" ${n > 1 ? 'loading="lazy"' : ''}>${spots}</div>
        ${reel ? `<div class="lk-vidbox"><video muted playsinline loop preload="none" poster="${IMG(reel.poster)}" data-src="${IMG(reel.src)}" aria-label="${esc(reel.title)}"></video>
          <button class="lk-play" aria-label="Play the video: ${esc(reel.title)}">${I.play || '&#9654;'}</button></div>
          <div class="lk-mvbar"><a class="btn light" href="product.html?id=${p.id}">Shop this look</a><button class="btn ghost" data-mv="${n}" aria-pressed="true">Tap the pieces</button></div>` : ''}
        <div class="chip" role="dialog" aria-label="Piece details"></div>
      </div>
      <div class="lk-left">
        <div class="lk-num" aria-hidden="true">${pad(n)}<small>LOOK</small></div>
        <div class="lk-cap">
          <span class="eyebrow">Look ${pad(n)} · ${esc(l.occ)}</span>
          <h2>${esc(l.title)}</h2>
          <p class="lk-line">${esc(l.line)}</p>
          <span class="lk-price">${priceHTML(p)}</span>
          <div class="lk-actions"><button class="btn" data-add="${p.id}">Add the set</button>${p.category === 'Bridal' ? `<a class="btn ghost" target="_blank" rel="noopener" href="${waLink(`Hi! I'd like to book a fitting for ${p.name}.`)}">Book fitting</a>` : `<a class="btn ghost" href="product.html?id=${p.id}">View</a>`}</div>
        </div>
      </div>
      <aside class="lk-aside">
        <div><span class="eyebrow">In this look · ${l.spots.length} pieces, one set</span>
          <h3 class="sr">Pieces</h3>
          <ul class="lk-list">${l.spots.map(([k, , , lab], j) => { const [t, d] = PIECE_COPY(k, p, lab); return `<li><button data-look="${n}" data-spot="${j}"><b>${j + 1}</b><span>${esc(t)}<small>${esc(d)}</small></span></button></li>`; }).join('')}</ul>
        </div>
        ${!detail ? `<div class="fitnote"><b>Fitted to you</b>Free fitting session and alterations at our Hanamkonda boutique, or a video consultation from anywhere. <a target="_blank" rel="noopener" href="${waLink('Hi! I would like to book a bridal fitting.')}">Book on WhatsApp →</a></div>` : ''}
        ${detail ? `<figure class="lk-detail" style="margin:0"><img src="${detail}" alt="" loading="lazy"><figcaption>Up close</figcaption></figure>` : ''}
        ${pair ? `<a class="pair" href="product.html?id=${pair.id}"><img src="${IMG(pair.thumb || pair.images[0])}" alt="" loading="lazy"><span><span class="eyebrow">Pair it with</span><br><b>${esc(pair.name)}</b><br>${priceHTML(pair)}</span></a>` : ''}
      </aside>
    </section>`;
  });
  html += `<section class="lb-panel endcard" id="look-${L.length + 1}" aria-label="End of the lookbook">
    <span class="eyebrow" style="color:#a9a69d">That's the edit</span>
    <h2>Find yours<br>in ${D.products.length} pieces.</h2>
    <p>Everything in the lookbook and more, in sizes S to 5XL. Free alterations at our Hanamkonda boutique.</p>
    <div class="grid"><a href="shop.html">Shop all <span>→</span></a><a href="shop.html?occ=Festive">Festive <span>→</span></a><a href="shop.html?cat=Plus%20Size">Plus size <span>→</span></a><a href="shop.html?cat=Anarkali%20Sets">Anarkali <span>→</span></a><a href="shop.html?cat=Bridal">Bridal <span>→</span></a><a href="#below">Keep scrolling <span>↓</span></a></div>
  </section>`;
  track.innerHTML = html;
  $('#lbPrev').innerHTML = I.left; $('#lbNext').innerHTML = I.right;

  const panels = $$('.lb-panel', track), N = panels.length;
  $('#lbDots').innerHTML = panels.map((_, i) => `<button role="tab" aria-label="${i === 0 ? 'Cover' : i === N - 1 ? 'End' : 'Look ' + i}" data-go="${i}"><i></i></button>`).join('');

  /* ---------- position, progress, parallax ---------- */
  let cur = 0, raf = 0;
  function update() {
    raf = 0;
    const w = track.clientWidth, sl = track.scrollLeft, max = track.scrollWidth - w;
    $('.lb-top i').style.setProperty('--prog', max > 0 ? sl / max : 0);
    const idx = Math.round(sl / w);
    if (!reduced) panels.forEach((p, i) => { const d = (p.offsetLeft - sl) / w; if (Math.abs(d) < 1.2) p.style.setProperty('--p', d.toFixed(3)); });
    if (idx !== cur) { cur = idx; closeChips(); }
    $('#lbCount').textContent = cur === 0 ? 'Cover · 10 looks' : cur === N - 1 ? 'Fin' : `Look ${pad(cur)} / ${pad(L.length)}`;
    sec.classList.toggle('at-cover', cur === 0); sec.classList.toggle('at-end', cur === N - 1);
    $('#lbPrev').disabled = cur === 0; $('#lbNext').disabled = cur === N - 1;
    $$('#lbDots button').forEach((b, i) => b.setAttribute('aria-current', i === cur));
  }
  track.addEventListener('scroll', () => { raf = raf || requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', () => { raf = raf || requestAnimationFrame(update); });
  function go(i) { i = Math.max(0, Math.min(N - 1, i)); track.scrollTo({ left: panels[i].offsetLeft, behavior: reduced ? 'auto' : 'smooth' }); }
  $('#lbPrev').onclick = () => go(cur - 1); $('#lbNext').onclick = () => go(cur + 1);
  document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(+g.dataset.go); });

  /* keyboard: arrows move looks when the lookbook has focus or fills the screen */
  const aligned = () => Math.abs(sec.getBoundingClientRect().top - hdr.getBoundingClientRect().bottom) < 48;
  addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key) || e.altKey || e.metaKey || e.ctrlKey) return;
    const t = document.activeElement, inLb = sec.contains(t);
    if (!inLb && (t && /INPUT|SELECT|TEXTAREA/.test(t.tagName) || !aligned())) return;
    if ($('.modal.on,.sheet.on')) return;
    e.preventDefault(); go(cur + (e.key === 'ArrowRight' ? 1 : -1));
  });

  /* desktop wheel → sideways, one look per gesture; releases at both ends so the page keeps scrolling. Never on touch. */
  const fine = matchMedia('(pointer: fine) and (min-width: 900px)');
  let locked = false, quiet, acc = 0;
  track.addEventListener('wheel', e => {
    if (!fine.matches || Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.ctrlKey) return;
    const dir = Math.sign(e.deltaY); if (!dir) return;
    if ((dir < 0 && cur === 0) || (dir > 0 && cur === N - 1) || !aligned()) return;
    e.preventDefault();
    clearTimeout(quiet); quiet = setTimeout(() => { locked = false; acc = 0; }, 220);
    if (locked) return;
    acc += e.deltaY;
    if (Math.abs(acc) > 30) { locked = true; acc = 0; go(cur + dir); }
  }, { passive: false });

  /* ---------- moving looks: her reel plays only while its look is on screen ---------- */
  const reels = $$('.has-reel', track).map(panel => ({ panel, v: $('video', panel), play: $('.lk-play', panel), tog: $('[data-mv]', panel), inView: false, off: false }));
  let secVis = true;
  const wantPlay = r => r.inView && secVis && !r.off && !reduced && r.panel.classList.contains('mv') && !document.hidden;
  function syncReels() {
    let live = 0;
    reels.forEach(r => {
      const go = wantPlay(r) && live < 2;
      if (go) { live++; if (!r.v.src) r.v.src = r.v.dataset.src; r.v.play().catch(() => {}); }
      else if (!r.v.paused) r.v.pause();
      r.play.hidden = !r.panel.classList.contains('mv') || go;
    });
  }
  const io = new IntersectionObserver(es => { es.forEach(e => { const r = reels.find(x => x.panel === e.target); if (r) { r.inView = e.isIntersecting; if (!e.isIntersecting) r.off = false; } }); syncReels(); }, { root: track, threshold: .6 });
  reels.forEach(r => {
    io.observe(r.panel);
    r.play.hidden = reduced ? false : true;
    r.play.onclick = () => { r.off = false; if (!r.v.src) r.v.src = r.v.dataset.src; r.v.play().then(() => { r.play.hidden = true; }).catch(() => {}); };
    r.v.addEventListener('click', () => { if (r.v.paused) r.play.click(); else { r.off = true; r.v.pause(); r.play.hidden = false; } });
    r.tog.onclick = () => {
      const on = r.panel.classList.toggle('mv'); closeChips();
      r.tog.setAttribute('aria-pressed', on); r.tog.textContent = on ? 'Tap the pieces' : 'See it move';
      if (!on) r.v.pause(); else r.off = false;
      syncReels();
    };
  });
  new IntersectionObserver(es => { secVis = es[0].isIntersecting; syncReels(); }, { threshold: .15 }).observe(sec);
  document.addEventListener('visibilitychange', syncReels);

  /* ---------- hotspots → product chips ---------- */
  function closeChips() {
    $$('.chip.on', track).forEach(c => c.classList.remove('on'));
    $$('.spot[aria-expanded=true]', track).forEach(s => s.setAttribute('aria-expanded', 'false'));
    $$('.lk-list button.on', track).forEach(s => s.classList.remove('on'));
  }
  function openSpot(n, j, fromList) {
    const l = L[n - 1], p = P(l.id), panel = panels[n], chip = $('.chip', panel), spot = $$('.spot', panel)[j];
    const wasOpen = spot.getAttribute('aria-expanded') === 'true';
    closeChips(); if (wasOpen && !fromList) return;
    const [k, x, y, lab] = l.spots[j], [t, d] = PIECE_COPY(k, p, lab);
    const thumbs = { dupatta: p.images[2] || p.images[0], bottom: p.images[3] || p.images[0] };
    chip.innerHTML = `<img src="${IMG(thumbs[k] || p.thumb || p.images[0])}" alt="">
      <div><span class="pc">${j + 1} · ${esc(t)}</span><h3>${esc(p.name)}</h3><p>${esc(d)}</p>
      <div class="row">${priceHTML(p)}</div>
      <div class="row"><button class="btn" data-add="${p.id}">Add · pick size</button><a class="link" href="product.html?id=${p.id}">Details</a></div></div>
      <button class="ibtn x" aria-label="Close">${I.x}</button>`;
    const desk = innerWidth >= 900;
    chip.style.setProperty('--sx', x + '%');
    chip.style.setProperty('--sy', Math.max(18, Math.min(82, y)) + '%');
    chip.style.setProperty('--cx', x > 52 ? 'calc(-100% - 22px)' : '22px');
    spot.setAttribute('aria-expanded', 'true');
    const lb = $$('.lk-list button', panel)[j]; lb && lb.classList.add('on');
    requestAnimationFrame(() => chip.classList.add('on'));
    $('.x', chip).onclick = () => { closeChips(); spot.focus(); };
    if (fromList && desk) spot.focus({ preventScroll: true });
  }
  track.addEventListener('click', e => {
    const s = e.target.closest('[data-spot]');
    if (s) { openSpot(+s.dataset.look, +s.dataset.spot, s.tagName === 'BUTTON' && !s.classList.contains('spot')); return; }
    if (!e.target.closest('.chip')) closeChips();
  });

  /* deep link: index.html#look-3 */
  function fromHash() { const m = location.hash.match(/^#look-(\d+)/); if (m) { sec.scrollIntoView(); requestAnimationFrame(() => { track.scrollLeft = panels[Math.min(+m[1], N - 1)].offsetLeft; update(); }); } }
  addEventListener('hashchange', fromHash); fromHash(); update();

  /* ---------- below the lookbook ---------- */
  const firstOf = c => D.products.find(p => p.category === c);
  const stories = D.categories.map(c => [c.replace(' Sets', '').replace('Kurti', 'Kurti sets').replace('Suit', 'Suit sets'), `shop.html?cat=${encodeURIComponent(c)}`, firstOf(c)]).filter(x => x[2]);
  stories.splice(0, 0, ['New in', 'shop.html?sort=new', D.products.find(p => p.isNew && p.category !== 'Bridal')]);
  stories.push(['Under ₹3k', 'shop.html?max=2999', D.products.find(p => p.price < 3000 && p.id === 'citron-bagh-ensemble') || D.products.find(p => p.price < 3000)]);
  $('#stories').innerHTML = stories.map(([t, h, p]) => `<a class="story" href="${h}"><i><img src="${IMG(p.thumb || p.images[0])}" alt="" loading="lazy"></i>${esc(t)}</a>`).join('');

  const occImg = { Everyday: 'rustic-chidiya-ensemble-2', Office: 'mint-buti-kurti-set-1', Festive: 'peacock-noor-ensemble-2', 'Wedding Guest': 'olive-rangoli-anarkali-set-2', Sangeet: 'emerald-noor-sharara-set-2', Wedding: null };
  $('#occ').innerHTML = D.occasions.map(o => {
    const n = D.products.filter(p => p.occasion.includes(o)).length;
    const src = occImg[o] ? IMG(`img/brand/${occImg[o]}.webp`) : IMG('img/stock/bridal-red-lehenga-2-sm.webp');
    return `<a href="shop.html?occ=${encodeURIComponent(o)}"><img src="${src}" alt="" loading="lazy" width="1080" height="1350"><span><small>${n} piece${n === 1 ? "" : "s"}</small><b>${esc(o === 'Wedding' ? 'Bridal' : o)}</b></span></a>`;
  }).join('');

  $('#newRail').innerHTML = D.products.filter(p => p.isNew && p.category !== 'Bridal').concat(D.products.filter(p => !p.isNew && p.category !== 'Bridal')).slice(0, 8).map(p => card(p)).join('');
  $('#best').innerHTML = D.products.filter(p => p.bestseller).slice(0, 8).map(p => card(p)).join('');
  $('.sizes-run').innerHTML = 'S M L XL XXL 3XL 4XL 5XL'.split(' ').map(s => `<span>${s}</span>`).join('');
  $('#brBook').href = waLink('Hi GoodThreads! I would like to book a bridal fitting / video consultation. My wedding date is: ');
  const rots = [-2, 1.5, -1, 2, -1.5];
  $('#diaries').innerHTML = D.customers.map((c, i) => `<figure class="diary" style="--rot:${rots[i % 5]}deg"><img src="${IMG(c.img)}" alt="${esc(c.name)} from ${esc(c.city)} wearing GoodThreads" loading="lazy" width="1080" height="1350"><blockquote>“${esc(c.quote)}”</blockquote><figcaption>${esc(c.name)}, ${esc(c.city)}</figcaption></figure>`).join('');
  $('#trust').innerHTML = [[I.cash, 'Cash on delivery', 'Pay when it arrives'], [I.swap, '7-day easy exchange', 'Free reverse pickup'], [I.lock, 'Secure UPI & cards', 'GPay, PhonePe, RuPay'], [I.truck, 'Ships pan-India', 'From Telangana in 1–3 days']]
    .map(([i, b, s]) => `<div>${i}<span><b>${b}</b><small>${s}</small></span></div>`).join('');

  /* desktop: cover cards tilt with the pointer */
  const fan = $('.fan');
  if (fan && !reduced && matchMedia('(pointer: fine)').matches) {
    const figs = $$('figure', fan), base = ['rotate(-11deg) translate(-18%,4%)', 'rotate(9deg) translate(18%,3%)', 'rotate(-1deg)'];
    panels[0].addEventListener('pointermove', e => {
      const r = panels[0].getBoundingClientRect(), dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
      figs.forEach((f, i) => { f.style.animation = 'none'; f.style.transform = `${base[i]} rotateY(${dx * (10 + i * 4)}deg) rotateX(${-dy * 8}deg) translateZ(${i * 20}px)`; });
    });
    panels[0].addEventListener('pointerleave', () => figs.forEach((f, i) => f.style.transform = base[i]));
  }
})();
