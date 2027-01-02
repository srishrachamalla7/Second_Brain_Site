/* Shop / listing */
(function () {
  const { D, C, Z, fmt, esc, $, $$, card, sheet, closeAll, toast, ORDER, reveal } = window.GTV;
  const P = D.products;
  const q = new URLSearchParams(location.search);
  const st = { cat: q.get('cat') || '', occ: q.get('occ') || '', sort: q.get('sort') || '', max: +q.get('max') || 0, wish: q.get('wish') === '1', mine: q.get('size') === 'mine' };

  const cats = ['', ...D.categories];
  $('#cats').innerHTML = cats.map(c => `<button class="chip" data-cat="${esc(c)}" aria-pressed="false">${esc(c ? c : 'All')}</button>`).join('');
  $('#occSel').innerHTML = `<option value="">All occasions</option>` + [...new Set(P.flatMap(p => p.occasion))].map(o => `<option value="${esc(o)}">${esc(o)}</option>`).join('');

  const copy = {
    Bridal: ['The bridal salon', 'Vivaah', 'Lehengas and sarees fitted to you, with a private fitting or video consultation and free alterations.'],
    'Plus Size': ['Sizes L to 5XL', 'Plus size', 'The same designs, fabrics and prices, cut with room to breathe.'],
    'Suit Sets': ['Kurta, bottom & dupatta', 'Suit sets', 'Everyday to festive, ready to wear, with free alterations in store.'],
    'Anarkali Sets': ['Flared & festive', 'Anarkali', 'Made for twirls at every function.'],
    'Kurti Sets': ['For work & weekends', 'Kurti sets', 'Easy, breathable sets in prints you will reach for every week.']
  };
  function syncUrl() {
    const u = new URLSearchParams();
    if (st.cat) u.set('cat', st.cat); if (st.occ) u.set('occ', st.occ); if (st.sort) u.set('sort', st.sort);
    if (st.max) u.set('max', st.max); if (st.wish) u.set('wish', '1'); if (st.mine) u.set('size', 'mine');
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
  }
  function render() {
    const my = Z.mySize();
    $$('#cats .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === st.cat && !st.wish));
    $('#occSel').value = st.occ; $('#sortSel').value = st.sort;
    const mb = $('#mySizeBtn'); mb.setAttribute('aria-pressed', st.mine && !!my); mb.querySelector('span').textContent = my ? `My size: ${my}` : 'My size'; mb.setAttribute('aria-label', my ? `Show only pieces in stock in my size, ${my}` : 'Show only pieces in my size');
    let list = st.wish ? C.wishItems() : P.slice();
    if (st.cat) list = list.filter(p => p.category === st.cat);
    if (st.occ) list = list.filter(p => p.occasion.includes(st.occ));
    if (st.max) list = list.filter(p => p.price <= st.max);
    if (st.mine && my) list = list.filter(p => (p.stock[my] || 0) > 0);
    if (st.sort === 'new') list.sort((a, b) => (b.isNew - a.isNew));
    if (st.sort === 'rating') list.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    if (st.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (st.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (!st.sort && !st.wish) { const rank = p => (p.category === 'Bridal' ? 100 : 0) - (p.bestseller ? 2 : 0) - (p.isNew ? 1 : 0); list.sort((a, b) => rank(a) - rank(b)); } // featured: bestsellers, then new, bridal last

    const c = st.wish ? ['Saved for later', 'Your wishlist', 'Pieces you have hearted. They stay here on this device.'] : copy[st.cat] || (st.max ? ['Easy on the pocket', `Under ${fmt(st.max + 1)}`, 'Full suit sets, all under three thousand.'] : ['GoodThreads by Bansal\'s', st.occ ? st.occ : 'The collection', 'Ready-made Indian wear in sizes S–5XL. Free delivery over ₹2,999, COD on every order.']);
    $('#shopKicker').textContent = c[0]; $('#shopTitle').textContent = c[1]; $('#shopSub').textContent = c[2];
    document.title = `${c[1]} · GoodThreads by Bansal's`;

    $('#count').textContent = `${list.length} piece${list.length === 1 ? '' : 's'}${st.mine && my ? ` in stock in ${my}` : ''}`;
    $('#grid').innerHTML = list.length ? list.map(p => card(p, { reveal: true })).join('') :
      `<div class="empty" style="grid-column:1/-1"><h2>${st.wish ? 'Nothing saved yet' : 'Nothing here yet'}</h2><p>${st.wish ? 'Tap the heart on any piece to keep it here.' : 'Try another filter or clear them all.'}</p><a class="btn btn-line" href="shop.html">See everything</a></div>`;
    syncUrl(); reveal($('#grid'));
  }
  $('#cats').addEventListener('click', e => { const b = e.target.closest('[data-cat]'); if (!b) return; st.cat = b.dataset.cat; st.wish = false; st.max = 0; render(); });
  $('#occSel').onchange = e => { st.occ = e.target.value; render(); };
  $('#sortSel').onchange = e => { st.sort = e.target.value; render(); };
  $('#mySizeBtn').onclick = () => {
    if (Z.mySize()) { st.mine = !st.mine; render(); return; }
    sheet('What is your size?', `<p class="note" style="margin-bottom:14px">We will remember it and show only pieces in stock in your size. Not sure? Use “Find my size” on any product.</p>
      <div class="sizes">${ORDER.map(s => `<button class="chip size-chip" data-pick="${s}">${s}</button>`).join('')}</div>`, s => {
      s.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (!b) return; Z.setMySize(b.dataset.pick); st.mine = true; closeAll(); render(); toast(`Your size is saved: ${b.dataset.pick}`); });
    });
  };
  C.onChange(() => { if (st.wish) render(); });
  render();
})();
