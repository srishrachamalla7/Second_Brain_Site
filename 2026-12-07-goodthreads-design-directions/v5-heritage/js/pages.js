/* Heritage Handloom: page scripts */
(function () {
  const { $, $$, esc, img, off, card, priceHTML, sortSizes, WA, I, FAB, fabInfo, modal, toast, openDrawer, checkoutModal, byId } = HG;
  const D = GT_DATA, C = GTCart, B = D.brand, P = D.products;
  const page = document.body.dataset.page, main = $('#main');
  const short = f => f.replace(' with net dupatta', '');
  const stars = r => '★★★★★'.slice(0, Math.round(r)) + '☆☆☆☆☆'.slice(0, 5 - Math.round(r));
  const fabrics = () => { const m = {}; P.forEach(p => m[p.fabric] = (m[p.fabric] || 0) + 1); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
  const fabTile = ([f, n]) => { const i = fabInfo(f); return `<a class="fab" href="shop.html?fabric=${encodeURIComponent(f)}"><span class="fab-sw" style="background:${i.s}"></span><em>${n} pieces</em><b>${esc(short(f))}</b><span class="n">${esc(i.n)}</span></a>`; };
  const ornament = '<div class="ornament" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><path d="M8 0l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/></svg></div>';
  const trustItems = [[I.truck, 'Ships pan-India', 'Free above ' + C.fmt(D.settings.freeShipAt)], [I.swap, '7-day easy exchange', 'Size not right? We swap it'], [I.cod, 'COD available', 'Or UPI, cards, net banking'], [I.cut, 'Free alterations', 'At our Hanamkonda boutique']];
  const trustStrip = () => `<section class="trust" aria-label="Our promises"><div class="wrap"><ul>${trustItems.map(([ic, a, b]) => `<li>${ic}<span><b>${a}</b><br>${b}</span></li>`).join('')}</ul></div></section>`;
  const bestsellers = () => { const b = P.filter(p => p.bestseller && p.category !== 'Bridal'); return b.concat(P.filter(p => !p.bestseller && p.category !== 'Bridal').sort((x, y) => y.reviewCount - x.reviewCount)).slice(0, 8); };
  const newest = () => P.filter(p => p.isNew && p.category !== 'Bridal').slice(0, 8);
  const reveal = () => { $$('main section, .step, .diary').forEach(e => e.classList.add('rv-in')); window.GT_REVEAL(); };


  /* ---------- reels: autoplay in view, max 2 playing, reduced-motion = poster + play button ---------- */
  const reduceMo = matchMedia('(prefers-reduced-motion:reduce)').matches, playing = [];
  const PLAY = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const vidEl = (v, cls) => `<div class="reel ${cls || ''}" data-reel><video muted playsinline loop preload="none" poster="${img(v.poster)}" src="${img(v.src)}" aria-label="${esc(v.title)}"></video><button class="reel-play" aria-label="Play or pause: ${esc(v.title)}">${PLAY}</button></div>`;
  const stop = v => { v.pause(); const i = playing.indexOf(v); if (i > -1) playing.splice(i, 1); v.parentNode.classList.remove('on'); };
  const start = v => { if (playing.includes(v)) return; while (playing.length >= 2) stop(playing[0]); const pr = v.play(); playing.push(v); v.parentNode.classList.add('on'); pr && pr.catch(() => stop(v)); };
  const initReels = root => {
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = e.target.querySelector('video'); if (e.isIntersecting && e.intersectionRatio >= .5) { if (!reduceMo && !v.dataset.paused) start(v); } else stop(v); }), { threshold: [0, .5] }) : null;
    $$('[data-reel]', root).forEach(r => {
      const v = r.querySelector('video'), b = r.querySelector('.reel-play');
      b.addEventListener('click', () => { if (playing.includes(v)) { v.dataset.paused = 1; stop(v); } else { delete v.dataset.paused; start(v); } });
      io && io.observe(r);
    });
  };

  /* ---------- HOME ---------- */
  function home() {
    const hp = byId('olive-rangoli-anarkali-set') || P[0];
    const cats = D.categories.map(c => ({ c, p: P.filter(p => p.category === c) }));
    const catImg = { 'Suit Sets': 'img/brand/collection-traditional.webp', 'Anarkali Sets': hp.images[3], 'Kurti Sets': 'img/brand/collection-kurti-sets.webp', 'Co-ord Sets': 'img/brand/collection-western.webp', 'Sharara Sets': byId('emerald-noor-sharara-set').images[0], 'Plus Size': byId('plus-3').images[0], 'Bridal': 'img/stock/bridal-red-lehenga-3.webp' };
    const crafts = [['Woven', 'img/stock/fabric-silk-weave-1.webp', 'Colour begins at the loom, one pass of the shuttle at a time.', 'Hand-weaving is why Indian fabric has a hand and a drape that machines cannot copy. We choose cloth that feels as good as it looks.'], ['Printed', 'img/stock/fabric-block-print-1.webp', 'A carved wooden block, inked and pressed by hand.', 'Block-printed motifs give our kurtas their quiet repeat patterns, with the tiny imperfections that tell you a person made it.'], ['Stitched', 'img/stock/fabric-hand-stitching-1.webp', 'The last mile is a needle and a patient hand.', 'Every set is finished in our Hanamkonda studio, with seams left wide so a free alteration can make it yours.']];
    main.innerHTML = `
    <section class="hero"><div class="wrap hero-grid">
      <div class="hero-copy"><p class="eyebrow">Indian wear · Hanamkonda</p>
        <h1>Woven. <i>Printed.</i> Stitched.</h1>
        <p class="tel-line"><span class="tel" lang="te">మంచి దారాలు</span><small>good threads</small></p>
        <p class="lead">Ready-to-wear suit sets, anarkalis and kurti sets in cloth you can feel the care in. Sizes S to 5XL, with free alterations in our boutique.</p>
        <div class="hero-cta"><a class="btn madder" href="shop.html">Shop the collection</a><a class="btn ghost" href="#fabrics">Shop by fabric</a></div></div>
      <div class="frame"><div class="frame-in" id="heroIn"><img src="${img(hp.images[0])}" alt="${esc(hp.name)}, worn by a GoodThreads model" width="1080" height="1350" fetchpriority="high"></div>
        <div class="hero-tag" id="heroTag"><span class="hang-str"></span><span class="hang"><b>Block print</b>${esc(short(hp.fabric))}</span></div>
        <a class="swatch-chip" href="product.html?id=${hp.id}"><i style="background-image:url('${img(hp.images[0])}');background-size:520%;background-position:49% 54%"></i><span><b>${esc(hp.name.split(' with ')[0])}</b>${C.fmt(hp.price)} · View this piece</span></a></div>
    </div></section>
    <div class="bp" aria-hidden="true"></div>
    ${trustStrip()}
    <section class="sec" id="fabrics"><div class="wrap"><div class="sec-h">${ornament}<h2>Shop by fabric</h2><p>Start with how it feels. Every fabric has a story and a season.</p></div>
      <div class="rail">${fabrics().map(fabTile).join('')}</div></div></section>
    <section class="sec craft"><div class="wrap" style="padding-block:20px"><div class="sec-h"><p class="eyebrow">The making</p><h2>Three hands touch every piece</h2><p>Craft traditions of India that our clothes are built on.</p></div>
      <div class="steps">${crafts.map(([t, im, cap, tx]) => `<div class="step"><figure><img src="${img(im)}" alt="${t}: ${esc(cap)}" width="900" height="675" loading="lazy"><figcaption>${cap}</figcaption></figure><h3>${t}</h3><p>${tx}</p></div>`).join('')}</div></div></section>
    <section class="sec reels" id="drape"><div class="wrap"><div class="sec-h"><p class="eyebrow">Worn, not just woven</p><h2>See the drape</h2><p>Our own models, in our own pieces. Watch how the cloth moves before you choose.</p></div>
      <div class="rail reel-rail">${D.videos.map(v => { const vp = v.productId && byId(v.productId); return `<figure class="reel-card"><div class="bp" aria-hidden="true"></div>${vidEl(v)}<div class="bp l" aria-hidden="true"></div><figcaption><b>${esc(v.title)}</b>${vp ? `<a href="product.html?id=${vp.id}">Shop this look</a>` : `<a href="shop.html">Browse the collection</a>`}</figcaption></figure>`; }).join('')}</div></div></section>
    <section class="sec"><div class="wrap"><div class="sec-h">${ornament}<h2>Shop by category</h2></div>
      <div class="cats">${cats.map(({ c, p }) => `<a class="cat" href="shop.html?cat=${encodeURIComponent(c)}"><div class="cat-in"><img src="${img(catImg[c])}" alt="${c}" width="540" height="675" loading="lazy"><span>${c}<small>${p.length}</small></span></div></a>`).join('')}</div>
      <div class="sec-h" style="margin:40px 0 0"><h2 style="font-size:clamp(24px,5vw,32px)">What are you dressing for?</h2></div>
      <div class="occs">${D.occasions.map(o => `<a class="occ" href="shop.html?occ=${encodeURIComponent(o)}">${I.diamond}${o}</a>`).join('')}</div></div></section>
    <section class="sec" style="padding-top:20px"><div class="wrap"><div class="sec-h"><h2>Loved most</h2></div>
      <div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="best">Bestsellers</button><button role="tab" aria-selected="false" data-tab="new">New arrivals</button></div>
      <div class="grid" id="homeGrid">${bestsellers().slice(0, 8).map(card).join('')}</div>
      <p style="text-align:center;margin-top:26px"><a class="btn ghost" href="shop.html">View all ${P.length} pieces</a></p></div></section>
    <section class="plus"><div class="wrap sec"><div class="plus-in"><div><p class="eyebrow">Our promise</p><h2>Sizes <i>S to 5XL</i><br>in every design</h2><p style="color:var(--ink-2);margin:14px 0 22px;max-width:46ch">No separate "plus" shelf, no compromise on the print or the cut. If you are between sizes, our team will help you choose over WhatsApp.</p><a class="btn" href="shop.html?cat=Plus%20Size">Shop plus size</a> <a class="link" href="${WA('Hi GoodThreads, please help me find my size.')}" style="margin-left:10px">Help me find my size</a></div>
      <div class="sizes-row" aria-label="Available sizes">${GTSize.chart.sizes.map(s => `<span>${s.size}</span>`).join('')}</div></div></div></section>
    <section class="bridal"><div class="bp l" style="position:absolute;top:10px;left:0;right:0"></div><div class="wrap sec" style="padding-top:70px;padding-bottom:70px"><div class="bridal-in">
      <div><p class="eyebrow">Bridal &amp; bridesmaids</p><h2>For the day you will<br>remember in thread</h2><p>Raw silk lehengas, reception sarees and bridal edits, finished by hand. Try them on with us, or let us fit you over video.</p><ul><li>Free fitting and alterations in Hanamkonda</li><li>Video consultation if you are out of town</li><li>Made to your measurements in 7 to 10 days</li></ul><div class="hero-cta" style="justify-content:flex-start"><a class="btn light" href="${WA('Hi GoodThreads, I would like to book a bridal fitting / video consultation.')}" target="_blank" rel="noopener">Book a fitting</a><a class="btn ghost" style="color:var(--khadi);border-color:var(--khadi)" href="shop.html?cat=Bridal">See the bridal edit</a></div></div>
      <div class="imgs"><img src="${img('img/stock/bridal-red-lehenga-1.webp')}" alt="Bride in a red embroidered lehenga" width="600" height="800" loading="lazy"><img src="${img('img/stock/bridal-maroon-lehenga-1.webp')}" alt="Maroon and gold bridal lehenga" width="600" height="800" loading="lazy"></div></div></div></section>
    <section class="sec studio" id="studio"><div class="wrap"><div class="studio-in"><figure><img src="${img('img/stock/mood-tailor-1.webp')}" alt="A tailor at her sewing machine by a window" width="600" height="750" loading="lazy"><figcaption>Where the finishing happens</figcaption></figure>
      <div><p class="eyebrow">Our story</p><h2>A boutique you can walk into,<br>and a shop you can trust online</h2><p>GoodThreads by Bansal's began on Hunter Road in Hanamkonda with one idea: Indian wear should look beautiful, fit properly and not cost a month's savings. We pick the fabrics, check the stitching and keep every size in the design.</p><p>If something is not right, bring it to us. Alterations are free, and exchanges are easy.</p>
        <dl><div><dt>Find us: </dt><dd>${esc(B.address)}</dd></div><div><dt>Open: </dt><dd>${esc(B.hours)}</dd></div></dl><a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/${encodeURIComponent('GoodThreads Hunter Road Hanamkonda')}">Get directions</a></div></div></div></section>
    <section class="sec" style="padding-top:20px"><div class="wrap"><div class="sec-h">${ornament}<h2>Customer diaries</h2><p>Real moments, worn and loved.</p></div>
      <div class="diaries">${D.customers.map(c => `<figure class="diary"><img src="${img(c.img)}" alt="${esc(c.name)} wearing GoodThreads" width="460" height="575" loading="lazy"><p>&ldquo;${esc(c.quote)}&rdquo;</p><small>${esc(c.name)}, ${esc(c.city)}</small></figure>`).join('')}</div></div></section>
    <section class="sec insta"><div class="wrap"><h2>Follow the threads</h2><p style="color:var(--ink-2);margin-bottom:18px">New arrivals, styling ideas and behind-the-scenes at <b>@${B.instagram}</b></p><a class="btn madder" href="https://instagram.com/${B.instagram}" target="_blank" rel="noopener">Open Instagram</a></div></section>`;
    // hero zoom-out
    const hi = $('#heroIn'), ht = $('#heroTag');
    const go = () => { hi.classList.add('out'); setTimeout(() => ht.classList.remove('hide'), 2200); };
    ht.classList.add('hide');
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    if (reduce) { hi.classList.add('out'); ht.classList.remove('hide'); } else { const im = hi.firstElementChild; const kick = () => requestAnimationFrame(() => setTimeout(go, 350)); im.complete ? kick() : im.addEventListener('load', kick); setTimeout(go, 2500); }
    $$('[data-tab]').forEach(b => b.addEventListener('click', () => {
      $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b));
      $('#homeGrid').innerHTML = (b.dataset.tab === 'new' ? newest() : bestsellers()).slice(0, 8).map(card).join('');
    }));
    initReels(main);
    reveal();
  }

  /* ---------- SHOP ---------- */
  function shop() {
    const q = new URLSearchParams(location.search);
    const st = { cat: q.get('cat') || '', occ: q.get('occ') || '', fabric: q.get('fabric') || '', size: q.get('size') || '', sort: q.get('sort') || 'featured', wish: q.get('wish') === '1' };
    const occs = [...new Set(P.flatMap(p => p.occurrence || p.occasion))];
    const fabs = fabrics().map(f => f[0]);
    main.innerHTML = `<div class="wrap"><div class="phead"><div class="bp" style="max-width:260px;margin:0 auto 16px" aria-hidden="true"></div><h1 id="sT">The collection</h1><p id="sP">Handpicked, ready to wear, sizes S to 5XL.</p></div>
      <div class="chips" id="catChips" role="group" aria-label="Category"></div>
      <div class="tools"><label class="field">Occasion<select id="fOcc"><option value="">All occasions</option>${occs.map(o => `<option>${o}</option>`).join('')}</select></label>
      <label class="field">Fabric<select id="fFab"><option value="">All fabrics</option>${fabs.map(f => `<option value="${esc(f)}">${esc(short(f))}</option>`).join('')}</select></label>
      <label class="field">Size<select id="fSize"></select></label>
      <label class="field">Sort by<select id="fSort"><option value="featured">Featured</option><option value="new">New arrivals</option><option value="plh">Price: low to high</option><option value="phl">Price: high to low</option><option value="rate">Top rated</option></select></label></div>
      <p class="count" id="cnt" aria-live="polite"></p><div class="grid" id="grid"></div>
      <section id="fabrics" style="padding:50px 0 30px"><div class="sec-h">${ornament}<h2>Shop by fabric</h2></div><div class="rail">${fabrics().map(fabTile).join('')}</div></section></div>`;
    const mine = GTSize.mySize();
    $('#fSize').innerHTML = `<option value="">All sizes</option>` + GTSize.chart.sizes.map(s => `<option value="${s.size}">${mine === s.size ? 'In my size: ' : ''}${s.size}</option>`).join('');
    $('#fOcc').value = st.occ; $('#fFab').value = st.fabric; $('#fSize').value = st.size; $('#fSort').value = st.sort;
    function draw() {
      const cats = ['', ...D.categories];
      $('#catChips').innerHTML = cats.map(c => `<button class="chip" aria-pressed="${st.cat === c}" data-c="${esc(c)}">${c || 'All'}</button>`).join('');
      let l = st.wish ? C.wishItems() : P.filter(p => (!st.cat || p.category === st.cat) && (!st.occ || p.occasion.includes(st.occ)) && (!st.fabric || p.fabric === st.fabric) && (!st.size || (p.sizes.includes(st.size) && p.stock[st.size] > 0)));
      const s = st.sort; l = [...l]; if (s === 'featured' && !st.wish) { const w = p => (p.bestseller ? 0 : 2) + (p.category === 'Plus Size' ? 1 : 0) + (p.category === 'Bridal' ? 5 : 0); l.sort((a, b) => w(a) - w(b)); }
      if (s === 'plh') l.sort((a, b) => a.price - b.price); else if (s === 'phl') l.sort((a, b) => b.price - a.price); else if (s === 'new') l.sort((a, b) => (b.isNew - a.isNew)); else if (s === 'rate') l.sort((a, b) => b.rating - a.rating);
      $('#sT').textContent = st.wish ? 'Your wishlist' : (st.cat || 'The collection');
      $('#sP').textContent = st.wish ? 'Pieces you have saved on this device.' : 'Handpicked, ready to wear, sizes S to 5XL.';
      $('#cnt').textContent = `${l.length} ${l.length === 1 ? 'piece' : 'pieces'}${st.size ? ` in size ${st.size}` : ''}`;
      $('#grid').innerHTML = l.length ? l.map(card).join('') : `<div class="empty" style="grid-column:1/-1"><p>${st.wish ? 'Nothing saved yet. Tap the heart on any piece.' : 'No pieces match these filters.'}</p><a class="btn ghost" href="shop.html">Clear filters</a></div>`;
      const u = new URLSearchParams(); Object.entries(st).forEach(([k, v]) => v && v !== 'featured' && u.set(k, v === true ? 1 : v));
      history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
    }
    $('#catChips').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { st.cat = b.dataset.c; st.wish = false; draw(); } });
    [['fOcc', 'occ'], ['fFab', 'fabric'], ['fSize', 'size'], ['fSort', 'sort']].forEach(([id, k]) => $('#' + id).addEventListener('change', e => { st[k] = e.target.value; st.wish = false; if (k === 'size' && e.target.value) GTSize.setMySize(e.target.value); draw(); }));
    draw(); if (location.hash === '#fabrics') $('#fabrics').scrollIntoView();
  }

  /* ---------- PRODUCT ---------- */
  const ICO = {
    wash: '<svg viewBox="0 0 24 24"><path d="M3 10h18l-2 9H5zM8 6c0-1 1-1 1-2M12 6c0-1 1-1 1-2M16 6c0-1 1-1 1-2"/></svg>',
    shade: '<svg viewBox="0 0 24 24"><path d="M4 4h16M12 4v3M6 7c0 8 3 13 6 13s6-5 6-13z"/></svg>',
    iron: '<svg viewBox="0 0 24 24"><path d="M3 18h18c0-5-3-9-8-9H8C6 9 5 11 5 13zM9 13h5"/><circle cx="19" cy="6" r="1"/></svg>',
    fold: '<svg viewBox="0 0 24 24"><path d="M4 7l8-3 8 3-8 3zM4 7v6l8 3 8-3V7M12 10v6"/></svg>'
  };
  function product() {
    const id = new URLSearchParams(location.search).get('id'); const p = byId(id) || P[0];
    document.title = `${p.name} · GoodThreads by Bansal's`;
    document.body.classList.add('has-sticky');
    const o = off(p), fit = GTSize.fitSummary(p), sizes = sortSizes(p.sizes), fi = fabInfo(p.fabric), bridal = p.category === 'Bridal';
    let sel = null, qty = 1, mine = GTSize.mySize();
    if (mine && p.sizes.includes(mine) && p.stock[mine] > 0) sel = mine;
    const fabPhoto = ['fabric-silk-texture-1', 'fabric-zari-1', 'fabric-embroidery-1', 'fabric-block-print-1'][Math.abs([...p.fabric].reduce((a, c) => a + c.charCodeAt(0), 0)) % 4];
    const sim = P.filter(x => x.id !== p.id && (bridal ? x.category === 'Bridal' : x.category !== 'Bridal')).map(x => ({ x, s: (x.occasion.some(o => p.occasion.includes(o)) ? 2 : 0) + (x.category !== p.category ? 1 : 0) + x.rating / 10 })).sort((a, b) => b.s - a.s).slice(0, 4).map(a => a.x);
    const reel = D.videos.find(v => v.productId === p.id);
    const waMsg = `Hi GoodThreads! I'd like to ask about "${p.name}" (${location.href.split('?')[0]}?id=${p.id}).`;
    main.innerHTML = `<div class="wrap"><nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / <a href="shop.html?cat=${encodeURIComponent(p.category)}">${p.category}</a></nav>
    <div class="pdp"><div class="gal"><div class="zoom-hint">Tap to zoom</div>
      <div class="gal-track" id="track" tabindex="0" aria-label="Product photos">${p.images.map((s, i) => `<button data-z="${i}" aria-label="Zoom photo ${i + 1} of ${p.images.length}"><img src="${img(s)}" alt="${esc(p.name)}, view ${i + 1}" width="1080" height="1350" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join('')}${reel ? `<div class="gal-vid" data-note="gal-reel"><div class="bp" aria-hidden="true"></div>${vidEl(reel)}<div class="bp l" aria-hidden="true"></div><p>See the drape: ${esc(reel.title)}</p></div>` : ''}</div>
      <div class="gal-dots" id="dots">${p.images.map((s, i) => `<button data-d="${i}" aria-label="Show photo ${i + 1}" aria-current="${i === 0}"><img src="${img(s)}" alt="" width="56" height="70" loading="lazy"></button>`).join('')}${reel ? `<button data-d="${p.images.length}" aria-label="Show video" aria-current="false" class="vdot"><img src="${img(reel.poster)}" alt="" width="56" height="70" loading="lazy"><i aria-hidden="true">&#9654;</i></button>` : ''}</div></div>
    <div class="info"><p class="eyebrow">${esc(p.category)} · ${esc(p.color)}</p><h1>${esc(p.name)}</h1>
      <div class="rate"><span class="stars" aria-hidden="true">${stars(p.rating)}</span><a href="#reviews">${p.rating} · ${p.reviewCount} reviews</a></div>
      <p class="price">${priceHTML(p)}</p><p class="tax">Inclusive of all taxes. ${p.mrp ? `<span class="save">You save ${C.fmt(p.mrp - p.price)}</span>` : ''}</p>
      <div class="blk" id="sizeBlk"><h3>Choose your size <button id="chartBtn">Size chart</button></h3><div class="size-chips" id="chips" role="group" aria-label="Size"></div>
        <p class="note" id="sizeNote" aria-live="polite"></p><div id="notify"></div>
        <p class="note"><button class="link" id="findBtn" style="text-decoration:underline">Not sure? Find my size</button> · ${esc(fit.text)}</p></div>
      <div class="qty-row"><div class="stepper" role="group" aria-label="Quantity"><button id="qM" aria-label="Decrease quantity">−</button><output id="qV" aria-live="polite">1</output><button id="qP" aria-label="Increase quantity">+</button></div><button class="btn madder" id="addBtn">Add to bag · <span id="addP">${C.fmt(p.price)}</span></button></div>
      <div class="pdp-actions"><div class="cta-pair"><button class="wish-btn" data-wish="${p.id}" aria-pressed="${C.wishHas(p.id)}"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5.2-9.500-10.200C1.500 7.400 3.800 4.500 6.800 4.500c2 0 3.600 1 5.200 3 1.600-2 3.200-3 5.200-3 3 0 5.300 2.900 4.300 6.300C20 15.800 12 21 12 21z"/></svg>Wishlist</button>
        <a class="wish-btn" target="_blank" rel="noopener" href="${WA(waMsg)}" style="text-decoration:none"><span style="color:#128C4A;display:inline-flex;width:20px">${I.wa}</span>Ask about this piece</a></div>
        ${bridal ? `<a class="btn" href="${WA(`Hi GoodThreads, I'd like to book a fitting / video consultation for "${p.name}".`)}" target="_blank" rel="noopener">Book a fitting / video consultation</a>` : ''}</div>
      <p class="alt-note"><span aria-hidden="true">✂</span><span><b>Free alterations</b> at our Hanamkonda boutique. ${bridal ? 'Bridal pieces are fitted to your measurements.' : 'Seams are cut with 1.5" extra to let out or take in.'}</span></p>
      <div class="blk deliv"><h3>Delivery</h3><form id="pinF"><input id="pin" inputmode="numeric" maxlength="6" placeholder="Your pincode" aria-label="Pincode" autocomplete="postal-code"><button class="btn sm ghost" type="submit">Check</button></form><p class="note" id="pinR" aria-live="polite"></p></div>
      <div class="blk"><ul class="trust-row"><li>${I.swap}7-day easy exchange</li><li>${I.cod}COD available</li><li>${I.lock}Secure UPI &amp; cards</li><li>${I.truck}Ships pan-India</li></ul></div>
      <div class="blk"><h3>The fabric story</h3><div class="fabric-card"><div class="sw" style="background:url('${img('img/stock/' + fabPhoto + '-sm.webp')}') center/cover"></div><div><span class="tag">Craft tag</span><h4>${esc(short(p.fabric))}</h4><p>${esc(fi.story)}</p><dl><div><dt>Work: </dt><dd>${esc(p.work)}</dd></div><div><dt>Feels: </dt><dd>${esc(fi.feel)}</dd></div><div><dt>You get: </dt><dd>${esc(p.pieces)}</dd></div></dl></div></div></div>
      <div class="blk"><h3>Care, as a little ritual</h3><div class="ritual"><div>${ICO.wash}Cold, gentle hand wash</div><div>${ICO.shade}Dry in the shade</div><div>${ICO.iron}Iron low, on the reverse</div><div>${ICO.fold}Fold in muslin</div></div><p class="care-txt">${esc(p.care)}</p></div>
      <div class="blk"><h3>Details &amp; fit</h3><p style="color:var(--ink-2)">${esc(p.desc)}</p><p style="margin-top:8px"><b>Fit:</b> ${esc(p.fit)}</p></div>
    </div></div>
    <section class="blk" id="reviews" style="margin-top:10px"><h3 style="font-size:26px">Reviews <small style="font-family:var(--sans);font-size:14px;color:var(--ink-2)">sample reviews</small></h3>
      <div class="rate" style="margin-bottom:6px"><span class="stars">${stars(p.rating)}</span><b>${p.rating}</b> from ${p.reviewCount} reviews</div><p><b>${esc(fit.text)}</b></p><div class="fit-bar" aria-hidden="true"><i style="width:${fit.pctTrue}%"></i></div>
      <div class="reviews" style="margin-top:16px">${p.reviews.map(r => `<article class="rv"><span class="stars">${stars(r.rating)}</span><p>${esc(r.text)}</p><small><b>${esc(r.name)}</b><span>Bought size ${esc(r.size)}</span><span>${esc(r.fit)}</span></small></article>`).join('')}</div></section>
    <section class="sec"><div class="sec-h" style="margin-bottom:20px"><h2 style="font-size:clamp(24px,5vw,34px)">Complete the look</h2></div><div class="grid">${sim.map(card).join('')}</div></section></div>
    <div class="sticky" id="sticky"><div class="p"><span>${C.fmt(p.price)}</span><small>${o ? o + '% off' : 'Free alterations'}</small></div><button class="btn madder" id="addBtn2">Add to bag</button></div>
    <div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Zoom photo"><div class="lb-top"><span id="lbN"></span><button class="ibtn" id="lbX" aria-label="Close zoom">${I.x}</button></div><div class="lb-sc" id="lbS"><img id="lbI" alt="${esc(p.name)} zoomed"></div><div class="lb-nav"><button id="lbP">Previous</button><button id="lbNx">Next</button></div></div>`;

    // sizes
    const lowMsgs = sizes.filter(s => p.stock[s] > 0 && p.stock[s] <= 3).map(s => `Only ${p.stock[s]} left in ${s}`);
    function chips() {
      $('#chips').innerHTML = sizes.map(s => { const out = !(p.stock[s] > 0); return `<button class="chip${out ? ' sold' : ''}${GTSize.mySize() === s ? ' mine' : ''}" data-s="${s}" aria-pressed="${sel === s}"${out ? ` aria-label="Size ${s}, sold out. Tap to be notified"` : ''}>${s}</button>`; }).join('');
      const n = $('#sizeNote');
      if (sel && p.stock[sel] > 0 && p.stock[sel] <= 3) { n.className = 'note warn'; n.textContent = `Only ${p.stock[sel]} left in ${sel}`; }
      else if (sel && p.stock[sel] > 3) { n.className = 'note ok'; n.textContent = `Size ${sel} is in stock.`; }
      else if (sel) { n.className = 'note warn'; n.textContent = `Size ${sel} is sold out.`; }
      else { n.className = 'note'; n.textContent = lowMsgs.length ? lowMsgs.join(' · ') : 'Select a size to continue.'; }
      if (sel && p.stock[sel] > 0) $('#notify').innerHTML = '';
    }
    chips();
    $('#chips').addEventListener('click', e => {
      const b = e.target.closest('[data-s]'); if (!b) return; sel = b.dataset.s; chips();
      if (p.stock[sel] > 0) { GTSize.setMySize(sel); mine = sel; chips(); } else {
        $('#notify').innerHTML = `<div class="notify"><b>Size ${sel} is sold out.</b> Tell us where to reach you and we will message you if it returns.<form id="nf"><input type="text" id="nfV" placeholder="Phone or email" aria-label="Phone or email" required><button class="btn sm" type="submit">Notify me</button></form></div>`;
        $('#nf').addEventListener('submit', ev => { ev.preventDefault(); $('#notify').innerHTML = `<p class="note ok">Thank you. We will let you know if ${sel} comes back. (Demo)</p>`; });
      }
    });
    const upP = () => { $('#qV').textContent = qty; $('#addP').textContent = C.fmt(p.price * qty); };
    $('#qM').onclick = () => { qty = Math.max(1, qty - 1); upP(); }; $('#qP').onclick = () => { qty = Math.min(10, qty + 1); upP(); };
    function add() {
      if (!sel || !(p.stock[sel] > 0)) { const n = $('#sizeNote'); n.className = 'note warn'; n.textContent = sel ? `Size ${sel} is sold out. Please pick another size.` : 'Please choose a size first.'; $('#sizeBlk').scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      C.add(p.id, { size: sel, color: p.color, qty }); openDrawer();
    }
    $('#addBtn').onclick = add; $('#addBtn2').onclick = add;
    // gallery
    const tr = $('#track'), dots = $$('#dots button');
    tr.addEventListener('scroll', () => { const i = Math.round(tr.scrollLeft / tr.clientWidth); dots.forEach((d, k) => d.setAttribute('aria-current', k === i)); }, { passive: true });
    $('#dots').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (b) tr.scrollTo({ left: tr.clientWidth * b.dataset.d, behavior: 'smooth' }); });
    let zi = 0; const lb = $('#lb'), lbS = $('#lbS');
    const show = i => { zi = (i + p.images.length) % p.images.length; $('#lbI').src = img(p.images[zi]); $('#lbN').textContent = `${zi + 1} / ${p.images.length}`; lbS.classList.remove('z'); };
    tr.addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) { show(+b.dataset.z); lb.classList.add('open'); $('#lbX').focus(); } });
    $('#lbX').onclick = () => lb.classList.remove('open'); $('#lbP').onclick = () => show(zi - 1); $('#lbNx').onclick = () => show(zi + 1);
    $('#lbI').addEventListener('click', e => { const r = e.target.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height; lbS.classList.toggle('z'); if (lbS.classList.contains('z')) requestAnimationFrame(() => { const im = $('#lbI'); lbS.scrollLeft = fx * im.offsetWidth - lbS.clientWidth / 2; lbS.scrollTop = fy * im.offsetHeight - lbS.clientHeight / 2; }); });
    // pincode
    const savedPin = localStorage.getItem('v5-heritage:pin');
    const chk = pin => { const r = GTDelivery.estimate(pin, p); $('#pinR').className = 'note ' + (r.ok ? 'ok' : 'warn'); $('#pinR').textContent = r.text + (r.ok && bridal ? ' Bridal pieces include fitting time.' : ''); if (r.ok) localStorage.setItem('v5-heritage:pin', pin); };
    if (savedPin) { $('#pin').value = savedPin; chk(savedPin); } else { $('#pinR').textContent = `Usually ${p.deliveryDays[0]} to ${p.deliveryDays[1]} days. Enter a pincode for your date.`; }
    $('#pinF').addEventListener('submit', e => { e.preventDefault(); chk($('#pin').value); });
    $('#chartBtn').onclick = () => sizeChart(p);
    $('#findBtn').onclick = () => findSize(p, s => { sel = s; chips(); });
    initReels($('.gal'));
    reveal();
  }

  function sizeChart(p) {
    let tab = 'body', unit = 'in'; const sil = GTSize.silhouette(p), me = GTSize.mySize();
    const draw = () => {
      const rows = GTSize.chart.sizes.filter(s => p.sizes.includes(s.size)).map(s => {
        const v = tab === 'body' ? s : Object.assign({ size: s.size }, GTSize.garment(s, sil)); const cm = x => Math.round(x * 2.54);
        const f = x => unit === 'in' ? (Math.round(x * 10) / 10) : cm(x);
        return `<tr class="${me === s.size ? 'me' : ''}"><td><b>${s.size}</b></td><td>${f(v.bust)}</td><td>${f(v.waist)}</td><td>${f(v.hip)}</td><td>${f(s.shoulder)}</td></tr>`;
      }).join('');
      $('#mB').innerHTML = `<h2 id="mT">Size chart</h2><p class="note" style="margin:0">${esc(p.fit)}</p>
        <div class="tabbar" role="tablist"><button role="tab" aria-selected="${tab === 'body'}" data-t="body">Body</button><button role="tab" aria-selected="${tab === 'garment'}" data-t="garment">Garment</button></div>
        <div class="tabbar"><button role="tab" aria-selected="${unit === 'in'}" data-u="in">Inches</button><button role="tab" aria-selected="${unit === 'cm'}" data-u="cm">Centimetres</button></div>
        <table class="sz"><thead><tr><th>Size</th><th>Bust</th><th>Waist</th><th>Hip</th><th>Shoulder</th></tr></thead><tbody>${rows}</tbody></table>
        <p class="note">${tab === 'body' ? 'Your body measurements.' : 'Finished garment measurements, including ease for a comfortable fit.'}${me ? ' Your remembered size is highlighted.' : ''}</p>
        <h3 style="font-size:18px;margin-top:16px">How to measure</h3><ol class="how"><li><b>Bust:</b> around the fullest part, tape level under the arms.</li><li><b>Waist:</b> around the narrowest part, usually just above the navel.</li><li><b>Hip:</b> around the fullest part, about 8 inches below the waist.</li><li>Stand relaxed, keep the tape snug but not tight. Between sizes? Choose the larger and we will alter it free.</li></ol>`;
    };
    HG.modal(''); draw();
    $('#mB').onclick = e => { const t = e.target.closest('[data-t],[data-u]'); if (!t) return; if (t.dataset.t) tab = t.dataset.t; if (t.dataset.u) unit = t.dataset.u; draw(); };
  }
  function findSize(p, onPick) {
    const brands = Object.keys(GTSize.chart.usualSizeMap);
    modal(`<h2 id="mT">Find my size</h2><p class="note" style="margin:0 0 12px">Enter any measurements in inches, or tell us the size you usually wear.</p>
      <form id="fsF"><div class="row3"><label class="field">Bust<input id="fB" inputmode="decimal" placeholder="e.g. 36"></label><label class="field">Waist<input id="fW" inputmode="decimal" placeholder="e.g. 30"></label><label class="field">Hip<input id="fH" inputmode="decimal" placeholder="e.g. 39"></label></div>
      <p class="note" style="text-align:center">or</p><div class="row2"><label class="field">Usual size<select id="fU"><option value="">Not sure</option>${GTSize.chart.sizes.map(s => `<option>${s.size}</option>`).join('')}</select></label><label class="field">In brand<select id="fBr">${brands.map(b => `<option>${b}</option>`).join('')}</select></label></div>
      <label class="field" style="margin-top:10px">How do you like it to fit?<select id="fP"><option value="regular">Regular</option><option value="snug">Snug</option><option value="relaxed">Relaxed</option></select></label>
      <button class="btn madder" style="width:100%;margin-top:14px" type="submit">Find my size</button></form><div id="fsR" aria-live="polite"></div>`);
    $('#fsF').addEventListener('submit', e => {
      e.preventDefault(); const n = id => parseFloat($('#' + id).value) || 0;
      const r = GTSize.find({ bust: n('fB'), waist: n('fW'), hip: n('fH'), usualSize: $('#fU').value || undefined, usualBrand: $('#fBr').value, fitPref: $('#fP').value, silhouette: GTSize.silhouette(p), reviewBias: GTSize.fitSummary(p).bias });
      if (!r) { $('#fsR').innerHTML = '<p class="note warn">Please add a measurement or choose your usual size.</p>'; return; }
      if (!r.size) { $('#fsR').innerHTML = `<div class="found"><p>${esc(r.note)}</p><a class="btn sm" style="margin-top:10px" href="${WA('Hi GoodThreads, I need a made-to-measure size.')}" target="_blank" rel="noopener">WhatsApp us</a></div>`; return; }
      const avail = p.sizes.includes(r.size) && p.stock[r.size] > 0;
      GTSize.setMySize(r.size);
      $('#fsR').innerHTML = `<div class="found"><p>We suggest</p><b>${r.size}</b>${r.alt ? ` <span>(or ${r.alt})</span>` : ''}<p style="margin-top:6px">${esc(r.note)}</p>${avail ? '' : `<p class="note warn">${r.size} is not available in this design right now. WhatsApp us and we will check.</p>`}${avail ? '<button class="btn madder sm" style="margin-top:10px" id="useS">Use size ' + r.size + '</button>' : ''}</div>`;
      const u = $('#useS'); u && u.addEventListener('click', () => { onPick(r.size); HG.closeAll(); toast(`Size ${r.size} selected and remembered`); });
    });
  }

  /* ---------- CART ---------- */
  function cart() {
    document.body.classList.add('has-sticky');
    let couponOpen = false, couponMsg = '', pinMsg = '', pinVal = localStorage.getItem('v5-heritage:pin') || '';
    const parcel = free => `<svg class="parcel" viewBox="0 0 120 100" data-free="${free}" aria-hidden="true"><ellipse cx="60" cy="94" rx="46" ry="4" fill="rgba(0,0,0,.12)"/><rect x="14" y="34" width="92" height="54" fill="#cfae82" stroke="#8a6c45"/><rect x="10" y="24" width="100" height="14" fill="#dcbf95" stroke="#8a6c45"/><path d="M20 80l5-5 5 5-5 5zM32 80l5-5 5 5-5 5z" fill="#9E3B2F" opacity=".75"/><path d="M60 24v64M14 62h92" stroke="#9E3B2F" stroke-width="2.600"/><g class="bow"><path d="M60 24c-10-16-24-12-20-4s14 6 20 4zM60 24c10-16 24-12 20-4s-14 6-20 4z" fill="#9E3B2F"/><circle cx="60" cy="24" r="4" fill="#7d2c23"/></g><g class="tagp"><path d="M60 62l22 4" stroke="#9E3B2F"/><g transform="rotate(8 88 72)"><rect x="76" y="64" width="28" height="22" fill="#F3EBDD" stroke="#8a6c45"/><circle cx="80" cy="68" r="1.600" fill="#8a6c45"/><text x="90" y="80" font-family="serif" font-size="9" fill="#2F3E5C" text-anchor="middle">GT</text></g></g></svg>`;
    function draw() {
      const its = C.items(), t = C.totals(), root = $('#cartRoot');
      if (!its.length) {
        root.innerHTML = `<div class="empty"><div style="display:grid;place-items:center">${parcel(false)}</div><h2 style="margin:12px 0 6px">Your bag is empty</h2><p>Nothing tied up yet. Start with something our customers love.</p>${C.savedItems().length ? '' : ''}<a class="btn" href="shop.html">Browse the collection</a></div>
        ${savedHTML()}<section class="sec"><div class="sec-h"><h2 style="font-size:28px">Our bestsellers</h2></div><div class="grid">${bestsellers().slice(0, 4).map(card).join('')}</div></section>`; return;
      }
      const free = t.toFreeShip <= 0, pct = Math.round(t.freeShipProgress * 100);
      const ref = its.find(l => l.product.category === 'Bridal') || its[0];
      const sug = P.filter(x => !its.some(l => l.id === x.id) && x.category !== 'Bridal' && its.some(l => x.occasion.some(o => l.product.occasion.includes(o)))).sort((a, b) => b.rating - a.rating).slice(0, 4);
      root.innerHTML = `<div class="cart-grid"><div>
        <div class="thread-bar"><p>${free ? '<b>You have free shipping.</b> Your parcel is tied with a bow.' : `Add <b>${C.fmt(t.toFreeShip)}</b> more for free shipping`}</p>
          <div class="tb-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progress to free shipping"><div class="tb-fill" style="width:calc((100% - 34px)*${t.freeShipProgress})"></div><span class="tb-needle" style="left:calc((100% - 34px)*${t.freeShipProgress})">${I.needle}</span><svg class="tb-end" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9h16v13H3zM19 13h5l4 4v5h-9z"/></svg></div></div>
        ${its.map(l => { const p = l.product; return `<div class="line-item"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="96" height="120"></a><div><div class="li-top"><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><div class="li-price">${C.fmt(l.lineTotal)}</div></div>
          <p class="li-meta">${esc(short(p.fabric))} · ${esc(p.color)}${p.mrp ? ` · <s>${C.fmt(p.mrp * l.qty)}</s>` : ''}</p>
          <div class="li-ctl"><label class="sr" for="s-${esc(l.key)}">Size</label><select id="s-${esc(l.key)}" data-size="${esc(l.key)}">${l.size ? '' : '<option value="">Choose size</option>'}${sortSizes(p.sizes).map(s => { const out = !(p.stock[s] > 0); return `<option value="${s}"${s === l.size ? ' selected' : ''}${out && s !== l.size ? ' disabled' : ''}>Size ${s}${out ? ' (sold out)' : ''}</option>`; }).join('')}</select>
          <div class="stepper" role="group" aria-label="Quantity"><button data-q="${esc(l.key)}" data-d="-1" aria-label="Decrease quantity">−</button><output>${l.qty}</output><button data-q="${esc(l.key)}" data-d="1" aria-label="Increase quantity">+</button></div></div>
          ${l.size && p.stock[l.size] > 0 && p.stock[l.size] <= 3 ? `<p class="note warn" style="margin-top:6px">Only ${p.stock[l.size]} left in ${l.size}</p>` : ''}
          <div class="li-act"><button data-save="${esc(l.key)}">Save for later</button><button data-del="${esc(l.key)}">Remove</button></div></div></div>`; }).join('')}
        ${savedHTML()}</div>
        <aside class="side"><div class="summary"><h2>Order summary</h2>
          <div class="sum-row"><span>Price (MRP)</span><span>${C.fmt(t.mrpTotal)}</span></div>
          <div class="sum-row sv"><span>Discount on MRP</span><span>− ${C.fmt(t.mrpTotal - t.subtotal)}</span></div>
          ${t.discount ? `<div class="sum-row sv"><span>Coupon ${esc(t.coupon)}</span><span>− ${C.fmt(t.discount)}</span></div>` : ''}
          <div class="sum-row"><span>Shipping</span><span>${t.shipping ? C.fmt(t.shipping) : 'Free'}</span></div>
          <div class="sum-row tot"><span>Total</span><span>${C.fmt(t.total)}</span></div>
          <p class="sum-row sv" style="justify-content:center;padding-top:10px">You save ${C.fmt(t.savings)} on this order</p>
          <div class="cart-tools">${t.coupon ? `<div class="coupon-ok"><span><b>${esc(t.coupon)}</b> applied</span><button class="link" id="cpRm" style="min-height:32px">Remove</button></div>` : `<button class="coupon-t" id="cpT" aria-expanded="${couponOpen}">Have a coupon code?</button><form class="coupon-f${couponOpen ? ' open' : ''}" id="cpF"><input id="cpV" placeholder="WELCOME10" aria-label="Coupon code" autocomplete="off"><button class="btn sm" type="submit">Apply</button></form>`}${couponMsg ? `<p class="note ${/not|Add/.test(couponMsg) ? 'warn' : 'ok'}" role="status">${esc(couponMsg)}</p>` : ''}
          <div><label class="field" for="cpin">Delivery estimate</label><form id="pF" style="display:flex;gap:8px;margin-top:4px"><input id="cpin" value="${esc(pinVal)}" inputmode="numeric" maxlength="6" placeholder="Pincode" aria-label="Pincode" style="flex:1;min-width:0;min-height:46px;padding:0 12px;border:1.5px solid var(--indigo);background:rgba(255,255,255,.55);font-size:16px"><button class="btn sm ghost" type="submit">Check</button></form><p class="note ${pinMsg.includes('by') ? 'ok' : ''}" aria-live="polite">${esc(pinMsg || `Usually ${ref.product.deliveryDays[0]} to ${ref.product.deliveryDays[1]} days.`)}</p></div></div>
          <button class="btn madder" style="width:100%;margin-top:16px" data-checkout-btn>Checkout · ${C.fmt(t.total)}</button>
          <div class="pay" aria-label="Payment options"><span>UPI</span><span>VISA</span><span>MASTERCARD</span><span>RUPAY</span><span>NET BANKING</span><span>COD</span></div>
          <ul class="mini-trust"><li>${I.swap}7-day easy exchange</li><li>${I.lock}Secure payments</li><li>${I.cut}Free alterations in Hanamkonda</li></ul></div></aside></div>
        ${sug.length ? `<section class="sec" style="padding-top:0"><div class="sec-h"><h2 style="font-size:28px">Complete the look</h2></div><div class="grid">${sug.map(card).join('')}</div></section>` : ''}
        <div class="cart-sticky"><div class="p"><span>${C.fmt(t.total)}</span><small>${free ? 'Free shipping' : '+ ' + C.fmt(t.shipping) + ' shipping'}</small></div><button class="btn madder" data-checkout-btn>Checkout</button></div>`;
      $('#parcelBox').innerHTML = parcel(free);
    }
    function savedHTML() { const s = C.savedItems(); return s.length ? `<div class="saved"><h2>Saved for later</h2>${s.map(p => `<div class="line-item"><a href="product.html?id=${p.id}"><img src="${img(p.thumb)}" alt="${esc(p.name)}" width="96" height="120"></a><div><h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3><p class="li-meta">${C.fmt(p.price)}</p><div class="li-act"><button data-move="${p.id}">Move to bag</button></div></div></div>`).join('')}</div>` : ''; }
    main.innerHTML = `<div class="wrap"><div class="cart-h"><div style="flex:1"><h1>Your bag</h1><p style="color:var(--ink-2)" id="cartCount"></p></div><div id="parcelBox"></div></div><div id="cartRoot"></div></div>`;
    const root = () => $('#cartRoot');
    document.addEventListener('click', e => {
      const t = e.target;
      let x;
      if ((x = t.closest('[data-q]'))) { const l = C.items().find(i => i.key === x.dataset.q); l && C.setQty(l.key, l.qty + +x.dataset.d); }
      else if ((x = t.closest('[data-del]'))) C.remove(x.dataset.del);
      else if ((x = t.closest('[data-save]'))) { C.saveForLater(x.dataset.save); toast('Saved for later'); }
      else if ((x = t.closest('[data-move]'))) { C.moveToCart(x.dataset.move); }
      else if (t.closest('#cpT')) { couponOpen = !couponOpen; draw(); if (couponOpen) $('#cpV').focus(); }
      else if (t.closest('#cpRm')) { C.removeCoupon(); couponMsg = ''; }
      else if (t.closest('[data-checkout-btn]')) { const miss = C.items().find(l => !l.size); if (miss) { toast(`Please choose a size for ${miss.product.name.split(' ').slice(0, 3).join(' ')}`); return; } checkoutModal(); }
    });
    root().addEventListener('change', e => { const s = e.target.closest('[data-size]'); if (!s) return; const l = C.items().find(i => i.key === s.dataset.size); if (!l || !s.value) return; C.remove(l.key); C.add(l.id, { size: s.value, color: l.color, qty: l.qty }); GTSize.setMySize(s.value); });
    root().addEventListener('submit', e => {
      e.preventDefault();
      if (e.target.id === 'cpF') { const r = C.applyCoupon($('#cpV').value.trim()); couponMsg = r.message; couponOpen = !r.ok; if (!r.ok) draw(); }
      if (e.target.id === 'pF') { pinVal = $('#cpin').value; const its = C.items(), ref = its.find(l => l.product.category === 'Bridal') || its[0]; const r = GTDelivery.estimate(pinVal, ref.product); pinMsg = r.text; if (r.ok) localStorage.setItem('v5-heritage:pin', pinVal); draw(); }
    });
    C.onChange(() => { draw(); $('#cartCount').textContent = C.count() ? `${C.count()} ${C.count() === 1 ? 'piece' : 'pieces'}, tied up with care` : ''; });
    draw(); $('#cartCount').textContent = C.count() ? `${C.count()} ${C.count() === 1 ? 'piece' : 'pieces'}, tied up with care` : '';
  }

  ({ home, shop, product, cart })[page]();
})();
