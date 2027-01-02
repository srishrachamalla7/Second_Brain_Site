/* Live Map: the stylised Hyderabad map, pins, filters, bottom sheet / side panel and station detail.
 * LiveMap(rootEl, {pan:false|true, onSelect}) */
(function () {
  var D = window.AP_DATA, I = LM.ICON, esc = LM.esc;
  /* One shared bounds box for the Hyderabad map (wider than the stations so the ORR and lakes fit). */
  var BOX = { minLat: 17.18, maxLat: 17.62, minLng: 78.22, maxLng: 78.72 };
  var W = 1080, H = 1000;
  function P(lat, lng) { var p = APStations.project({ lat: lat, lng: lng }, BOX); return [p.x * W / 100, p.y * H / 100]; }
  function f(p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }
  function smooth(pts, closed) {
    var n = pts.length, d = 'M' + f(pts[0]);
    function g(i) { return closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]; }
    var last = closed ? n : n - 1;
    for (var i = 0; i < last; i++) {
      var p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
      d += 'C' + f([p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]) + ' ' + f([p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]) + ' ' + f(p2);
    }
    return d + (closed ? 'Z' : '');
  }
  function line(ll, closed) { return smooth(ll.map(function (a) { return P(a[0], a[1]); }), closed); }
  var K = 20.5; // map units per km
  function blob(lat, lng, rx, ry, rot, seed) {
    var c = P(lat, lng), pts = [], n = 11, r = rot * Math.PI / 180;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, w = 1 + 0.16 * Math.sin(seed + i * 2.3) + 0.08 * Math.cos(seed * 2 + i * 1.7);
      var x = Math.cos(a) * rx * K * w, y = Math.sin(a) * ry * K * w;
      pts.push([c[0] + x * Math.cos(r) - y * Math.sin(r), c[1] + x * Math.sin(r) + y * Math.cos(r)]);
    }
    return smooth(pts, true);
  }

  var ORR = [[17.43, 78.335], [17.47, 78.283], [17.53, 78.292], [17.59, 78.40], [17.612, 78.49], [17.565, 78.60], [17.43, 78.683], [17.32, 78.632], [17.218, 78.48], [17.262, 78.402], [17.322, 78.383], [17.385, 78.352]];
  var ART = [
    [[17.44, 78.35], [17.447, 78.378], [17.44, 78.392], [17.431, 78.41], [17.426, 78.45], [17.444, 78.466], [17.443, 78.487], [17.437, 78.50], [17.43, 78.53], [17.40, 78.56], [17.415, 78.62], [17.432, 78.70], [17.44, 78.76]],
    [[17.437, 78.448], [17.462, 78.43], [17.485, 78.41], [17.497, 78.36], [17.53, 78.29], [17.56, 78.20]],
    [[17.443, 78.487], [17.47, 78.48], [17.54, 78.485], [17.612, 78.485], [17.67, 78.49]],
    [[17.395, 78.44], [17.37, 78.43], [17.33, 78.432], [17.262, 78.402], [17.15, 78.39]],
    [[17.395, 78.44], [17.40, 78.452], [17.405, 78.465], [17.39, 78.476], [17.361, 78.475], [17.33, 78.48], [17.25, 78.50], [17.15, 78.51]],
    [[17.39, 78.476], [17.385, 78.49], [17.37, 78.525], [17.35, 78.55], [17.33, 78.60], [17.30, 78.66], [17.28, 78.76]],
    [[17.426, 78.45], [17.415, 78.44], [17.395, 78.44]],
    [[17.405, 78.465], [17.418, 78.477], [17.433, 78.49]],
    [[17.44, 78.35], [17.424, 78.342], [17.40, 78.35]],
    [[17.395, 78.44], [17.40, 78.415], [17.415, 78.385], [17.435, 78.352]],
    [[17.4615, 78.3639], [17.447, 78.378]],
    [[17.4615, 78.3639], [17.485, 78.41]],
    [[17.32, 78.432], [17.262, 78.43], [17.243, 78.43]]
  ];
  var MINOR = [
    [[17.47, 78.48], [17.49, 78.53], [17.50, 78.58]], [[17.437, 78.50], [17.47, 78.54], [17.52, 78.57]], [[17.35, 78.55], [17.30, 78.56]],
    [[17.485, 78.41], [17.52, 78.44], [17.56, 78.44]], [[17.43, 78.41], [17.41, 78.42], [17.40, 78.415]], [[17.361, 78.475], [17.35, 78.43], [17.35, 78.39]],
    [[17.37, 78.525], [17.40, 78.53], [17.43, 78.53]], [[17.42, 78.39], [17.45, 78.40], [17.485, 78.41]], [[17.30, 78.47], [17.28, 78.56]],
    [[17.37, 78.40], [17.33, 78.40], [17.30, 78.42]], [[17.497, 78.36], [17.46, 78.33], [17.43, 78.335]], [[17.52, 78.49], [17.53, 78.55]]
  ];
  var LABELS = [
    ['Hitec City', 17.459, 78.392, 1], ['Gachibowli', 17.448, 78.333, 1], ['Jubilee Hills', 17.418, 78.405, 1], ['Banjara Hills', 17.405, 78.438],
    ['Begumpet', 17.457, 78.452, 1], ['Secunderabad', 17.452, 78.512, 1], ['Kukatpally', 17.494, 78.402], ['Charminar', 17.353, 78.476],
    ['Uppal', 17.41, 78.574], ['LB Nagar', 17.343, 78.556], ['Shamshabad', 17.268, 78.383], ['Mehdipatnam', 17.385, 78.43],
    ['Miyapur', 17.508, 78.352], ['Kompally', 17.548, 78.503], ['Financial District', 17.411, 78.338, 1], ['Airport', 17.226, 78.44]
  ];
  var WATER = [
    [17.4239, 78.4738, 1.0, 1.55, 28, 1, 'Hussain Sagar'], [17.429, 78.388, .28, .85, -28, 3, ''], [17.38, 78.30, 3.0, 1.9, 22, 5, 'Osman Sagar'],
    [17.317, 78.35, 2.6, 2.1, -10, 7, 'Himayat Sagar'], [17.343, 78.437, .8, .5, 10, 2, ''], [17.592, 78.575, 1.3, .9, 30, 4, ''], [17.36, 78.54, .5, .4, 0, 6, '']
  ];
  var PARKS = [[17.423, 78.421, .8, .6, 0, 2], [17.46, 78.348, .7, .45, 20, 4], [17.29, 78.30, 4.5, 2.6, 15, 1], [17.53, 78.62, 3, 2, -20, 3], [17.475, 78.30, 1.4, 1, 0, 8], [17.38, 78.36, .9, .6, 0, 9]];

  function baseSvg() {
    var s = '';
    s += '<defs><pattern id="lmblk" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(14)"><path d="M0 .5H16M.5 0V16" stroke="#fff" stroke-width="1.4" opacity=".9"/></pattern><filter id="lmsoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22"/></filter></defs>';
    s += '<rect x="-3000" y="-3000" width="7080" height="7000" fill="#EEF0EB"/>';
    var urban = line([[17.535, 78.305], [17.565, 78.40], [17.555, 78.50], [17.505, 78.575], [17.43, 78.615], [17.35, 78.605], [17.30, 78.545], [17.285, 78.45], [17.33, 78.365], [17.40, 78.305], [17.47, 78.282]], true);
    s += '<mask id="lmmask" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="7080" height="7000"><path d="' + urban + '" fill="#fff" filter="url(#lmsoft)"/></mask>';
    s += '<path d="' + urban + '" fill="#E6E8E1" filter="url(#lmsoft)"/><path d="' + urban + '" fill="url(#lmblk)" opacity=".55" mask="url(#lmmask)"/>';
    PARKS.forEach(function (p) { s += '<path d="' + blob(p[0], p[1], p[2], p[3], p[4], p[5]) + '" fill="#DCE7D3"/>'; });
    s += '<path d="' + line([[17.375, 78.25], [17.375, 78.33], [17.368, 78.38], [17.364, 78.42], [17.369, 78.46], [17.372, 78.49], [17.38, 78.52], [17.395, 78.56], [17.40, 78.62], [17.412, 78.70], [17.42, 78.78]]) + '" fill="none" stroke="#CFE0EA" stroke-width="4" vector-effect="non-scaling-stroke" stroke-linecap="round"/>';
    WATER.forEach(function (w) { s += '<path d="' + blob(w[0], w[1], w[2], w[3], w[4], w[5]) + '" fill="#CFE0EA"/>'; });
    // airport runways
    var ap = P(17.238, 78.428);
    s += '<g transform="translate(' + f(ap).replace(' ', ',') + ') rotate(-4)" fill="#DCDFD8"><rect x="-36" y="-42" width="7" height="84" rx="2"/><rect x="18" y="-46" width="7" height="92" rx="2"/><rect x="-24" y="-8" width="36" height="18" rx="3"/></g>';
    s += '<g fill="none" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke">';
    MINOR.forEach(function (r) { s += '<path d="' + line(r) + '" stroke="#FFFFFF" stroke-width="2.5" vector-effect="non-scaling-stroke"/>'; });
    ART.forEach(function (r) { s += '<path d="' + line(r) + '" stroke="#D6D9D1" stroke-width="7.5" vector-effect="non-scaling-stroke"/>'; });
    ART.forEach(function (r) { s += '<path d="' + line(r) + '" stroke="#FFFFFF" stroke-width="5" vector-effect="non-scaling-stroke"/>'; });
    var orr = line(ORR, true);
    s += '<path d="' + orr + '" stroke="#C9CDC4" stroke-width="11" vector-effect="non-scaling-stroke"/>';
    s += '<path d="' + orr + '" stroke="#FFFFFF" stroke-width="7.5" vector-effect="non-scaling-stroke"/>';
    s += '<path d="' + orr + '" stroke="#E4E6E0" stroke-width="1" stroke-dasharray="6 8" vector-effect="non-scaling-stroke"/>';
    s += '</g>';
    s += '<path class="route" d="" vector-effect="non-scaling-stroke"/>';
    s += '<g class="lbls">';
    WATER.forEach(function (w) { if (w[6]) { var c = P(w[0], w[1]); s += '<text class="wt" x="' + c[0].toFixed(1) + '" y="' + c[1].toFixed(1) + '" text-anchor="middle" data-fs="11">' + w[6] + '</text>'; } });
    LABELS.forEach(function (l) { var c = P(l[1], l[2]); s += '<text' + (l[3] ? ' data-crowd="1"' : '') + ' x="' + c[0].toFixed(1) + '" y="' + c[1].toFixed(1) + '" text-anchor="middle" data-fs="10">' + l[0] + '</text>'; });
    [['ORR', 17.355, 78.655], ['ORR', 17.528, 78.293], ['NH44', 17.575, 78.485], ['NH44', 17.29, 78.416], ['NH65', 17.515, 78.322], ['NH65', 17.318, 78.625]].forEach(function (r) {
      var c = P(r[1], r[2]); s += '<text class="rd" x="' + c[0].toFixed(1) + '" y="' + c[1].toFixed(1) + '" text-anchor="middle" data-fs="10">' + r[0] + '</text>';
    });
    s += '</g>';
    return s;
  }

  function stUnits(st) { return P(st.lat, st.lng); }

  window.LiveMap = function (root, opts) {
    opts = opts || {};
    var cities = APStations.cities();
    var F = { q: '', kind: null, connector: null, availableOnly: false, city: 'Hyderabad' };
    var sel = null, mode = 'list';
    var chips = [['kind', 'DC', 'DC fast'], ['kind', 'AC', 'AC'], ['connector', 'CCS2', 'CCS2'], ['connector', 'Type 2', 'Type 2'], ['connector', 'CHAdeMO', 'CHAdeMO'], ['availableOnly', true, 'Available now']];
    root.classList.add('mapapp');
    if (opts.pan) root.classList.add('has-ctl');
    root.innerHTML =
      '<div class="canvas"><svg class="base" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Stylised map of Hyderabad with charging stations">' + baseSvg() + '</svg><div class="pins"></div></div>' +
      '<div class="citycover" aria-hidden="true"><div><span class="kicker" style="justify-content:center">Map view covers Hyderabad</span><h3></h3><p></p></div></div>' +
      '<div class="mtop"><div class="search">' + I.search + '<label class="sr" for="lmq">Search stations</label><input id="lmq" type="search" placeholder="Search area or station" autocomplete="off">' +
      '<label class="sr" for="lmcity">City</label><select id="lmcity">' + cities.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></div>' +
      '<div class="chips" role="group" aria-label="Filters">' + chips.map(function (c, i) { return '<button type="button" class="chip" data-chip="' + i + '" aria-pressed="false">' + c[2] + '</button>'; }).join('') + '</div></div>' +
      '<div class="legend" aria-hidden="true"><span><i style="background:var(--green)"></i>Available</span><span><i style="background:var(--amber)"></i>Busy</span><span><i style="background:var(--grey)"></i>Full</span></div>' +
      (opts.pan ? '<div class="mctl"><button type="button" data-z="in" aria-label="Zoom in">' + I.plus + '</button><button type="button" data-z="out" aria-label="Zoom out">' + I.minus + '</button><button type="button" data-z="reset" aria-label="Show all of Hyderabad">' + I.target + '</button></div>' : '') +
      '<aside class="sheet" aria-label="Stations"><button class="grab" type="button" aria-label="Resize station list"></button><div class="sbody" tabindex="-1"></div></aside>';

    var svg = root.querySelector('svg.base'), pinsEl = root.querySelector('.pins'), sheet = root.querySelector('.sheet'), body = root.querySelector('.sbody');
    var routeEl = svg.querySelector('.route'), texts = svg.querySelectorAll('text'), lblG = svg.querySelector('.lbls');
    var hyd = APStations.all().filter(function (s) { return s.city === 'Hyderabad'; });

    /* pins */
    var pinEls = {};
    var youEl = document.createElement('div'); youEl.className = 'you'; youEl.innerHTML = '<span>You &middot; Hitec City</span>'; pinsEl.appendChild(youEl);
    hyd.forEach(function (st) {
      var s = APStations.status(st), b = document.createElement('button');
      b.type = 'button'; b.className = 'pin ' + s.key + (st.aggregated ? '' : ' own');
      b.setAttribute('aria-label', st.name + ', ' + s.label + ', ' + st.open + ' of ' + st.stalls + ' stalls open, ' + st.kw + ' kilowatt');
      b.innerHTML = '<span class="b">' + Math.round(st.kw) + '</span><span class="lbl">' + esc(st.name.split(',')[0]) + '</span>';
      b.addEventListener('click', function () { select(st.id); });
      pinsEl.appendChild(b); pinEls[st.id] = b;
    });

    /* view state */
    var fb = (function () {
      var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      hyd.concat([APStations.here]).forEach(function (s) { var u = P(s.lat, s.lng); x0 = Math.min(x0, u[0]); y0 = Math.min(y0, u[1]); x1 = Math.max(x1, u[0]); y1 = Math.max(y1, u[1]); });
      return { x: x0 - 26, y: y0 - 30, w: x1 - x0 + 52, h: y1 - y0 + 56 };
    })();
    var snaps = [0.36, 0.62, 0.9], snapI = 0;
    var V = { z: 1, cx: fb.x + fb.w / 2, cy: fb.y + fb.h / 2 }, s0 = 1, pad = { l: 0, t: 0, r: 0, b: 0 }, cw = 0, ch = 0, vb = { x: 0, y: 0 };
    function isDesk() { return window.innerWidth >= 900; }
    function measure() {
      cw = root.clientWidth; ch = root.clientHeight;
      if (isDesk()) pad = { l: 456, t: 96, r: 90, b: 50 };
      else { var mt = root.querySelector('.mtop'); pad = { l: 26, r: 26, t: mt.offsetTop + mt.offsetHeight + (opts.pan ? 22 : 40), b: ch * 0.36 + 22 }; }
      s0 = Math.min((cw - pad.l - pad.r) / fb.w, (ch - pad.t - pad.b) / fb.h);
    }
    function render() {
      var curB = (opts.pan && !isDesk()) ? ch * snaps[snapI] + 14 : pad.b;
      var s = s0 * V.z, pcx = pad.l + (cw - pad.l - pad.r) / 2, pcy = pad.t + (ch - pad.t - curB) / 2;
      vb.x = V.cx - pcx / s; vb.y = V.cy - pcy / s;
      svg.setAttribute('viewBox', vb.x.toFixed(2) + ' ' + vb.y.toFixed(2) + ' ' + (cw / s).toFixed(2) + ' ' + (ch / s).toFixed(2));
      lblG.setAttribute('stroke-width', (3.2 / s).toFixed(2));
      texts.forEach(function (t) { t.setAttribute('font-size', (+t.getAttribute('data-fs') / s).toFixed(2)); if (t.hasAttribute('data-crowd')) t.style.display = s < 1.1 ? 'none' : ''; });
      youEl.classList.toggle('mini', s < 1.1);
      hyd.forEach(function (st) { var u = stUnits(st); pinEls[st.id].style.transform = 'translate(' + ((u[0] - vb.x) * s).toFixed(1) + 'px,' + ((u[1] - vb.y) * s).toFixed(1) + 'px)'; });
      var y = P(APStations.here.lat, APStations.here.lng);
      youEl.style.transform = 'translate(' + ((y[0] - vb.x) * s).toFixed(1) + 'px,' + ((y[1] - vb.y) * s).toFixed(1) + 'px)';
      root.classList.toggle('zoomed', V.z > 1.01);
    }
    function clamp() { V.z = Math.max(1, Math.min(5, V.z)); V.cx = Math.max(fb.x - 200, Math.min(fb.x + fb.w + 200, V.cx)); V.cy = Math.max(fb.y - 200, Math.min(fb.y + fb.h + 200, V.cy)); }
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches, tw = null;
    function tween(to) {
      if (tw) cancelAnimationFrame(tw);
      if (reduce) { Object.assign(V, to); clamp(); render(); return; }
      var from = { z: V.z, cx: V.cx, cy: V.cy }, t0 = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - k, 3);
        V.z = from.z + (to.z - from.z) * e; V.cx = from.cx + (to.cx - from.cx) * e; V.cy = from.cy + (to.cy - from.cy) * e;
        clamp(); render(); if (k < 1) tw = requestAnimationFrame(step);
      })(t0);
    }
    function fit() { measure(); clamp(); render(); }
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(root); else window.addEventListener('resize', fit);

    /* pan + zoom (stations page only) */
    if (opts.pan) {
      root.querySelector('.mctl').addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var z = b.getAttribute('data-z');
        if (z === 'reset') tween({ z: 1, cx: fb.x + fb.w / 2, cy: fb.y + fb.h / 2 });
        else tween({ z: Math.max(1, Math.min(5, V.z * (z === 'in' ? 1.6 : 1 / 1.6))), cx: V.cx, cy: V.cy });
      });
      var cv = root.querySelector('.canvas'), drag = null;
      cv.addEventListener('pointerdown', function (e) {
        if (e.target.closest('.pin')) return;
        if (e.pointerType !== 'mouse' && V.z <= 1.01) return;
        drag = { x: e.clientX, y: e.clientY, cx: V.cx, cy: V.cy, id: e.pointerId }; cv.setPointerCapture(e.pointerId); root.classList.add('dragging');
      });
      cv.addEventListener('pointermove', function (e) {
        if (!drag || e.pointerId !== drag.id) return;
        var s = s0 * V.z; V.cx = drag.cx - (e.clientX - drag.x) / s; V.cy = drag.cy - (e.clientY - drag.y) / s; clamp(); render();
      });
      ['pointerup', 'pointercancel'].forEach(function (ev) { cv.addEventListener(ev, function () { drag = null; root.classList.remove('dragging'); }); });
    }

    /* bottom sheet drag (mobile) */
    function setSnap(i) { snapI = i; if (!isDesk()) { sheet.style.height = (snaps[i] * 100) + '%'; if (opts.pan && cw) render(); } }
    (function () {
      var g = root.querySelector('.grab'), st = null;
      g.addEventListener('pointerdown', function (e) { st = { y: e.clientY, h: sheet.offsetHeight, moved: false }; g.setPointerCapture(e.pointerId); sheet.classList.add('dragging'); });
      g.addEventListener('pointermove', function (e) {
        if (!st) return; var dy = e.clientY - st.y; if (Math.abs(dy) > 5) st.moved = true;
        var h = Math.max(ch * 0.2, Math.min(ch * 0.94, st.h - dy)); sheet.style.height = h + 'px';
      });
      function end(e) {
        if (!st) return; sheet.classList.remove('dragging');
        if (!st.moved) { setSnap((snapI + 1) % snaps.length); st = null; return; }
        var r = sheet.offsetHeight / ch, best = 0;
        snaps.forEach(function (s, i) { if (Math.abs(s - r) < Math.abs(snaps[best] - r)) best = i; });
        setSnap(best); st = null;
      }
      g.addEventListener('pointerup', end); g.addEventListener('pointercancel', end);
    })();
    setSnap(0);

    /* filters */
    var q = root.querySelector('#lmq'), city = root.querySelector('#lmcity');
    q.addEventListener('input', function () { F.q = q.value; if (mode !== 'list') showList(); else refresh(); });
    city.addEventListener('change', function () { F.city = city.value; sel = null; routeEl.setAttribute('d', ''); showList(); });
    root.querySelector('.chips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-chip]'); if (!b) return;
      var c = chips[+b.getAttribute('data-chip')], on = b.getAttribute('aria-pressed') !== 'true';
      if (c[0] === 'availableOnly') F.availableOnly = on;
      else { F[c[0]] = on ? c[1] : null; root.querySelectorAll('[data-chip]').forEach(function (o) { if (o !== b && chips[+o.getAttribute('data-chip')][0] === c[0]) o.setAttribute('aria-pressed', 'false'); }); }
      b.setAttribute('aria-pressed', on);
      if (mode !== 'list') showList(); else refresh();
    });
    function matches() {
      var l = APStations.filter({ q: F.q, kind: F.kind, connector: F.connector, availableOnly: F.availableOnly, city: F.city });
      return F.city === 'Hyderabad' ? APStations.withDistance(l, APStations.here) : l;
    }
    function refresh() {
      var list = matches(), ids = list.map(function (s) { return s.id; }), isH = F.city === 'Hyderabad';
      hyd.forEach(function (st) { pinEls[st.id].classList.toggle('dim', !isH || ids.indexOf(st.id) < 0); pinEls[st.id].classList.toggle('sel', sel === st.id); });
      var cc = root.querySelector('.citycover');
      cc.classList.toggle('on', !isH);
      if (!isH) { cc.querySelector('h3').textContent = F.city; cc.querySelector('p').textContent = APStations.filter({ city: F.city }).length + ' sample stations in ' + F.city + ' are listed in the panel. City maps arrive as the network grows.'; }
      if (mode === 'list') renderList(list);
    }
    function renderList(list) {
      var isH = F.city === 'Hyderabad', total = APStations.filter({ city: F.city }).length;
      body.innerHTML = '<div class="shead"><h2>' + (isH ? 'Nearest to Hitec City' : 'Stations in ' + esc(F.city)) + '</h2><span class="cnt">' + list.length + ' of ' + total + '</span></div>' +
        (list.length ? '<ul class="slist">' + list.map(function (s) { return '<li>' + LM.card(s) + '</li>'; }).join('') + '</ul>'
          : '<p style="color:var(--mute)">No station matches these filters. <button type="button" class="linkbtn" data-clear>Clear filters</button></p>') +
        '<p class="note sfoot">Station data is sample content.' + (isH ? ' Distances are from Hitec City.' : '') + '</p>';
    }
    body.addEventListener('click', function (e) {
      var c = e.target.closest('[data-st]'); if (c) { select(c.getAttribute('data-st')); return; }
      if (e.target.closest('[data-clear]')) {
        F.q = ''; q.value = ''; F.kind = F.connector = null; F.availableOnly = false;
        root.querySelectorAll('[data-chip]').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); }); refresh(); return;
      }
      if (e.target.closest('.dback')) { showList(); return; }
      if (e.target.closest('[data-hold]')) { APHold.hold(sel); holdSlot(); LM.pill(); return; }
      if (e.target.closest('[data-unhold]')) { APHold.release(); holdSlot(); LM.pill(); return; }
    });
    function showList() {
      mode = 'list'; sel = null; routeEl.setAttribute('d', ''); refresh(); body.scrollTop = 0;
    }

    /* detail */
    var carKey = (window.AP_NS || '') + ':car';
    function carId() { try { return localStorage.getItem(carKey) || D.cars[0].id; } catch (e) { return D.cars[0].id; } }
    function select(id) {
      var st = APStations.get(id); if (!st) return;
      if (st.city !== F.city) { F.city = st.city; city.value = st.city; }
      sel = id; mode = 'detail';
      refresh();
      var isH = st.city === 'Hyderabad', dist = isH ? APStations.withDistance([st])[0].distanceKm : null;
      var navUrl = 'https://www.google.com/maps/dir/?api=1&destination=' + st.lat + ',' + st.lng;
      var stalls = ''; for (var i = 0; i < st.stalls; i++) stalls += '<i' + (i < st.open ? '' : ' class="u"') + '></i>';
      body.innerHTML =
        '<button type="button" class="dback">' + I.back + 'All stations</button>' +
        '<div class="dt" data-holdbox="' + st.id + '">' +
        '<div class="drow"><span class="tag' + (st.aggregated ? '' : ' own') + '">' + esc(st.network) + '</span>' + LM.statusHtml(st) + '</div>' +
        '<h2>' + esc(st.name) + '</h2><p class="addr">' + esc(st.area) + (dist != null ? ' &middot; <span class="mono">' + APFmt.km(dist) + '</span> from Hitec City' : '') + '</p>' +
        '<div class="dgrid"><div><b>' + st.kw + '</b><span>kW ' + st.kind + '</span></div><div><b>' + APFmt.inr(st.tariff, 1).replace('.0', '') + '</b><span>per kWh</span></div><div><b>' + st.open + '/' + st.stalls + '</b><span>stalls open</span></div></div>' +
        '<div class="stalls" aria-label="' + st.open + ' of ' + st.stalls + ' stalls open">' + stalls + '</div>' +
        '<div data-slot="' + navUrl + '"></div>' +
        '<div class="est"><h3>Estimate for your car <small>approximate</small></h3>' +
        '<label class="sr" for="lmcar">Your car</label><select id="lmcar">' + APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === carId() ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select>' +
        '<div class="rng"><label for="lmfrom">Arrive with</label><output id="lmfo">20%</output><input id="lmfrom" type="range" min="5" max="90" step="5" value="20"></div>' +
        '<div class="rng"><label for="lmto">Leave at</label><output id="lmto2">80%</output><input id="lmto" type="range" min="15" max="100" step="5" value="80"></div>' +
        '<div class="eout" aria-live="polite"></div></div>' +
        '<dl class="dl"><dt>Connectors</dt><dd>' + st.connectors.join(' &middot; ') + '</dd><dt>Hours</dt><dd>' + esc(st.hours) + '</dd><dt>Amenities</dt><dd>' + st.amenities.map(esc).join(', ') + '</dd><dt>Network</dt><dd>' + esc(st.network) + (st.aggregated ? ' (aggregated)' : '') + '</dd></dl>' +
        '<p class="note">Station data is sample content. Live status comes from the charger over OCPP once connected.</p></div>';
      holdSlot();
      var carS = body.querySelector('#lmcar'), fr = body.querySelector('#lmfrom'), to = body.querySelector('#lmto');
      function est() {
        var a = +fr.value, b = +to.value;
        if (b <= a) { b = Math.min(100, a + 10); to.value = b; }
        body.querySelector('#lmfo').textContent = a + '%'; body.querySelector('#lmto2').textContent = b + '%';
        var e = APCharge.estimate({ carId: carS.value, kw: st.kw, fromPct: a, toPct: b, tariff: st.tariff });
        body.querySelector('.eout').innerHTML = '<div><b>' + APFmt.mins(e.minutes) + '</b><span>to charge</span></div><div><b>' + APFmt.inr(e.cost) + '</b><span>at ' + APFmt.inr(st.tariff, 1).replace('.0', '') + '/kWh</span></div>' +
          '<div class="wide"><span><b class="mono">' + e.kwh.toFixed(1) + '</b> kWh</span><span>+<b class="mono">' + Math.round(e.rangeAddedKm) + '</b> km range</span><span>at <b class="mono">' + e.effectiveKw + '</b> kW</span></div>';
      }
      carS.addEventListener('change', function () { try { localStorage.setItem(carKey, carS.value); } catch (e) {} est(); });
      fr.addEventListener('input', est); to.addEventListener('input', est); est();
      body.scrollTop = 0;
      if (!isDesk() && snapI === 0) setSnap(1);
      // route from you to the station
      if (isH) {
        var a = P(APStations.here.lat, APStations.here.lng), b = stUnits(st), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
        routeEl.setAttribute('d', 'M' + f(a) + ' Q' + f([mx - dy * 0.18, my + dx * 0.18]) + ' ' + f(b));
        routeEl.classList.add('draw');
        if (opts.pan) tween({ z: Math.max(V.z, 1.7), cx: b[0], cy: b[1] });
      } else routeEl.setAttribute('d', '');
      if (opts.onSelect) opts.onSelect(st);
    }
    function holdSlot() {
      var slot = body.querySelector('[data-slot]'); if (!slot || !sel) return;
      var st = APStations.get(sel), h = APHold.current(), nav = slot.getAttribute('data-slot');
      var navBtn = '<a class="btn btn-line" href="' + nav + '" target="_blank" rel="noopener">' + I.nav + 'Navigate</a>';
      if (h && h.stationId === sel) {
        slot.innerHTML = '<div class="holdbox"><div class="ring"><svg viewBox="0 0 80 80" aria-hidden="true"><circle class="bg" cx="40" cy="40" r="34"/><circle class="fg" cx="40" cy="40" r="34" stroke-dasharray="213.6" stroke-dashoffset="0"/></svg>' +
          '<div><div class="big" data-holdleft>' + LM.mmss(APHold.remaining()) + '</div><span style="font-size:13px;color:var(--mute);font-weight:600">A stall is held for you. It is released automatically when the timer ends.</span></div></div>' +
          '<div class="dacts" style="grid-template-columns:1fr 1fr">' + navBtn + '<button type="button" class="btn btn-ink" data-unhold>Release stall</button></div></div>';
        tick();
      } else {
        var other = h ? APStations.get(h.stationId) : null;
        slot.innerHTML = '<div class="dacts" style="grid-template-columns:1fr auto;margin:14px 0 6px">' +
          (st.open > 0 ? '<button type="button" class="btn btn-red" data-hold>Hold a stall for 15 min</button>' : '<button type="button" class="btn btn-line" disabled>No stall free to hold</button>') + navBtn + '</div>' +
          '<p class="note" style="margin:0 0 4px">' + (other ? 'Holding here replaces your hold at ' + esc(other.name.split(',')[0]) + '.' : 'Free. We keep one stall for 15 minutes while you drive over.') + '</p>';
      }
    }
    function tick(force) {
      if (mode !== 'detail') return;
      var left = APHold.remaining(), el = body.querySelector('[data-holdleft]');
      if (force || (el && left <= 0)) { holdSlot(); return; }
      if (!el) return;
      el.textContent = LM.mmss(left);
      var fg = body.querySelector('.ring .fg'); if (fg) fg.setAttribute('stroke-dashoffset', (213.6 * (1 - left / (D.settings.holdMinutes * 60))).toFixed(1));
    }
    LM.onTick(tick);

    refresh(); fit();
    return { select: select, showList: showList, fit: fit, setCity: function (c) { F.city = c; city.value = c; showList(); } };
  };
})();
