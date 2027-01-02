(function () {
  const { $, $$, esc, card, reveal, finder } = SA, D = GT_DATA;
  const q = new URLSearchParams(location.search);
  const st = { cat: q.get('cat') || '', occ: q.get('occ') || '', sort: 'feat', mine: false };
  const occs = [...new Set(D.products.flatMap(p => p.occasion))];
  const my = () => GTSize.mySize();

  $('#catChips').innerHTML = ['', ...D.categories].map(c => `<button class="chip" data-cat="${esc(c)}" aria-pressed="false">${c || 'All'}</button>`).join('');
  $('#occSel').innerHTML = '<option value="">Any occasion</option>' + occs.map(o => `<option>${esc(o)}</option>`).join('');
  $('#occSel').value = st.occ;
  if (my() && q.get('size') === 'my') st.mine = true;

  function filtered() {
    let l = D.products.filter(p => (!st.cat || p.category === st.cat) && (!st.occ || p.occasion.includes(st.occ)) && (!st.mine || (p.sizes.includes(my()) && (p.stock[my()] ?? 1) > 0)));
    if (!st.cat) l = l.filter(p => p.category !== 'Bridal' || st.occ === 'Wedding' || st.occ === 'Reception');
    if (st.sort === 'lo') l.sort((a, b) => a.price - b.price);
    else if (st.sort === 'hi') l.sort((a, b) => b.price - a.price);
    else if (st.sort === 'new') l.sort((a, b) => (b.isNew | 0) - (a.isNew | 0));
    else l.sort((a, b) => ((b.bestseller | 0) * 2 + (b.isNew | 0)) - ((a.bestseller | 0) * 2 + (a.isNew | 0)));
    return l;
  }
  function draw() {
    $$('[data-cat]').forEach(b => b.setAttribute('aria-pressed', b.dataset.cat === st.cat));
    const mz = $('#mySz'); mz.setAttribute('aria-pressed', st.mine); mz.textContent = st.mine && my() ? `In my size · ${my()}` : 'In my size';
    const l = filtered();
    $('#shT').innerHTML = st.cat ? `<em>${esc(st.cat)}</em>` : st.occ ? `For <em>${esc(st.occ)}</em>` : 'All <em>pieces</em>';
    $('#cnt').textContent = `${l.length} ${l.length === 1 ? 'piece' : 'pieces'}${st.cat === 'Bridal' ? ' · sample bridal pieces for the concept' : ''}`;
    $('#grid').innerHTML = l.length ? l.map(card).join('') : `<div class="nores" style="grid-column:1/-1"><h3 class="serif" style="font-size:1.8rem">Nothing here yet</h3><p class="lede" style="margin:8px auto 18px">Try another filter, or message us and we will find it for you.</p><button class="btn sm" id="clr">Clear filters</button></div>`;
    reveal($('#grid'));
    const c = $('#clr'); if (c) c.onclick = () => { Object.assign(st, { cat: '', occ: '', mine: false }); $('#occSel').value = ''; draw(); };
    const url = new URL(location); st.cat ? url.searchParams.set('cat', st.cat) : url.searchParams.delete('cat'); st.occ ? url.searchParams.set('occ', st.occ) : url.searchParams.delete('occ'); history.replaceState(null, '', url);
  }
  $('#catChips').onclick = e => { const b = e.target.closest('[data-cat]'); if (b) { st.cat = b.dataset.cat; draw(); } };
  $('#occSel').onchange = e => { st.occ = e.target.value; draw(); };
  $('#sortSel').onchange = e => { st.sort = e.target.value; draw(); };
  $('#mySz').onclick = () => {
    if (st.mine) { st.mine = false; return draw(); }
    if (my()) { st.mine = true; return draw(); }
    finder(null, () => { st.mine = true; draw(); });
  };
  draw();
  const a = $('[data-cat][aria-pressed=true]'); if (a) a.scrollIntoView({ inline: 'center', block: 'nearest' });
})();
