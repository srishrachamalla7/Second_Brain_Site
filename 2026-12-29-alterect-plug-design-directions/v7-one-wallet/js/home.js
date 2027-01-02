/* v7 home: interactive phone (Find -> Plug -> Pay), wallet, previews */
(function () {
  var D = AP_DATA, V = V7, $ = V.$, $$ = V.$$, esc = V.esc, I = V.I;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero bits ---------- */
  var nets = ['Alterect Network', 'Tata Power EZ', 'ChargeZone', 'Statiq', 'Jio-bp Pulse'];
  $('#netRow').insertAdjacentHTML('beforeend', nets.map(function (n) { return '<span class="chip">' + esc(n) + '</span>'; }).join(''));
  $('#heroStd').innerHTML = D.brand.standards.map(function (s) { return '<span>' + I.shield + s + '</span>'; }).join('');
  function clock() { var d = new Date(); $('#phClock').textContent = d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  clock(); setInterval(clock, 30000);

  /* ---------- phone ---------- */
  var near = APStations.withDistance(APStations.filter({ city: 'Hyderabad' }));
  var S = { step: 0, st: (near.find(function (s) { return s.open > 2; }) || near[0]).id, car: 'nexon-ev', phase: 'idle', kwh: 0, cost: 0, pct: 20, paid: null, amt: D.settings.walletTopUps[1] };
  var tabs = $$('.seg button'), views = [$('#view-0'), $('#view-1'), $('#view-2')], thumb = $('.seg .thumb');
  function station() { return near.find(function (s) { return s.id === S.st; }); }
  function est() { var s = station(); return APCharge.estimate({ carId: S.car, kw: s.kw, fromPct: 20, toPct: 80, tariff: s.tariff }); }

  function go(n, focus) {
    var prev = S.step; S.step = n;
    tabs.forEach(function (t, i) { t.setAttribute('aria-selected', i === n); t.tabIndex = i === n ? 0 : -1; });
    views.forEach(function (v, i) { v.classList.toggle('on', i === n); v.classList.toggle('left', i < n); v.setAttribute('aria-hidden', i !== n); if ('inert' in v) v.inert = i !== n; });
    thumb.style.transform = 'translateX(' + (n * 100) + '%)';
    render(n);
    if (focus) tabs[n].focus();
    if (prev !== n) views[n].scrollTop = 0;
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { go(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go((S.step + 1) % 3, true); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go((S.step + 2) % 3, true); e.preventDefault(); }
    });
  });
  $$('[data-goto]').forEach(function (b) { b.addEventListener('click', function () { go(+b.dataset.goto); $('#phone').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' }); }); });

  function render(n) {
    if (n === 0) renderFind(); else if (n === 1) renderPlug(); else renderPay();
  }

  function renderFind() {
    var v = views[0];
    v.innerHTML = '<div><p class="v-title">Chargers near you</p><p class="v-sub">From Hitec City · sample data</p></div>' +
      near.slice(0, 5).map(function (s) {
        var st = APStations.status(s);
        return '<button class="st-row" data-st="' + s.id + '" aria-pressed="' + (s.id === S.st) + '">' +
          '<span class="kw ' + s.kind.toLowerCase() + '">' + s.kw + '<small>kW ' + s.kind + '</small></span>' +
          '<span><span class="nm">' + esc(s.name.replace('Alterect ', '')) + '</span><br><span class="mt"><i class="dot ' + st.key + '"></i>' + st.label + ' · ' + s.open + ' of ' + s.stalls + ' open</span></span>' +
          '<span class="rt"><b>' + APFmt.km(s.distanceKm) + '</b>' + APFmt.inr(s.tariff, 1) + '/kWh</span></button>';
      }).join('') +
      '<button class="ph-btn" id="phPlug">' + I.plug + 'Charge here</button>';
    $$('.st-row', v).forEach(function (b) { b.addEventListener('click', function () { S.st = b.dataset.st; resetSession(); renderFind(); }); });
    var s = station(), btn = $('#phPlug', v);
    if (s.open === 0) { btn.disabled = true; btn.textContent = 'Full right now: pick another'; }
    btn.addEventListener('click', function () { go(1); });
  }

  function resetSession() { S.phase = 'idle'; S.kwh = 0; S.cost = 0; S.pct = 20; S.paid = null; cancelAnimationFrame(S.raf); }

  function renderPlug() {
    var v = views[1], s = station(), e = est();
    var C = 2 * Math.PI * 36;
    v.innerHTML = '<div><p class="v-title">' + esc(s.name.replace('Alterect ', '')) + '</p><p class="v-sub">' + s.kw + ' kW ' + s.kind + ' · ' + APFmt.inr(s.tariff, 1) + '/kWh · ' + esc(s.network) + '</p></div>' +
      '<div><label class="ph-label" for="phCar">Your car</label><select class="ph-sel" id="phCar">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === S.car ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="plug-scene" id="scene"><span class="sim-tag">Simulated session</span>' +
      '<svg viewBox="0 0 320 150" aria-hidden="true">' +
        '<defs><linearGradient id="carg" x1="0" x2="1"><stop offset="0" stop-color="#E9E4FF"/><stop offset="1" stop-color="#FFE6DA"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="2.5"/></filter></defs>' +
        '<line x1="0" y1="128" x2="320" y2="128" stroke="rgba(255,255,255,.12)" stroke-width="2"/>' +
        '<path d="M196 112 L196 74 Q200 54 226 50 L278 46 Q304 46 314 70 L320 82 L320 112 Z" fill="url(#carg)"/>' +
        '<path d="M232 56 L276 53 Q294 54 302 72 L232 74 Z" fill="#0C1222" opacity=".75"/>' +
        '<circle cx="232" cy="114" r="14" fill="#0C1222" stroke="#2A3354" stroke-width="4"/><circle cx="300" cy="114" r="14" fill="#0C1222" stroke="#2A3354" stroke-width="4"/>' +
        '<rect x="200" y="82" width="12" height="16" rx="3" fill="#0C1222"/>' +
        '<g class="plug"><path d="M-60 140 C 40 140, 90 92, 168 90" stroke="#0A0F1E" stroke-width="9" fill="none" stroke-linecap="round"/>' +
        '<path class="flow" d="M-60 140 C 40 140, 90 92, 168 90" stroke="#3DFFB0" stroke-width="3" fill="none" stroke-linecap="round" filter="url(#glow)"/>' +
        '<rect x="160" y="80" width="38" height="20" rx="6" fill="#F4F3FA"/><rect x="194" y="84" width="10" height="12" rx="2" fill="#C9C6DA"/><rect x="166" y="86" width="12" height="3" rx="1.5" fill="#E10600"/></g>' +
        '<circle class="spark" cx="206" cy="90" r="7" fill="#3DFFB0" filter="url(#glow)"/>' +
      '</svg></div>' +
      '<div class="ph-card meter"><div class="ring"><svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="36" stroke="rgba(12,18,34,.08)" stroke-width="7" fill="none"/><circle id="ringArc" cx="40" cy="40" r="36" stroke="#0F9D6E" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="' + C + '" stroke-dashoffset="' + (C * (1 - S.pct / 100)) + '"/></svg><span class="pct" id="phPct">' + Math.round(S.pct) + '%</span></div>' +
      '<div class="ticks"><div class="tick"><b id="phKwh">' + S.kwh.toFixed(1) + '</b><span>kWh</span></div><div class="tick"><b id="phCost">' + APFmt.inr(S.cost, 2) + '</b><span>Cost</span></div>' +
      '<div class="tick"><b>' + Math.round(e.effectiveKw) + '</b><span>kW to car</span></div><div class="tick"><b>' + APFmt.mins(e.minutes) + '</b><span>20→80% approx.</span></div></div></div>' +
      '<button class="ph-btn" id="phGo"></button>' +
      '<p class="ph-note">A real 20→80% takes about ' + APFmt.mins(e.minutes) + '; here it runs in a few seconds.</p>';
    $('#phCar', v).addEventListener('change', function (ev) { S.car = ev.target.value; resetSession(); renderPlug(); });
    var scene = $('#scene', v), btn = $('#phGo', v);
    if (S.phase === 'charging') { scene.classList.add('in', 'live'); }
    if (S.phase === 'done') { scene.classList.add('in'); }
    setBtn();
    function setBtn() {
      if (S.phase === 'idle') { btn.innerHTML = I.plug + 'Plug in the cable'; btn.className = 'ph-btn'; }
      else if (S.phase === 'charging') { btn.innerHTML = 'Stop charging'; btn.className = 'ph-btn ghost'; }
      else { btn.innerHTML = I.wallet + 'Continue to pay ' + APFmt.inr(Math.round(S.cost)); btn.className = 'ph-btn navy'; }
    }
    btn.addEventListener('click', function () {
      if (S.phase === 'idle') {
        scene.classList.add('in'); S.phase = 'charging'; setBtn();
        setTimeout(function () { if (S.phase === 'charging') { scene.classList.add('live'); run(); } }, reduce ? 0 : 1150);
      } else if (S.phase === 'charging') { finish(); }
      else go(2);
    });
    function run() {
      var e = est(), dur = reduce ? 1 : 6500, t0 = performance.now(), from = S.pct;
      var startFrac = (from - 20) / 60;
      function f(now) {
        var k = Math.min(1, startFrac + (now - t0) / dur);
        S.pct = 20 + 60 * k; S.kwh = e.kwh * k; S.cost = e.cost * k;
        paint();
        if (k < 1 && S.phase === 'charging') S.raf = requestAnimationFrame(f); else if (k >= 1) finish();
      }
      S.raf = requestAnimationFrame(f);
    }
    function paint() {
      var a = $('#ringArc'); if (!a) return;
      a.setAttribute('stroke-dashoffset', C * (1 - S.pct / 100));
      $('#phPct').textContent = Math.round(S.pct) + '%'; $('#phKwh').textContent = S.kwh.toFixed(1); $('#phCost').textContent = APFmt.inr(S.cost, 2);
    }
    function finish() { cancelAnimationFrame(S.raf); S.phase = 'done'; scene.classList.remove('live'); setBtn(); }
  }

  function renderPay() {
    var v = views[2], s = station(), bal = APWallet.balance(), cost = Math.round(S.cost), mode = APWallet.isTestMode() ? ' (test mode)' : '';
    var h = '<div><p class="v-title">Pay</p><p class="v-sub">One wallet for every network</p></div>';
    if (S.paid) {
      h += '<div class="ph-card receipt"><div class="ok-ic">' + I.check + '</div><p class="v-sub">Paid from wallet</p><div class="big">' + APFmt.inr(S.paid.amount) + '</div><p class="v-sub">' + S.paid.kwh.toFixed(1) + ' kWh at ' + esc(s.name.replace('Alterect ', '')) + '</p></div>' +
        '<div class="ph-card"><span class="ph-label">Balance left</span><b style="font:700 1.3rem Sora">' + APFmt.inr(bal) + '</b></div>' +
        '<button class="ph-btn ghost" id="phAgain">Start another session</button>';
    } else if (S.phase === 'done' && cost > 0) {
      var enough = bal >= cost;
      h += '<div class="ph-card"><span class="ph-label">Session</span><div style="display:flex;justify-content:space-between;align-items:end;gap:8px"><span style="font-size:.78rem">' + S.kwh.toFixed(1) + ' kWh · ' + esc(s.network) + '</span><b style="font:700 1.5rem Sora">' + APFmt.inr(cost) + '</b></div></div>' +
        '<div class="ph-card"><span class="ph-label">Wallet balance</span><b style="font:700 1.2rem Sora">' + APFmt.inr(bal) + '</b>' + (enough ? '' : '<p class="v-sub" style="margin-top:4px;color:#B80500">Add ' + APFmt.inr(cost - bal) + ' or more to pay for this session.</p>') + '</div>' +
        (enough ? '<button class="ph-btn" id="phPay">' + I.wallet + 'Pay ' + APFmt.inr(cost) + ' from wallet</button>' : topUpBlock());
    } else {
      h += '<div class="ph-card"><span class="ph-label">Wallet balance</span><b style="font:700 1.5rem Sora">' + APFmt.inr(bal) + '</b><p class="v-sub" style="margin-top:4px">Start a session on the Plug screen to pay for it here.</p></div>' + topUpBlock();
    }
    var hist = APWallet.history().slice(0, 3);
    h += '<div class="ph-card"><span class="ph-label">Recent</span>' + (hist.length ? '<ul class="hist">' + hist.map(histLi).join('') + '</ul>' : '<p class="v-sub">No activity yet.</p>') + '</div>';
    v.innerHTML = h;
    function topUpBlock() {
      return '<div class="ph-card"><span class="ph-label">Add money' + mode + '</span><div class="amt-grid">' + D.settings.walletTopUps.map(function (a) { return '<button class="amt" data-a="' + a + '" aria-pressed="' + (a === S.amt) + '">' + APFmt.inr(a) + '</button>'; }).join('') + '</div></div>' +
        '<button class="ph-btn navy" id="phTop">Add ' + APFmt.inr(S.amt) + '</button>';
    }
    $$('.amt', v).forEach(function (b) { b.addEventListener('click', function () { S.amt = +b.dataset.a; renderPay(); }); });
    var t = $('#phTop', v); if (t) t.addEventListener('click', function () { t.disabled = true; doTopUp(S.amt).then(function () { renderPay(); }); });
    var p = $('#phPay', v); if (p) p.addEventListener('click', function () {
      var r = APWallet.spend(cost, 'Charging at ' + s.name + ' (simulated)');
      if (r.ok) { S.paid = { amount: cost, kwh: S.kwh }; renderPay(); V.toast('Paid ' + APFmt.inr(cost) + ' from your wallet'); }
    });
    var ag = $('#phAgain', v); if (ag) ag.addEventListener('click', function () { resetSession(); go(0); });
  }
  function histLi(x) {
    var d = new Date(x.t);
    return '<li><span>' + esc(x.note) + '<br><span class="muted">' + d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) + ', ' + d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }) + '</span></span><span class="' + (x.amount > 0 ? 'amtp' : 'amtn') + '">' + (x.amount > 0 ? '+' : '') + APFmt.inr(x.amount) + '</span></li>';
  }
  function doTopUp(a) {
    return APWallet.topUp(a, {}).then(function (r) {
      if (r.ok) V.toast(APFmt.inr(a) + ' added to your wallet' + (APWallet.isTestMode() ? ' (test mode)' : ''));
      else V.toast(r.message || 'Top-up did not go through');
      return r;
    });
  }
  go(0);

  /* ---------- wallet section ---------- */
  var wAmt = D.settings.walletTopUps[1];
  function wRender() {
    $('#wmode').textContent = APWallet.isTestMode() ? 'Razorpay test mode: no real money moves.' : 'Pick an amount. It lands in your balance straight away.';
    $('#wamts').innerHTML = D.settings.walletTopUps.map(function (a) { return '<button class="amt" data-a="' + a + '" aria-pressed="' + (a === wAmt) + '">' + APFmt.inr(a) + '</button>'; }).join('');
    $$('#wamts .amt').forEach(function (b) { b.addEventListener('click', function () { wAmt = +b.dataset.a; wRender(); }); });
    $('#wtop').textContent = 'Add ' + APFmt.inr(wAmt);
    var h = APWallet.history().slice(0, 6);
    $('#whist').innerHTML = h.length ? h.map(histLi).join('') : '<li class="muted">No top-ups or sessions yet. Add money, then run a session on the phone above.</li>';
  }
  $('#wtop').addEventListener('click', function () {
    var b = this; b.disabled = true;
    doTopUp(wAmt).then(function (r) {
      b.disabled = false;
      $('#wmsg').textContent = r.ok ? APFmt.inr(wAmt) + ' added. New balance ' + APFmt.inr(APWallet.balance()) + '.' : (r.message || '');
      if (r.ok && !reduce) { var c = $('#wcard'); c.style.transform = 'rotate(-2deg) scale(1.02)'; setTimeout(function () { c.style.transform = ''; }, 450); }
    });
  });
  wRender();
  APWallet.onChange(function () { V.sync(); wRender(); if (S.step === 2) renderPay(); });
  V.sync();

  /* ---------- problems deck ---------- */
  $('#deck').innerHTML = D.problems.map(function (p) {
    return '<article class="pcard glass"><div class="pc-top"><span class="pc-n">' + p.n + ' · Today</span><p class="pc-was"><s>' + esc(p.today) + '</s></p><p class="pc-was" style="margin-top:6px">' + esc(p.todayText) + '</p></div>' +
      '<div class="pc-fix"><h3>' + I.check + esc(p.fix) + '</h3><p>' + esc(p.fixText) + '</p></div></article>';
  }).join('');

  /* ---------- stations preview ---------- */
  $('#stPrev').innerHTML = near.filter(function (s) { return s.open > 0; }).slice(0, 3).map(function (s) {
    var st = APStations.status(s);
    return '<a class="stc glass rv" href="stations.html?id=' + s.id + '"><div class="row"><div><h3>' + esc(s.name) + '</h3><span class="net">' + esc(s.network) + ' · ' + APFmt.km(s.distanceKm) + ' from Hitec City</span></div>' + V.statusBadge(s) + '</div>' +
      '<div class="kv"><div><b>' + s.kw + '</b><span>kW ' + s.kind + '</span></div><div><b>' + APFmt.inr(s.tariff, 1) + '</b><span>per kWh</span></div><div><b>' + s.open + '/' + s.stalls + '</b><span>stalls open</span></div></div>' +
      '<div class="bar"><i style="width:' + Math.round(st.ratio * 100) + '%;background:' + V.stColor(st.key) + '"></i></div><span class="small muted">' + s.connectors.join(' · ') + ' · ' + esc(s.hours) + '</span></a>';
  }).join('');
  $('#metrics').innerHTML = D.metrics.map(function (m) {
    var val = m.key === 'stalls' ? APFmt.num(m.value) : (m.decimals ? m.value.toFixed(m.decimals) : m.value);
    return '<div class="metric glass rv"><b>' + val + esc(m.suffix) + '</b><span>' + esc(m.label) + '</span></div>';
  }).join('');

  /* ---------- chargers ---------- */
  $('#chGrid').innerHTML = D.products.map(function (p) {
    return '<article class="chc glass rv"><div class="img"><img src="' + AP_IMG(p.thumb) + '" alt="' + esc(p.name) + '" loading="lazy" width="560" height="420"><span class="tag' + (p.id === 'commercial-dual' ? ' hot' : '') + '">' + esc(p.tag) + '</span></div>' +
      '<div class="body"><span class="seg-l">' + esc(p.segment) + ' · ' + esc(p.outputLabel) + '</span><h3>' + esc(p.name) + '</h3><p class="muted" style="margin:0">' + esc(p.blurb) + '</p>' +
      '<div class="price">' + V.priceHtml(p) + '</div>' +
      '<div class="acts"><a class="btn btn-ghost btn-sm" href="charger.html?id=' + p.id + '">Details</a><button class="btn btn-red btn-sm" data-add="' + p.id + '">Add to quote</button></div></div></article>';
  }).join('');
  $$('[data-add]').forEach(function (b) { b.addEventListener('click', function () { APQuote.add(b.dataset.add); V.toast('Added to your quote'); }); });

  /* ---------- install ---------- */
  $('#tl').innerHTML = D.installSteps.map(function (s) { return '<li class="glass rv"><span class="bubble">' + s.n + '</span><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></li>'; }).join('');

  /* ---------- founder ---------- */
  var F = D.founder, ini = F.name.split(' ').map(function (w) { return w[0]; }).slice(0, 2).join('');
  $('#founder').innerHTML = '<div><span class="eyebrow">Why we built it</span><blockquote>' + esc(F.quote) + '</blockquote><div class="who"><span class="mono" aria-hidden="true">' + ini + '</span><div><b>' + esc(F.name) + '</b><br><span class="muted small">' + esc(F.title) + ', ' + esc(F.hq) + '</span></div></div></div>' +
    '<div class="story">' + F.story.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>';
  $('#origin').innerHTML = '<div class="acdc" aria-hidden="true"><span>AC</span>+<span>DC</span></div><p>' + esc(D.origin) + '</p>';

  /* ---------- faq ---------- */
  $('#faqList').innerHTML = D.faq.map(function (f) { return '<details class="glass"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }).join('');

  V.reveal();
})();
