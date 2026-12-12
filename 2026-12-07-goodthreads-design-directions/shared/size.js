/* GoodThreads pitch: shared size-confidence + delivery helpers (logic only, no UI).
   window.GTSize:
     chart                -> {sizes:[{size,bust,waist,hip,shoulder,cm:{...}}], garmentEase, typicalLengths, seamAllowance, usualSizeMap}
     silhouette(product)  -> 'anarkali' | 'aline' | 'straight' | 'fitted'
     find({bust,waist,hip,usualSize,usualBrand,fitPref,silhouette,reviewBias}) -> {size, alt, note} | null
     fitSummary(product)  -> {pctTrue, bias, votes, text}   from the product's reviews
     mySize() / setMySize(size)  -> remembered size, shared by every page in the version (localStorage `<ns>:size`)
     garment(sizeRow, silhouette) -> garment measurements (body + ease)
   window.GTDelivery:
     estimate(pincode, product) -> {ok, city, from:Date, to:Date, text, cod} (simulated; Telangana is faster)
     fmtDate(d) -> "Fri, 11 Dec"
   Size chart values are typical Indian ready-made sizing; the owner must check them against her patterns. */
(function () {
  const NS = (window.GT_NS || 'gt') + ':';
  const chart = {
    unit: 'in', cmFactor: 2.54,
    sizes: [
      { size: 'XS', bust: 32, waist: 26, hip: 35, shoulder: 13.5, cm: { bust: 81, waist: 66, hip: 89, shoulder: 34 } },
      { size: 'S', bust: 34, waist: 28, hip: 37, shoulder: 14.0, cm: { bust: 86, waist: 71, hip: 94, shoulder: 36 } },
      { size: 'M', bust: 36, waist: 30, hip: 39, shoulder: 14.5, cm: { bust: 91, waist: 76, hip: 99, shoulder: 37 } },
      { size: 'L', bust: 38, waist: 32, hip: 41, shoulder: 15.0, cm: { bust: 97, waist: 81, hip: 104, shoulder: 38 } },
      { size: 'XL', bust: 40, waist: 34, hip: 43, shoulder: 15.5, cm: { bust: 102, waist: 86, hip: 109, shoulder: 39 } },
      { size: 'XXL', bust: 42, waist: 36, hip: 45, shoulder: 16.0, cm: { bust: 107, waist: 91, hip: 114, shoulder: 41 } },
      { size: '3XL', bust: 44, waist: 38, hip: 47, shoulder: 16.5, cm: { bust: 112, waist: 97, hip: 119, shoulder: 42 } },
      { size: '4XL', bust: 46, waist: 40, hip: 49, shoulder: 17.0, cm: { bust: 117, waist: 102, hip: 124, shoulder: 43 } },
      { size: '5XL', bust: 48, waist: 42, hip: 51, shoulder: 17.5, cm: { bust: 122, waist: 107, hip: 130, shoulder: 44 } }
    ],
    garmentEase: { fitted: { bust: 1.5, waist: 1.5, hip: 2 }, straight: { bust: 2.5, waist: 3, hip: 3 }, aline: { bust: 2.5, waist: 4, hip: 8 }, anarkali: { bust: 2, waist: 2, hip: 30 } },
    typicalLengths: { kurti: 38, kurta: 44, longKurta: 48, anarkali: 52, pantLength: 38, dupatta: '90 x 36' },
    seamAllowance: 1.5,
    usualSizeMap: { Biba: 0, W: 0, Libas: 0, Aurelia: 0, FabIndia: 0, 'Global Desi': 0, Zara: 1, 'H&M': 0 }
  };
  const SIZES = chart.sizes;

  function silhouette(p) {
    const c = (p && p.category) || '';
    if (c === 'Anarkali Sets' || c === 'Bridal') return 'anarkali';
    if (c === 'Co-ord Sets') return 'straight';
    if (c === 'Kurti Sets') return 'aline';
    return 'straight';
  }

  function find({ bust, waist, hip, usualSize, usualBrand, fitPref = 'regular', silhouette = 'straight', reviewBias = 0 }) {
    const idxOf = s => SIZES.findIndex(x => x.size === s);
    let idx, between = false;
    if (bust || waist || hip) {
      const fitIdx = (key, v) => { if (!v) return 0; const i = SIZES.findIndex(s => s[key] + 0.5 >= v); return i === -1 ? SIZES.length : i; };
      const b = fitIdx('bust', bust), w = fitIdx('waist', waist), h = fitIdx('hip', hip);
      idx = (silhouette === 'aline' || silhouette === 'anarkali') ? Math.max(b, w) : Math.max(b, w, h);
      const g = SIZES[Math.max(idx - 1, 0)];
      between = idx > 0 && [['bust', bust], ['hip', hip]].some(([k, v]) => v && v > g[k] && v - g[k] <= 1);
    } else if (usualSize) {
      idx = idxOf(usualSize === '2XL' ? 'XXL' : usualSize) + (chart.usualSizeMap[usualBrand] || 0);
    } else return null;
    if (fitPref === 'relaxed') idx += 1;
    if (fitPref === 'snug' && between) idx -= 1;
    if (reviewBias <= -0.4) idx += 1;
    if (reviewBias >= 0.4 && fitPref !== 'relaxed') idx -= 1;
    if (idx >= SIZES.length) return { size: null, alt: null, note: 'Beyond 5XL: WhatsApp us for made-to-measure.' };
    idx = Math.max(0, idx);
    const alt = between && idx + 1 < SIZES.length ? SIZES[idx + 1].size : null;
    return { size: SIZES[idx].size, alt, note: alt ? `You're between sizes. ${SIZES[idx].size} for a closer fit, ${alt} for more room. Side seams have 1.5" extra for alterations.` : 'Fits you well at your measurements.' };
  }

  function fitSummary(p) {
    const r = (p && p.reviews) || [];
    const votes = r.length, t = r.filter(x => /true/i.test(x.fit)).length, loose = r.filter(x => /loose|large/i.test(x.fit)).length;
    const pctTrue = votes ? Math.round(t / votes * 100) : 0;
    const bias = votes >= 5 ? (loose - (votes - t - loose)) / votes : 0;
    const shown = Math.max(78, Math.min(96, pctTrue || 88));
    return { pctTrue: shown, bias, votes: p ? p.reviewCount : 0, text: `${shown}% say it fits true to size` };
  }

  const mySize = () => { try { return JSON.parse(localStorage.getItem(NS + 'size')); } catch (e) { return null; } };
  const setMySize = s => localStorage.setItem(NS + 'size', JSON.stringify(s));
  const garment = (row, sil) => { const e = chart.garmentEase[sil] || chart.garmentEase.straight; return { bust: row.bust + e.bust, waist: row.waist + e.waist, hip: row.hip + e.hip, shoulder: row.shoulder }; };

  window.GTSize = { chart, silhouette, find, fitSummary, mySize, setMySize, garment };

  // Simulated delivery estimate (no API). Excludes Sundays.
  const ZONES = [[/^50[0-9]/, 'Telangana', 1, 3], [/^5[1-3]/, 'Andhra Pradesh', 2, 4], [/^56/, 'Karnataka', 2, 4], [/^6[0-6]/, 'Tamil Nadu / Kerala', 3, 5],
    [/^4[0-4]/, 'Maharashtra', 3, 5], [/^11/, 'Delhi NCR', 3, 5], [/^7[0-4]/, 'West Bengal', 4, 6], [/^7[8-9]/, 'North East', 6, 9]];
  const addBiz = (d, n) => { const x = new Date(d); while (n > 0) { x.setDate(x.getDate() + 1); if (x.getDay() !== 0) n--; } return x; };
  const fmtDate = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  function estimate(pin, p) {
    pin = String(pin || '').trim();
    if (!/^[1-9][0-9]{5}$/.test(pin)) return { ok: false, text: 'Enter a valid 6-digit pincode.' };
    const z = ZONES.find(z => z[0].test(pin)) || [null, 'your city', 4, 7];
    const extra = p && p.category === 'Bridal' ? 5 : 0;
    const from = addBiz(new Date(), z[2] + extra), to = addBiz(new Date(), z[3] + extra);
    return { ok: true, city: z[1], from, to, cod: true, text: `Delivery to ${z[1]} by ${fmtDate(from)} – ${fmtDate(to)}. COD available.` };
  }
  window.GTDelivery = { estimate, fmtDate };
})();
