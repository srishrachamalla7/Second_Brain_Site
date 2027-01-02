/* "02:14": every position below is a pure function of scroll progress p (0..1), so the night runs backwards too.
   The one extra input is the visitor's own press on Priya's button, which forgets itself if they scroll back before it. */
(function () {
  "use strict";
  const A = window.ART, $ = (id) => document.getElementById(id), root = document.documentElement;
  const q = new URLSearchParams(location.search);
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  let still = mq.matches || q.get("reducedMotion") === "1";

  const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a || 0, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t);
  const es = (p, a, b) => ease(seg(p, a, b));
  const mix = (a, b, t) => a + (b - a) * t;
  function keys(p, list) { // [[p, [values]], ...] with eased spans
    if (p <= list[0][0]) return list[0][1];
    for (let i = 1; i < list.length; i++) if (p <= list[i][0]) { const t = es(p, list[i - 1][0], list[i][0]); return list[i - 1][1].map((v, k) => mix(v, list[i][1][k], t)); }
    return list[list.length - 1][1];
  }
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const inOut = (p, a, b, c, d) => Math.min(es(p, a, b), 1 - es(p, c, d));

  /* Rest points: where reduced motion parks the camera, and where focus and the button send the scroll. */
  const STOP = { cover: 0, fail: .262, buzz: .475, take: .585, one: .765, morning: .9, end: 1 };
  const CLAIM = .632;

  /* ---------- sky: flat rings around the moon, then the sun. The rings are the ping. ---------- */
  const SKY = [
    [0, ["#14113F", "#1A1650", "#221D64", "#2B257A", "#352E92", "#F3E9FF"]],
    [.775, ["#14113F", "#1A1650", "#221D64", "#2B257A", "#352E92", "#F3E9FF"]],
    [.82, ["#5A3AA8", "#7B45A8", "#A24F9E", "#C75C8C", "#E47272", "#FFE3A6"]],
    [.87, ["#F08A7C", "#F39A6E", "#F6AB58", "#F9BC4C", "#FCCD62", "#FFF3CF"]],
    [.93, ["#F08A7C", "#F39A6E", "#F6AB58", "#F9BC4C", "#FCCD62", "#FFF3CF"]],
    [.96, ["#8DB7FF", "#9DC1FF", "#AECCFF", "#C1D8FF", "#D6E5FF", "#F9BC4C"]],
    [1, ["#8DB7FF", "#9DC1FF", "#AECCFF", "#C1D8FF", "#D6E5FF", "#F9BC4C"]]
  ].map(([p, c]) => [p, c.flatMap(rgb)]);

  let W, H, V, u, geo, L = {}, D, pulse, roomPath, roomLen, vw, vh, built = "", litEls, cardEls, ringEls;

  function layer(parent, name, x0, y0, x1, y1, res, inner) {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", `${x0} ${y0} ${x1 - x0} ${y1 - y0}`);
    s.setAttribute("width", (x1 - x0) * u * res); s.setAttribute("height", (y1 - y0) * u * res);
    s.setAttribute("preserveAspectRatio", "none"); s.innerHTML = inner; parent.appendChild(s);
    return (L[name] = { el: s, x0, y0, res, op: 1, vis: true });
  }
  function put(name, tx, ty, s) { const l = L[name]; s = s || 1; l.el.style.transform = `translate(${(tx + l.x0 * s) * u}px,${(ty + l.y0 * s) * u}px) scale(${s / l.res})`; }
  function show(name, on, op) { const l = L[name]; if (l.vis !== on) { l.vis = on; l.el.style.visibility = on ? "visible" : "hidden"; } if (op !== undefined && l.op !== op) { l.op = op; l.el.style.opacity = op; } }

  function build() {
    vw = innerWidth; vh = $("stage").clientHeight; const ar = vw / vh;
    V = ar < .9; if (V) { W = 800; H = 800 / ar; } else { H = 900; W = 900 * ar; if (W < 1180) { W = 1180; H = 1180 / ar; } }
    u = vw / W; L = {}; const art = $("art"); art.innerHTML = ""; art.dataset.v = V;
    const N = A.NIGHT, Y = A.DAY, m = 220, ink = (p, w, s) => A.inkG(p.ink, w, s);
    geo = A.blockGeo(W, H, V);

    layer(art, "sky", 0, 0, W, H, 1, `<rect width="${W}" height="${H}"/>` + [1.02, .72, .47, .27, .1].map((r) => `<circle r="${r * Math.hypot(W, H) * .82}"/>`).join("") + `<g id="moonBite"><circle r="${V ? 13 : 12}" cx="-22" cy="-18"/><circle r="8" cx="26" cy="10"/><circle r="16" cx="4" cy="36"/></g>`);

    // finale rooftops, by day
    layer(art, "dFar", -m, -300, W + m, H + 200, 1, A.coverFar(W, H, Y, V));
    layer(art, "dMid", -m, -300, W + m, H + 200, 1, A.coverMid(W, H, Y, V));

    // the street
    const x0 = -300, x1 = W + 300, r = V ? 1.3 : 1.5;
    const far = (p) => A.skyline(-320, W + 320, geo.ground - (V ? 640 : 250), p, 44, V ? 260 : 190, 700);
    layer(art, "sFarN", x0, -60, x1, H + 160, 1, far(N)); layer(art, "sFarD", x0, -60, x1, H + 160, 1, far(Y));
    layer(art, "sSideN", x0, -60, x1, H + 160, 1, A.neighbours(W, H, V)); layer(art, "sSideD", x0, -60, x1, H + 160, 1, A.neighbours(W, H, V, true));
    layer(art, "sFacN", x0, -60, x1, H + (V ? 520 : 160), r, A.facade(W, H, V)); layer(art, "sFacD", x0, -60, x1, H + (V ? 520 : 160), r, A.facade(W, H, V, true));
    const fd = A.feed(W, H, V); const wire = [fd.main].concat(fd.arms.map((a) => a.d));
    layer(art, "sWin", -760, -260, W + 300, H + 160, r,
      `<clipPath id="wall"><rect x="${geo.bx}" y="${geo.top + 20}" width="${geo.bw}" height="${geo.ground - geo.top - 20}"/></clipPath><g clip-path="url(#wall)" id="rings" fill="#9C8CFF">${[0, 1, 2].map(() => `<circle cx="${A.cell(geo, ...geo.sp.priya).x + geo.ww / 2}" cy="${A.cell(geo, ...geo.sp.priya).y + geo.wh / 2}" r="0" opacity=".13"/>`).join("")}</g>` +
      A.threeWindows(W, H, V) + `<g class="wire" fill="none" stroke="#0C0A2A" stroke-width="4" stroke-linecap="round">${wire.map((d) => `<path d="${d}"/>`).join("")}</g><circle cx="${fd.jx}" cy="${fd.jy}" r="9" fill="#6A64C9" stroke="#0C0A2A" stroke-width="3"/>` +
      `<g id="pulses" fill="none" stroke="#F4A51C" stroke-width="6" stroke-linecap="round">${wire.map((d) => `<path d="${d}" pathLength="100" stroke-dasharray="0 200"/>`).join("")}</g>` +
      A.loomi("shh", V ? geo.bx + 430 : geo.bx + 440 * geo.k, geo.top - 5, V ? 190 : 150 * geo.k));
    layer(art, "sFrontN", x0, -60, x1, H + 160, V ? 1 : r, A.streetFront(W, H, V)); layer(art, "sFrontD", x0, -60, x1, H + 160, V ? 1 : r, A.streetFront(W, H, V, true));
    layer(art, "sCards", x0, -60, x1, H + 160, r, A.cards(W, H, V));
    layer(art, "sLeafN", -80, -60, 420, 340, 1.4, A.branch(N));

    // the cover
    layer(art, "cFar", -m, -200, W + m, H + 200, 1, A.coverFar(W, H, N, V));
    art.appendChild($("title")); layoutTitle();
    layer(art, "cMid", -m, -300, W + m, H + 200, 1, A.coverMid(W, H, N, V));

    // our own roof, the slab, and the server room straight under it
    const ry = H * (V ? .75 : .77), wallH = H * .5; D = ry + wallH + 58;
    const rg = A.roomGeo(W, H, V), rx1 = rg.pierX + rg.pierW;
    layer(art, "rBack", -m, 0, rx1, H + 120, 1, A.roomBack(W, H, V));
    layer(art, "rMid", -m, 0, rx1, H + 120, 1, A.roomMid(W, H, V) + `<path id="roomWire" fill="none" stroke="#0C0A2A" stroke-width="12" stroke-linecap="round"/><path id="roomWire2" fill="none" stroke="#F4A51C" stroke-width="6" stroke-linecap="round"/>` +
      (V ? A.loomi("worried", 655, H * .845, 270) : A.loomi("worried", W * .455, rg.fl + 74, 250)) + `<g id="alarm" fill="none" stroke="#E5483A">${[34, 58, 86].map((r, i) => `<circle r="${r}" stroke-width="${9 - i * 2}"/>`).join("")}</g>`);
    layer(art, "rPier", -m, -20, rx1 + 4, H + 200, 1, A.roomPier(W, H, V));
    layer(art, "rNear", -m, -100, W + m, H + 200, 1, A.roomNear(W, H, V));
    layer(art, "cRoof", -m, 0, rx1, D + 30, 1, ink(N, 3.6, A.coverRoof(W, H, N, V) + A.parapet(-240, rx1 + 260, ry, wallH, N, 4, V ? 0 : W * .52) + A.slabSection(rx1, ry + wallH, 58, N)));
    layer(art, "cNear", -120, -140, W + 200, 460, 1, A.wires(W, H, N, V) + A.G(-20, -20, V ? 1.25 : 1.5, A.branch(N)));

    // red unit wiring: from the lamp to the tray and out through the wall
    const lamp = $("lampBad").querySelector("circle"), k = rg.rk, lx = k.xs[1] + +lamp.getAttribute("cx"), ly = rg.fl + 20 - k.h + +lamp.getAttribute("cy"), ty = A.roomTray(W, H, V) - 24, ex = k.xs[1] + k.w + 17;
    $("alarm").setAttribute("transform", `translate(${lx} ${ly})`);
    const d = `M${lx + 14} ${ly}H${ex - 14}Q${ex} ${ly} ${ex} ${ly - 14}V${ty + 16}Q${ex} ${ty} ${ex + 16} ${ty}H${rx1 + 20}`;
    roomPath = $("roomWire2"); $("roomWire").setAttribute("d", d); roomPath.setAttribute("d", d); roomLen = roomPath.getTotalLength();

    // the morning window, and the day roof above it
    const up = H * 1.12, yd = H * (V ? .75 : .77);
    layer(art, "aWin", -m, -up - 4, W + m, H + 60, 1, A.aperture(W, H, V));
    layer(art, "aRoof", -m, -up - yd - 40, W + m, -up + H * .32, 1, ink(Y, 3.6, `<g transform="translate(0 ${-up - yd})">${A.parapet(-240, W + 480, yd, H * .3, Y, 4, V ? W : W * .52)}${A.coverRoof(W, H, Y, V, true)}</g>`));
    layer(art, "aNear", -120, -140, W + 200, 460, 1, A.G(W + 40, -40, V ? .85 : 1.5, A.branch(Y, true)));

    pulse = [...$("pulses").children]; litEls = [...art.querySelectorAll(".lit,.glow")]; ringEls = [...$("rings").children]; cardEls = [...art.querySelectorAll(".card")];
    sky = "";
  }
  let titleBox;
  function layoutTitle() {
    const t = $("title"), s = t.children; t.style.fontSize = "200px"; s[1].style.display = "inline-block"; s[0].style.display = "inline-block";
    const w = s[0].getBoundingClientRect().width + s[1].getBoundingClientRect().width, w0 = s[0].getBoundingClientRect().width;
    let fs, x, y;
    if (V && vw / vh > .64) { fs = 200 * vw * .9 / w; t.style.lineHeight = ".74"; x = vw * .05; y = vh * .2; }
    else if (V) { fs = Math.min(200 * vw * .9 / w0, vh * .36); s[0].style.display = s[1].style.display = "block"; t.style.lineHeight = ".8"; x = vw * .05; y = vh * .085; }
    else { fs = 200 * Math.min(vw * .84 / w, vh * .56 / 148); t.style.lineHeight = ".74"; x = (vw - w * fs / 200) / 2; y = vh * .115; }
    t.style.fontSize = fs + "px"; titleBox = { x, y };
  }

  let sky = "", pressed = 0, pressT0 = 0;
  const POSES = { };
  function camera() { // [world x, world y, zoom, screen x fraction, screen y fraction]
    const g = geo, midY = g.wy + g.ch * 2;
    if (V) { const a = [g.wx + g.cw * 1.02, g.wy, 1.42 * Math.min(1, g.kk * 1.1), .5, H < 1520 ? .37 : .325], b = [W / 2, g.wy, .9, .5, H < 1520 ? .275 : .24]; return { a, b, c: [W / 2, H / 2, 1, .5, .5], w: [W / 2, H / 2, .95, .5, .5] }; }
    const z = W / (g.bw * 1.07);
    return { a: [g.bx + g.bw / 2, midY, z, .5, .5], b: [g.bx + g.bw / 2 + 8, midY - 6, z * 1.07, .5, .5], c: [W / 2, H / 2, 1, .5, .5], w: [W / 2, H / 2, .93, .56, .5] };
  }
  function text(id, o, dy) { const e = $(id); e.style.pointerEvents = o > .5 ? "" : "none"; e.style.opacity = o; e.style.transform = `translateY(${(dy || 0) * vh}px)`; }

  function draw(p) {
    // ---- phases
    const down = es(p, .055, .165), track = es(p, .3, .378), rise = es(p, .925, .985);
    const claimAuto = es(p, CLAIM, CLAIM + .022), claim = Math.max(claimAuto, pressed), day = es(p, .8, .87);
    const dy = D * down, inRoom = p > .05 && p < .379, onStreet = p > .17 && rise < .54;

    // ---- sky
    const pos = keys(p, V ? [[0, [.76, .1]], [.16, [.7, -.1]], [.3, [.8, .2]], [.6, [.8, .16]], [.75, [.82, .16]], [.79, [.4, .8]], [.88, [.34, .5]], [.93, [.34, .5]], [.985, [.8, .47]]]
      : [[0, [.83, .13]], [.16, [.8, -.1]], [.3, [.3, .3]], [.6, [.3, .4]], [.745, [.31, .5]], [.785, [.29, .86]], [.88, [.27, .55]], [.93, [.27, .55]], [.985, [.93, .2]]]);
    const col = keys(p, SKY).map(Math.round), sk = pos.map((n) => n.toFixed(4)).join() + col.join();
    if (sk !== sky) {
      sky = sk; const el = L.sky.el, c = (i) => `rgb(${col.slice(i * 3, i * 3 + 3).join()})`;
      el.children[0].setAttribute("fill", c(0));
      for (let i = 1; i <= 5; i++) { const n = el.children[i]; n.setAttribute("cx", pos[0] * W); n.setAttribute("cy", pos[1] * H); n.setAttribute("fill", c(i)); }
      const rd = mix(V ? 74 : 62, V ? 120 : 118, es(p, .785, .87)); el.children[5].setAttribute("r", rd);
      const b = el.children[6]; b.setAttribute("transform", `translate(${pos[0] * W} ${pos[1] * H})`); b.setAttribute("fill", "#D9CBF2"); b.style.display = p < .785 ? "" : "none";
    }

    // ---- cover
    const cov = down < 1; ["cFar", "cMid", "cRoof", "cNear"].forEach((n) => show(n, cov));
    const t = $("title"); t.style.visibility = cov ? "visible" : "hidden";
    if (cov) {
      const drift = seg(p, 0, .055) * H * .02;
      put("cFar", 0, -(dy * .3 + drift * .5)); t.style.transform = `translate(${titleBox.x}px,${titleBox.y - (dy * .72 + drift) * u}px)`;
      put("cMid", 0, -(dy * .66 + drift * 1.8)); put("cRoof", 0, -dy); put("cNear", 0, -(dy * 1.5 + drift * 5));
    }
    text("coverNote", dy < H * .3 ? 1 : 0, -dy / H);

    // ---- server room, then the camera follows the cable through the wall
    ["rBack", "rMid", "rPier", "rNear"].forEach((n) => show(n, inRoom));
    if (inRoom) {
      const rg = A.roomGeo(W, H, V), sh = (rg.pierX + rg.pierW) * track, push = es(p, .165, .3) * 14, y = D - dy;
      put("rBack", -sh + push * .3, y); put("rMid", -sh - push, y); put("rPier", -sh, y); put("rNear", -sh * 1.35 - push * 2.4, y * 1.2);
      const bad = es(p, .198, .204); $("lampBad").style.opacity = bad; [...$("alarm").children].forEach((e, i) => { const v = es(p, .2 + i * .006, .212 + i * .006); e.setAttribute("r", (V ? 30 : 34) + v * (i + 0) * 27); e.style.opacity = v * (.95 - i * .27); });
      const go = es(p, .25, .325); roomPath.style.strokeDasharray = `${go * roomLen} ${roomLen * 2}`; roomPath.style.opacity = go > 0 ? 1 : 0;
    }
    text("c-fail", inOut(p, .19, .21, .305, .325), -track * .0);
    $("c-fail").style.translate = `${-track * 60}vw 0`;
    text("code", inOut(p, .218, .236, .305, .33)); $("code").style.translate = `${-track * 60}vw 0`;

    // ---- the street
    const S = ["sFarN", "sSideN", "sFacN", "sWin", "sFrontN"], SD = ["sFarD", "sSideD", "sFacD", "sFrontD"];
    S.forEach((n) => show(n, onStreet && (n === "sWin" || day < 1))); SD.forEach((n) => show(n, onStreet && day > 0, +day.toFixed(3)));
    const cardsOn = onStreet && p > .42 && p < .56; show("sCards", cardsOn); show("sLeafN", onStreet && day < 1 && p > .37, +(1 - day).toFixed(3));
    if (onStreet) {
      const c = camera(), k = keys(p, [[.3, c.a], [.5, c.a], [.56, c.b], [.675, c.b], [.755, c.c], [.8, c.c], [.88, c.w], [1, c.w]]);
      const arrive = (1 - track) * W * .3;
      const plane = (depth, extra) => { const z = 1 + (k[2] - 1) * depth, cx = mix(W / 2, k[0], depth), cy = mix(H / 2, k[1], depth); return [mix(.5, k[3], depth) * W - cx * z + arrive * depth * (extra || 1), mix(.5, k[4], depth) * H - cy * z, z]; };
      const pf = plane(.3), ps = plane(.72), pm = plane(1), pn = plane(1.12, 1.6), pc = plane(1.035);
      const sd = rise * H * 1.0; [pf, ps, pm, pn, pc].forEach((v, i) => { v[1] += sd * [.35, .6, .75, .85, .75][i]; });
      [["sFarN", pf], ["sFarD", pf], ["sSideN", ps], ["sSideD", ps], ["sFacN", pm], ["sFacD", pm], ["sWin", pm], ["sFrontN", pn], ["sFrontD", pn], ["sCards", pc]].forEach(([n, v]) => { if (L[n].vis) put(n, v[0], v[1], v[2]); });
      const zz = es(p, .69, .77), lf = V ? 1.1 : 1.35; put("sLeafN", mix(-560, V ? -170 : -260, zz), mix(-420, V ? -120 : -110, zz), lf);

      // the request reaches the block, the branches run, three lights
      const m0 = seg(p, .366, .402) * 100, m1 = seg(p, .4, .42) * 100, fade = 1 - es(p, .5, .55);
      pulse.forEach((e, i) => { const v = i ? m1 : m0; e.setAttribute("stroke-dasharray", `${v.toFixed(1)} 200`); e.style.opacity = v > 0 ? fade : 0; });
      const on = es(p, .42, .424);
      litEls.forEach((e) => { const w = e.dataset.w; const o = w === "priya" ? on * (1 - day) : on * (1 - clamp(claim * 2 - (w === "sam" ? 0 : .55))); e.style.opacity = +o.toFixed(3); });
      const rk = V ? 1.05 : geo.k; ringEls.forEach((e, i) => e.setAttribute("r", (ease(clamp(claim * 1.5 - i * .2)) * (110 + i * 78) * rk * (1 - day)).toFixed(1)));
      L.sWin.el.style.setProperty("--day", +day.toFixed(3));
      cardEls.forEach((e, i) => { const o = inOut(p, .426 + i * .002, .436 + i * .002, .505, .525); e.style.opacity = o; e.firstElementChild.style.translate = `0 ${(1 - es(p, .426, .436)) * 14}px`; });
    }
    text("c-buzz", inOut(p, .428, .446, .5, .518));

    // ---- Priya's phone
    const pin = es(p, .518, .562), pout = es(p, .675, .715), ph = $("phone");
    text("c-take", inOut(p, .528, .55, .672, .692));
        const py = vh * (V ? (H < 1520 ? .6 : .575) : vh < 800 ? .355 : .35), off = vh - py + 40;
    ph.style.transform = `translateY(${py + off * (1 - pin) + off * pout * 1.05}px) rotate(${V ? 0 : mix(5, -2.2, pin)}deg)`;
    const done = claim > .12, b = $("take"); if (b.classList.contains("done") !== done) { b.classList.toggle("done", done); b.setAttribute("aria-label", done ? "You have it" : "I've got this"); $("who").textContent = done ? "Taken by you, 02:15" : "Nobody has taken this yet"; $("hint").textContent = done ? "Now watch the other two windows." : "You are Priya. Press the button."; }

    text("c-one", inOut(p, .728, .75, .79, .808));

    // ---- morning window: the camera backs into a kitchen, then climbs back to the roof
    const back = es(p, .805, .88), win = back > 0; ["aWin", "aRoof"].forEach((n) => show(n, win && (n === "aWin" || rise > 0))); show("aNear", rise > .5);
    const rs = H * 1.12 + H * (V ? .75 : .77);
    if (win) { const z = mix(2.9, 1, back), ox = W * .5, oy = H * .44, s = rs * rise; put("aWin", ox - ox * z, oy - oy * z + s, z); put("aRoof", 0, s); put("aNear", 0, -(1 - rise) * H * .9); }
    const full = rise * rs > H * .97; ["dFar", "dMid"].forEach((n) => show(n, full)); if (full) { const rem = rs * (1 - rise); put("dFar", 0, -rem * .16); put("dMid", 0, -rem * .4); }
    if (full) S.concat(SD).forEach((n) => show(n, false));

    text("c-morning", inOut(p, .868, .885, .922, .94), rise * .5);
    const ib = $("inbox"), o = A.openGeo(W, H, V), ih = ib.offsetHeight, iw = ib.offsetWidth, ii = es(p, .862, .888), iv = ii > 0 && rise < .6;
    ib.style.visibility = iv ? "visible" : "hidden";
    if (iv) { const ix = V ? vw - iw - vw * .1 : vw * .565, iy = (o.y + o.h + 4) * u - ih; ib.style.transform = `translate(${ix}px,${iy + (1 - ii) * (vh - iy + 30) + rise * rs * u}px)`; }

    const eo = es(p, .972, .992); text("c-end", eo, (1 - eo) * -.05); $("cta").style.pointerEvents = eo > .5 ? "" : "none";
    text("endNote", rise > .6 ? 1 : 0, -(1 - rise) * rs / H);

    $("bar").classList.toggle("on", p > .035); const rr = rise * rs / H; root.classList.toggle("day", p > .845 && !(rr > (V ? .1 : .1) && rr < 1.1)); root.classList.toggle("end", p > .97);
  }

  /* ---------- scroll ---------- */
  const max = () => Math.max(1, root.scrollHeight - innerHeight);
  const read = () => clamp(scrollY / max());
  let cur = 0, raf = 0, idle = 0, first = true;
  function nearest(p) { const s = Object.values(STOP); return s.reduce((a, b) => Math.abs(b - p) < Math.abs(a - p) ? b : a); }
  function tick() {
    raf = 0; const target = still ? nearest(read()) : read();
    cur = still || first || Math.abs(target - cur) < .00006 ? target : cur + (target - cur) * .16; first = false;
    if (pressed && cur < .52) { pressed = 0; pressT0 = 0; }
    if (pressT0) { pressed = still ? 1 : clamp((performance.now() - pressT0) / 1100); if (pressed >= 1) pressT0 = 0; }
    draw(cur);
    if (cur !== target || pressT0) ask();
  }
  function ask() { if (!raf) raf = requestAnimationFrame(tick); }
  function moving() { root.classList.add("moving"); clearTimeout(idle); idle = setTimeout(() => root.classList.remove("moving"), 260); }
  addEventListener("scroll", () => { moving(); ask(); }, { passive: true });

  let glide = 0; const stopGlide = () => { cancelAnimationFrame(glide); glide = 0; };
  function goTo(p, ms) {
    stopGlide(); const y0 = scrollY, y1 = Math.round(p * max()); if (still || !ms) { scrollTo(0, y1); return; }
    const t0 = performance.now(); (function step(n) { const t = clamp((n - t0) / ms); scrollTo(0, mix(y0, y1, ease(t))); if (t < 1) glide = requestAnimationFrame(step); })(t0);
  }
  ["wheel", "touchstart", "keydown"].forEach((e) => addEventListener(e, stopGlide, { passive: true }));

  // Focusing something below the fold must never scroll the stage itself.
  $("stage").addEventListener("scroll", (e) => { e.currentTarget.scrollTop = 0; });

  let after = 0;
  $("take").addEventListener("click", () => {
    if (pressed || cur > CLAIM + .02) return;
    pressT0 = performance.now(); pressed = .0001; ask();
    // hold on the two lights going out, then let the camera step back if the visitor has not moved
    const y = scrollY; clearTimeout(after); if (!still) after = setTimeout(() => { if (Math.abs(scrollY - y) < 4) goTo(STOP.one, 3200); }, 1900);
  });
  // Tab reaches every control: bring its scene with it.
  $("take").addEventListener("focus", (e) => { if (cur < .56 || cur > .67) goTo(STOP.take, 0); });
  $("cta").addEventListener("focus", () => { if (cur < .985) goTo(1, 0); });
  document.querySelector(".brand").addEventListener("click", (e) => { e.preventDefault(); goTo(0, 0); });
  if (still) ["phone", "c-end"].forEach((id) => { $(id).style.transition = "none"; });

  let rz = 0;
  addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { const h = $("stage").clientHeight; if (innerWidth !== vw || Math.abs(h - vh) > vh * .16) { build(); first = true; tick(); } }, 120); });
  mq.addEventListener("change", () => { still = mq.matches; ask(); });

  function boot() {
    build(); if (q.has("p")) { history.scrollRestoration = "manual"; scrollTo(0, clamp(parseFloat(q.get("p")) || 0) * max()); }
    first = true; tick(); document.body.id = "screenshot-ready";
  }
  (document.fonts && document.fonts.load ? Promise.race([document.fonts.load('800 40px "Bricolage"', "02:14"), new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve()).then(boot, boot);
})();
