/* GoodThreads pitch: "What's special" design-notes guide (shared, self-contained, Shadow DOM so it never clashes with a version's CSS).
   Each version defines its notes BEFORE loading this file:
     <script src="js/features.js"></script>   // sets window.GT_FEATURES
     <script src="../shared/tour.js" defer></script>
   window.GT_FEATURES = {
     name: 'Soft Arch', concept: 'One line on the idea',
     pages: {                      // keyed by page file name without .html
       index:   [{ title, what, why, sel }],   // sel: CSS selector of the element to highlight (optional)
       shop:    [...], product: [...], cart: [...]
     },
     global: [{ title, what, why, sel }]       // features present on every page
   }
   "what" = what the visitor is looking at, in plain words. "why" = why it helps sell (the research behind it). */
(function () {
  const F = window.GT_FEATURES; if (!F) return;
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
  const list = (F.pages && F.pages[page]) || [];
  const glob = F.global || [];
  const KEY = (window.GT_NS || 'gt') + ':notes-seen';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const host = document.createElement('div'); host.id = 'gt-notes';
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483000';
  const root = host.attachShadow({ mode: 'open' });
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PAGE_NAMES = { index: 'Home page', shop: 'Shop page', product: 'Product page', cart: 'Cart page' };

  root.innerHTML = `<style>
  :host{all:initial}
  *{box-sizing:border-box;margin:0;padding:0;font-family:"Jost","Segoe UI",system-ui,-apple-system,sans-serif}
  .tab{pointer-events:auto;position:fixed;left:0;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;rotate:180deg;
    background:#2B2B26;color:#F5F1E6;border:0;border-radius:0 10px 10px 0;padding:14px 9px;font-size:12.5px;letter-spacing:.14em;text-transform:uppercase;
    cursor:pointer;box-shadow:0 6px 22px -8px rgba(0,0,0,.45);display:flex;gap:8px;align-items:center;min-width:36px}
  .tab b{color:#E3C77A;font-weight:600;rotate:180deg;font-size:15px}
  @media(max-width:759px){.tab{padding:11px 5px;font-size:10.5px;letter-spacing:.1em;min-width:26px;gap:6px;opacity:.94;top:58%}.tab b{font-size:13px}.tab .n{display:none}.hint{left:34px;top:58%}}
  .tab:focus-visible{outline:3px solid #E3C77A;outline-offset:2px}
  .tab .n{writing-mode:horizontal-tb;rotate:180deg;background:#E3C77A;color:#2B2B26;border-radius:999px;font-size:11px;font-weight:700;padding:2px 6px;letter-spacing:0}
  .scrim{pointer-events:auto;position:fixed;inset:0;background:rgba(20,20,16,.38);opacity:0;transition:opacity .25s;display:none}
  .scrim.on{display:block;opacity:1}
  .panel{pointer-events:auto;position:fixed;background:#FFFDF8;color:#24241F;box-shadow:0 20px 60px -20px rgba(0,0,0,.45);display:flex;flex-direction:column;
    left:0;right:0;bottom:0;max-height:86vh;border-radius:20px 20px 0 0;transform:translateY(105%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
  @media(min-width:760px){.panel{left:0;top:0;bottom:0;right:auto;width:420px;max-height:none;border-radius:0 18px 18px 0;transform:translateX(-105%)}}
  .panel.on{transform:none}
  .hd{padding:20px 22px 14px;border-bottom:1px solid #ECE6D8;position:relative}
  .grab{width:44px;height:4px;border-radius:4px;background:#D9D2C2;margin:-8px auto 12px}
  @media(min-width:760px){.grab{display:none}}
  .ey{font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#7A7458}
  .hd h2{font-size:24px;font-weight:600;margin:6px 0 4px;line-height:1.15;letter-spacing:-.01em}
  .hd p{font-size:14px;color:#5E5B50;line-height:1.45}
  .x{position:absolute;top:14px;right:14px;width:40px;height:40px;border-radius:50%;border:1px solid #E4DDCC;background:#fff;cursor:pointer;font-size:18px;color:#333}
  .x:focus-visible,.go:focus-visible,.pg a:focus-visible{outline:3px solid #B9A35A;outline-offset:2px}
  .bd{overflow:auto;padding:8px 22px 26px;-webkit-overflow-scrolling:touch}
  h3{font-size:11.5px;letter-spacing:.18em;text-transform:uppercase;color:#7A7458;margin:18px 0 8px;font-weight:600}
  .it{display:grid;grid-template-columns:30px 1fr;gap:4px 12px;padding:14px 0;border-bottom:1px solid #F0EBDF}
  .num{width:26px;height:26px;border-radius:50%;background:#2B2B26;color:#F5F1E6;font-size:12px;font-weight:600;display:grid;place-items:center;margin-top:1px}
  .it h4{font-size:15.5px;font-weight:600;line-height:1.3}
  .it p{grid-column:2;font-size:14px;line-height:1.5;color:#4A4840}
  .why{grid-column:2;font-size:13px;line-height:1.45;color:#6A6440;background:#F6F2E4;border-radius:8px;padding:7px 10px;margin-top:4px}
  .why b{font-weight:600;color:#4F4A2C}
  .go{grid-column:2;justify-self:start;margin-top:8px;border:1px solid #2B2B26;background:#fff;border-radius:999px;padding:7px 14px;font-size:13px;cursor:pointer;min-height:36px;color:#2B2B26}
  .go:hover{background:#2B2B26;color:#fff}
  .pg{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
  .pg a{font-size:13px;color:#2B2B26;border:1px solid #E0D9C8;border-radius:999px;padding:7px 12px;text-decoration:none;min-height:36px;display:inline-flex;align-items:center}
  .pg a[aria-current]{background:#2B2B26;color:#fff;border-color:#2B2B26}
  .ring{position:fixed;border:3px solid #E3C77A;border-radius:12px;box-shadow:0 0 0 9999px rgba(20,20,16,.45),0 0 0 6px rgba(227,199,122,.35);pointer-events:none;transition:all .35s cubic-bezier(.2,.8,.2,1);opacity:0}
  .ring.on{opacity:1}
  .lbl{position:fixed;max-width:280px;background:#2B2B26;color:#F5F1E6;border-radius:10px;padding:9px 12px;font-size:13.5px;line-height:1.35;pointer-events:none;opacity:0;transition:opacity .3s}
  .lbl.on{opacity:1}
  .hint{pointer-events:auto;position:fixed;left:46px;top:50%;transform:translateY(-50%);background:#2B2B26;color:#F5F1E6;font-size:13px;line-height:1.35;border-radius:10px;padding:10px 12px;max-width:210px;box-shadow:0 10px 30px -10px rgba(0,0,0,.5);opacity:0;transition:opacity .4s;cursor:pointer}
  .hint.on{opacity:1}
  .hint::before{content:"";position:absolute;left:-6px;top:50%;margin-top:-6px;border:6px solid transparent;border-left:0;border-right-color:#2B2B26}
  </style>
  <button class="tab" aria-haspopup="dialog" aria-label="What's special about this design"><b>✦</b>What's special<span class="n">${list.length + glob.length}</span></button>
  <div class="hint" role="status">Tap <b>✦ What's special</b> to see what makes this design different</div>
  <div class="scrim"></div>
  <div class="panel" role="dialog" aria-modal="true" aria-label="Design notes">
    <div class="hd"><div class="grab"></div><div class="ey">Design ${esc(F.number || '')} · ${esc(PAGE_NAMES[page] || page)}</div><h2>${esc(F.name)}</h2><p>${esc(F.concept)}</p><button class="x" aria-label="Close">✕</button></div>
    <div class="bd">
      ${list.length ? `<h3>On this page</h3>${list.map((f, i) => item(f, i + 1, 'p' + i)).join('')}` : ''}
      ${glob.length ? `<h3>On every page</h3>${glob.map((f, i) => item(f, list.length + i + 1, 'g' + i)).join('')}` : ''}
      <h3>See the other pages</h3>
      <div class="pg">${['index', 'shop', 'product', 'cart'].map(p => `<a href="${p === 'product' ? 'product.html' + (page === 'product' ? location.search : '') : p + '.html'}" ${p === page ? 'aria-current="page"' : ''}>${PAGE_NAMES[p]}</a>`).join('')}<a href="../index.html">All 9 designs</a></div>
    </div>
  </div>
  <div class="ring"></div><div class="lbl"></div>`;

  function item(f, n, id) {
    return `<div class="it"><span class="num">${n}</span><h4>${esc(f.title)}</h4><p>${esc(f.what)}</p>${f.why ? `<div class="why"><b>Why it sells:</b> ${esc(f.why)}</div>` : ''}${f.sel ? `<button class="go" data-id="${id}">Show me →</button>` : ''}</div>`;
  }
  const byId = id => (id[0] === 'p' ? list : glob)[+id.slice(1)];
  const $ = s => root.querySelector(s);
  const tab = $('.tab'), panel = $('.panel'), scrim = $('.scrim'), ring = $('.ring'), lbl = $('.lbl'), hint = $('.hint');
  let lastFocus = null;

  function open() { hideHint(); lastFocus = document.activeElement; scrim.classList.add('on'); panel.classList.add('on'); setTimeout(() => $('.x').focus(), 50); localStorage.setItem(KEY, '1'); }
  function close() { scrim.classList.remove('on'); panel.classList.remove('on'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  tab.onclick = open; scrim.onclick = close; $('.x').onclick = close;
  root.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { clearRing(); } });

  const visible = el => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.display !== 'none'; };
  function findEl(sel) { try { return [...document.querySelectorAll(sel)].find(visible) || document.querySelector(sel); } catch (e) { return null; } }
  let ringT;
  function show(f) {
    const el = findEl(f.sel); close();
    if (!el) { flashLabel(f.title + ' appears after you interact with the page (e.g. add to bag).'); return; }
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    clearTimeout(ringT);
    const place = () => {
      const r = el.getBoundingClientRect(), pad = 8;
      Object.assign(ring.style, { left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: Math.min(r.height + pad * 2, innerHeight - 20) + 'px' });
      ring.classList.add('on');
      lbl.textContent = f.title; lbl.classList.add('on');
      const below = r.bottom + 14 + 60 < innerHeight;
      Object.assign(lbl.style, { left: Math.max(10, Math.min(r.left, innerWidth - 290)) + 'px', top: (below ? r.bottom + 14 : Math.max(10, r.top - 54)) + 'px' });
    };
    setTimeout(place, reduce ? 30 : 550);
    ringT = setTimeout(clearRing, 4200);
  }
  function flashLabel(t) { lbl.textContent = t; Object.assign(lbl.style, { left: '50%', top: '40%', transform: 'translateX(-50%)' }); lbl.classList.add('on'); clearTimeout(ringT); ringT = setTimeout(() => { lbl.classList.remove('on'); lbl.style.transform = ''; }, 3200); }
  function clearRing() { ring.classList.remove('on'); lbl.classList.remove('on'); }
  addEventListener('scroll', () => { if (ring.classList.contains('on')) clearRing(); }, { passive: true, capture: true });
  root.addEventListener('click', e => { const b = e.target.closest('.go'); if (b) show(byId(b.dataset.id)); });

  function hideHint() { hint.classList.remove('on'); setTimeout(() => hint.style.display = 'none', 400); }
  hint.onclick = open;
  if (!localStorage.getItem(KEY)) { setTimeout(() => hint.classList.add('on'), 1800); setTimeout(hideHint, 9000); } else hint.style.display = 'none';

  const mount = () => document.body.appendChild(host);
  document.body ? mount() : addEventListener('DOMContentLoaded', mount);
  window.GTNotes = { open, close };
})();
