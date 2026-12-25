/* Design 04 · Home: the 4-tap style quiz, colour spectrum, reels, rails. */
(function () {
  'use strict';
  const G = window.GT4, D = window.GT_DATA, { $, $$, esc, img, fmt, I } = G;
  const P = D.products, nonBridal = P.filter(p => p.category !== 'Bridal');
  const root = $('#studio');

  /* ---------- quiz definition ---------- */
  const thumb = id => img((G.byId(id) || {}).thumb || '');
  const SV = {
    flare: '<svg viewBox="0 0 60 90" aria-hidden="true"><circle cx="30" cy="9" r="5"/><path d="M25 17h10l-1.5 15h-7z"/><path d="M26.5 32 11 80q19 7 38 0L33.5 32"/><path d="M22 52q8 3 16 0M17 66q13 4 26 0"/></svg>',
    straight: '<svg viewBox="0 0 60 90" aria-hidden="true"><circle cx="30" cy="9" r="5"/><path d="M24 17h12l2.5 46h-17z"/><path d="M25 63l-1 22M35 63l1 22M27 63v22M33 63v22"/><path d="M30 17v12"/></svg>',
    coord: '<svg viewBox="0 0 60 90" aria-hidden="true"><circle cx="30" cy="9" r="5"/><path d="M24 17h12l2 26H22z"/><path d="M23 43 17 85h11l2-30 2 30h11l-6-42"/></svg>',
    any: '<svg viewBox="0 0 60 90" aria-hidden="true"><path d="M30 22l4 14 14 4-14 4-4 14-4-14-14-4 14-4z"/><path d="M46 60l1.6 5 5 1.6-5 1.6L46 73l-1.6-4.8-5-1.6 5-1.6z"/><path d="M15 14l1.2 3.6 3.6 1.2-3.6 1.2L15 24l-1.2-3.6-3.6-1.2 3.6-1.2z"/></svg>'
  };
  const STEPS = [
    { key: 'occ', q: 'What are you dressing for?', type: 'photo', opts: [
      { v: 'everyday', t: 'Everyday & office', s: 'Easy, breathable', im: thumb('mint-buti-kurti-set') },
      { v: 'festive', t: 'Festive & pooja', s: 'Diwali to Bathukamma', im: thumb('golden-bloom-anarkali-set') },
      { v: 'guest', t: 'Wedding guest', s: 'Sangeet, reception', im: thumb('emerald-noor-sharara-set') },
      { v: 'bride', t: 'My own wedding', s: 'Bridal, by appointment', im: img('img/stock/bridal-red-lehenga-1-sm.webp') }] },
    { key: 'mood', q: 'Pick a colour mood.', type: 'mood', opts: Object.entries(G.MOODS).map(([v, m]) => ({ v, t: m.label, sw: m.sw })) },
    { key: 'sil', q: 'Which shape feels like you?', type: 'sil', opts: [
      { v: 'flare', t: 'Anarkali flare', s: 'Fitted top, twirl below' }, { v: 'straight', t: 'Straight suit', s: 'Long kurta, clean lines' },
      { v: 'coord', t: 'Co-ord & easy sets', s: 'Relaxed, modern' }, { v: 'any', t: 'Surprise me', s: 'Show me everything' }] },
    { key: 'size', q: 'And your size?', type: 'size' }
  ];
  let a = {}, step = 0;

  /* ---------- live count + moodboard ---------- */
  function ranked(ans) {
    const x = Object.assign({ occ: 'festive' }, ans);
    return G.buildEdit(x, 40);
  }
  function liveInfo() {
    if (!a.occ) return { n: nonBridal.length, top: [P[12], P[29], P[22]], label: 'pieces on the rail' };
    const r = ranked(a), strong = r.filter(x => x.m.pct >= 75);
    return { n: strong.length || r.length, top: r.slice(0, 3).map(x => x.p), label: strong.length ? 'strong matches' : 'pieces match' };
  }
  const BOARD0 = ['golden-bloom-anarkali-set', 'rajwadi-peacock-suit', 'blush-marigold-co-ord-kurti', 'emerald-noor-sharara-set', 'pista-haldi-kurti-set'];
  function boardIds() { return a.occ ? ranked(a).slice(0, 5).map(x => x.p.id) : BOARD0; }
  function paintBoard() {
    const b = $('.st-board', root); if (!b) return;
    const ids = boardIds();
    $$('figure', b).forEach((f, i) => {
      const p = G.byId(ids[i]); if (!p) { f.style.opacity = 0; return; }
      f.style.opacity = '';
      const im = $('img', f), src = img(i === 0 ? p.images[0] : p.thumb);
      if (im.getAttribute('src') === src) return;
      f.classList.add('swap');
      setTimeout(() => { im.src = src; im.alt = p.name; $('figcaption', f).textContent = p.name; f.classList.remove('swap'); }, G.reduce ? 0 : 220);
    });
  }

  /* ---------- render quiz ---------- */
  function shell() {
    root.innerHTML = `<div class="st-wrap">
      <div class="st-left">
        <p class="eyebrow light">GoodThreads by Bansal's · Your personal stylist</p>
        <h1 class="st-h">Four taps to <em>your</em> edit.</h1>
        <p class="st-sub">Tell us the occasion, the colours you love, the shape you like and your size. We'll pull the pieces that suit you, like we do at the boutique.</p>
        <div class="qcard" id="qcard" aria-live="polite"></div>
      </div>
      <div class="st-board" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<figure class="bf bf${i}"><img alt="" width="480" height="600" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}><figcaption></figcaption></figure>`).join('')}<span class="bd-tag">Live moodboard</span></div>
    </div>`;
    paintBoard();
  }
  function renderStep(dir = 1) {
    const s = STEPS[step], c = $('#qcard'), li = liveInfo();
    const opts = s.type === 'size' ? sizeOpts() : s.opts.map((o, i) => {
      const on = a[s.key] === o.v ? ' aria-pressed="true"' : ' aria-pressed="false"';
      if (s.type === 'photo') return `<button class="opt opt-photo" data-v="${o.v}"${on} style="--i:${i}"><img src="${o.im}" alt="" width="480" height="600"><span class="o-t">${o.t}</span><span class="o-s">${o.s}</span><i class="tick" aria-hidden="true"></i></button>`;
      if (s.type === 'mood') return `<button class="opt opt-mood" data-v="${o.v}"${on} style="--i:${i}"><span class="pal">${o.sw.map(x => `<i style="--c:${x}"></i>`).join('')}</span><span class="o-t">${o.t}</span><i class="tick" aria-hidden="true"></i></button>`;
      return `<button class="opt opt-sil" data-v="${o.v}"${on} style="--i:${i}">${SV[o.v]}<span class="o-t">${o.t}</span><span class="o-s">${o.s}</span><i class="tick" aria-hidden="true"></i></button>`;
    }).join('');
    c.innerHTML = `<div class="q-top">
        <span class="q-step"><b>0${step + 1}</b>/04</span>
        <div class="q-tape" aria-hidden="true"><span style="width:${(step + 1) * 25}%"></span></div>
        <span class="q-live"><span class="stack">${li.top.map(p => `<img src="${img(p.thumb)}" alt="" width="28" height="35">`).join('')}</span><b>${li.n}</b> ${li.label}</span>
      </div>
      <h2 class="q-h">${s.q}</h2>
      <div class="q-opts q-${s.type} ${dir < 0 ? 'back' : ''}" role="group" aria-label="${esc(s.q)}">${opts}</div>
      <div class="q-foot">${step ? '<button class="link q-back">Back</button>' : '<span class="q-note">Takes 20 seconds. No sign-up.</span>'}${step === 3 ? '' : `<span class="q-pips" aria-hidden="true">${STEPS.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</span>`}</div>`;
    $$('.opt[data-v]', c).forEach(b => b.onclick = () => pick(s.key, b.dataset.v, b));
    const bk = $('.q-back', c); if (bk) bk.onclick = () => { step--; renderStep(-1); };
    if (s.type === 'size') bindSize();
  }
  function sizeOpts() {
    const my = a.size || GTSize.mySize();
    const avail = z => P.filter(p => (a.occ === 'bride' || p.category !== 'Bridal') && p.stock[z] > 0).length;
    return `<div class="sz-grid">${G.SIZE_ORDER.map(z => `<button class="opt opt-size" data-sz="${z}" aria-pressed="${z === my}"${avail(z) ? '' : ' disabled'}><b>${z}</b><small>${avail(z) ? avail(z) + ' pieces' : 'Ask us'}</small></button>`).join('')}</div>
      ${my && !a.size ? `<p class="q-rem">We remembered <b>${my}</b> from last time. Tap it to confirm.</p>` : ''}
      <div class="sz-act"><button class="btn btn-line-light fms">${I.spark} Find my size</button><button class="link sz-skip">Skip, show every size</button></div>`;
  }
  function bindSize() {
    const c = $('#qcard');
    $$('[data-sz]', c).forEach(b => b.onclick = () => { $$('[data-sz]', c).forEach(x => x.setAttribute('aria-pressed', x === b)); a.size = b.dataset.sz; setTimeout(finish, G.reduce ? 0 : 280); });
    $('.fms', c).onclick = () => G.sizeFinder(sz => { a.size = sz; finish(); });
    $('.sz-skip', c).onclick = () => { a.size = null; finish(); };
  }
  function pick(key, v, btn) {
    a[key] = v;
    $$('.opt', btn.parentNode).forEach(x => x.setAttribute('aria-pressed', x === btn));
    paintBoard();
    setTimeout(() => { step++; renderStep(1); const c = $('#qcard'), r = c.getBoundingClientRect(); if (r.top < 60 || r.top > innerHeight * .6) c.scrollIntoView({ behavior: G.reduce ? 'auto' : 'smooth', block: 'start' }); }, G.reduce ? 0 : 320);
  }

  /* ---------- the reveal ---------- */
  function finish() {
    const edit = G.Edit.save(a);
    G.refreshHeader();
    if (G.reduce) return reveal(edit, false);
    const c = $('#qcard');
    const pics = edit.slice(0, 5).map(x => `<img src="${img(x.p.thumb)}" alt="" width="60" height="75">`).join('');
    c.innerHTML = `<div class="styling"><div class="fan">${pics}</div><p class="st-l">Pulling pieces from the rail…</p><div class="q-tape sweep"><span></span></div></div>`;
    setTimeout(() => reveal(edit, false), 1500);
  }
  function reveal(edit, returning) {
    const e = G.Edit.get();
    const ans = e ? e.a : a;
    const fresh = edit.filter(x => x.p.isNew && !G.viewed.list().includes(x.p.id)).length;
    const title = returning ? (fresh ? `Welcome back. Your edit has ${fresh} new piece${fresh > 1 ? 's' : ''}.` : 'Welcome back. Your edit is waiting.') : 'Your edit';
    root.classList.add('is-reveal');
    root.innerHTML = `<div class="st-wrap reveal">
      <div class="rv-head">
        <p class="eyebrow light">${returning ? 'Saved on this phone' : 'Styled for you, just now'}</p>
        <h1 class="st-h rv-title">${esc(title)}</h1>
        <ul class="rv-chips" aria-label="Your answers">${G.Edit.summary(ans).map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        <p class="st-sub">${edit.length ? `${edit.length} pieces, ranked by how well they match. Each one says why.` : 'Nothing in that size right now. WhatsApp us and we will find or make one for you.'}</p>
        <div class="btn-row"><a class="btn btn-brass" href="shop.html?sort=match">See every match</a><button class="btn btn-ghost-light q-redo">Retake the quiz</button></div>
      </div>
      <div class="rv-rail" role="list">${edit.map((x, i) => ecard(x, i)).join('')}</div>
    </div>`;
    $('.q-redo', root).onclick = () => { a = {}; step = 0; root.classList.remove('is-reveal'); shell(); renderStep(); root.scrollIntoView({ behavior: G.reduce ? 'auto' : 'smooth' }); };
    requestAnimationFrame(() => { root.classList.add('go'); countUp(); });
    if (!returning) root.scrollIntoView({ behavior: G.reduce ? 'auto' : 'smooth', block: 'start' });
    G.Compare.sync();
  }
  function ecard(x, i) {
    const p = x.p, m = x.m, pc = G.off(p), isNew = p.isNew && !G.viewed.list().includes(p.id);
    return `<article class="ecard" data-id="${p.id}" role="listitem" style="--d:${i}">
      <a class="e-media" href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="480" height="600"></a>
      <div class="ring" aria-label="${m.pct}% match"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="rb" cx="22" cy="22" r="19"/><circle class="rf" cx="22" cy="22" r="19" style="--p:${m.pct / 100}"/></svg><b data-to="${m.pct}">${G.reduce ? m.pct : 0}</b><small>%</small></div>
      ${isNew ? '<span class="e-new">New</span>' : ''}
      <button class="c-heart" aria-label="Save ${esc(p.name)} to wishlist" aria-pressed="${GTCart.wishHas(p.id)}">${I.heart}</button>
      <div class="e-body"><span class="e-rank">No. ${i + 1} match</span><a class="e-name" href="product.html?id=${p.id}">${esc(p.name)}</a>
        <p class="e-why">${esc(m.reason)}</p>
        <div class="e-foot"><span class="price"><b>${fmt(p.price)}</b>${pc ? `<s>${fmt(p.mrp)}</s>` : ''}</span><button class="c-cmp" aria-label="Compare ${esc(p.name)}" aria-pressed="${G.Compare.has(p.id)}">${I.cmp}<span>Compare</span></button></div>
      </div></article>`;
  }
  function countUp() {
    if (G.reduce) return;
    $$('.ring b', root).forEach((b, i) => {
      const to = +b.dataset.to, t0 = performance.now() + 250 + i * 110, dur = 900;
      const tick = t => { const k = Math.min(1, Math.max(0, (t - t0) / dur)); b.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- start ---------- */
  const saved = G.Edit.get();
  if (saved) { a = saved.a; reveal(G.buildEdit(saved.a), true); }
  else { shell(); renderStep(); }

  /* ---------- category circles ---------- */
  const catImg = { 'Suit Sets': 'rani-meadow-ensemble', 'Anarkali Sets': 'golden-bloom-anarkali-set', 'Kurti Sets': 'mustard-gulnaar-kurti-set', 'Co-ord Sets': 'design-1', 'Sharara Sets': 'emerald-noor-sharara-set', 'Plus Size': 'plus-4', Bridal: 'bridal-noor-e-gulab-bridal-lehenga' };
  const short = { 'Suit Sets': 'Suit sets', 'Anarkali Sets': 'Anarkalis', 'Kurti Sets': 'Kurti sets', 'Co-ord Sets': 'Co-ords', 'Sharara Sets': 'Shararas', 'Plus Size': 'Plus size', Bridal: 'Bridal' };
  $('#cats').innerHTML = [`<a class="cat" href="shop.html?sort=new"><span class="cat-i"><img src="${thumb('rajwadi-peacock-suit')}" alt="" width="80" height="80"></span>New in</a>`]
    .concat(D.categories.map(c => `<a class="cat" href="shop.html?cat=${encodeURIComponent(c)}"><span class="cat-i"><img src="${thumb(catImg[c])}" alt="" width="80" height="80"></span>${short[c] || c}</a>`))
    .concat([`<a class="cat" href="shop.html?max=2499"><span class="cat-i cat-p">₹2,499</span>Under ₹2.5k</a>`]).join('');

  /* ---------- colour spectrum ---------- */
  const spec = G.spectrum();
  $('#band').innerHTML = spec.map((c, i) => `<button class="sw-b${c.multi ? ' multi' : ''}" data-c="${esc(c.name)}" style="--c:${c.hex};--i:${i}" aria-pressed="false"><span class="sw-n">${esc(c.name)}</span><span class="sw-k">${c.count}</span></button>`).join('');
  $('#moods').innerHTML = Object.entries(G.MOODS).map(([k, m]) => `<button class="mood-chip" data-m="${k}" aria-pressed="false"><span class="pal">${m.sw.map(x => `<i style="--c:${x}"></i>`).join('')}</span>${m.label}</button>`).join('');
  function showColour(list, label, href) {
    $('#bandRes').innerHTML = `<div class="br-head"><p><b>${list.length}</b> piece${list.length === 1 ? '' : 's'} in ${esc(label)}</p><a class="link" href="${href}">See all</a></div><div class="rail cards-rail mini-rail">${list.slice(0, 8).map(p => G.card(p)).join('')}</div>`;
    G.Compare.sync();
  }
  $('#band').addEventListener('click', e => {
    const b = e.target.closest('.sw-b'); if (!b) return;
    $$('.sw-b').forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.mood-chip').forEach(x => x.setAttribute('aria-pressed', false));
    $('#band').classList.add('picked');
    const n = b.dataset.c; showColour(P.filter(p => G.colorName(p) === n), n.toLowerCase(), `shop.html?color=${encodeURIComponent(n)}`);
  });
  $('#moods').addEventListener('click', e => {
    const b = e.target.closest('.mood-chip'); if (!b) return;
    const k = b.dataset.m; $$('.mood-chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    $$('.sw-b').forEach(x => x.setAttribute('aria-pressed', G.COLORS[x.dataset.c].mood === k)); $('#band').classList.add('picked');
    showColour(nonBridal.filter(p => G.colorOf(p).mood === k), G.MOODS[k].label.toLowerCase(), `shop.html?mood=${k}`);
  });
  // start with a pre-picked shade so the band shows what it does
  const ed = G.Edit.get(), m0 = $(`.mood-chip[data-m="${(ed && ed.a.mood) || 'jewel'}"]`);
  if (m0) { m0.click(); const on = $('.sw-b[aria-pressed="true"]'), band = $('#band'); if (on) band.scrollLeft = on.offsetLeft - 20; }

  /* ---------- reels ---------- */
  $('#reels').innerHTML = D.videos.map(v => {
    const p = v.productId && G.byId(v.productId);
    return `<article class="reel-card">${G.reel(v)}<div class="rc-cap"><p>${esc(v.title)}</p>${p ? `<a class="rc-shop" href="product.html?id=${p.id}">Shop this look <span>${fmt(p.price)}</span></a>` : `<a class="rc-shop" href="https://instagram.com/goodthreadsss" target="_blank" rel="noopener">More on Instagram</a>`}</div></article>`;
  }).join('');
  G.bindReels($('#reels'));

  /* ---------- occasions ---------- */
  const OC = [['Everyday', 'Everyday', 'mint-buti-kurti-set', 'Cotton-soft, desk to dinner'], ['Office', 'Office', 'magenta-gulnaar-kurti-set', 'Sharp kurti sets'], ['Festive', 'Festive', 'rajwadi-peacock-suit', 'Pooja, Diwali, Bathukamma'], ['Wedding Guest', 'Wedding guest & sangeet', 'olive-rangoli-anarkali-set', 'Flare, shimmer, twirl']];
  $('#occ').innerHTML = OC.map(([k, t, id, s], i) => { const p = G.byId(id); return `<a class="occ-tile rv" style="--d:${i}" href="shop.html?occ=${encodeURIComponent(k)}"><img src="${img(p.images[0])}" alt="" width="1080" height="1350" loading="lazy"><span class="ot-t">${t}</span><span class="ot-s">${s} · ${P.filter(x => (x.occasion || []).includes(k)).length} pieces</span></a>`; }).join('');

  /* ---------- rails ---------- */
  $('.cmp-hint').innerHTML = `${I.cmp}<p><b>Torn between two?</b> Tap <span class="kbd">Compare</span> on any two pieces for a side-by-side of price, fabric, fit, sizes and delivery.</p>`;
  $('#newIn').innerHTML = P.filter(p => p.isNew && p.category !== 'Bridal').slice(0, 8).map(p => G.card(p)).join('');
  $('#loved').innerHTML = P.filter(p => p.bestseller).slice(0, 8).map(p => G.card(p)).join('');
  $('#plusImg').src = img(G.byId('plus-4').images[0]); $('#plusImg').alt = 'Model in the sea green embroidered Anarkali, plus size';
  $('#diaries').innerHTML = D.customers.map((c, i) => `<figure class="diary rv" style="--r:${[-2, 1.5, -1, 2, -1.5][i % 5]}deg"><img src="${img(c.img)}" alt="${esc(c.name)} from ${esc(c.city)} wearing GoodThreads" width="400" height="500" loading="lazy"><figcaption>“${esc(c.quote)}”<span>${esc(c.name)}, ${esc(c.city)}</span></figcaption></figure>`).join('');
  $('#bookFit').href = G.wa('Hi GoodThreads! I would like to book a bridal fitting / video consultation. My wedding date is: ');
  G.Compare.sync();
})();
