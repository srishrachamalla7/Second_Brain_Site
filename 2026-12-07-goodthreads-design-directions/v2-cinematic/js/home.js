/* Home page */
(function () {
  const { D, C, IMG, fmt, esc, $, I, card, waLink, reveal, reduced } = window.GTV;
  const P = D.products;
  const byCat = c => P.filter(p => p.category === c);

  // hero: split the word into letters for the cinematic reveal
  const w = $('#heroWord');
  w.innerHTML = [...w.textContent].map((l, i) => `<span class="ltr" style="animation-delay:${.45 + i * .07}s">${l}</span>`).join('');
  if (reduced) document.body.classList.add('no-curtain');

  // statement price
  const st = $('.statement p:last-child');
  st.textContent = st.textContent.replace('{from}', fmt(Math.min(...P.filter(p => p.category !== 'Bridal').map(p => p.price))));

  // category stories
  const stories = [
    ['Bridal', 'shop.html?cat=Bridal', 'img/stock/bridal-red-lehenga-1-sm.webp'],
    ['New in', 'shop.html?sort=new', (P.find(p => p.isNew && p.category !== 'Bridal') || P[0]).thumb],
    ['Suit sets', 'shop.html?cat=Suit%20Sets', byCat('Suit Sets')[1].thumb],
    ['Anarkali', 'shop.html?cat=Anarkali%20Sets', byCat('Anarkali Sets')[0].thumb],
    ['Kurti sets', 'shop.html?cat=Kurti%20Sets', byCat('Kurti Sets')[0].thumb],
    ['Co-ords', 'shop.html?cat=Co-ord%20Sets', byCat('Co-ord Sets')[0].thumb],
    ['Sharara', 'shop.html?cat=Sharara%20Sets', byCat('Sharara Sets')[0].thumb],
    ['Plus size', 'shop.html?cat=Plus%20Size', byCat('Plus Size')[1].thumb],
    ['Under ₹3k', 'shop.html?max=2999', byCat('Suit Sets')[4].thumb]
  ];
  $('#stories').innerHTML = stories.map(([n, h, img]) => `<a class="story" href="${h}"><div class="story-img"><img src="${IMG(img)}" alt="" width="96" height="96" loading="lazy"></div><span>${n}</span></a>`).join('');

  // rails
  const everyday = P.filter(p => p.category !== 'Bridal');
  const newIn = everyday.filter(p => p.isNew).concat(everyday.filter(p => !p.isNew)).slice(0, 8);
  $('#newRail').innerHTML = newIn.map(p => card(p)).join('');
  const best = everyday.filter(p => p.bestseller).concat(everyday.filter(p => !p.bestseller).sort((a, b) => b.rating - a.rating)).slice(0, 8);
  $('#bestGrid').innerHTML = best.map(p => card(p, { reveal: true })).join('');
  $('#bridalRail').innerHTML = byCat('Bridal').map(p => card(p)).join('');
  $('#salonWa').href = waLink("Hi GoodThreads! I'm getting married and would love to see your bridal collection.");

  // chapters
  const pick = (fn, n = 3) => P.filter(fn).slice(0, n);
  const colorIn = list => p => list.includes(p.color);
  const chapters = [
    { n: 'I', t: 'Haldi', img: 'img/stock/festive-haldi-yellow-1.webp', alt: 'Bride in yellow at her haldi ceremony under a decorated umbrella', d: 'Turmeric mornings call for sunshine: mustard, citron and pista kurti sets that can take a little colour.', href: 'shop.html?cat=Kurti%20Sets', cta: 'Shop haldi yellows', picks: pick(colorIn(['Haldi', 'Mustard', 'Citron', 'Yellow', 'Kesariya'])) },
    { n: 'II', t: 'Mehendi', img: 'img/stock/bridal-mehendi-hands-2.webp', alt: "A bride's hands with intricate mehendi, bangles and silk", d: 'Hours of henna and songs. Easy anarkalis in greens and jewel tones, comfortable enough to sit in all afternoon.', href: 'shop.html?occ=Wedding%20Guest', cta: 'Shop mehendi greens', picks: pick(colorIn(['Green', 'Emerald', 'Olive', 'Peacock', 'Mint'])) },
    { n: 'III', t: 'Sangeet', img: 'img/stock/festive-group-ethnic-1.webp', alt: 'Three women in colourful ethnic wear among candles and flowers', d: 'The night everyone dances. Shararas and flared anarkalis that move with you and catch the light.', href: 'shop.html?occ=Sangeet', cta: 'Shop sangeet looks', picks: pick(p => p.category === 'Sharara Sets' || p.category === 'Anarkali Sets') },
    { n: 'IV', t: 'Vivaah', img: 'img/stock/bridal-red-lehenga-3.webp', alt: 'Bride twirling in a red embellished lehenga', d: 'The pheras. Hand zardozi lehengas and silk sarees, fitted to you in our salon, with alterations included.', href: 'shop.html?cat=Bridal', cta: 'Enter the bridal salon', picks: pick(p => p.category === 'Bridal') }
  ];
  const chEl = $('#chapters');
  chEl.innerHTML = `<div class="ch-stage" aria-hidden="true">${chapters.map((c, i) => `<figure class="${i ? '' : 'on'}"><img src="${IMG(c.img)}" alt="" loading="lazy" width="1200" height="1800"></figure>`).join('')}<span class="ch-count" id="chCount">I / IV</span></div>
    <div class="ch-steps">${chapters.map((c, i) => `<article class="ch-step${i ? '' : ' active'}" data-i="${i}">
      <figure class="ch-m"><img src="${IMG(c.img)}" alt="${esc(c.alt)}" loading="lazy" width="1200" height="1800"></figure>
      <div class="ch-text">
        <span class="ch-num" aria-hidden="true">${c.n}</span>
        <p class="kicker">Chapter ${c.n}</p>
        <h3>${c.t}</h3>
        <p>${c.d}</p>
        <div class="ch-picks">${c.picks.map(p => `<a href="product.html?id=${p.id}" aria-label="${esc(p.name)}, ${fmt(p.price)}"><img src="${IMG(p.thumb)}" alt="" loading="lazy" width="76" height="95"></a>`).join('')}</div>
        <a class="link" href="${c.href}"><span>${c.cta}</span></a>
      </div></article>`).join('')}</div>`;
  const figs = chEl.querySelectorAll('.ch-stage figure'), steps = chEl.querySelectorAll('.ch-step');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const i = +en.target.dataset.i;
      en.target.classList.add('in');
      steps.forEach(s => s.classList.toggle('active', s === en.target));
      figs.forEach((f, j) => f.classList.toggle('on', j === i));
      $('#chCount').textContent = `${chapters[i].n} / IV`;
    }), { threshold: .45 });
    steps.forEach(s => io.observe(s));
  } else steps.forEach(s => s.classList.add('in', 'active'));

  // occasions
  const occ = [
    ['Everyday', 'Cotton & mul', 'shop.html?occ=Everyday', 'chikan-noor-ensemble'],
    ['Office', 'Kurti sets', 'shop.html?occ=Office', 'rosewater-bloom-kurti-set'],
    ['Festive', 'Pooja & Diwali', 'shop.html?occ=Festive', 'golden-bloom-anarkali-set'],
    ['Wedding guest', 'Anarkali & sharara', 'shop.html?occ=Wedding%20Guest', 'emerald-noor-sharara-set']
  ];
  $('#occ').innerHTML = occ.map(([t, s, h, id], i) => { const p = C.byId(id) || P[i]; return `<a href="${h}" data-reveal style="transition-delay:${i * .08}s"><img src="${IMG(p.images[0])}" alt="" loading="lazy" width="540" height="720"><span><small>${s}</small><b>${t}</b></span></a>`; }).join('');

  // plus
  $('#plusImgs').innerHTML = ['plus-4', 'plus-size-1'].map(id => C.byId(id)).filter(Boolean).map(p => `<a href="product.html?id=${p.id}" aria-label="${esc(p.name)}"><img src="${IMG(p.images[0])}" alt="${esc(p.name)} on a plus-size model" loading="lazy" width="525" height="700"></a>`).join('');

  // diaries
  $('#diaries').innerHTML = D.customers.map(c => `<figure class="diary"><div class="diary-img"><img src="${IMG(c.img)}" alt="${esc(c.name)} from ${esc(c.city)} wearing GoodThreads" loading="lazy" width="400" height="500"></div><figcaption><q>${esc(c.quote)}</q><small>${esc(c.name)} · ${esc(c.city)}</small></figcaption></figure>`).join('');

  // trust
  const trust = [[I.cash, 'Cash on delivery', 'On every order, no extra fee'], [I.swap, '7-day easy exchange', 'Size swaps, no questions'], [I.lock, 'Secure payments', 'UPI, cards & RuPay'], [I.truck, 'Ships pan-India', 'From Hanamkonda, Telangana'], [I.needle, 'Free alterations', 'At our Hanamkonda boutique']];
  $('#trust').innerHTML = trust.map(([i, b, s]) => `<div class="trust-item">${i}<div><b>${b}</b><span>${s}</span></div></div>`).join('');

  // her reels: gold-framed, play only in view, never more than 2 at once
  const reels = D.videos || [];
  const playing = new Set();
  const reelHTML = v => {
    const p = v.productId && C.byId(v.productId);
    return `<video muted playsinline loop preload="none" poster="${IMG(v.poster)}" aria-label="${esc(v.title)}"><source src="${IMG(v.src)}" type="video/mp4"></video>
      <button class="reel-play" type="button" aria-label="Play: ${esc(v.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z"/></svg></button>
      <figcaption><span>${esc(v.title)}</span>${p ? `<a class="link" href="product.html?id=${p.id}"><span>Shop this look</span></a>` : ''}</figcaption>`;
  };
  function wireReel(fig) {
    const vid = fig.querySelector('video'), btn = fig.querySelector('.reel-play');
    const play = () => { if (playing.size >= 2) { const o = [...playing][0]; o.pause(); } vid.preload = 'auto'; vid.play().then(() => { fig.classList.add('on'); }).catch(() => {}); };
    vid.addEventListener('play', () => playing.add(vid));
    vid.addEventListener('pause', () => { playing.delete(vid); if (vid.dataset.manual !== '1') fig.classList.remove('on'); });
    btn.addEventListener('click', () => { if (vid.paused) { vid.dataset.manual = '1'; play(); } else { vid.dataset.manual = ''; vid.pause(); } });
    if (reduced || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { vid.dataset.manual = ''; play(); } else vid.pause();
    }), { threshold: .6 }).observe(fig);
  }
  const rail = $('#reels');
  if (rail && reels.length) {
    rail.innerHTML = reels.map(v => `<figure class="reel-frame">${reelHTML(v)}</figure>`).join('');
    rail.querySelectorAll('.reel-frame').forEach(wireReel);
  }
  const sr = $('#storyReel');
  if (sr && reels[4]) { sr.innerHTML = reelHTML(reels[4]); wireReel(sr); }

  reveal();
})();
