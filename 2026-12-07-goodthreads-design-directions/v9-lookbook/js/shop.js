/* Shop: light filters (category, occasion, in-my-size, search, sort). State lives in the URL. */
(function () {
  const { $, $$, esc, card } = LB;
  const D = GT_DATA, C = GTCart, Z = GTSize;
  const q = new URLSearchParams(location.search);
  const st = { cat: q.get('cat') || '', occ: q.get('occ') || '', sort: q.get('sort') || '', q: q.get('q') || '', mine: q.get('mine') === '1', wish: q.get('wish') === '1', max: +q.get('max') || 0 };
  const occs = [...new Set(D.products.flatMap(p => p.occasion))];

  function chips() {
    $('#catChips').innerHTML = ['', ...D.categories].map(c => `<button class="chipb" data-cat="${esc(c)}" aria-pressed="${st.cat === c && !st.wish}">${c || 'All'}</button>`).join('') + `<button class="chipb" data-wishf aria-pressed="${st.wish}">♡ Wishlist</button>`;
    $('#occChips').innerHTML = occs.map(o => `<button class="chipb" data-occ="${esc(o)}" aria-pressed="${st.occ === o}">${esc(o)}</button>`).join('');
    const my = Z.mySize();
    $('#mySizeBtn').textContent = my ? `In my size (${my})` : 'In my size';
    $('#mySizeBtn').setAttribute('aria-pressed', st.mine && !!my);
  }
  function sync() {
    const u = new URLSearchParams();
    Object.entries({ cat: st.cat, occ: st.occ, sort: st.sort, q: st.q, mine: st.mine ? 1 : '', wish: st.wish ? 1 : '', max: st.max || '' }).forEach(([k, v]) => v && u.set(k, v));
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
  }
  function render() {
    const my = Z.mySize();
    let list = st.wish ? C.wishItems() : D.products.slice();
    if (st.cat) list = list.filter(p => p.category === st.cat);
    if (st.occ) list = list.filter(p => p.occasion.includes(st.occ));
    if (st.max) list = list.filter(p => p.price <= st.max);
    if (st.mine && my) list = list.filter(p => p.stock[my] > 0);
    if (st.q) { const t = st.q.toLowerCase(); list = list.filter(p => [p.name, p.category, p.color, p.fabric, p.work, ...p.occasion].join(' ').toLowerCase().includes(t)); }
    const s = { new: (a, b) => b.isNew - a.isNew, best: (a, b) => b.bestseller - a.bestseller || b.rating - a.rating, lo: (a, b) => a.price - b.price, hi: (a, b) => b.price - a.price }[st.sort];
    if (s) list.sort(s);
    $('#shopT').textContent = st.wish ? 'Your wishlist' : st.cat || st.occ || (st.max ? `Under ${C.fmt(st.max + 1)}` : 'All pieces');
    $('#shopEy').textContent = st.wish ? 'Saved for later' : st.cat === 'Bridal' ? 'By appointment · free fitting' : st.cat === 'Plus Size' ? 'L to 5XL · same price' : 'The collection';
    $('#count').textContent = `${list.length} piece${list.length === 1 ? '' : 's'}${st.mine && my ? ` in size ${my}` : ''}`;
    $('#grid').innerHTML = list.length ? list.map(p => card(p)).join('') : `<div class="empty" style="grid-column:1/-1"><p class="disp" style="font-size:34px;margin:0 0 8px">${st.wish ? 'Nothing saved yet.' : 'No pieces match.'}</p><p>${st.wish ? 'Tap the heart on any piece to keep it here.' : 'Try removing a filter.'}</p><a class="btn" href="shop.html">Show everything</a></div>`;
    chips(); sync();
  }
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-cat]'); if (c) { st.cat = st.cat === c.dataset.cat ? '' : c.dataset.cat; st.wish = false; render(); return; }
    const o = e.target.closest('[data-occ]'); if (o) { st.occ = st.occ === o.dataset.occ ? '' : o.dataset.occ; render(); return; }
    if (e.target.closest('[data-wishf]')) { st.wish = !st.wish; st.cat = ''; render(); }
  });
  $('#mySizeBtn').onclick = () => {
    if (!Z.mySize()) {
      LB.modal('Your size', `<p>Pick your usual size. We'll remember it and show only pieces in stock in it.</p><div class="sz">${LB.ORDER.map(s => `<button data-ms="${s}">${s}</button>`).join('')}</div><p class="note" style="margin-top:14px">Not sure? Open any piece and use <b>Find my size</b>.</p>`, b => {
        $$('[data-ms]', b).forEach(x => x.onclick = () => { Z.setMySize(x.dataset.ms); st.mine = true; LB.closeAll(); render(); });
      });
      return;
    }
    st.mine = !st.mine; render();
  };
  const qi = $('#q'); qi.value = st.q; let t; qi.oninput = () => { clearTimeout(t); t = setTimeout(() => { st.q = qi.value.trim(); render(); }, 180); };
  if (q.get('focus') === 'search') setTimeout(() => qi.focus(), 100);
  const so = $('#sort'); so.value = st.sort; so.onchange = () => { st.sort = so.value; render(); };
  render();
})();
