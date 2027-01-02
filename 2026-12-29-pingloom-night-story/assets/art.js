/* All scenery for "02:14", drawn as SVG strings. Every scene takes the viewport size in world units, so the picture is
   composed for the screen it is on instead of being cropped. Flat fills, ink outlines, light from one source at a time. */
(function () {
  "use strict";

  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  const f = (n) => Math.round(n * 10) / 10;

  const NIGHT = {
    ink: "#0C0A2A", far: "#262172", far2: "#1F1B61", farLine: "#1A1655",
    walls: ["#322D8C", "#2A2578", "#3B359E", "#292B7E"], shade: "#1D1959", roof: "#4841B0", trim: "#5B54C6",
    glass: "#131040", glass2: "#1E1A5A", lit: "#F4A51C", lit2: "#FFD27F",
    wood: "#4C3F93", wood2: "#3B3180", metal: "#6A64C9", metal2: "#4A44A6", leaf: "#235A6E", leaf2: "#1A4560", pot: "#6B3C8E",
    cloth: ["#7E78DD", "#5A53C4", "#A8A3F0", "#B0568C", "#4A63C9"], brick: "#1C1857", ground: "#1A1650", road: "#120F3C", awn: "#7A3F8E", awn2: "#A8A3F0", door: "#241F6B",
    cloud: "#2F2A86", red: "#C93A2E"
  };
  const DAY = {
    ink: "#191632", far: "#9DB9F2", far2: "#B4CAF6", farLine: "#86A5E6",
    walls: ["#F6A56B", "#7FB6A4", "#F4C95D", "#EE8A78"], shade: "#C4533F", roof: "#C95A46", trim: "#FFF1D8",
    glass: "#4C62C8", glass2: "#88A0EE", lit: "#4C62C8", lit2: "#88A0EE",
    wood: "#B9764A", wood2: "#96592F", metal: "#D8DDF2", metal2: "#A9B2DA", leaf: "#2F8F61", leaf2: "#1E7D54", pot: "#C95A46",
    cloth: ["#3A31C2", "#F4A51C", "#FFF8EA", "#C93A2E", "#6D8DF0"], brick: "#B8432F", ground: "#E9D9C6", road: "#6E6C93", awn: "#3A31C2", awn2: "#FFF1D8", door: "#1E7D54",
    cloud: "#F4F8FF", red: "#C93A2E"
  };

  /* ---------- primitives ---------- */
  const R = (x, y, w, h, fill, ex) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fill}" ${ex || ""}/>`;
  const P = (d, fill, ex) => `<path d="${d}" fill="${fill || "none"}" ${ex || ""}/>`;
  const C = (x, y, r, fill, ex) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" ${ex || ""}/>`;
  const E = (x, y, a, b, fill, ex) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${fill}" ${ex || ""}/>`;
  const L = (d, col, w) => `<path d="${d}" fill="none" ${col ? `stroke="${col}"` : ""} ${w ? `stroke-width="${w}"` : ""}/>`;
  const G = (x, y, s, inner, ex) => `<g transform="translate(${f(x)} ${f(y)}) scale(${s})" ${ex || ""}>${inner}</g>`;
  const inkG = (c, w, inner) => `<g stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const N = 'stroke="none"';

  /* Broken groups of brick courses: enough to read as masonry, never a full grid. */
  function bricks(x, y, w, h, col, n, seed, s) {
    const r = rng(seed); s = s || 1; let d = "";
    for (let i = 0; i < n; i++) {
      const bw = 26 * s, bh = 10 * s;
      const bx = x + 8 + Math.floor(r() * (w - bw * 2.6) / (bw / 2)) * (bw / 2), by = y + 6 + Math.floor(r() * (h - bh * 3) / bh) * bh;
      d += `M${f(bx)} ${f(by)}h${f(bw)}v${f(bh)}h${f(-bw)}z`;
      if (r() > .35) d += `M${f(bx + bw)} ${f(by)}h${f(bw)}v${f(bh)}h${f(-bw)}`;
      if (r() > .5) d += `M${f(bx + bw / 2)} ${f(by + bh)}h${f(bw)}v${f(bh)}h${f(-bw)}z`;
    }
    return L(d, col, 1.6 * s);
  }

  function waterTank(p) { // 200 wide, 330 tall, origin bottom centre
    let s = "";
    s += L("M-62 0L-52-130M62 0L52-130M-20 0L-18-130M20 0L18-130", p.ink, 12) + L("M-62 0L-52-130M62 0L52-130M-20 0L-18-130M20 0L18-130", p.metal2, 6);
    s += L("M-60-20L52-112M60-20L-52-112M-57-66H57", p.ink, 5);
    s += R(-82, -142, 164, 16, p.metal2);
    s += P("M-76-142L-70-262H70L76-142Z", p.wood);
    s += P("M30-142L28-262H70L76-142Z", p.wood2, N);
    s += L("M-48-144L-44-260M-20-144L-18-260M8-144L8-260M36-144L34-260M58-144L54-260", p.ink, 2);
    s += L("M-75-164H75M-73-200H73M-71-238H71", p.ink, 5) + L("M-75-164H75M-73-200H73M-71-238H71", p.metal, 2);
    s += P("M-84-262L0-326L84-262Z", p.roof) + P("M14-262L0-326L84-262Z", p.shade, N) + L("M-84-262L0-326L84-262Z") + C(0, -328, 6, p.metal);
    s += L("M88 0V-250M104 0V-250", p.ink, 4) + L("M88-20h16M88-44h16M88-68h16M88-92h16M88-116h16M88-140h16M88-164h16M88-188h16M88-212h16M88-236h16", p.ink, 3);
    s += L("M0-126V0", p.ink, 14) + L("M0-126V0", p.metal, 7);
    return s;
  }
  function yagi(p) { // TV antenna, origin bottom
    return L("M0 0V-150", p.ink, 6) + L("M-58-132L58-150M-46-104L40-116", p.ink, 4) +
      L("M-52-148v32M-34-151v32M-16-154v32M4-157v32M24-160v32M44-163v32M-36-116v24M-14-119v24M12-123v24M32-126v24", p.ink, 3) + L("M0 0L-22-60M0 0L22-54", p.ink, 1.6) + R(-10, -8, 20, 8, p.metal2);
  }
  function mast(p, red) {
    return L("M-22 0L-4-210M22 0L4-210", p.ink, 4) + L("M-20-24L17-60M20-24L-17-60M-16-70L13-106M16-70L-13-106M-12-116L9-150M12-116L-9-150M-8-160L6-190M8-160L-6-190", p.ink, 2.4) + L("M0-210V-250", p.ink, 3) + C(0, -252, 5, red || p.red);
  }
  function dish(p) {
    return L("M0 0V-34", p.ink, 7) + `<g transform="rotate(-28 0 -44)">` + E(0, -48, 34, 34, p.metal) + P("M0-82A34 34 0 0 1 0-14A20 34 0 0 0 0-82Z", p.metal2, N) + E(0, -48, 34, 34, "none") + L("M-26-48L26-60M0-22L26-60", p.ink, 3) + C(27, -61, 5, p.cloth[1]) + "</g>" + R(-16, -8, 32, 8, p.metal2);
  }
  function ac(p) {
    return R(-40, -50, 80, 46, p.metal) + R(-40, -50, 80, 9, p.metal2, N) + C(-10, -24, 16, p.metal2) + L("M-10-40V-8M-26-24H6M-21-35L1-13M1-35L-21-13", p.ink, 1.8) + L("M16-36h16M16-29h16M16-22h16M16-15h16", p.ink, 2) + R(-40, -50, 80, 46, "none") + L("M-30-4V0M30-4V0", p.ink, 5);
  }
  function vent(p) { return P("M-9 0V-46a22 22 0 0 1 36-16l-8 12a9 9 0 0 0-12 6V0Z", p.metal) + P("M28-64a13 13 0 0 1-10 18l-5-6z", p.metal2) + R(-15, -8, 30, 8, p.metal2); }
  function turbine(p) { return R(-7, -30, 14, 30, p.metal2) + P("M-22-30a22 18 0 0 1 44 0z", p.metal) + L("M-12-31q0-12 8-16M0-30v-18M12-31q0-12-8-16", p.ink, 2) + R(-14, -6, 28, 6, p.metal2); }
  function chimney(p, h) { return R(-26, -h, 52, h, p.walls[0]) + R(8, -h, 18, h, p.shade, N) + bricks(-26, -h, 52, h, p.brick, 4, 7 + h, .7) + R(-26, -h, 52, h, "none") + R(-32, -h - 10, 64, 12, p.roof) + P(`M-20 ${-h - 10}l3-22h12l3 22z M3 ${-h - 10}l3-22h12l3 22z`, p.pot); }
  function hut(p, lamp) { // stair bulkhead
    return P("M-70 0V-112L70-132V0Z", p.walls[2]) + P("M30 0V-126L70-132V0Z", p.shade, N) + L("M-70 0V-112L70-132V0Z") + P("M-80-110L80-134V-122L-80-98Z", p.roof) + R(-44, -80, 46, 80, p.door) + R(-37, -72, 32, 26, p.glass) + C(-5, -36, 3, p.lit) +
      L("M-20-96h14v8", p.ink, 3) + P("M-14-88h16l4 8h-24z", lamp ? p.lit : p.metal) + (lamp ? P("M-18-80h24l22 80h-66z", p.lit, N + ' opacity=".22"') : "");
  }
  const garments = {
    shirt: (c, p) => P("M-20 0L-34 12L-26 26L-18 20V52H18V20L26 26L34 12L20 0Q0 10-20 0Z", c) + L("M-18 44H18", p.ink, 1.4),
    tee: (c, p) => P("M-18 0L-32 10L-25 24L-16 18V48H16V18L25 24L32 10L18 0Q0 9-18 0Z", c) + P("M-16 28H16V36H-16Z", p.cloth[1], N) + L("M-16 18V48H16V18"),
    towel: (c, p) => R(-20, 0, 40, 60, c) + P("M-20 42h40v7h-40z", p.cloth[2], N) + R(-20, 0, 40, 60, "none"),
    trousers: (c, p) => P("M-17 0H17L21 66H5L0 22L-5 66H-21Z", c) + L("M-16 8H16", p.ink, 1.4),
    sock: (c) => P("M-6 0H6V20L16 28Q16 36 6 34L-6 28Z", c),
    sheet: (c, p) => P("M-46 0H46L43 74Q24 68 10 76T-22 72T-44 76Z", c) + L("M-26 6L-28 66M4 6V68M28 6L27 64", p.ink, 1.3)
  };
  function laundry(x1, y1, x2, y2, sag, items, p, s) {
    s = s || 1; const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 + sag * 2;
    let o = L(`M${f(x1)} ${f(y1)}Q${f(mx)} ${f(my)} ${f(x2)} ${f(y2)}`, p.ink, 2.6);
    items.forEach((it, i) => {
      const t = (i + 1) / (items.length + 1), u = 1 - t;
      const x = u * u * x1 + 2 * u * t * mx + t * t * x2, y = u * u * y1 + 2 * u * t * my + t * t * y2;
      const c = p.cloth[(it[1] === undefined ? i : it[1]) % 5];
      o += `<g transform="translate(${f(x)} ${f(y - 2)}) rotate(${(i % 3 - 1) * 3}) scale(${s})">${garments[it[0]](c, p)}${L("M-13-4v9M13-4v9", p.lit, 4)}</g>`;
    });
    return o;
  }
  function pot(p, kind, s) { // origin bottom centre
    let g = "";
    if (kind === "cactus") g = P("M-9-26V-70a9 9 0 0 1 18 0V-26Z", p.leaf) + P("M9-48h8v-14a6 6 0 0 1 12 0v18a10 10 0 0 1-10 8H9Z", p.leaf) + L("M-2-66v34M4-62v26", p.ink, 1.3);
    else if (kind === "tall") g = L("M0-26Q-4-60 2-96", p.ink, 4) + ["M0-50Q-34-54-40-80Q-10-82 0-50", "M1-62Q30-62 42-90Q10-96 1-62", "M1-84Q-24-90-26-116Q2-112 1-84", "M2-92Q18-100 18-128Q-4-118 2-92"].map((d, i) => P(d, i % 2 ? p.leaf2 : p.leaf)).join("");
    else if (kind === "snake") g = P("M-14-24Q-26-60-18-96Q-6-64-6-24Z", p.leaf) + P("M-6-24Q-8-80 2-116Q12-80 6-24Z", p.leaf2) + P("M4-24Q10-60 24-86Q26-54 14-24Z", p.leaf);
    else g = [-34, -14, 10, 32].map((a, i) => `<g transform="rotate(${a} 0 -24)">${P("M0-24Q-15-46 0-74Q15-46 0-24Z", i % 2 ? p.leaf2 : p.leaf)}</g>`).join("");
    return `<g transform="scale(${s || 1})">` + g + P("M-20-28H20L15 0H-15Z", p.pot) + R(-23, -34, 46, 10, p.pot) + "</g>";
  }
  function cat(p, c) { // sitting, back turned a little
    return P("M-16 0Q-22-30-8-44L-10-62L-1-54H7L15-62L14-44Q26-28 20 0Z", c) + L("M20-4Q42-2 38-24", p.ink, 9) + L("M20-4Q42-2 38-24", c, 4) + L("M-1-44h.1M8-44h.1", p.lit2, 4) + L("M2-39l2 2 2-2", p.ink, 1.6);
  }
  function cloud(x, y, s, c) { return `<g transform="translate(${f(x)} ${f(y)}) scale(${s})">` + P("M-120 20a22 22 0 0 1 6-43a36 36 0 0 1 62-18a50 50 0 0 1 92 10a30 30 0 0 1 48 22a16 16 0 0 1 0 29Z", c, N) + "</g>"; }

  /* A row of rooftops with something different on each. */
  function win(x, y, w, h, p, lit, kind) {
    const g = lit ? p.lit : p.glass;
    let s = R(x, y, w, h, g);
    if (!lit) s += P(`M${f(x)} ${f(y + h * .62)}L${f(x + w * .62)} ${f(y)}H${f(x + w * .9)}L${f(x)} ${f(y + h * .92)}Z`, p.glass2, N);
    if (kind === 1) s += R(x, y, w, h * .45, p.trim, N) + L(`M${f(x)} ${f(y + h * .15)}h${f(w)}M${f(x)} ${f(y + h * .3)}h${f(w)}`, p.ink, 1);
    s += R(x, y, w, h, "none") + L(`M${f(x + w / 2)} ${f(y)}v${f(h)}`, p.ink, 1.8);
    return s + R(x - 4, y + h, w + 8, 5, p.trim);
  }
  function roofs(x0, x1, base, depth, p, seed, tall) {
    const r = rng(seed); let s = "", x = x0, i = 0;
    const tops = ["tank", "ac", "hut", "yagi", "chimney", "dish", "mast", "vent"];
    while (x < x1) {
      const w = 130 + r() * 120, h = 40 + r() * (tall || 110), y = base - h, c = p.walls[i % 4];
      const k = tops[(i * 3 + seed) % tops.length], cx = x + w * (.3 + r() * .4);
      let t = "";
      if (k === "tank") t = G(cx, y, .5, waterTank(p)); else if (k === "ac") t = G(cx, y, .8, ac(p)) + G(cx + w * .25, y, .7, vent(p));
      else if (k === "hut") t = G(cx, y, .62, hut(p)); else if (k === "yagi") t = G(cx, y, .62, yagi(p)) + G(cx - w * .22, y, .6, turbine(p));
      else if (k === "chimney") t = G(cx, y, .8, chimney(p, 46)) ; else if (k === "dish") t = G(cx, y, .75, dish(p)) + G(cx + w * .25, y, .6, ac(p));
      else if (k === "mast") t = G(cx, y, .62, mast(p)); else t = G(cx, y, .8, vent(p)) + G(cx - w * .2, y, .6, pot(p, "tall"));
      s += t;
      if (i % 4 === 1) s += P(`M${f(x)} ${f(y)}L${f(x + w / 2)} ${f(y - 44)}L${f(x + w)} ${f(y)}Z`, p.roof) + L(`M${f(x + w * .2)} ${f(y - 9)}h${f(w * .6)}M${f(x + w * .33)} ${f(y - 24)}h${f(w * .34)}`, p.ink, 1.4);
      s += R(x, y, w, depth + h, c) + P(`M${f(x + w * .8)} ${f(y)}h${f(w * .2)}v${f(depth + h)}h${f(-w * .2)}z`, p.shade, N + ' opacity=".55"');
      s += bricks(x, y + 14, w, depth + h - 20, p.brick, 5, seed + i * 9, .8) + R(x, y, w, depth + h, "none") + R(x - 6, y - 4, w + 12, 13, p.roof);
      const cols = Math.floor((w - 24) / 46), rows = Math.floor((depth + h) / 66);
      for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) { const q = r(); if (q > .16) s += win(x + 18 + a * 46, y + 30 + b * 66, 25, 34, p, false, q > .72 ? 1 : 0); }
      x += w + (r() > .7 ? 14 : 0); i++;
    }
    return s;
  }
  function skyline(x0, x1, base, p, seed, hmax, depth) {
    const r = rng(seed); let s = "", x = x0;
    while (x < x1) {
      const w = 46 + r() * 74, h = 50 + r() * hmax, y = base - h, c = r() > .5 ? p.far : p.far2, k = r();
      if (k > .82) s += P(`M${f(x)} ${f(base + depth)}V${f(y)}L${f(x + w / 2)} ${f(y - 40)}L${f(x + w)} ${f(y)}V${f(base + depth)}Z`, c) + L(`M${f(x + w / 2)} ${f(y - 40)}v-34`, c, 4);
      else if (k > .62) s += P(`M${f(x)} ${f(base + depth)}V${f(y)}h${f(w * .25)}v-22h${f(w * .5)}v22h${f(w * .25)}V${f(base + depth)}Z`, c);
      else s += P(`M${f(x)} ${f(base + depth)}V${f(y)}h${f(w)}V${f(base + depth)}Z`, c) + (k > .4 ? L(`M${f(x + w * .3)} ${f(y)}v-26M${f(x + w * .42)} ${f(y)}v-14`, c, 4) : "");
      let d = ""; for (let a = 10; a < w - 12; a += 14) for (let b = 14; b < h + depth - 10; b += 20) if (r() > .45) d += `M${f(x + a)} ${f(y + b)}v8`;
      s += L(d, p.farLine, 4); x += w - 2;
    }
    return s;
  }

  /* ---------- Loomi (the real art, never redrawn) ---------- */
  const loomi = (pose, cx, feetY, size) => { const b = { sleep: 474, worried: 471, shh: 471, wave: 472 }[pose] / 512; return `<image href="assets/${pose}.webp" x="${f(cx - size / 2)}" y="${f(feetY - size * b)}" width="${f(size)}" height="${f(size)}"/>`; };

  /* ---------- the top edge of a roof with brick below it ---------- */
  function parapet(x, w, y, wallH, p, seed, calm) {
    let s = R(x, y, w, wallH, p === DAY ? "#E8705A" : "#241F6E");
    s += bricks(calm, y + 40, x + w - calm, wallH - 60, p === DAY ? "#C9503C" : "#19154F", Math.round((x + w - calm) / 24), seed, 1.35) + (wallH > 260 ? bricks(x, y + 260, w, wallH - 280, p === DAY ? "#C9503C" : "#19154F", 20, seed + 3, 1.35) : "");
    s += P(`M${x} ${f(y + 24)}h${w}v16h${-w}z`, p === DAY ? "#B8432F" : "#19154F", N);
    let j = ""; for (let a = x + 60; a < x + w; a += 190) j += `M${a} ${f(y - 6)}v30`;
    s += R(x, y - 6, w, 30, p === DAY ? "#FFF1D8" : "#544DBE") + P(`M${x} ${f(y + 12)}h${w}v12h${-w}z`, p === DAY ? "#E6CFA8" : "#3D3699", N) + L(j, p.ink, 2.4) + R(x, y - 6, w, 30, "none");
    return s;
  }

  function coverFar(W, H, p, V) { const b = H * (V ? .74 : .66); return cloud(W * (p === DAY && !V ? .56 : .12), H * (V ? .3 : p === DAY ? .47 : .24), V ? 1.1 : 1.3, p.cloud) + cloud(W * .9, H * (V ? .47 : .4), 1, p.cloud) + skyline(-200, W + 200, b, p, V ? 31 : 17, V ? 260 : 220, 500); }
  function coverMid(W, H, p, V) { return inkG(p.ink, 3, roofs(-190, W + 190, H * (V ? .72 : .69), 420, p, V ? 13 : 5, V ? 130 : 95)); }

  function coverRoof(W, H, p, V, day) { // our roof: things standing on the parapet line y
    const y = H * (V ? .75 : .77); let s = "";
    if (V) {
      s += G(118, y - 2, 1.12, waterTank(p)) + G(300, y, .8, ac(p)) + G(W - 40, y, .9, yagi(p));
      if (!day) s += G(395, y, .75, pot(p, "snake"));
      s += loomi(day ? "wave" : "sleep", day ? 545 : 560, y + 2, 330);
      if (!day) s += G(742, y, .9, pot(p, "tall"));
    } else {
      const k = Math.min(1, W / 1500);
      s += (day ? G(W * .49, y, .92 * k, waterTank(p)) : G(W * .1, y, 1.22 * k, waterTank(p))) + G(W * .215, y, 1, ac(p)) + G(W * .275, y, .95, vent(p));
      s += G(W * (day ? .1 : .36), y, day ? 1.15 : .95, pot(p, "tall")) + G(W * (day ? .15 : .4), y, .8, pot(p, "cactus")) + (day ? "" : G(W * .455, y, 1, cat(p, "#7E78DD")));
      const lx = W * (day ? .6 : .53); s += L(`M${f(lx)} ${f(y)}V${f(y - 128)}M${f(lx - 34)} ${f(y - 128)}h68`, p.ink, 8);
      s += L(`M${f(W * .985)} ${f(y)}V${f(y - 150)}M${f(W * .96)} ${f(y - 150)}h60`, p.ink, 8);
      s += laundry(lx, y - 124, W * .985, y - 146, 14, day ? [["tee", 0], ["sock", 3], ["sock", 3], ["towel", 1]] .concat([["sheet", 2], ["shirt", 4]]) : [["shirt", 0], ["towel", 3], ["sock", 1], ["sheet", 2], ["trousers", 4], ["tee", 1]], p, .92);
      s += loomi(day ? "wave" : "sleep", W * .76, y + 2, day ? 330 * k : 340 * k);
      s += G(W * .9, y, .95, dish(p)) + G(W * .945, y, .9, pot(p, "bush"));
    }
    return s;
  }
  function wires(W, H, p, V) { // near-lens cables, top right to left, with pegs and a pair of birds
    const x = V ? W * .2 : W * .56;
    let s = L(`M${f(x)} -80Q${f(W * .84)} ${f(H * .1)} ${f(W + 160)} ${f(H * .07)}M${f(x + 120)} -80Q${f(W * .9)} ${f(H * .06)} ${f(W + 160)} ${f(H * .025)}`, p.ink, 7);
    return s;
  }
  function branch(p, flip) { // leafy near-lens branch from a top corner
    let s = L("M-60-40Q90 40 170 150M60 26Q150 30 236 74", p.ink, 11), r = rng(9);
    [[20, 10, 60], [60, 34, 130], [100, 70, 40], [96, 28, -10], [140, 40, 60], [180, 52, -8], [236, 74, 28], [214, 66, 100], [130, 104, 130], [150, 130, 10], [170, 150, 70], [40, 26, -30], [120, 92, 200]].forEach((q, i) => { s += `<g transform="translate(${q[0]} ${q[1]}) rotate(${q[2]}) scale(${1 + r() * .35})">${P("M0 0Q26-26 66-8Q38 24 0 0Z", i % 3 ? p.leaf : p.leaf2)}${L("M4-1Q30-6 52-7", p.ink, 1.6)}</g>`; });
    return `<g transform="scale(${flip ? -1 : 1} 1)">${inkG(p.ink, 4, s)}</g>`;
  }

  /* ---------- server room ---------- */
  function rackUnits(w, h, p, seed, bad) {
    const r = rng(seed); let s = "", y = 22, i = 0; const badAt = bad;
    while (y < h - 40) {
      const u = i === badAt ? 58 : [26, 34, 26, 44][Math.floor(r() * 4)];
      if (y + u > h - 14) break;
      if (i === badAt) {
        s += R(14, y, w - 28, u, "#4A44B0") + R(26, y + 12, 74, 34, "#1B174F") + L(`M34 ${y + 22}h40M34 ${y + 30}h54M34 ${y + 38}h28`, "#7E78DD", 3) + `<g id="lampOk">${C(w - 52, y + 29, 14, "#2C9A6C")}</g><g id="lampBad">${C(w - 52, y + 29, 14, "#C93A2E")}${C(w - 57, y + 24, 4, "#FFB1A6", N)}</g>`;
        s += L(`M116 ${y + 16}v26M126 ${y + 16}v26M136 ${y + 16}v26`, null, 2.4);
      } else {
        const k = r(), c = ["#3A3494", "#322C84", "#443DA6"][i % 3];
        s += R(14, y, w - 28, u, c);
        if (k > .66) { let d = ""; for (let a = 28; a < w - 80; a += 9) d += `M${a} ${y + 7}v${u - 14}`; s += L(d, "#1B174F", 3); }
        else if (k > .33) { for (let a = 0; a < 5; a++) s += R(24 + a * 25, y + 6, 20, u - 12, "#1F1A5C") + L(`M${28 + a * 25} ${y + u - 11}h8`, "#7E78DD", 2.4); }
        else { for (let a = 0; a < 8; a++) s += R(24 + a * 15, y + u / 2 - 5, 10, 10, "#141040", 'stroke-width="1.6"'); if (r() > .3) s += L(`M29 ${y + u / 2}q14 34 60 8M59 ${y + u / 2}q10 40 46 24M104 ${y + u / 2}q-10 30 24 34`, ["#F4A51C", "#7E78DD", "#B0568C"][i % 3], 4); }
        s += C(w - 28, y + u / 2, 3.4, "#7BE0B0", N) + C(w - 40, y + u / 2, 3.4, k > .5 ? "#F4A51C" : "#4E48B8", N);
      }
      y += u + 5; i++;
    }
    return s;
  }
  function rack(w, h, p, seed, bad) {
    let holes = ""; for (let y = 18; y < h - 10; y += 16) holes += `M7 ${y}v5M${w - 7} ${y}v5`;
    return P(`M${w} 0l34-22v${h - 6}l-34 28z`, "#1C184F") + P(`M0 0l34-22h${w}l-34 22z`, "#5A53C4") + R(0, 0, w, h, "#28236F") + L(holes, "#0C0A2A", 3) + rackUnits(w, h, p, seed, bad) + R(8, h, 18, 14, "#0C0A2A") + R(w - 26, h, 18, 14, "#0C0A2A") + R(0, 0, w, h, "none");
  }
  function roomGeo(W, H, V) {
    const fl = H * (V ? .83 : .84);
    const rk = V ? { w: 220, h: 640, xs: [60, 316, 572] } : { w: 200, h: Math.min(560, H * .62), xs: [W * .5, W * .5 + 236, W * .5 + 472] };
    if (!V && W < 1500) { rk.w = 176; rk.xs = [W * .5, W * .5 + 210, W * .5 + 420]; }
    return { fl, rk, pierX: W + 30, pierW: W * .16 + 60 };
  }
  function roomBack(W, H, V) {
    const p = NIGHT, g = roomGeo(W, H, V); let s = "";
    s += R(-200, -20, g.pierX + 210, H + 260, "#3A3399");
    s += R(-200, g.fl - 26, g.pierX + 210, 26, "#28236F") ;
    let j = ""; for (let x = -160; x < g.pierX; x += 220) j += `M${x} 0V${f(g.fl - 26)}`; s += L(j, "#2E2884", 3);
    // floor in shallow perspective
    s += R(-200, g.fl, g.pierX + 210, H - g.fl + 240, "#221D63"); let d = ""; for (let i = -8; i < 26; i++) d += `M${f(W / 2 + (i - 8) * 90)} ${f(g.fl)}L${f(W / 2 + (i - 8) * 260)} ${f(H + 240)}`; s += L(d + `M-200 ${f(g.fl + 40)}H${W + 60}M-200 ${f(g.fl + 100)}H${W + 60}`, "#19154F", 3);
    // pipes, breaker panel, extinguisher, notice
    s += L(`M-200 ${f(H * .008)}H${g.pierX}`, p.ink, 30) + L(`M-200 ${f(H * .008)}H${g.pierX}`, "#6A64C9", 22) + L(`M-200 ${f(H * .003)}H${g.pierX}`, "#8E88EA", 5);
    let cl = ""; for (let x = 40; x < W; x += 260) cl += `M${x} -30V${f(H * .008 + 14)}`; s += L(cl, p.ink, 9);
    const px = V ? 636 : W * .41;
    if (!V) {
      s += L(`M${f(px + 38)} ${f(H * .008)}V${f(H * .5)}`, p.ink, 10) + L(`M${f(px + 38)} ${f(H * .008)}V${f(H * .5)}`, "#5A53C4", 5);
      s += R(px, H * .5, 78, 116, "#6A64C9") + R(px + 9, H * .5 + 10, 60, 78, "#4A44A6"); for (let i = 0; i < 5; i++) s += R(px + 16, H * .5 + 18 + i * 14, 18, 8, "#A8A3F0", 'stroke-width="1.6"') + R(px + 43, H * .5 + 18 + i * 14, 18, 8, "#A8A3F0", 'stroke-width="1.6"');
      s += P(`M${f(px + 39)} ${f(H * .5 + 92)}l-9 13h7l-3 9 11-13h-7z`, "#F4A51C", 'stroke-width="1.6"');
      const ex = W * .055; s += G(ex, g.fl - 30, 1.1, P("M-14 0V-52a14 14 0 0 1 28 0V0Z", "#C93A2E") + R(-14, -34, 28, 13, "#F3E9FF") + R(-6, -76, 12, 12, "#4A44A6") + L("M6-70q24 6 20 40", p.ink, 5) + L("M-6-74l-14-6", p.ink, 5));
    }
    return inkG(p.ink, 3.2, s);
  }
  function cablePath(W, H, V) { const g = roomGeo(W, H, V), t = roomTray(W, H, V), bx = g.rk.xs[1] + g.rk.w + 12, by = g.fl - 14 - g.rk.h + badY(); return `M${f(bx - 40)} ${f(by)}H${f(bx + 6)}V${f(t + 26)}Q${f(bx + 6)} ${f(t)} ${f(bx + 34)} ${f(t)}H${f(g.pierX + g.pierW + 60)}`; }
  const badY = () => 0;
  function roomTray(W, H, V) { return H * (V ? .395 : .148); }
  function roomMid(W, H, V) {
    const p = NIGHT, g = roomGeo(W, H, V), t = roomTray(W, H, V); let s = "";
    // cable tray with bundles
    const tx = V ? -200 : W * .44;
    s += L(`M${f(tx)} ${f(t)}H${f(g.pierX + 40)}`, p.ink, 26) + L(`M${f(tx)} ${f(t - 5)}H${f(g.pierX + 40)}`, "#7E78DD", 5) + L(`M${f(tx)} ${f(t + 1)}H${f(g.pierX + 40)}`, "#B0568C", 5) + L(`M${f(tx)} ${f(t + 7)}H${f(g.pierX + 40)}`, "#5A9EC9", 5);
    let d = ""; for (let x = tx; x < g.pierX; x += 34) d += `M${f(x)} ${f(t - 14)}v30`; s += L(`M${f(tx)} ${f(t + 16)}H${f(g.pierX + 40)}` + d, "#8E88EA", 4);
    if (!V) { let h = ""; for (let x = tx + 30; x < W; x += 210) h += `M${f(x)} -10V${f(t + 16)}`; s += L(h, p.ink, 5); }
    g.rk.xs.forEach((x, i) => {
      const y = g.fl + 20 - g.rk.h;
      s += E(x + g.rk.w / 2 + 20, g.fl + 34, g.rk.w * .7, 16, "#151146", N);
      s += L(`M${f(x + 40)} ${f(t + 12)}Q${f(x + 30)} ${f((t + y) / 2)} ${f(x + 60)} ${f(y)}M${f(x + 80)} ${f(t + 12)}Q${f(x + 100)} ${f((t + y) / 2)} ${f(x + 90)} ${f(y - 6)}`, p.ink, 9) + L(`M${f(x + 40)} ${f(t + 12)}Q${f(x + 30)} ${f((t + y) / 2)} ${f(x + 60)} ${f(y)}`, "#5A53C4", 4) + L(`M${f(x + 80)} ${f(t + 12)}Q${f(x + 100)} ${f((t + y) / 2)} ${f(x + 90)} ${f(y - 6)}`, "#B0568C", 4);
      s += G(x, y, 1, rack(g.rk.w, g.rk.h, p, [23, 57, 91][i], i === 1 ? 4 : -1));
    });
    return inkG(p.ink, 3.4, s);
  }
  function roomPier(W, H, V) { // the wall between the room and the street, in section
    const g = roomGeo(W, H, V), p = NIGHT, x = g.pierX, w = g.pierW, y0 = -40, h = H + 300;
    let s = R(x, y0, w, h, "#211C63") + R(x, y0, 26, h, "#4A44A6") + R(x + w - 34, y0, 34, h, "#544DBE");
    s += bricks(x + 34, y0, w - 74, h, "#3D3699", Math.round(h / 26), 77, 1.4);
    const t = roomTray(W, H, V); s += E(x + 6, t, 20, 28, "#0C0A2A") + E(x + w - 6, t, 18, 26, "#0C0A2A");
    s += L(`M${f(x + w * .5)} -40V${f(H * .5)}q0 40 40 40H${f(x + w - 34)}`, p.ink, 26) + L(`M${f(x + w * .5)} -40V${f(H * .5)}q0 40 40 40H${f(x + w - 34)}`, "#6A64C9", 16);
    return inkG(p.ink, 3.2, s);
  }
  function roomNear(W, H, V) { // cables hanging close to the lens, tool trolley edge
    const p = NIGHT; let s = "";
    const c = (d, col) => L(d, p.ink, 24) + L(d, col, 15) + L(d, "rgba(255,255,255,.16)", 4);
    if (V) s += c("M-40 40Q40 210 -60 330", "#3D3699") + c("M700-60Q720 110 860 120", "#5A53C4");
    else s += c(`M-60-40Q40 230-70 ${f(H * .56)}`, "#3D3699") + c(`M40-60Q90 90-60 210`, "#B0568C");
    const X = V ? W - 100 : W - 60, Y = H + 60;
    s += G(X, Y, V ? 1 : 1.25, R(-90, -150, 200, 20, "#8E88EA") + R(-80, -130, 180, 150, "#5A53C4") + R(-66, -116, 152, 38, "#4A44A6") + R(-66, -70, 152, 38, "#4A44A6") + L("M-10-97h40M-10-51h40", p.ink, 6) + P("M-60-150l10-44h16l6 44z", "#F4A51C") + L("M-42-194v-30", p.ink, 7) + R(20, -168, 60, 18, "#C93A2E"));
    return inkG(p.ink, 4.5, s);
  }

  /* ---------- people ---------- */
  function person(k, asleep) { // drawn on a 100 x 92 window, origin bottom centre
    const o = { priya: { skin: "#B9785A", hair: "#1D1740", top: "#C93A2E" }, sam: { skin: "#F0C2A0", hair: "#7A3B22", top: "#1E7D54" }, dev: { skin: "#8F5A40", hair: "#141033", top: "#3A31C2" } }[k];
    let s = "";
    if (k === "priya") s += P("M-20-46Q-24-74 0-76Q24-74 20-46Q26-26 18-14H-18Q-26-26-20-46Z", o.hair) + C(3, -78, 8, o.hair);
    s += P("M-32 2Q-32-24-12-27H12Q32-24 32 2Z", o.top) + P("M-6-34H6V-24Q0-19-6-24Z", o.skin);
    s += E(0, -48, 16, 17, o.skin);
    if (k === "priya") s += P("M-17-46Q-19-68 0-68Q19-68 17-46Q12-60-2-61Q-12-58-17-46Z", o.hair) + C(-16, -40, 2.4, "#F4A51C", 'stroke-width="1"');
    if (k === "sam") s += P("M-19-50a8 8 0 0 1 2-13a9 9 0 0 1 13-8a10 10 0 0 1 16 1a8 8 0 0 1 8 11a7 7 0 0 1-1 9Q14-60 6-58Q-8-54-19-50Z", o.hair) + P("M-12-27L0-17L12-27", "none");
    if (k === "dev") s += P("M-17-48Q-20-68 1-68Q20-67 17-48L13-56Q0-60-12-56Z", o.hair) + P("M-12-40Q0-24 12-40Q11-30 0-30Q-11-30-12-40Z", o.hair) + C(-7, -48, 5.4, "none") + C(7, -48, 5.4, "none") + L("M-2-48h4");
    const eye = "#191632";
    if (k === "sam") s += L("M-10-47q3 3 6 0M4-47q3 3 6 0", eye, 2); else s += C(-6.5, -47, 1.9, eye, N) + C(6.5, -47, 1.9, eye, N);
    s += E(-10, -41, 3, 1.9, "#FF8C82", N + ' opacity=".8"') + E(10, -41, 3, 1.9, "#FF8C82", N + ' opacity=".8"');
    if (k !== "dev") s += L(k === "sam" ? "M-2-37h4" : "M-3-38q3 3 6 0", eye, 1.7); else s += L("M-3-36h6", "#F0C2A0", 1.7);
    // phone held up
    s += `<g transform="translate(20 -14) rotate(8)">${R(-9, -15, 18, 28, "#191632")}${R(-6.6, -12, 13.2, 21, "#FFF6E0", N)}${R(-4.6, -9, 9.2, 4, "#C93A2E", N)}</g>` + E(12, -5, 6, 5, o.skin) + E(29, -8, 4.5, 5, o.skin);
    return inkG("#191632", 1.7, s);
  }
  function interior(k) { // lit room behind each person, 100 x 92, origin top left
    let s = R(0, 0, 100, 92, "#F4A51C", N) + P("M0 0H100V92H0Z", "none", N);
    if (k === "priya") s += R(0, 0, 100, 92, "#F7B23A", N) + E(24, 30, 26, 24, "#FFD98A", N) + L("M24 0V14", null, 1.6) + P("M12 26L18 13H30L36 26Z", "#C93A2E") + E(24, 27, 6, 3, "#FFF6E0", N) + R(64, 10, 26, 20, "#FFF6E0") + P("M66 28l8-10 6 6 4-4 4 8z", "#3A31C2", N) + G(90, 92, .42, pot(DAY, "tall")) + L("M0 6Q50 20 100 4", "#191632", 1) + P("M44 12l3 7 4-6zM56 12l3 7 4-7z", "#1E7D54", 'stroke-width="1"');
    if (k === "sam") s += R(0, 0, 100, 92, "#F0962A", N) + E(82, 40, 24, 24, "#FFCB6B", N) + R(4, 14, 30, 6, "#96592F") + R(7, 2, 5, 12, "#3A31C2") + R(12, 4, 5, 10, "#1E7D54") + R(17, 1, 4, 13, "#FFF1D8") + P("M23 14l3-11 5 1-3 10z", "#C93A2E") + P("M74 48L78 34H90L94 48Z", "#FFF1D8") + L("M84 48V92", null, 3) + R(-2, 70, 104, 24, "#6D8DF0") + P("M2 72Q14 56 34 66V80H2Z", "#FFF1D8");
    if (k === "dev") s += R(0, 0, 100, 92, "#F7B23A", N) + E(78, 26, 24, 22, "#FFD98A", N) + R(8, 8, 20, 28, "#3A31C2") + C(18, 20, 5, "#F4A51C", N) + R(66, 44, 32, 24, "#191632") + L("M71 50h14M71 55h20M71 60h10", "#7BE0B0", 1.8) + R(79, 68, 6, 8, "#191632") + R(54, 76, 50, 18, "#96592F") + R(4, 56, 24, 38, "#C95A46") + L("M4 68h24M4 80h24", null, 1.4);
    return inkG("#191632", 1.8, s);
  }

  /* ---------- the street ---------- */
  function blockGeo(W, H, V) {
    if (V) { const kk = Math.max(.6, Math.min(1.1, H / 1731)), top = H * .25, bx = 46, bw = W - 92; return { V, k: 1, kk, bx, bw, top, ground: H * .935, wx: bx + 24, wy: top + 424 * kk, cw: (bw - 48) / 3, ch: 206 * kk, ww: 138 * kk, wh: 127 * kk, cols: 3, rows: 3, sp: { priya: [0, 0], sam: [1, 1], dev: [0, 2] } }; }
    const k = Math.max(.7, Math.min(1.08, W / 1600)), ground = H * .945, ch = 134 * k, bw = 850 * k, bx = W - bw - 74 * k, wy = ground - 126 * k - ch * 4, top = wy - 34 * k;
    return { V, k, bx, bw, top, ground, blindW: 290 * k, wx: bx + 290 * k, wy, cw: 182 * k, ch, ww: 104 * k, wh: 95.7 * k, cols: 3, rows: 4, sp: { priya: [0, 1], sam: [1, 2], dev: [2, 1] } };
  }
  function cell(g, c, r) { return { x: g.wx + c * g.cw + (g.cw - g.ww) / 2, y: g.wy + r * g.ch + (g.ch - g.wh) / 2 - 4, w: g.ww, h: g.wh }; }
  const curtain = (w, h, c, ink) => P(`M0 0H${f(w * .3)}Q${f(w * .28)} ${f(h * .6)} ${f(w * .08)} ${f(h)}H0Z`, c) + P(`M${f(w)} 0H${f(w * .7)}Q${f(w * .72)} ${f(h * .6)} ${f(w * .92)} ${f(h)}H${f(w)}Z`, c) + L(`M${f(w * .1)} 4Q${f(w * .1)} ${f(h * .5)} ${f(w * .03)} ${f(h * .9)}M${f(w * .9)} 4Q${f(w * .9)} ${f(h * .5)} ${f(w * .97)} ${f(h * .9)}`, ink, 1);

  function windowFrame(q, p, r, day, clear) { // ordinary flat window, varied
    const { x, y, w, h } = q; let s = "";
    s += R(x - 7, y - 7, w + 14, h + 14, p.trim) + R(x, y, w, h, p.glass) + P(`M${f(x)} ${f(y + h * .7)}L${f(x + w * .6)} ${f(y)}H${f(x + w * .86)}L${f(x)} ${f(y + h)}Z`, p.glass2, N);
    const k = Math.floor(r() * 6);
    if (k === 0) s += R(x, y, w, h * .52, day ? "#FFF1D8" : "#3D3699") + L([.12, .24, .36].map((t) => `M${f(x)} ${f(y + h * t)}h${f(w)}`).join(""), p.ink, 1);
    if (k === 1 || k === 2) s += G(x, y, 1, curtain(w, h, k === 1 ? p.cloth[0] : p.cloth[3], p.ink));
    if (k === 3) s += G(x + w * .74, y + h, .5 * w / 100, pot(p, "bush")) + G(x + w * .3, y + h, .42 * w / 100, pot(p, "snake"));
    s += L(`M${f(x + w / 2)} ${f(y)}v${f(h)}M${f(x)} ${f(y + h * .3)}h${f(w)}`, p.trim, 5) + R(x, y, w, h, "none") + R(x - 12, y + h + 5, w + 24, 9, p.trim);
    const m = clear ? .5 : r();
    if (m > .8) s += G(x + w / 2, y + h + 20, .62 * w / 100, ac(p));
    else if (m > .58) { for (let i = 0; i < 5; i++) s += C(x + 10 + i * (w - 20) / 4, y + h - 2, 9 * w / 100, i % 2 ? p.leaf : p.leaf2); s += R(x - 4, y + h + 1, w + 8, 15 * w / 100, p.pot); }
    else if (m < .14) s += laundry(x - 14, y + h + 22, x + w + 14, y + h + 22, 3, [["sock", 1], ["tee", 0], ["sock", 1], ["towel", 3]], p, .42 * w / 100);
    return s;
  }
  function facade(W, H, V, day) {
    const p = day ? DAY : NIGHT, g = blockGeo(W, H, V), r = rng(V ? 41 : 29), k = g.k; let s = "";
    const wall = day ? "#EF7D66" : "#2B267A", wallShade = day ? "#D9604B" : "#221D65", bx = g.bx, bw = g.bw;
    // roof furniture
    if (V) s += G(bx + 100, g.top - 4, .78, waterTank(p)) + G(bx + 250, g.top - 4, .66, ac(p)) + G(bx + bw - 60, g.top - 4, .8, yagi(p));
    else s += G(bx + 95 * k, g.top - 4, .52 * k, waterTank(p)) + G(bx + 220 * k, g.top - 4, .55 * k, ac(p)) + G(bx + 640 * k, g.top - 4, .55 * k, dish(p)) + G(bx + 800 * k, g.top - 4, .7 * k, yagi(p)) + G(bx + 290 * k, g.top - 4, .55 * k, vent(p));
    s += R(bx, g.top, bw, g.ground - g.top, wall) + R(bx + bw - 26 * k, g.top, 26 * k, g.ground - g.top, wallShade, N);
    if (V) s += R(bx, g.wy - 14, bw, 10, p.trim); else s += R(bx, g.top, g.blindW, g.ground - g.top, wallShade, N) + L(`M${f(bx + g.blindW)} ${f(g.top)}V${f(g.ground)}`, p.ink, 2);
    // bricks stay to the edges of the blind wall so the headline has calm paint behind it
    const bc = day ? "#C9503C" : "#19154F";
    if (V) s += bricks(bx, g.wy, bw, g.ground - g.wy, bc, 40, 5, 1);
    else s += bricks(bx + 4, g.top + 14, g.blindW - 8, 60 * k, bc, 9, 3, .62) + bricks(bx + 4, g.ground - 190 * k, g.blindW - 8, 180 * k, bc, 22, 8, .62) + bricks(bx + g.blindW, g.top + 14, bw - g.blindW, g.ground - g.top - 140 * k, bc, 34, 5, .62);
    // cornice
    s += R(bx - 12, g.top - 8, bw + 24, 18, p.roof) + R(bx - 5, g.top + 10, bw + 10, 9, p.trim); let den = ""; for (let x = bx + 8; x < bx + bw; x += 20) den += `M${f(x)} ${f(g.top + 20)}v7`; s += L(den, p.ink, 5);
    const sp = Object.values(g.sp).map((a) => a.join());
    for (let c = 0; c < g.cols; c++) for (let q = 0; q < g.rows; q++) if (!sp.includes(c + "," + q)) s += windowFrame(cell(g, c, q), p, r, day, sp.includes(c + "," + (q + 1)));
    // drainpipe, fuse box
    const dx = V ? bx + 4 : bx + g.blindW - 14 * k; s += L(`M${f(dx)} ${f(g.top + 28)}V${f(g.ground)}`, p.ink, 10 * k) + L(`M${f(dx)} ${f(g.top + 28)}V${f(g.ground)}`, p.metal2, 5.5 * k);
    // ground floor: laundrette with awning, door, second shop
    const gy = g.wy + g.rows * g.ch + (V ? 6 : 2), gh = g.ground - gy, sx = V ? bx + 20 : bx + g.blindW + 14 * k, sw = (V ? 330 : 290) * k;
    s += R(bx, gy, bw, 10 * k, p.trim);
    s += R(sx, gy + gh * .34, sw, gh * .56, p.glass) + P(`M${f(sx)} ${f(gy + gh * .8)}L${f(sx + sw * .2)} ${f(gy + gh * .34)}h${f(sw * .12)}L${f(sx + sw * .06)} ${f(gy + gh * .9)}H${f(sx)}Z`, p.glass2, N);
    for (let i = 0; i < 3; i++) s += R(sx + sw * (.36 + i * .2), gy + gh * .52, sw * .17, gh * .38, p.metal) + C(sx + sw * (.445 + i * .2), gy + gh * .73, sw * .052, p.glass);
    s += R(sx, gy + gh * .34, sw, gh * .56, "none") + R(sx - 4, gy + gh * .9, sw + 8, gh * .1, p.roof);
    const n = 9, aw = (sw + 16) / n; for (let i = 0; i < n; i++) s += P(`M${f(sx - 8 + i * aw)} ${f(gy + gh * .2)}h${f(aw)}v${f(gh * .2)}a${f(aw / 2)} ${f(aw / 2)} 0 0 1 ${f(-aw)} 0z`, i % 2 ? p.awn2 : p.awn);
    const ex = V ? bx + 410 : bx + 640 * k, dw = 62 * k; s += P(`M${f(ex - 10)} ${f(g.ground)}V${f(gy + gh * .36)}q${f(dw / 2 + 10)} ${f(-gh * .28)} ${f(dw + 20)} 0V${f(g.ground)}Z`, p.trim) + P(`M${f(ex)} ${f(g.ground)}V${f(gy + gh * .42)}q${f(dw / 2)} ${f(-gh * .22)} ${f(dw)} 0V${f(g.ground)}Z`, p.door) + R(ex + 10 * k, gy + gh * .46, dw - 20 * k, gh * .2, p.glass) + C(ex + dw - 11 * k, gy + gh * .74, 3 * k, p.lit) + R(ex + dw + 18 * k, gy + gh * .52, 12 * k, 20 * k, p.metal);
    const zx = ex + dw + 40 * k, zw = bx + bw - zx - 14 * k; if (zw > 40) { s += R(zx, gy + gh * .3, zw, gh * .7, p.metal2); let z = ""; for (let y = gy + gh * .38; y < g.ground; y += 9 * k) z += `M${f(zx)} ${f(y)}h${f(zw)}`; s += L(z, p.ink, 1.5) + R(zx - 5, gy + gh * .22, zw + 10, gh * .1, p.awn); }
    // pavement and kerb
    s += R(-400, g.ground, W + 800, 26, p.ground) + R(-400, g.ground + 26, W + 800, H, p.road) + L(`M-400 ${f(g.ground + 58)}H${W + 400}`, day ? "#FFF1D8" : "#3D3699", 5).replace("/>", ' stroke-dasharray="60 46"/>');
    return inkG(p.ink, V ? 2.4 : 2.1 * Math.max(.8, k), s);
  }
  /* the three windows that matter, as their own small layer so their light can change cheaply */
  function threeWindows(W, H, V) {
    const g = blockGeo(W, H, V), p = NIGHT; let s = "";
    Object.entries(g.sp).forEach(([k, a]) => {
      const q = cell(g, a[0], a[1]), z = q.w / 100, x = q.x, y = q.y;
      s += `<g class="glow" data-w="${k}">${R(x - 18, y - 18, q.w + 36, q.h + 42, "#5B45BC", N + ' rx="8"')}</g>`;
      s += `<g class="nightTrim">${R(x - 7, y - 7, q.w + 14, q.h + 14, p.trim)}</g><g class="dayTrim">${R(x - 7, y - 7, q.w + 14, q.h + 14, DAY.trim)}</g>`;
      s += R(x, y, q.w, q.h, p.glass) + P(`M${f(x)} ${f(y + q.h * .7)}L${f(x + q.w * .6)} ${f(y)}H${f(x + q.w * .86)}L${f(x)} ${f(y + q.h)}Z`, p.glass2, N) + `<g transform="translate(${f(x)} ${f(y)})" opacity=".55">${curtain(q.w, q.h, "#3D3699", p.ink)}</g>`;
      s += `<g class="dayTrim">${R(x, y, q.w, q.h, k === "priya" ? DAY.glass : "#FFF1D8")}${k === "priya" ? P(`M${f(x)} ${f(y + q.h * .7)}L${f(x + q.w * .6)} ${f(y)}H${f(x + q.w * .86)}L${f(x)} ${f(y + q.h)}Z`, DAY.glass2, N) + `<g transform="translate(${f(x)} ${f(y)})">${curtain(q.w, q.h, "#C93A2E", DAY.ink)}</g>` : L([.12, .24, .36, .48, .6, .72, .84].map((t) => `M${f(x)} ${f(y + q.h * t)}h${f(q.w)}`).join(""), DAY.ink, 1.2)}</g>`;
      s += `<svg x="${f(x)}" y="${f(y)}" width="${f(q.w)}" height="${f(q.h)}" viewBox="0 0 100 92" class="lit" data-w="${k}">${interior(k)}<g transform="translate(${k === "dev" ? 46 : 52} 93)">${person(k)}</g></svg>`;
      s += `<g class="glow" data-w="${k}"><path d="M${f(x - 7)} ${f(y - 7)}h${f(q.w + 14)}v${f(q.h + 14)}h${f(-q.w - 14)}zM${f(x)} ${f(y)}v${f(q.h)}h${f(q.w)}v${f(-q.h)}z" fill="#FFD27F" fill-rule="evenodd"/></g>`;
      s += R(x, y, q.w, q.h, "none") + `<g class="nightTrim">${R(x - 12, y + q.h + 5, q.w + 24, 9, p.trim)}</g><g class="dayTrim">${R(x - 12, y + q.h + 5, q.w + 24, 9, DAY.trim)}</g>`;
    });
    return inkG(p.ink, V ? 2.4 : 2.1 * Math.max(.8, g.k), s);
  }
  function feed(W, H, V) { // the wire that brings the request to the block, one branch per window
    const g = blockGeo(W, H, V), k = g.k, c = Object.entries(g.sp).map(([n, a]) => [n, cell(g, a[0], a[1])]);
    const jx = V ? g.bx + g.bw - 60 : g.bx + g.blindW + 10 * k, jy = V ? g.wy - 14 : g.top + 26 * k;
    return { jx, jy, main: V ? `M${W + 200} ${f(jy - 700)}Q${f(W - 20)} ${f(jy - 260)} ${f(jx)} ${f(jy)}` : `M${f(g.bx + 30 * k)} ${f(jy - 420)}Q${f(jx - 60)} ${f(jy - 190)} ${f(jx)} ${f(jy)}`,
      arms: c.map(([n, q]) => { const tx = q.x + q.w + 16, ty = q.y + q.h * .45; return { n, d: V ? `M${f(jx)} ${f(jy)}V${f(ty - 10)}Q${f(jx)} ${f(ty)} ${f(jx - 12)} ${f(ty)}H${f(tx - 8)}` : `M${f(jx)} ${f(jy)}H${f(tx - 6)}Q${f(tx + 2)} ${f(jy)} ${f(tx + 2)} ${f(jy + 10)}V${f(ty)}H${f(tx - 8)}` }; }) };
  }
  function cards(W, H, V) {
    const g = blockGeo(W, H, V), ns = { priya: "Priya's phone", sam: "Sam's phone", dev: "Dev's phone" }; let s = "";
    Object.entries(g.sp).forEach(([k, a]) => {
      const q = cell(g, a[0], a[1]), w = V ? 292 : 172 * g.k, h = V ? 92 : 52 * g.k, x = V ? (k === "sam" ? q.x - 74 : q.x + q.w - 36) : q.x + q.w / 2 - w / 2, y = V ? q.y + q.h - 52 : q.y + q.h - 6 * g.k, u = w / 172;
      s += `<g class="card" data-w="${k}"><g transform="translate(${f(x)} ${f(y)}) scale(${f(u * 100) / 100})">${R(3, 4, 172, 52, "#0C0A2A", 'rx="10" stroke="none"')}${R(0, 0, 172, 52, "#FFFDF7", 'rx="10" stroke="#191632" stroke-width="2.2"')}<g transform="translate(9 9) scale(.56)"><rect width="32" height="32" rx="9" fill="#3A31C2"/><path d="M16 7.5a8.5 8.5 0 0 1 8.5 8.5" stroke="#F4A51C" stroke-width="2.6" fill="none"/><path d="M16 24.5A8.5 8.5 0 0 1 7.5 16" stroke="#F3F1FF" stroke-width="2.6" fill="none"/><circle cx="16" cy="16" r="3.3" fill="#F4A51C"/></g><text x="33" y="18.5" class="c1">ops</text><text x="163" y="18.5" class="c2" text-anchor="end">${ns[k]}</text><text x="10" y="41" class="c1">New high-priority event</text></g></g>`;
    });
    return s;
  }
  function neighbours(W, H, V, day) { // lower houses and a tree beside the block
    const p = day ? DAY : NIGHT, g = blockGeo(W, H, V); let s = "";
    if (V) return inkG(p.ink, 2.6, roofs(-240, W + 240, g.ground - 760, 760, p, 3, 60));
    s += roofs(-300, g.bx + 40, g.ground - 190 * g.k, 190 * g.k + 8, p, 21, 80);
    s += roofs(g.bx + g.bw - 30, W + 400, g.ground - 330 * g.k, 330 * g.k + 8, p, 6, 60);
    return inkG(p.ink, 2.6, s);
  }
  function streetFront(W, H, V, day) { // lamps, tree, scooter, bins on our side of the kerb
    const p = day ? DAY : NIGHT, g = blockGeo(W, H, V), y = g.ground + 16; let s = "";
    const lamp = (x, k) => (day ? "" : G(x, y, k, P("M26-268L-70 0H150L66-268Z", "#8E88EA", N + ' opacity=".2"'))) + G(x, y, k, L("M0 0V-250Q0-286 34-286", p.ink, 13) + L("M0 0V-250Q0-286 34-286", p.metal2, 6) + P("M22-290h44l10 20H14z", p.metal) + R(20, -270, 50, 7, day ? "#FFF1D8" : "#FFD27F") + R(-10, -26, 20, 26, p.metal2));
    const tree = (x, k) => G(x, y, k, L("M0 0Q4-60-2-120M0-70L-34-112M0-84L30-124", p.ink, 13) + L("M0 0Q4-60-2-120M0-70L-34-112M0-84L30-124", p.wood, 6) + P("M-70-110a34 34 0 0 1 4-60a40 40 0 0 1 50-46a44 44 0 0 1 70 18a36 36 0 0 1 20 62a34 34 0 0 1-44 34a40 40 0 0 1-56 6a34 34 0 0 1-44-14Z", p.leaf) + P("M-20-96a40 40 0 0 0 50-8a34 34 0 0 0 44-34a36 36 0 0 0 0-50a80 80 0 0 1-94 92Z", p.leaf2, N) + L("M-46-150q10-14 22-8M-6-180q12-12 22-2M10-130q12-10 20 0M-34-122q8-10 18-4", p.ink, 2.4));
    const scoot = (x, k) => G(x, y, k, C(-38, -14, 14, p.ink) + C(-38, -14, 5, p.metal) + C(42, -14, 14, p.ink) + C(42, -14, 5, p.metal) + P("M-56-34Q-40-52-12-46L0-20H18L34-70L44-66L50-26Q34-36 26-12H-22Q-26-30-50-22Z", p.cloth[3]) + R(-50, -54, 46, 10, p.ink) + L("M36-70L26-82M36-70L48-80", p.ink, 5) + C(44, -58, 5, p.lit2));
    const bin = (x, k) => G(x, y, k, P("M-18 0L-22-52H22L18 0Z", p.leaf2) + R(-26, -62, 52, 11, p.leaf) + L("M-8-44L-6-8M8-44L6-8", p.ink, 2));
    if (V) s += tree(24, .62) + lamp(610, 1.05) + scoot(330, 1) + bin(740, .9);
    else s += tree(g.bx - 60 * g.k, .92 * g.k) + lamp(g.bx + 180 * g.k, .9 * g.k) + scoot(g.bx + 90 * g.k, .66 * g.k) + bin(g.bx + 596 * g.k, .55 * g.k) + lamp(W * .09, .9 * g.k) + tree(W * .02, 1.05 * g.k) + bin(W * .17, .6 * g.k);
    return inkG(p.ink, 2.6, s);
  }

  /* ---------- morning window, seen from inside ---------- */
  function openGeo(W, H, V) { return V ? { x: 26, y: -H * .06, w: W - 52, h: H * .945 } : { x: W * .034, y: -H * .07, w: W * .932, h: H * .935 }; }
  function aperture(W, H, V) {
    const o = openGeo(W, H, V), wall = "#3A31C2", wd = "#2C2499", fr = "#FFF1D8", fs = "#E6CFA8", ink = "#191632", UP = H * 1.12; let s = "";
    // wall as one shape with the opening cut out
    s += P(`M-300 ${f(-UP)}H${W + 300}V${H + 400}H-300ZM${f(o.x)} ${f(o.y)}V${f(o.y + o.h)}H${f(o.x + o.w)}V${f(o.y)}Z`, wall, 'fill-rule="evenodd"');
    // frame, transoms
    const t = V ? 24 : 26; s += P(`M${f(o.x - t)} ${f(o.y - t)}H${f(o.x + o.w + t)}V${f(o.y + o.h)}H${f(o.x - t)}ZM${f(o.x)} ${f(o.y)}V${f(o.y + o.h)}H${f(o.x + o.w)}V${f(o.y)}Z`, fr, 'fill-rule="evenodd"');
    s += P(`M${f(o.x)} ${f(o.y)}h${f(o.w)}v10h${f(-o.w + 10)}v${f(o.h - 10)}h-10z`, fs, N);
    // sill
    s += R(o.x - 70, o.y + o.h, o.w + 140, 34, fr) + R(o.x - 70, o.y + o.h + 20, o.w + 140, 14, fs, N) + R(o.x - 70, o.y + o.h, o.w + 140, 34, "none") + R(o.x - 40, o.y + o.h + 34, o.w + 80, 16, wd, N);
    // blind rolled at the top
    s += R(o.x + 4, o.y, o.w - 8, V ? 24 : 26, "#F4A51C");
    // things on the sill
    const y = o.y + o.h + 6, k = V ? 1 : 1.15;
    const mug = G(V ? 150 : W * .425, y, k * 1.05, R(-34, -66, 62, 66, "#C93A2E") + P("M28-52h12a16 16 0 0 1 0 34H28v-10h10a7 7 0 0 0 0-14H28Z", "#C93A2E") + P("M-34-44h62v14h-62z", "#FFF1D8", N) + R(-34, -66, 62, 66, "none") + L("M-18-80q-10-14 0-26t0-26M4-80q-10-14 0-26t0-26", "#FFF6E0", 5));
    const plant = V ? G(W - 78, y, 1.25, pot(DAY, "tall")) : G(W * .115, y, 1.5, pot(DAY, "tall")) + G(W * .175, y, .95, pot(DAY, "cactus"));
    const toast = V ? "" : G(W * .33, y, 1, E(0, -6, 74, 10, "#FFF6E0") + P("M-34-14Q-46-54-16-52Q18-62 30-44Q40-34 28-14Z", "#B9764A") + P("M-26-18Q-34-46-12-46Q14-52 22-40Q28-32 20-18Z", "#F4C95D", N));
    s += plant + mug + toast;
    // the wall above: shelf, frames, then the slab
    const w = (a) => -UP + a * H;
    const sx = V ? 90 : W * .16, sw = V ? 330 : 420, sy = w(.62);
    s += R(sx, sy, sw, 14, "#B9764A") + L(`M${sx + 30} ${f(sy + 14)}v18M${sx + sw - 30} ${f(sy + 14)}v18`, ink, 7);
    let bx = sx + 18; [["#F4A51C", 24, 92], ["#FFF1D8", 18, 78], ["#C93A2E", 30, 100], ["#7FB6A4", 20, 84], ["#6D8DF0", 26, 96], ["#FFF1D8", 16, 74]].forEach((b) => { s += R(bx, sy - b[2], b[1], b[2], b[0]) + L(`M${bx + 5} ${f(sy - b[2] + 16)}h${b[1] - 10}`, ink, 2); bx += b[1]; });
    s += G(sx + sw - 60, sy, 1, pot(DAY, "bush"));
    if (!V) { s += R(W * .56, w(.38), 170, 210, "#FFF1D8") + R(W * .56 + 18, w(.38) + 18, 134, 174, "#F4A51C") + C(W * .56 + 85, w(.38) + 86, 38, "#C93A2E") + P(`M${f(W * .56 + 18)} ${f(w(.38) + 150)}q40-40 70-10t64-6v58h-134z`, "#1E7D54") + R(W * .56 + 210, w(.44), 120, 120, "#FFF1D8") + P(`M${f(W * .56 + 228)} ${f(w(.44) + 100)}V${f(w(.44) + 60)}a42 42 0 0 1 84 0v40z`, "#6D8DF0"); }
    else s += R(480, w(.44), 210, 250, "#FFF1D8") + R(502, w(.44) + 22, 166, 206, "#F4A51C") + C(585, w(.44) + 110, 46, "#C93A2E") + P(`M502 ${f(w(.44) + 180)}q50-46 90-10t76-6v64h-166z`, "#1E7D54");
    // slab in section between flat and roof
    const slab = w(.3); s += R(-300, slab, W + 600, 46, "#8E8AB8") + L((() => { let d = ""; const r = rng(5); for (let x = -280; x < W + 280; x += 26) d += `M${f(x + r() * 10)} ${f(slab + 10 + r() * 24)}h${f(3 + r() * 5)}`; return d; })(), "#5F5B8F", 5) + R(-300, slab + 46, W + 600, 14, "#FFF1D8");
    return inkG(ink, 4, s);
  }

  /* ---------- roof slab between the cover and the server room ---------- */
  function slabSection(W, y, h, p) {
    let s = R(-200, y, W + 400, h, "#4A44A6"), d = "", r = rng(12); for (let x = -180; x < W + 180; x += 24) d += `M${f(x + r() * 12)} ${f(y + 10 + r() * (h - 22))}h${f(3 + r() * 6)}`;
    s += L(d, "#2E2884", 6) + R(-200, y + h - 8, W + 400, 16, "#6A64C9");
    s += L(`M${f(W * .7)} ${f(y - 170)}V${f(y + h)}`, p.ink, 24) + L(`M${f(W * .7)} ${f(y - 170)}V${f(y + h)}`, "#6A64C9", 15);
    return s;
  }

  window.ART = { NIGHT, DAY, inkG, coverFar, coverMid, coverRoof, parapet, wires, branch, slabSection, roomBack, roomMid, roomPier, roomNear, roomGeo, roomTray, facade, threeWindows, feed, cards, neighbours, streetFront, blockGeo, cell, aperture, openGeo, skyline, G, L, C, P, R, cloud, loomi };
})();
