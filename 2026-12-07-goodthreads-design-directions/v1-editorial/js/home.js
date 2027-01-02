(function () {
  const { $, $$, esc, pad, img, card, I, WA, reveal } = GT;
  const D = GT_DATA, P = D.products, C = GTCart;
  const by = c => P.filter(p => p.category === c);
  const cover = P.find(p => p.id === 'olive-rangoli-anarkali-set') || P[0];
  const anar = by('Anarkali Sets');
  const feat = anar.find(p => p.id === 'golden-bloom-anarkali-set') || anar[0];
  const feat2 = anar.find(p => p !== feat && p !== cover) || anar[1];
  const nSang = P.filter(p => p.occasion.includes('Festive')).length;
  const minPrice = Math.min(...P.filter(p => p.category !== 'Bridal').map(p => p.price));
  const bestsellers = P.filter(p => p.bestseller && p.category !== 'Bridal');
  const fresh = P.filter(p => p.isNew && p.category !== 'Bridal');
  const plusP = by('Plus Size').find(p => p.id === 'plus-size-1') || by('Plus Size')[0];

  const lines = [
    ['No. 01', 'The Anarkali, re-cut', 'Flares, finished by hand', 'shop.html?category=Anarkali%20Sets'],
    ['No. 02', `${nSang} looks for festive season`, 'Haldi to Diwali', 'shop.html?occasion=Festive'],
    ['No. 03', 'S to 5XL, in every design', 'Our plus-size promise', 'shop.html?category=Plus%20Size'],
    ['No. 04', 'The Bridal Edit', 'Lehengas, by appointment', 'shop.html?category=Bridal']
  ];
  const clHTML = a => a.map(l => `<a class="cl" href="${l[3]}"><span class="cl-n">${l[0]}</span><strong>${l[1]}</strong><em>${l[2]}</em></a>`).join('');
  const mast = 'GoodThreads'.split('').map((c, i) => `<span style="--i:${i}">${c}</span>`).join('');

  const catImg = c => {
    const p = by(c).find(x => x.bestseller) || by(c)[0];
    return p ? img(p.thumb) : '';
  };
  const occPick = o => {
    if (o === 'Wedding') return img('img/stock/bridal-portrait-1-sm.webp');
    if (o === 'Reception') return img('img/stock/bridal-maroon-lehenga-1-sm.webp');
    if (o === 'Sangeet') return img('img/stock/festive-sangeet-look-1-sm.webp');
    const p = P.filter(x => x.occasion.includes(o) && x.category !== 'Bridal')[0] || P[0];
    return img(p.thumb);
  };
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
  const occs = D.occasions.map(o => ({ o, n: P.filter(p => p.occasion.includes(o)).length }));

  const html = `
  <section class="cover" aria-label="Cover">
    <div class="issue"><span>Issue No. 07</span><span>Winter Festive Edition</span><span>Hanamkonda · Telangana</span></div>
    <h1 class="mast" aria-label="GoodThreads">${mast}</h1>
    <div class="mast-sub"><span>The GT Journal</span><em>by Bansal's</em><span>Made in Hanamkonda</span></div>
    <div class="cover-grid">
      <div class="cl-d" aria-label="Inside this issue">
        <span class="cl-big">Inside this issue</span>
        ${clHTML(lines.slice(0, 2))}
        <a class="btn" href="shop.html">Shop the issue ${I.arrow}</a>
      </div>
      <div class="cover-art" data-note="cover">
        <img src="${img(cover.images[0])}" width="1080" height="1350" alt="${esc(cover.name)} in olive green, worn with a flared anarkali skirt" fetchpriority="high">
        <a class="price-tag" href="product.html?id=${cover.id}"><span>On the cover</span><b>${C.fmt(cover.price)}</b><span>${esc(cover.name.split(' ').slice(0, 2).join(' '))}</span></a>
        <div class="cl-m">${clHTML(lines.slice(0, 3))}</div>
      </div>
      <div class="cl-d r" aria-label="Also inside">
        <span class="cl-big">Also inside</span>
        ${clHTML(lines.slice(2))}
        <a class="btn ghost" href="shop.html?category=Bridal">Book a bridal fitting</a>
      </div>
    </div>
    <div class="cover-cta"><a class="btn" href="shop.html">Shop the issue</a><a class="btn ghost" href="shop.html?category=Bridal">Bridal</a></div>
  </section>
  <div class="tick" aria-hidden="true"><div class="tick-in">${Array(2).fill('<span>Sizes S to 5XL in every design</span><span>Free alterations in our Hanamkonda boutique</span><span>7-day easy exchange</span><span>Cash on delivery across India</span><span>Ready to wear, finished by hand</span>').join('')}</div></div>

  <section class="sec" aria-labelledby="toc-h"><div class="wrap">
    <div class="sec-h" data-r><div><p class="kicker">Contents</p><h2 id="toc-h" class="it" style="margin-top:12px">In this issue</h2></div><p>Seven chapters, one boutique. Pick a page and step in.</p></div>
    <ul class="toc" data-r>${D.categories.map((c, i) => `<li><a href="shop.html?category=${encodeURIComponent(c)}" data-peek="${catImg(c)}"><span class="no">${pad(i + 1)}</span><span class="nm">${c}</span><span class="ct">${by(c).length} ${by(c).length === 1 ? 'piece' : 'pieces'}</span><img src="${catImg(c)}" alt="" width="52" height="65" loading="lazy"></a></li>`).join('')}</ul>
  </div></section>

  <section class="sec" style="padding-top:0" aria-labelledby="feat-h"><div class="wrap spread">
    <figure class="sp-a" data-r style="margin:0"><img src="${img(feat.images[0])}" width="1080" height="1350" loading="lazy" alt="${esc(feat.name)}"><figcaption class="cap">Fig. 1 · <a href="product.html?id=${feat.id}">${esc(feat.name)}</a> · ${C.fmt(feat.price)}</figcaption></figure>
    <div class="sp-b" data-r>
      <p class="kicker">The feature · No. 01</p>
      <h2 id="feat-h">The Anarkali, <em class="it">re-cut.</em></h2>
      <div class="body"><p>There is a reason the anarkali never leaves. It moves when you do. This season we kept the flare and shortened the fuss: softer fabrics, cleaner necklines, and embroidery placed where it catches the light.</p><p style="margin-top:14px">Every piece is ready to wear, and if the fit is off by a whisker, our Hanamkonda boutique will alter it for free.</p></div>
      <blockquote class="sp-pull">"It moves when you do."</blockquote>
      ${feat2 ? `<a class="sp-sm" href="product.html?id=${feat2.id}"><img src="${img(feat2.thumb)}" alt="" width="100" height="125" loading="lazy"><div><p class="kicker">Also in the story</p><h3>${esc(feat2.name)}</h3><p style="font-size:14px;color:var(--mute)">${C.fmt(feat2.price)}</p></div></a>` : ''}
      <a class="lnk" href="shop.html?category=Anarkali%20Sets">Read the full story ${I.arrow}</a>
    </div>
  </div></section>

  <section class="sec reels-sec" style="padding-top:0" aria-labelledby="mv-h"><div class="wrap">
    <div class="sec-h" data-r><div><p class="kicker">Behind the shoot</p><h2 id="mv-h" class="it" style="margin-top:12px">The issue, in motion</h2></div><p>Our own models, in our own pieces. Watch the fabric move, then shop the look.</p></div>
    <div class="hs reel-row" data-r tabindex="0" aria-label="Short films, scroll sideways">${D.videos.map(v => GT.reelHTML(v)).join('')}</div>
  </div></section>

  <section class="sec" style="padding-top:0" aria-labelledby="occ-h"><div class="wrap">
    <div class="sec-h" data-r><div><p class="kicker">By occasion</p><h2 id="occ-h" class="it" style="margin-top:12px">Dressed for the day</h2></div><a class="lnk" href="shop.html">All occasions ${I.arrow}</a></div>
    <div class="hs occ-row" data-r tabindex="0" aria-label="Occasions, scroll sideways">${occs.map((x, i) => `<a class="occ" href="shop.html?occasion=${encodeURIComponent(x.o)}"><img src="${occPick(x.o)}" alt="" width="480" height="600" loading="lazy"><span class="rn">${roman[i]}.</span><h3>${x.o}</h3><small>${x.n} ${x.n === 1 ? 'look' : 'looks'}</small></a>`).join('')}</div>
  </div></section>

  <section class="sec" style="padding-top:0" aria-labelledby="edit-h"><div class="wrap">
    <div class="sec-h" data-r><div><p class="kicker">The edit</p><h2 id="edit-h" class="it" style="margin-top:12px">What everyone is asking for</h2></div><a class="lnk" href="shop.html">Shop all ${I.arrow}</a></div>
    <div class="tabs2" role="tablist"><button role="tab" aria-selected="true" data-tab="best">Bestsellers</button><button role="tab" aria-selected="false" data-tab="new">New in</button></div>
    <div class="grid" id="edit-grid"></div>
  </div></section>

  <section class="plus sec" aria-labelledby="plus-h"><div class="wrap plus-in">
    <div data-r style="display:grid;gap:22px"><p class="kicker">Our promise</p><h2 id="plus-h"><em class="it">S</em> to <em class="it">5XL.</em><br>In every design.</h2>
      <p>No separate "plus" aisle, no leftover colours. The designs you love are cut in every size, so everyone in the family can wear the same festival.</p>
      <div class="ladder" aria-label="Available sizes">${['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'].map((s, i) => `<span${i % 2 ? '' : ' class="x"'}>${s}</span>`).join('')}</div>
      <p style="font-size:14px">Not sure? Our size guide shows body and garment measurements, and the "Find my size" helper remembers your fit.</p>
      <a class="btn light" href="shop.html?category=Plus%20Size" style="align-self:flex-start">Shop plus size</a></div>
    <figure class="plus-img" data-r style="margin:0"><img src="${img(plusP.images[0])}" width="1080" height="1350" loading="lazy" alt="${esc(plusP.name)}"></figure>
  </div></section>

  <section class="sec" aria-labelledby="story-h"><div class="wrap story">
    <figure data-r><img src="${img('img/stock/mood-tailor-1.webp')}" width="1155" height="1800" loading="lazy" alt="A tailor at work on a garment"><figcaption class="cap">Alterations, done by hand</figcaption></figure>
    <div data-r><p class="kicker">Letter from the editor</p><h2 id="story-h">Come in. <em class="it" style="color:var(--clay-d)">Try it on.</em></h2>
      <div class="body"><p>GoodThreads began as a simple idea: beautiful Indian wear should arrive ready to wear, fit properly, and never feel like a gamble. So we cut every design across a full size range, and kept a door open for you in Hanamkonda.</p><p>Walk in, try the piece, let us adjust it. Or order from your sofa in Hyderabad, Bengaluru or anywhere in India, with an easy exchange if it is not quite right.</p><p class="sig">The Bansal's team</p></div>
      <div class="facts"><div><b>S to 5XL</b><span>every design</span></div><div><b>Free</b><span>alterations in store</span></div><div><b>7 days</b><span>easy exchange</span></div><div><b>COD</b><span>pan-India</span></div></div>
    </div>
  </div></section>

  <section class="bridal sec" data-note="bridal" aria-labelledby="br-h"><div class="wrap br-in">
    <div class="br-txt" data-r><p class="kicker">Issue No. 07 special</p><h2 id="br-h">The <em class="it">Bridal</em> Edit</h2>
      <p>Lehengas and sarees for the main event, with a fitting that is never rushed. Book a visit to the boutique, or a video consultation from wherever you are.</p>
      <div class="br-btns"><a class="btn light" href="shop.html?category=Bridal">View the bridal edit</a><a class="btn ghost" style="color:#F7F3EC;border-color:#8a857a" href="${WA('Hi GoodThreads! I would like to book a bridal fitting / video consultation.')}" target="_blank" rel="noopener">Book a fitting</a></div></div>
    <div class="br-imgs" data-r><img src="${img('img/stock/bridal-red-lehenga-1.webp')}" width="1238" height="1800" loading="lazy" alt="Bride in a red embroidered lehenga"><img src="${img('img/stock/bridal-portrait-1.webp')}" width="1200" height="1800" loading="lazy" alt="Bridal portrait with jewellery"></div>
  </div></section>

  <section class="sec" aria-labelledby="dia-h"><div class="wrap">
    <div class="sec-h" data-r><div><p class="kicker">Reader mail</p><h2 id="dia-h" class="it" style="margin-top:12px">Customer diaries</h2></div><a class="lnk" href="https://instagram.com/${D.brand.instagram}" target="_blank" rel="noopener">See more on Instagram ${I.arrow}</a></div>
    <div class="hs" tabindex="0" aria-label="Customer diaries, scroll sideways" data-r>${D.customers.map(c => `<figure class="dia" style="margin:0"><img src="${img(c.img)}" width="1080" height="1350" loading="lazy" alt="${esc(c.name)} from ${esc(c.city)} wearing GoodThreads"><blockquote>"${esc(c.quote)}"</blockquote><cite>${esc(c.name)}, ${esc(c.city)}</cite></figure>`).join('')}</div>
  </div></section>

  <div class="wrap"><div class="trust" data-r>
    <div>${I.swap}<b>7-day exchange</b><span>Easy, no questions asked</span></div><div>${I.needle}<b>Free alterations</b><span>At our Hanamkonda boutique</span></div>
    <div>${I.cod}<b>Cash on delivery</b><span>Or UPI and cards</span></div><div>${I.truck}<b>Ships pan-India</b><span>Free above ${C.fmt(D.settings.freeShipAt)}</span></div></div></div>

  <section class="insta wrap" data-r><p class="kicker">Follow the journal</p><h2>@${D.brand.instagram}<br><em class="it">on Instagram</em></h2><a class="btn" href="https://instagram.com/${D.brand.instagram}" target="_blank" rel="noopener">${I.ig} Follow along</a></section>`;

  $('main').innerHTML = html;

  // edit tabs
  function grid(list) { $('#edit-grid').innerHTML = list.slice(0, 8).map((p, i) => card(p, i)).join(''); reveal(); }
  grid(bestsellers);
  $$('[data-tab]').forEach(b => b.onclick = () => {
    $$('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b));
    grid(b.dataset.tab === 'new' ? fresh : bestsellers);
  });

  // contents hover peek (desktop)
  if (matchMedia('(hover:hover) and (min-width:900px)').matches) {
    const pk = document.createElement('div'); pk.className = 'peek'; pk.innerHTML = '<img alt="">'; document.body.append(pk);
    $$('[data-peek]').forEach(a => {
      a.addEventListener('mouseenter', () => { pk.firstChild.src = a.dataset.peek; pk.classList.add('on'); });
      a.addEventListener('mouseleave', () => pk.classList.remove('on'));
      a.addEventListener('mousemove', e => { pk.style.left = e.clientX + 170 + 'px'; pk.style.top = e.clientY + 'px'; });
    });
  }
  GT.initReels();
  reveal();
})();
