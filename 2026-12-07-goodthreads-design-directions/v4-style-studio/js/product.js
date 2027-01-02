/* Design 04 · Product page: gallery + reel, match with her edit, sizes, size chart, stylist's note, delivery, reviews. */
(function () {
  'use strict';
  const G = window.GT4, D = window.GT_DATA, { $, $$, esc, img, fmt, I } = G;
  const id = new URLSearchParams(location.search).get('id');
  const p = G.byId(id) || D.products[6];
  G.viewed.add(p.id);
  document.title = p.name + " · GoodThreads by Bansal's";
  const sizes = G.sortSizes(p.sizes), my = GTSize.mySize();
  let sel = my && p.stock[my] > 0 ? my : null;
  const reel = D.videos.find(v => v.productId === p.id);
  const col = G.colorOf(p), mood = col.mood, sil = GTSize.silhouette(p), fs = GTSize.fitSummary(p), pc = G.off(p);
  const m = G.Edit.matchOf(p);
  const bridal = p.category === 'Bridal';

  /* ---------- stylist's note, generated from the product data ---------- */
  function stylistNote() {
    const occ = p.occasion || [], work = (p.work || '').toLowerCase();
    const wear = {
      'Anarkali Sets': 'Let the flare do the work. Pin the dupatta on one shoulder and let it fall behind you, so the twirl shows when you walk in.',
      'Sharara Sets': 'Keep the dupatta on one shoulder so the sharara’s volume shows. A kurta this length looks best with a small heel.',
      'Kurti Sets': 'Roll the sleeves once and wear the dupatta loose around the neck. Easy from your desk to dinner.',
      'Co-ord Sets': 'Wear the set together for a polished look, or break it up: the top with jeans, the pants with a plain white kurti.',
      'Plus Size': 'Drape the dupatta on both shoulders in a long V. It lengthens the line and shows off the work on the yoke.',
      Bridal: 'Book your fitting three to four weeks before the day. We pin the blouse, set the dupatta drape with you and steam it ready to wear.'
    }[p.category] || 'For pooja, drape the dupatta across both shoulders. For an evening out, let it hang loose from one side for a lighter, modern look.';
    let jewel = { bright: 'Gold-tone jhumkas and a stack of glass bangles in one contrast colour.', pastel: 'Pearl studs or a delicate kundan choker. Keep it light so the colour stays soft.', jewel: 'Kundan or polki danglers in gold. Deep colours carry statement pieces well.', earthy: 'Oxidised silver jhumkas and a chunky ring. Silver loves earthy shades.' }[mood];
    if (/mirror|block/.test(work)) jewel = 'Oxidised silver: chandbalis or a tribal choker, to echo the ' + p.work.toLowerCase() + '.';
    if (/zari|gota|zardozi/.test(work) && mood !== 'earthy') jewel = 'Gold-tone jhumkas or chandbalis to pick up the ' + p.work.toLowerCase() + '. Skip the necklace if the neckline is worked.';
    if (bridal) jewel = 'A full kundan or polki set with maang tikka. Bring it to your fitting and we will balance the neckline to it.';
    const shoes = bridal ? 'Cushioned wedges or embellished juttis: comfort through long ceremonies.'
      : occ.includes('Wedding Guest') || occ.includes('Sangeet') ? 'Embroidered juttis or gold block heels you can dance in.'
      : occ.includes('Festive') ? 'Embroidered juttis for the day, metallic kolhapuris for the evening.'
      : 'Kolhapuris, nude flats or clean white sneakers for the co-ord look.';
    const hair = sil === 'anarkali' ? 'A low bun with a gajra.' : sil === 'aline' ? 'A loose side braid.' : 'Soft waves and a small bindi.';
    const to = occ.map(o => ({ Everyday: 'everyday', Office: 'the office', Festive: 'festive days and pooja', 'Wedding Guest': 'a friend’s wedding', Sangeet: 'the sangeet', Wedding: 'your wedding', Reception: 'the reception', Brunch: 'brunch' }[o] || o.toLowerCase()));
    return { wear, jewel, shoes, hair, to: to.join(', ').replace(/, ([^,]*)$/, ' and $1') };
  }
  const sn = stylistNote();

  /* ---------- gallery ---------- */
  const slides = p.images.map((s, i) => ({ type: 'img', src: s, i }));
  if (reel) slides.splice(1, 0, { type: 'video', v: reel });
  const galHTML = slides.map((s, i) => s.type === 'video'
    ? `<div class="slide slide-v">${G.reel(s.v)}<span class="v-tag">${I.play} See it move</span></div>`
    : `<button class="slide" data-z="${s.i}" aria-label="Zoom image ${i + 1} of ${slides.length}"><img src="${img(s.src)}" alt="${esc(p.name)}, view ${s.i + 1}" width="1080" height="1350" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} decoding="async"></button>`).join('');

  /* ---------- page ---------- */
  const sizeChips = () => sizes.map(z => {
    const out = !(p.stock[z] > 0);
    return `<button class="sz${out ? ' out' : ''}" data-s="${z}" aria-pressed="${sel === z}" aria-label="${z}${out ? ', sold out, notify me' : p.stock[z] <= 3 ? `, only ${p.stock[z]} left` : ''}">${z}${z === my ? '<i class="mine-dot" aria-hidden="true"></i>' : ''}</button>`;
  }).join('');
  const pin0 = G.store.get('pin', '');
  $('#pdp').innerHTML = `
  <nav class="crumbs wrap" aria-label="Breadcrumb"><a href="index.html">Home</a><span>/</span><a href="shop.html?cat=${encodeURIComponent(p.category)}">${esc(p.category)}</a><span>/</span><span aria-current="page">${esc(p.name)}</span></nav>
  <div class="pdp wrap">
    <div class="gal" data-note="gallery">
      <div class="gal-track" tabindex="0" aria-label="Product photos, swipe for more">${galHTML}</div>
      <span class="gal-count"><b>1</b> / ${slides.length}</span>
      <div class="gal-dots" aria-hidden="true">${slides.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>
      <p class="model">${esc(p.fit)} Colour shot in daylight; screens vary slightly.</p>
    </div>
    <div class="info">
      <p class="eyebrow">${esc(p.category)} · ${esc(G.colorName(p))}</p>
      <h1 class="h1 p-name">${esc(p.name)}</h1>
      <a class="p-rate" href="#reviews"><span class="stars" style="--r:${p.rating}" aria-hidden="true"></span>${p.rating} · ${p.reviewCount} reviews <span class="dotsep">·</span> ${esc(fs.text)}</a>
      <div class="p-price"><b>${fmt(p.price)}</b>${pc ? `<s>MRP ${fmt(p.mrp)}</s><em>${pc}% off</em>` : ''}</div>
      <p class="tax">Inclusive of all taxes${pc ? `. You save ${fmt(p.mrp - p.price)}` : ''}.</p>
      ${m ? `<div class="pmatch" data-note="match"><div class="ring sm"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="rb" cx="22" cy="22" r="19"/><circle class="rf" cx="22" cy="22" r="19" style="--p:${m.pct / 100}"/></svg><b>${m.pct}</b><small>%</small></div><div><b>Match with your edit</b><p>${esc(m.reason)}.</p></div></div>`
        : `<a class="pmatch pm-cta" href="index.html#studio" data-note="match">${I.spark}<div><b>How well does this suit you?</b><p>Take the 4-tap style quiz and every piece shows your match.</p></div></a>`}
      <div class="p-sizes" id="sizes" data-note="sizes">
        <div class="ps-head"><span>Size <b class="sel-l">${sel ? sel : 'Select'}</b>${sel && sel === my ? ' <small>(your saved size)</small>' : ''}</span><span class="ps-links"><button class="link" id="chartBtn" data-note="chart">Size chart</button><button class="link" id="fmsBtn" data-note="fms">${I.spark} Find my size</button></span></div>
        <div class="sz-row" role="group" aria-label="Choose a size">${sizeChips()}</div>
        <p class="ps-msg" aria-live="polite"></p>
      </div>
      <div class="p-cta" id="ctaMain"><button class="btn btn-ink btn-big" id="addBtn">${I.bag} Add to bag</button><button class="icon-btn p-heart" aria-pressed="${GTCart.wishHas(p.id)}" aria-label="Save to wishlist">${I.heart}</button><button class="icon-btn p-cmp" data-cmp-btn="${p.id}" aria-pressed="${G.Compare.has(p.id)}" aria-label="Compare">${I.cmp}<span class="vh"> Compare</span></button></div>
      <a class="btn btn-wa" data-note="ask" target="_blank" rel="noopener" id="askBtn">${I.wa} Ask about this piece on WhatsApp</a>
      ${bridal ? `<a class="btn btn-brass bridal-cta" data-note="fitting" target="_blank" rel="noopener" href="${G.wa(`Hi! I would like to book a fitting / video consultation for the ${p.name}.`)}">Book a fitting or video consultation</a>` : ''}
      <div class="deliv" data-note="delivery"><label for="pin">${I.truck} Check delivery date</label><div class="pin-row"><input id="pin" inputmode="numeric" maxlength="6" placeholder="6-digit pincode" value="${esc(pin0)}" autocomplete="postal-code"><button class="btn btn-line btn-sm" id="pinBtn">Check</button></div><p class="pin-out" aria-live="polite"></p></div>
      <ul class="trust-row" data-note="trust-row"><li>${I.swap}7-day easy exchange</li><li>${I.cash}COD available</li><li>${I.lock}Secure UPI & cards</li><li>${I.truck}Ships pan-India</li></ul>
      <p class="alter" data-note="alter">${I.scissors}<span><b>Free alterations at our Hanamkonda boutique.</b> Side seams carry 1.5" extra, so your tailor can let it out by a size.</span></p>
      <section class="snote" data-note="stylist" aria-labelledby="snH">
        <p class="eyebrow light">From the studio</p><h2 class="sn-h" id="snH">Stylist’s note</h2>
        <dl>
          <div><dt>How to wear it</dt><dd>${esc(sn.wear)}</dd></div>
          <div><dt>Jewellery</dt><dd>${esc(sn.jewel)}</dd></div>
          <div><dt>Footwear</dt><dd>${esc(sn.shoes)} ${esc(sn.hair)}</dd></div>
          <div><dt>Wear it to</dt><dd>${esc(sn.to.charAt(0).toUpperCase() + sn.to.slice(1))}.</dd></div>
        </dl>
        <a class="btn btn-brass btn-sm" target="_blank" rel="noopener" href="${G.wa(`Hi stylist! I'm looking at the ${p.name}. How would you style it for me?`)}">${I.wa} Ask the stylist on WhatsApp</a>
      </section>
      <div class="acc">
        <details open><summary>Details</summary><p>${esc(p.desc)}</p><ul class="kv"><li><span>Fabric</span>${esc(p.fabric)}</li><li><span>Work</span>${esc(p.work)}</li><li><span>In the set</span>${esc(p.pieces)}</li><li><span>Colour</span>${esc(G.colorName(p))}</li></ul></details>
        <details><summary>Size & fit</summary><p>${esc(p.fit)} ${{ anarkali: 'Flared from under the bust; choose by bust and waist.', aline: 'A-line, easy at the hip; choose by bust.', straight: 'Straight cut with about 2.5" ease at the bust; choose your usual size.' }[sil] || ''} ${esc(fs.text)}.</p></details>
        <details><summary>Care</summary><p>${esc(p.care)}</p></details>
        <details><summary>Shipping & returns</summary><p>Ships in ${p.deliveryDays[0]}–${p.deliveryDays[1]} days across India, free above ${fmt(D.settings.freeShipAt)}. 7-day easy exchange on unworn pieces with tags. Cash on delivery available.</p></details>
      </div>
    </div>
  </div>
  <section class="sec reviews wrap" id="reviews" data-note="reviews">
    <div class="rev-sum">
      <div><p class="eyebrow">Reviews</p><p class="rev-big">${p.rating}<small>/5</small></p><span class="stars" style="--r:${p.rating}" aria-hidden="true"></span><p class="muted">${p.reviewCount} reviews</p></div>
      <div class="fitbar"><p><b>How it fits</b> · ${esc(fs.text)}</p><div class="fb-track"><span style="left:${50 + Math.max(-40, Math.min(40, fs.bias * 60))}%"></span></div><div class="fb-l"><span>Runs small</span><span>True to size</span><span>Runs large</span></div></div>
    </div>
    <ul class="rev-list">${p.reviews.map(r => `<li><div class="rv-top"><b>${esc(r.name)}</b><span class="stars" style="--r:${r.rating}" aria-label="${r.rating} out of 5"></span></div><p>${esc(r.text)}</p><p class="rv-fit">Bought <b>${esc(r.size)}</b> · ${esc(r.fit)} · Verified buyer</p></li>`).join('')}</ul>
    ${p.reviewCount > p.reviews.length ? `<p class="muted">Showing ${p.reviews.length} of ${p.reviewCount} reviews.</p>` : ''}
  </section>
  <section class="sec wrap" data-note="ctl"><div class="sec-head"><p class="eyebrow">Complete the look</p><h2 class="h2">The stylist would also pull</h2></div><div class="grid grid-4" id="ctl"></div></section>
  <div class="sbar" id="sbar" aria-hidden="true">
    <img src="${img(p.thumb)}" alt="" width="44" height="55"><div class="sb-t"><b>${fmt(p.price)}</b><span class="sb-s">${sel ? 'Size ' + sel : 'Choose a size'}</span></div>
    <button class="btn btn-ink" id="sbAdd" tabindex="-1">Add to bag</button>
  </div>`;

  /* ---------- gallery behaviour ---------- */
  const track = $('.gal-track');
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / track.clientWidth); $('.gal-count b').textContent = Math.min(i + 1, slides.length); $$('.gal-dots i').forEach((d, k) => d.classList.toggle('on', k === i)); }, { passive: true });
  G.bindReels(track);
  track.addEventListener('click', e => { const s = e.target.closest('[data-z]'); if (s) zoom(+s.dataset.z); });
  function zoom(start) {
    const z = G.sheet(`<div class="lb-track">${p.images.map((s, i) => `<figure class="lb-f"><img src="${img(s)}" alt="${esc(p.name)}, view ${i + 1}" width="1080" height="1350"></figure>`).join('')}</div><p class="lb-hint">Tap to zoom · swipe for more</p>`, { cls: 'lightbox', label: 'Zoomed photos' });
    const t = $('.lb-track', z.el); requestAnimationFrame(() => { t.scrollLeft = start * t.clientWidth; });
    $$('.lb-f', z.el).forEach(f => {
      const im = $('img', f);
      f.onclick = e => { const r = im.getBoundingClientRect(); im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; f.classList.toggle('z'); };
      f.onmousemove = e => { if (!f.classList.contains('z')) return; const r = f.getBoundingClientRect(); im.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
    });
  }

  /* ---------- sizes ---------- */
  function setSel(z) {
    sel = z;
    $$('.sz').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === z));
    $('.sel-l').textContent = z || 'Select';
    $('.sb-s').textContent = z ? 'Size ' + z : 'Choose a size';
    const n = p.stock[z], msg = $('.ps-msg');
    msg.className = 'ps-msg';
    msg.innerHTML = z && n <= 3 ? `<span class="low">Only ${n} left in ${z}</span>` : z ? `<span class="ok">In stock in ${z}. Ships in ${p.deliveryDays[0]}–${p.deliveryDays[1]} days.</span>` : '';
    $('#askBtn').href = G.wa(`Hi! I'm looking at the ${p.name}${z ? ` in size ${z}` : ''}. ${location.href}\nMy question: `);
  }
  $('.sz-row').addEventListener('click', e => {
    const b = e.target.closest('.sz'); if (!b) return;
    const z = b.dataset.s;
    if (b.classList.contains('out')) {
      $('.ps-msg').innerHTML = `<span class="notify">Sold out in ${z}. <a href="${G.wa(`Hi! Please let me know when the ${p.name} is back in size ${z}.`)}" target="_blank" rel="noopener">Notify me on WhatsApp</a></span>`;
      return;
    }
    setSel(z);
  });
  setSel(sel);
  $('#fmsBtn').onclick = () => G.sizeFinder(z => { if (p.stock[z] > 0) setSel(z); else { $('.ps-msg').innerHTML = `<span class="notify">We recommend ${z}, which is sold out in this piece. <a target="_blank" rel="noopener" href="${G.wa(`Hi! Please let me know when the ${p.name} is back in size ${z}.`)}">Notify me</a></span>`; } $$('.sz').forEach(b => b.querySelector('.mine-dot') && b.querySelector('.mine-dot').remove()); const t = $(`.sz[data-s="${z}"]`); if (t) t.insertAdjacentHTML('beforeend', '<i class="mine-dot" aria-hidden="true"></i>'); }, p);
  $('#chartBtn').onclick = sizeChart;

  function sizeChart() {
    let unit = G.store.get('unit', 'in'), tab = 'body';
    const rows = GTSize.chart.sizes.filter(r => sizes.includes(r.size));
    const kl = p.category === 'Kurti Sets' || p.category === 'Co-ord Sets' ? GTSize.chart.typicalLengths.kurti : sil === 'anarkali' ? GTSize.chart.typicalLengths.anarkali : GTSize.chart.typicalLengths.kurta;
    const s = G.sheet(`<p class="eyebrow">Size chart · ${esc(p.name)}</p><h2 class="h2">Find your row</h2>
      <div class="sc-bar"><div class="seg" role="tablist"><button role="tab" data-t="body" aria-selected="true">Body</button><button role="tab" data-t="garment" aria-selected="false">Garment</button><button role="tab" data-t="how" aria-selected="false">How to measure</button></div>
      <div class="seg sm"><button data-u="in" aria-pressed="${unit === 'in'}">in</button><button data-u="cm" aria-pressed="${unit === 'cm'}">cm</button></div></div>
      <div class="sc-body"></div>`, { label: 'Size chart' });
    const body = $('.sc-body', s.el);
    const cv = v => unit === 'cm' ? Math.round(v * 2.54) : v;
    function draw() {
      if (tab === 'how') {
        body.innerHTML = `<div class="how"><svg viewBox="0 0 120 220" aria-hidden="true"><circle cx="60" cy="22" r="13"/><path d="M38 44h44l6 60-8 4 4 90H36l4-90-8-4z"/><path class="m" d="M34 70h52M38 96h44M34 122h52M40 44h40"/></svg>
          <ol><li><b>Bust:</b> around the fullest part, tape level under the arms.</li><li><b>Waist:</b> your natural waist, just above the navel.</li><li><b>Hip:</b> around the fullest part of the hips.</li><li><b>Shoulder:</b> seam to seam across the back.</li></ol>
          <p class="hint">No tape? Lay a kurta that fits you well flat, measure across the chest and double it. WhatsApp it to us and we'll confirm your size.</p></div>`;
        return;
      }
      const head = tab === 'body' ? ['Size', 'Bust', 'Waist', 'Hip', 'Shoulder'] : ['Size', 'Bust', 'Waist', 'Hip', 'Kurta length'];
      body.innerHTML = `<div class="sc-scroll"><table class="sc"><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => {
        const v = tab === 'body' ? (unit === 'cm' ? [r.cm.bust, r.cm.waist, r.cm.hip, r.cm.shoulder] : [r.bust, r.waist, r.hip, r.shoulder]) : (() => { const g = GTSize.garment(r, sil); return [cv(g.bust), cv(g.waist), cv(g.hip), cv(kl)]; })();
        return `<tr class="${r.size === (sel || my) ? 'hl' : ''}"><th scope="row">${r.size}</th>${v.map(x => `<td>${x}</td>`).join('')}</tr>`;
      }).join('')}</tbody></table></div><p class="hint">${tab === 'body' ? 'Your body measurements. Pick the row that matches your bust and waist.' : `Measurements of the finished ${sil === 'anarkali' ? 'Anarkali' : 'kurta'} (body + ease). Pant length ${cv(38)}, dupatta ${GTSize.chart.typicalLengths.dupatta} in.`} Side seams carry 1.5" extra for alterations.</p>`;
    }
    $$('[data-t]', s.el).forEach(b => b.onclick = () => { tab = b.dataset.t; $$('[data-t]', s.el).forEach(x => x.setAttribute('aria-selected', x === b)); draw(); });
    $$('[data-u]', s.el).forEach(b => b.onclick = () => { unit = b.dataset.u; G.store.set('unit', unit); $$('[data-u]', s.el).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
    draw();
  }

  /* ---------- add to bag ---------- */
  function add() {
    if (!sel) { const box = $('#sizes'); box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); $('.ps-msg').innerHTML = '<span class="err">Pick a size first, or tap Find my size.</span>'; box.scrollIntoView({ behavior: G.reduce ? 'auto' : 'smooth', block: 'center' }); return; }
    GTCart.add(p.id, { size: sel }); G.Drawer.open(p.id);
  }
  $('#addBtn').onclick = add; $('#sbAdd').onclick = add;
  $('.p-heart').onclick = e => { const on = GTCart.wishToggle(p.id); e.currentTarget.setAttribute('aria-pressed', on); G.toast(on ? 'Saved to your wishlist' : 'Removed from wishlist'); };
  $('.p-cmp').onclick = () => G.Compare.toggle(p.id);

  /* ---------- delivery ---------- */
  function check() {
    const v = $('#pin').value.trim(), r = GTDelivery.estimate(v, p), o = $('.pin-out');
    if (!r.ok) { o.innerHTML = `<span class="err">${esc(r.text)}</span>`; return; }
    G.store.set('pin', v);
    o.innerHTML = `<b>Arrives ${GTDelivery.fmtDate(r.from)} – ${GTDelivery.fmtDate(r.to)}</b> to ${esc(r.city)} · COD available · ${p.price >= D.settings.freeShipAt ? 'Free delivery' : `Free delivery above ${fmt(D.settings.freeShipAt)}`}`;
  }
  $('#pinBtn').onclick = check; $('#pin').addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
  if (pin0) check();

  /* ---------- complete the look ---------- */
  const ctl = D.products.filter(x => x.id !== p.id && (bridal ? x.category === 'Bridal' : x.category !== 'Bridal'))
    .map(x => ({ x, s: (G.colorOf(x).mood === mood ? 2 : 0) + ((x.occasion || []).some(o => (p.occasion || []).includes(o)) ? 1 : 0) + (x.category !== p.category ? 1.5 : 0) + (x.bestseller ? .5 : 0) }))
    .sort((a, b) => b.s - a.s).slice(0, 4).map(o => o.x);
  $('#ctl').innerHTML = ctl.map(x => G.card(x)).join('');

  /* ---------- sticky bar (mobile) ---------- */
  const sb = $('#sbar');
  if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < 0; sb.classList.toggle('on', on); sb.setAttribute('aria-hidden', !on); $('#sbAdd').tabIndex = on ? 0 : -1; }).observe($('#ctaMain'));
  G.Compare.sync();
})();
