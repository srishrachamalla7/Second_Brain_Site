/* Design 04 · Shop: colour spectrum filter, light chips, "in my size", best-match sort. */
(function () {
  'use strict';
  const G = window.GT4, D = window.GT_DATA, { $, $$, esc, img, I } = G;
  const P = D.products;
  const q = new URLSearchParams(location.search);
  const edit = G.Edit.get();
  const st = {
    cat: q.get('cat') || '', occ: q.get('occ') || '', color: q.get('color') || '', mood: q.get('mood') || '',
    max: +q.get('max') || 0, wish: q.get('wish') === '1', mine: q.get('size') === '1' || G.store.get('mineOn', false),
    sort: q.get('sort') || (edit ? 'match' : 'featured')
  };

  // edit banner
  const eb = $('#editBanner');
  if (edit) eb.innerHTML = `<div class="eb-in">${I.spark}<div><b>Your edit is on.</b> Every piece shows how well it matches you: ${G.Edit.summary(edit.a).map(esc).join(' · ')}.</div><a class="link" href="index.html#studio">Change</a></div>`;
  else eb.innerHTML = `<div class="eb-in">${I.spark}<div><b>Want this sorted for you?</b> Four taps and we rank the whole rail by how well each piece suits you.</div><a class="btn btn-ink btn-sm" href="index.html#studio">Take the quiz</a></div>`;

  // colour band
  const spec = G.spectrum();
  $('#band').innerHTML = spec.map(c => `<button class="sw-b${c.multi ? ' multi' : ''}" data-c="${esc(c.name)}" style="--c:${c.hex}" aria-pressed="${st.color === c.name}"><span class="sw-n">${esc(c.name)}</span><span class="sw-k">${c.count}</span></button>`).join('');
  $('#moods').innerHTML = Object.entries(G.MOODS).map(([k, m]) => `<button class="mood-chip" data-m="${k}" aria-pressed="${st.mood === k}"><span class="pal">${m.sw.map(x => `<i style="--c:${x}"></i>`).join('')}</span>${m.label}</button>`).join('');
  $('#band').onclick = e => { const b = e.target.closest('.sw-b'); if (!b) return; st.color = st.color === b.dataset.c ? '' : b.dataset.c; st.mood = ''; render(); };
  $('#moods').onclick = e => { const b = e.target.closest('.mood-chip'); if (!b) return; st.mood = st.mood === b.dataset.m ? '' : b.dataset.m; st.color = ''; render(); };

  // filter bar
  const occs = D.occasions.filter(o => o !== 'Wedding');
  function filtersHTML() {
    const my = GTSize.mySize();
    return `<div class="chips" role="group" aria-label="Category">
        <button class="chip" data-cat="" aria-pressed="${!st.cat}">All</button>
        ${D.categories.map(c => `<button class="chip" data-cat="${esc(c)}" aria-pressed="${st.cat === c}">${esc(c)}</button>`).join('')}
      </div>
      <div class="frow">
        <button class="chip chip-mine" aria-pressed="${st.mine && !!my}">${my ? `In my size · <b>${my}</b>` : 'In my size'}</button>
        <label class="sel"><span class="vh">Occasion</span><select id="fOcc"><option value="">Any occasion</option>${occs.map(o => `<option${st.occ === o ? ' selected' : ''}>${o}</option>`).join('')}</select></label>
        <label class="sel"><span class="vh">Sort</span><select id="fSort">
          ${edit ? `<option value="match"${st.sort === 'match' ? ' selected' : ''}>Best match for you</option>` : ''}
          <option value="featured"${st.sort === 'featured' ? ' selected' : ''}>Featured</option><option value="new"${st.sort === 'new' ? ' selected' : ''}>New in</option>
          <option value="loved"${st.sort === 'loved' ? ' selected' : ''}>Most loved</option><option value="low"${st.sort === 'low' ? ' selected' : ''}>Price: low to high</option><option value="high"${st.sort === 'high' ? ' selected' : ''}>Price: high to low</option></select></label>
      </div>`;
  }
  function bindFilters() {
    const f = $('#filters');
    $$('[data-cat]', f).forEach(b => b.onclick = () => { st.cat = b.dataset.cat; st.wish = false; render(); });
    $('.chip-mine', f).onclick = () => {
      if (!GTSize.mySize()) return G.sizeFinder(() => { st.mine = true; G.store.set('mineOn', true); render(); });
      st.mine = !st.mine; G.store.set('mineOn', st.mine); render();
    };
    $('#fOcc').onchange = e => { st.occ = e.target.value; render(); };
    $('#fSort').onchange = e => { st.sort = e.target.value; render(); };
  }

  function list() {
    const my = GTSize.mySize();
    let r = P.slice();
    if (st.wish) r = GTCart.wishItems();
    if (st.cat) r = r.filter(p => p.category === st.cat);
    if (!st.cat && !st.wish && !st.color && st.occ !== 'Wedding') r = r.filter(p => p.category !== 'Bridal' || st.sort === 'match' && edit && edit.a.occ === 'bride');
    if (st.occ) r = r.filter(p => (p.occasion || []).includes(st.occ));
    if (st.color) r = r.filter(p => G.colorName(p) === st.color);
    if (st.mood) r = r.filter(p => G.colorOf(p).mood === st.mood);
    if (st.max) r = r.filter(p => p.price <= st.max);
    if (st.mine && my) r = r.filter(p => p.stock[my] > 0);
    const m = p => (G.Edit.matchOf(p) || { pct: 0 }).pct;
    const S = { match: (a, b) => m(b) - m(a), new: (a, b) => b.isNew - a.isNew, loved: (a, b) => b.bestseller - a.bestseller || b.rating - a.rating, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, featured: (a, b) => b.bestseller - a.bestseller };
    return r.sort(S[st.sort] || S.featured);
  }
  function render() {
    $('#filters').innerHTML = filtersHTML(); bindFilters();
    $$('#band .sw-b').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === st.color || (st.mood && G.COLORS[b.dataset.c].mood === st.mood)));
    $('#band').classList.toggle('picked', !!(st.color || st.mood));
    $$('#moods .mood-chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === st.mood));
    const r = list(), my = GTSize.mySize();
    const title = st.wish ? 'Your wishlist' : st.color ? `${st.color}, every shade of it` : st.mood ? G.MOODS[st.mood].label : st.cat || (st.occ ? `For ${st.occ.toLowerCase()}` : st.max ? `Under ${G.fmt(st.max)}` : 'Shop the studio');
    $('#shopTitle').textContent = title;
    document.title = title + " · GoodThreads by Bansal's";
    const bits = [st.mine && my ? `in size ${my}` : '', st.sort === 'match' && edit ? 'best match first' : ''].filter(Boolean).join(', ');
    $('#resCount').innerHTML = `<b>${r.length}</b> piece${r.length === 1 ? '' : 's'}${bits ? ' · ' + bits : ''}${(st.cat || st.occ || st.color || st.mood || st.max || st.wish) ? ' <button class="link clr">Clear filters</button>' : ''}`;
    const c = $('.clr'); if (c) c.onclick = () => { Object.assign(st, { cat: '', occ: '', color: '', mood: '', max: 0, wish: false }); render(); };
    $('#grid').innerHTML = r.length ? r.map((p, i) => G.card(p, { eager: i < 4 })).join('') : `<div class="empty"><h2 class="h3">Nothing here yet in that mix.</h2><p class="muted">Try another shade, or ask the stylist to find it for you.</p><a class="btn btn-ink" target="_blank" rel="noopener" href="${G.wa('Hi! I am looking for a ' + (st.color || '') + ' outfit' + (my ? ' in size ' + my : '') + '. Can you help?')}">${I.wa} Ask on WhatsApp</a></div>`;
    G.Compare.sync();
    const u = new URLSearchParams(); ['cat', 'occ', 'color', 'mood'].forEach(k => st[k] && u.set(k, st[k])); if (st.max) u.set('max', st.max); if (st.wish) u.set('wish', 1); if (st.sort !== (edit ? 'match' : 'featured')) u.set('sort', st.sort);
    history.replaceState(null, '', 'shop.html' + (u.toString() ? '?' + u : ''));
  }
  render();
})();
