(function () {
  const { $, $$, esc, byId, I, card, reveal, wa, reelHTML, reelInit } = SA, D = GT_DATA, P = D.products;
  const tints = ['var(--blush)', 'var(--sage)', 'var(--butter-d)', 'var(--blush-d)', 'var(--sage-l)', 'var(--butter)'];

  /* hero: three arch windows */
  const hero = [['rani-meadow-ensemble', ''], ['olive-rangoli-anarkali-set', 'mid'], ['blush-marigold-co-ord-kurti', '']].map(([id, c]) => [byId(id), c]).filter(x => x[0]);
  const reel1 = D.videos[0], rp = reel1 && byId(reel1.productId);
  $('#arches').innerHTML = hero.slice(0, 2).map(([p, c], i) => `<a class="harch ${c}" style="--i:${i}" href="product.html?id=${p.id}" data-speed="${c ? .05 : i ? .1 : .02}"><div class="frame"><img src="${GT_IMG(p.images[0])}" alt="${esc(p.name)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} width="540" height="740"></div><span class="tag">${esc(p.name.split(' ').slice(0, 3).join(' '))} <i>${GTCart.fmt(p.price)}</i></span></a>`).join('') +
    (reel1 ? `<div class="harch reelarch" style="--i:2" data-speed=".1"><div class="frame">${reelHTML(reel1)}</div>${rp ? `<a class="tag" href="product.html?id=${rp.id}">Shop this look <i>${GTCart.fmt(rp.price)}</i></a>` : ''}</div>` : '');
  reelInit($('#arches'));
  const ar = $('#arches'), dots = $$('#dots i');
  // centre the middle arch on mobile
  requestAnimationFrame(() => { if (innerWidth < 960) { const m = ar.children[1]; if (m) ar.scrollLeft = 0; } });
  ar.addEventListener('scroll', () => {
    if (innerWidth >= 960) return;
    const w = ar.children[0].offsetWidth + 14, i = Math.min(2, Math.max(0, Math.round(ar.scrollLeft / w)));
    dots.forEach((d, k) => d.classList.toggle('on', k === i));
  }, { passive: true });
  // gentle parallax (desktop, motion allowed)
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
    const frames = $$('.harch'); let tick = false;
    const upd = () => { tick = false; if (innerWidth < 960) return frames.forEach(f => f.style.transform = ''); const y = Math.min(scrollY, 900); frames.forEach(f => { f.style.transform = `translateY(${-y * f.dataset.speed * 1}px)`; }); };
    addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
    // soft pointer sway on the frames
    $('.hero').addEventListener('pointermove', e => { if (innerWidth < 960 || e.pointerType !== 'mouse') return; const x = (e.clientX / innerWidth - .5) * 2; $$('.harch img').forEach((im, i) => { im.style.transform = `scale(1.06) translateX(${x * (i - 1 || 1) * -6}px)`; im.style.transition = 'transform .6s cubic-bezier(.2,.75,.2,1)'; }); });
  }

  /* marquee */
  const items = ['Free alterations in store', 'Sizes S to 5XL', '7-day easy exchange', 'COD available', 'Ships pan-India', 'Made in Hanamkonda'];
  $('#mq').innerHTML = [0, 1].map(() => items.map(t => `<span>${t}</span>`).join('')).join('');

  /* categories */
  $('#catRow').innerHTML = D.categories.map((c, i) => {
    const ps = P.filter(p => p.category === c); const p = ps[0]; if (!p) return '';
    return `<a class="cat" href="shop.html?cat=${encodeURIComponent(c)}"><div class="ph rva" style="--tint:${tints[i % tints.length]};--d:${i * .08}s"><div><img src="${GT_IMG(p.thumb)}" alt="" loading="lazy" width="150" height="200"></div></div><b>${esc(c)}</b><small>${ps.length} pieces</small></a>`;
  }).join('');

  /* occasions */
  const usedOcc = new Set();
  $('#occRow').innerHTML = D.occasions.map((o, i) => {
    const list = P.filter(p => p.occasion.includes(o)), n = list.length;
    const pick = list.find(p => !usedOcc.has(p.id) && p.category !== 'Bridal') || list.find(p => !usedOcc.has(p.id)) || list[0];
    if (pick) usedOcc.add(pick.id);
    const ph = pick ? `<img src="${GT_IMG(pick.thumb)}" alt="" loading="lazy" width="600" height="800">` : '';
    return `<a class="rv${pick ? ' has-img' : ''}" style="--tint:${tints[(i + 1) % tints.length]};--d:${i * .07}s;min-height:${150 + (i % 3) * 26}px" href="shop.html?occ=${encodeURIComponent(o)}">${ph}<b>${esc(o)}</b><small>${n} ${n === 1 ? "piece" : "pieces"}</small></a>`;
  }).join('');

  /* best / new */
  const lists = { best: P.filter(p => p.bestseller && p.category !== 'Bridal'), new: P.filter(p => p.isNew && p.category !== 'Bridal') };
  const draw = k => { $('#bestGrid').innerHTML = lists[k].slice(0, 8).map(card).join(''); reveal($('#bestGrid')); };
  draw('best');
  $$('[data-tab]').forEach(b => b.onclick = () => { $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); draw(b.dataset.tab); });

  /* soft moments: reels in arches */
  $('#moments').innerHTML = D.videos.slice(1).map((v, i) => { const pr = v.productId && byId(v.productId); return `<figure class="mo rv" style="--d:${i * .07}s"><div class="mph">${reelHTML(v)}</div><figcaption><b>${esc(v.title)}</b>${pr ? `<a class="link" href="product.html?id=${pr.id}">Shop this look · ${GTCart.fmt(pr.price)}</a>` : '<span>From our studio</span>'}</figcaption></figure>`; }).join('');
  reelInit($('#moments'));

  /* plus */
  const pl = byId('plus-3') || P.find(p => p.category === 'Plus Size');
  $('#plusImg').src = GT_IMG(pl.images[0]); $('#plusImg').alt = pl.name; $('#plusImg').style.cssText = 'object-position:50% 20%';
  $('#szRow').innerHTML = GTSize.chart.sizes.map(s => `<span>${s.size}</span>`).join('');

  /* story */
  $('#stImg1').src = GT_IMG(D.heroes[3]); $('#stImg2').src = GT_IMG(D.collections.traditional);
  $('#stImg2').style.objectPosition = '50% 40%';

  /* diaries */
  $('#dr').innerHTML = D.customers.map((c, i) => `<figure class="rv" style="--d:${i * .08}s"><div class="ph"><img src="${GT_IMG(c.img)}" alt="${esc(c.name)} from ${esc(c.city)} wearing GoodThreads" loading="lazy" width="260" height="364"></div><figcaption><q>${esc(c.quote)}</q><cite>${esc(c.name)}, ${esc(c.city)}</cite></figcaption></figure>`).join('');

  /* bridal */
  const bs = D.stockImages.filter(s => /bridal-(red-lehenga-1|portrait-1)/.test(s.src));
  $('#bpics').innerHTML = bs.map((s, i) => `<div class="rva" style="--d:${i * .2}s"><img src="${GT_IMG(s.src)}" alt="${esc(s.desc)}" loading="lazy"></div>`).join('');
  $('#bookFit').href = wa("Hi GoodThreads! I'd like to book a bridal fitting or video consultation.");

  /* trust */
  $('#trust').innerHTML = [[I.ex, '7-day easy exchange'], [I.cod, 'Cash on delivery available'], [I.lock, 'Secure UPI and cards'], [I.needle, 'Free alterations at our boutique']].map(([i, t], k) => `<div class="rv" style="--d:${k * .08}s">${i}<span>${t}</span></div>`).join('');

  /* insta */
  $('#igRow').innerHTML = P.filter(p => p.category !== 'Bridal').slice(8, 13).map(p => `<div><img src="${GT_IMG(p.thumb)}" alt="" loading="lazy"></div>`).join('');
  $('#waBig').href = wa("Hi GoodThreads! I'd like some help choosing.");

  reveal();
})();
