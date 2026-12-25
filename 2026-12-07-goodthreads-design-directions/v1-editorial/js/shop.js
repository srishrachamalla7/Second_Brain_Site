(function () {
  const { $, $$, esc, card, reveal, sortSizes } = GT;
  const D = GT_DATA, P = D.products, C = GTCart;
  const q = new URLSearchParams(location.search);
  const st = { category: q.get('category') || '', occasion: q.get('occasion') || '', size: q.get('size') || (GTSize.mySize() || ''), sort: q.get('sort') || 'feat', wish: q.get('wish') === '1', mine: !!q.get('size') };
  if (!q.get('size') && !GTSize.mySize()) st.size = '';
  const sizeFromMemory = !q.get('size') && !!st.size;
  const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL'];
  const quotes = ['Fit is a feeling.', 'Dress for the room you want to walk into.', 'Ready to wear, never ready-made.'];

  const intro = {
    '': ['The Collection', 'Every piece ready to wear, in sizes S to 5XL.'],
    'Anarkali Sets': ['Anarkali', 'Flares that move when you do.'],
    'Plus Size': ['Plus Size', 'S to 5XL in every design. This chapter is cut with ease and flair.'],
    'Bridal': ['The Bridal Edit', 'Lehengas and sarees for the main event. Fittings by appointment in Hanamkonda.']
  };
  $('main').innerHTML = `<div class="wrap"><header class="pg-h" data-r><p class="kicker" id="kick">Issue No. 07 · Chapter</p><h1 class="it" id="ttl"></h1><p id="sub"></p></header></div>
  <div class="filters"><div class="wrap">
    <div class="chips" id="cats" role="group" aria-label="Category"></div>
    <div class="frow">
      <div class="sel"><label for="f-occ">Occasion</label><select id="f-occ"><option value="">All occasions</option>${D.occasions.map(o => `<option>${o}</option>`).join('')}</select></div>
      <div class="sel"><label for="f-size">In my size</label><select id="f-size"><option value="">Any size</option>${SIZES.map(s => `<option>${s}</option>`).join('')}</select></div>
      <div class="sel"><label for="f-sort">Sort</label><select id="f-sort"><option value="feat">Featured</option><option value="new">New in</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></div>
    </div></div></div>
  <div class="wrap shop-grid"><p class="count" id="count" aria-live="polite"></p><div class="grid" id="grid"></div></div>`;

  $('#f-occ').value = st.occasion; $('#f-size').value = st.size; $('#f-sort').value = st.sort;

  function chip(label, val) { return `<button class="chip" aria-pressed="${st.category === val && !st.wish}" data-cat="${esc(val)}">${label}</button>`; }
  function render() {
    $('#cats').innerHTML = chip('All', '') + D.categories.map(c => chip(c, c)).join('') + `<button class="chip" aria-pressed="${st.wish}" data-wish-f>Saved</button>`;
    const info = st.wish ? ['Saved looks', 'The pieces you have bookmarked.'] : (intro[st.category] || [st.category, `Browse ${st.category.toLowerCase()} from GoodThreads.`]);
    $('#ttl').textContent = info[0]; $('#sub').textContent = info[1]; document.title = info[0] + ' · GoodThreads by Bansal\'s';
    $('#kick').textContent = 'Issue No. 07 · ' + (st.category || 'All chapters');
    let l = P.filter(p => (!st.category || p.category === st.category) && (!st.occasion || p.occasion.includes(st.occasion)) && (!st.size || (p.stock[st.size] > 0)) && (!st.wish || C.wishHas(p.id)));
    if (st.sort === 'lo') l.sort((a, b) => a.price - b.price); else if (st.sort === 'hi') l.sort((a, b) => b.price - a.price);
    else if (st.sort === 'new') l.sort((a, b) => (b.isNew | 0) - (a.isNew | 0));
    else l.sort((a, b) => ((b.bestseller | 0) + (b.isNew | 0)) - ((a.bestseller | 0) + (a.isNew | 0)));
    let out = l.map((p, i) => card(p, i));
    if (out.length > 6) out.splice(6, 0, `<div class="pull-tile" data-r><span class="kicker">From the editor</span><q>${quotes[(st.category.length + 1) % 3]}</q></div>`);
    $('#grid').innerHTML = out.join('') || `<div class="empty" style="grid-column:1/-1"><h3 class="it">Nothing on this page.</h3><p>${st.wish ? 'Tap the heart on any piece to save it here.' : 'Try another size or occasion.'}</p><p style="margin-top:16px"><button class="btn ghost" id="clear">Clear filters</button></p></div>`;
    $('#count').textContent = `${l.length} ${l.length === 1 ? 'look' : 'looks'}${st.size ? ` available in ${st.size}` : ''}`;
    const cl = $('#clear'); if (cl) cl.onclick = () => { st.category = st.occasion = st.size = ''; st.wish = false; $('#f-occ').value = $('#f-size').value = ''; render(); sync(); };
    reveal();
  }
  function sync() {
    const u = new URLSearchParams(); if (st.category) u.set('category', st.category); if (st.occasion) u.set('occasion', st.occasion);
    if (st.size) u.set('size', st.size); if (st.sort !== 'feat') u.set('sort', st.sort); if (st.wish) u.set('wish', '1');
    history.replaceState(null, '', location.pathname + (u.toString() ? '?' + u : ''));
  }
  $('#cats').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-wish-f')) { st.wish = !st.wish; if (st.wish) st.category = ''; } else { st.category = b.dataset.cat; st.wish = false; }
    render(); sync();
  });
  $('#f-occ').onchange = e => { st.occasion = e.target.value; render(); sync(); };
  $('#f-size').onchange = e => { st.size = e.target.value; if (st.size) GTSize.setMySize(st.size); render(); sync(); };
  $('#f-sort').onchange = e => { st.sort = e.target.value; render(); sync(); };
  render();
  if (sizeFromMemory) GT.toast('Showing pieces in your saved size ' + st.size);
})();
