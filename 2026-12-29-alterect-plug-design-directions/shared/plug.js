/* Alterect Plug: shared logic for every design direction. Logic only, no UI.
 * Load after data.js:  <script>window.AP_NS='<your-folder>';</script> data.js, razorpay-config.js, plug.js
 * All saved state is namespaced by window.AP_NS (keys look like "v3-blueprint:quote").
 *
 * APFmt
 *   inr(n)            -> "₹3,45,000" (Indian grouping, no decimals); inr(n, 2) for 2 decimals
 *   num(n, d)         -> "42,890"
 *   km(n)             -> "3.4 km" / "850 m"
 *   mins(m)           -> "1 h 05 min" / "38 min"
 *
 * APStations  (all station data is SAMPLE)
 *   all()                                   -> stations
 *   get(id)
 *   cities()                                -> ['Hyderabad', 'Bengaluru', ...] (Hyderabad first)
 *   filter({kind:'DC'|'AC'|null, connector, city, minKw, availableOnly, q}) -> stations
 *   withDistance(list, {lat,lng})           -> list with .distanceKm, sorted nearest first
 *   status(st)                              -> {key:'available'|'busy'|'full', label:'Available'|'Busy'|'Full', ratio}
 *                                              busy = 1-2 open, full = 0 open
 *   project(st, box)                        -> {x,y} in 0..100 for a stylised map of the city of `box`
 *                                              box = APStations.bounds('Hyderabad') (default) -> {minLat,maxLat,minLng,maxLng}
 *   bounds(city)
 *   here                                    -> {lat,lng} default "you are here" (Hitec City)
 *
 * APHold  (15-minute stall hold; a real feature on the current site; the countdown is real time)
 *   hold(stationId) -> {stationId, until(ms)}   (one hold at a time; replaces any previous)
 *   current()       -> hold or null (expired holds are cleared)
 *   remaining()     -> seconds left (0 if none)
 *   release()
 *
 * APCharge  (estimates; car figures are approximate)
 *   cars()                                       -> car list
 *   estimate({carId, kw, fromPct=20, toPct=80, tariff}) ->
 *       {kwh, minutes, cost, effectiveKw, rangeAddedKm, car}
 *       uses min(charger kW, car max AC/DC kW) and a taper above 80%
 *   tripPlan({routeId, carId, startPct=90, reservePct=15}) ->
 *       {route, car, legs:[{from,to,km}], stops:[{stop, arrivePct, chargeToPct, minutes, cost}], totalMinutes, totalCost, feasible}
 *   savings({kmPerMonth, carId}) -> {evCost, petrolCost, saved}   (home tariff vs petrol per km, SAMPLE rates)
 *
 * APRoi  (host return on investment; all assumptions SAMPLE, from AP_DATA.settings.roi)
 *   calc({productId, qty=1, sessionsPerDay, kwhPerSession, tariff, electricityCost, platformFeePct}) ->
 *       {capex, monthlyKwh, monthlyRevenue, monthlyEnergyCost, monthlyFee, monthlyMargin, paybackMonths, assumptions}
 *
 * APQuote  (the "cart": chargers a visitor wants a quote for)
 *   items()               -> [{key, id, qty, product, lineTotal|null}]
 *   add(id, {qty})        / setQty(key, qty) / remove(key) / clear()
 *   count()               -> total units
 *   totals()              -> {subtotal (priced items only), hasCustom, gst, total, note}
 *   site() / setSite({type:'home'|'apartment'|'office'|'retail'|'highway'|'depot', city, parking, supply})
 *   onChange(fn)          (fires on every change and across tabs)
 *
 * APWallet  (prepaid wallet; simulated unless a Razorpay TEST key is set in razorpay-config.js)
 *   balance()             -> number
 *   history()             -> [{t, type:'topup'|'session', amount, note}]
 *   topUp(amount, {name, email}) -> Promise<{ok, simulated, paymentId}>  (opens Razorpay Checkout when a key is present)
 *   spend(amount, note)   -> {ok, balance}   (used by simulated sessions)
 *   isTestMode()          -> true when a key is configured, false = simulated
 *   onChange(fn)
 *
 * APRequest
 *   mailto({first, last, email, phone, scope, message}) -> "mailto:support@alterectplug.in?subject=…&body=…"
 *       includes the quote items and site details. The preview sends nothing by itself: it opens the visitor's mail app.
 */
(function () {
  var D = window.AP_DATA;
  var NS = (window.AP_NS || 'ap') + ':';
  function load(k, d) { try { var v = localStorage.getItem(NS + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function save(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) {} }
  function emitter() {
    var fns = [];
    return { on: function (f) { fns.push(f); }, fire: function () { fns.forEach(function (f) { try { f(); } catch (e) { console.warn(e); } }); } };
  }

  /* ---------- formatting ---------- */
  function group(n) {
    var s = String(Math.round(Math.abs(n))); var last3 = s.slice(-3), rest = s.slice(0, -3);
    if (rest) last3 = ',' + last3;
    return (n < 0 ? '-' : '') + rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + last3;
  }
  var APFmt = {
    inr: function (n, d) {
      if (n == null || isNaN(n)) return '';
      if (d) { var f = Math.abs(n).toFixed(d).split('.'); return (n < 0 ? '-₹' : '₹') + group(+f[0]) + '.' + f[1]; }
      return (n < 0 ? '-₹' : '₹') + group(Math.abs(n));
    },
    num: function (n, d) { if (d) { var f = n.toFixed(d).split('.'); return group(+f[0]) + '.' + f[1]; } return group(n); },
    km: function (n) { return n < 1 ? Math.round(n * 1000 / 10) * 10 + ' m' : (n < 10 ? n.toFixed(1) : Math.round(n)) + ' km'; },
    mins: function (m) { m = Math.round(m); if (m < 60) return m + ' min'; var h = Math.floor(m / 60), r = m % 60; return h + ' h ' + (r < 10 ? '0' : '') + r + ' min'; }
  };

  /* ---------- stations ---------- */
  function hav(a, b) {
    var R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
    var x = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  }
  var APStations = {
    here: { lat: 17.4435, lng: 78.3772, label: 'Hitec City' },
    all: function () { return D.stations.slice(); },
    get: function (id) { return D.stations.find(function (s) { return s.id === id; }) || null; },
    cities: function () {
      var c = []; D.stations.forEach(function (s) { if (c.indexOf(s.city) < 0) c.push(s.city); });
      return c.sort(function (a, b) { return a === 'Hyderabad' ? -1 : b === 'Hyderabad' ? 1 : a.localeCompare(b); });
    },
    filter: function (o) {
      o = o || {};
      var q = (o.q || '').toLowerCase().trim();
      return D.stations.filter(function (s) {
        if (o.kind && s.kind !== o.kind) return false;
        if (o.connector && s.connectors.indexOf(o.connector) < 0) return false;
        if (o.city && s.city !== o.city) return false;
        if (o.minKw && s.kw < o.minKw) return false;
        if (o.availableOnly && s.open === 0) return false;
        if (q && (s.name + ' ' + s.area + ' ' + s.network + ' ' + s.city).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
    },
    withDistance: function (list, from) {
      from = from || APStations.here;
      return list.map(function (s) { var c = Object.assign({}, s); c.distanceKm = hav(from, s); return c; })
        .sort(function (a, b) { return a.distanceKm - b.distanceKm; });
    },
    status: function (s) {
      var r = s.stalls ? s.open / s.stalls : 0;
      if (s.open === 0) return { key: 'full', label: 'Full', ratio: r };
      if (s.open <= 2) return { key: 'busy', label: 'Busy', ratio: r };
      return { key: 'available', label: 'Available', ratio: r };
    },
    bounds: function (city) {
      var l = D.stations.filter(function (s) { return s.city === (city || 'Hyderabad'); });
      var b = { minLat: 90, maxLat: -90, minLng: 180, maxLng: -180 };
      l.forEach(function (s) { b.minLat = Math.min(b.minLat, s.lat); b.maxLat = Math.max(b.maxLat, s.lat); b.minLng = Math.min(b.minLng, s.lng); b.maxLng = Math.max(b.maxLng, s.lng); });
      var pl = (b.maxLat - b.minLat) * 0.12 || 0.02, pg = (b.maxLng - b.minLng) * 0.12 || 0.02;
      b.minLat -= pl; b.maxLat += pl; b.minLng -= pg; b.maxLng += pg; return b;
    },
    project: function (s, box) {
      box = box || APStations.bounds(s.city);
      return { x: (s.lng - box.minLng) / (box.maxLng - box.minLng) * 100, y: (box.maxLat - s.lat) / (box.maxLat - box.minLat) * 100 };
    }
  };

  /* ---------- hold ---------- */
  var APHold = {
    hold: function (id) { var h = { stationId: id, until: Date.now() + D.settings.holdMinutes * 60000 }; save('hold', h); return h; },
    current: function () { var h = load('hold', null); if (h && h.until < Date.now()) { save('hold', null); return null; } return h; },
    remaining: function () { var h = APHold.current(); return h ? Math.max(0, Math.round((h.until - Date.now()) / 1000)) : 0; },
    release: function () { save('hold', null); }
  };

  /* ---------- charging estimates ---------- */
  function car(id) { return D.cars.find(function (c) { return c.id === id; }) || D.cars[0]; }
  var APCharge = {
    cars: function () { return D.cars.slice(); },
    estimate: function (o) {
      var c = car(o.carId), from = o.fromPct == null ? 20 : o.fromPct, to = o.toPct == null ? 80 : o.toPct;
      var isDC = (o.kw || 0) > 22;
      var eff = Math.min(o.kw || 7.4, isDC ? c.dcKw : c.acKw);
      var kwh = c.battery * Math.max(0, to - from) / 100;
      // taper: above 80% DC charging runs at ~40% of peak; AC stays roughly flat
      var below = c.battery * Math.max(0, Math.min(to, 80) - from) / 100, above = kwh - Math.max(0, below);
      var hours = Math.max(0, below) / (eff * 0.92) + Math.max(0, above) / (eff * (isDC ? 0.4 : 0.9));
      var tariff = o.tariff == null ? 20 : o.tariff;
      return { kwh: kwh, minutes: hours * 60, cost: kwh * tariff, effectiveKw: eff, rangeAddedKm: c.rangeKm * (to - from) / 100, car: c };
    },
    tripPlan: function (o) {
      var r = D.routes.find(function (x) { return x.id === o.routeId; }) || D.routes[0], c = car(o.carId);
      var pct = o.startPct == null ? 90 : o.startPct, reserve = o.reservePct == null ? 15 : o.reservePct;
      var perKm = 100 / c.rangeKm, stops = [], legs = [], feasible = true, totalMin = 0, totalCost = 0;
      for (var i = 1; i < r.stops.length; i++) {
        var a = r.stops[i - 1], b = r.stops[i], d = b.km - a.km; legs.push({ from: a.name, to: b.name, km: d });
      }
      for (var j = 1; j < r.stops.length; j++) {
        var here = r.stops[j - 1], legKm = r.stops[j].km - here.km;
        // charge at `here` if needed to reach the next stop with the reserve
        var need = legKm * perKm + reserve;
        if (j > 1 && pct < need) {
          // look ahead: if one top-up (max 90%) covers this leg and the next, do it and skip the next stop
          var nextKm = r.stops[j + 1] ? r.stops[j + 1].km - r.stops[j].km : 0;
          var need2 = (legKm + nextKm) * perKm + reserve;
          var target = need2 <= 90 ? Math.max(need2, Math.min(80, need2 + 5)) : Math.max(need, 80);
          target = Math.min(100, Math.ceil(target));
          var e = APCharge.estimate({ carId: c.id, kw: here.kw, fromPct: pct, toPct: target, tariff: here.tariff });
          stops.push({ stop: here, arrivePct: Math.round(pct), chargeToPct: Math.round(target), minutes: e.minutes, cost: e.cost });
          totalMin += e.minutes; totalCost += e.cost; pct = target;
        }
        pct -= legKm * perKm;
        if (pct < 0) feasible = false;
      }
      return { route: r, car: c, legs: legs, stops: stops, totalMinutes: totalMin, totalCost: totalCost, arrivePct: Math.round(pct), feasible: feasible };
    },
    savings: function (o) {
      var c = car(o.carId), km = o.kmPerMonth || 1000;
      var evCost = km * (c.battery / c.rangeKm) * D.settings.homeTariff, petrolCost = km * D.settings.petrolPerKm;
      return { evCost: evCost, petrolCost: petrolCost, saved: petrolCost - evCost };
    }
  };

  /* ---------- ROI ---------- */
  function product(id) { return D.products.find(function (p) { return p.id === id; }) || null; }
  var APRoi = {
    calc: function (o) {
      var R = D.settings.roi, p = product(o.productId) || D.products[1], qty = o.qty || 1;
      var sessions = o.sessionsPerDay == null ? R.defaultSessionsPerDay[p.id] : o.sessionsPerDay;
      var kwhS = o.kwhPerSession == null ? R.defaultKwhPerSession[p.id] : o.kwhPerSession;
      var tariff = o.tariff == null ? R.defaultTariff[p.id] : o.tariff;
      var elec = o.electricityCost == null ? R.electricityCost : o.electricityCost;
      var fee = o.platformFeePct == null ? R.platformFeePct : o.platformFeePct;
      var capex = ((p.price || p.priceFrom) + R.installEstimate[p.id]) * qty;
      var monthlyKwh = sessions * kwhS * 30 * qty, revenue = monthlyKwh * tariff, energy = monthlyKwh * elec, platform = revenue * fee / 100;
      var margin = revenue - energy - platform;
      return { product: p, capex: capex, monthlyKwh: monthlyKwh, monthlyRevenue: revenue, monthlyEnergyCost: energy, monthlyFee: platform,
        monthlyMargin: margin, paybackMonths: margin > 0 ? capex / margin : null,
        assumptions: { sessionsPerDay: sessions, kwhPerSession: kwhS, tariff: tariff, electricityCost: elec, platformFeePct: fee, installEstimate: R.installEstimate[p.id] } };
    }
  };

  /* ---------- quote basket ---------- */
  var qe = emitter();
  var APQuote = {
    items: function () {
      return load('quote', []).map(function (it) {
        var p = product(it.id); if (!p) return null;
        return { key: it.key, id: it.id, qty: it.qty, product: p, lineTotal: p.price ? p.price * it.qty : null };
      }).filter(Boolean);
    },
    add: function (id, o) {
      if (!product(id)) return false;
      var l = load('quote', []), q = (o && o.qty) || 1, ex = l.find(function (x) { return x.id === id; });
      if (ex) ex.qty += q; else l.push({ key: id, id: id, qty: q });
      save('quote', l); qe.fire(); return true;
    },
    setQty: function (key, q) { var l = load('quote', []); l.forEach(function (x) { if (x.key === key) x.qty = Math.max(1, Math.min(50, q)); }); save('quote', l); qe.fire(); },
    remove: function (key) { save('quote', load('quote', []).filter(function (x) { return x.key !== key; })); qe.fire(); },
    clear: function () { save('quote', []); qe.fire(); },
    count: function () { return load('quote', []).reduce(function (a, x) { return a + x.qty; }, 0); },
    totals: function () {
      var its = APQuote.items(), sub = 0, custom = false;
      its.forEach(function (i) { if (i.lineTotal == null) custom = true; else sub += i.lineTotal; });
      var gst = sub * D.settings.gstPct / 100;
      return { subtotal: sub, hasCustom: custom, gst: gst, total: sub + gst,
        note: 'Indicative hardware price. Installation, civil and DISCOM work are quoted after the site survey.' + (custom ? ' Ultra DC Hub is quoted per site.' : '') };
    },
    site: function () { return load('site', {}); },
    setSite: function (s) { save('site', Object.assign(load('site', {}), s)); qe.fire(); },
    onChange: function (f) { qe.on(f); }
  };

  /* ---------- wallet ---------- */
  var we = emitter();
  function rzpKey() { return (window.AP_RZP && window.AP_RZP.keyId) || ''; }
  function credit(amount, note, pid) {
    save('wallet', load('wallet', D.settings.walletStart) + amount);
    var h = load('wallet-history', []); h.unshift({ t: Date.now(), type: 'topup', amount: amount, note: note, paymentId: pid || null }); save('wallet-history', h.slice(0, 30));
    we.fire();
  }
  var APWallet = {
    balance: function () { return load('wallet', D.settings.walletStart); },
    history: function () { return load('wallet-history', []); },
    isTestMode: function () { return !!rzpKey(); },
    topUp: function (amount, who) {
      amount = Math.round(+amount || 0);
      if (amount < 100) return Promise.resolve({ ok: false, message: 'Minimum top-up is ₹100' });
      var key = rzpKey();
      if (!key) { credit(amount, 'Wallet top-up (simulated)'); return Promise.resolve({ ok: true, simulated: true }); }
      return new Promise(function (resolve) {
        function open() {
          var rz = new window.Razorpay({
            key: key, amount: amount * 100, currency: 'INR', name: D.brand.name, description: 'Wallet top-up (test mode)',
            prefill: { name: (who && who.name) || '', email: (who && who.email) || '' }, theme: { color: D.brand.colors.red },
            handler: function (r) { credit(amount, 'Wallet top-up (test mode)', r.razorpay_payment_id); resolve({ ok: true, simulated: false, paymentId: r.razorpay_payment_id }); },
            modal: { ondismiss: function () { resolve({ ok: false, message: 'Payment cancelled' }); } }
          });
          rz.open();
        }
        if (window.Razorpay) return open();
        var s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = open;
        s.onerror = function () { resolve({ ok: false, message: 'Could not load the payment window' }); };
        document.head.appendChild(s);
      });
    },
    spend: function (amount, note) {
      var b = APWallet.balance(); if (amount > b) return { ok: false, balance: b };
      save('wallet', b - amount);
      var h = load('wallet-history', []); h.unshift({ t: Date.now(), type: 'session', amount: -amount, note: note || 'Charging session' }); save('wallet-history', h.slice(0, 30));
      we.fire(); return { ok: true, balance: b - amount };
    },
    onChange: function (f) { we.on(f); }
  };

  /* ---------- request ---------- */
  var APRequest = {
    mailto: function (f) {
      f = f || {};
      var lines = ['Name: ' + [f.first, f.last].filter(Boolean).join(' '), 'Email: ' + (f.email || ''), 'Phone: ' + (f.phone || ''), 'Project scope: ' + (f.scope || '')];
      var its = APQuote.items();
      if (its.length) { lines.push('', 'Chargers:'); its.forEach(function (i) { lines.push('- ' + i.qty + ' x ' + i.product.name); }); }
      var s = APQuote.site(); if (s && Object.keys(s).length) { lines.push('', 'Site: ' + Object.keys(s).map(function (k) { return k + ' ' + s[k]; }).join(', ')); }
      if (f.message) lines.push('', f.message);
      return 'mailto:' + D.brand.email + '?subject=' + encodeURIComponent('Installation request: ' + (f.scope || 'charger')) + '&body=' + encodeURIComponent(lines.join('\n'));
    }
  };

  window.addEventListener('storage', function (e) {
    if (!e.key || e.key.indexOf(NS) !== 0) return;
    if (/quote|site/.test(e.key)) qe.fire();
    if (/wallet/.test(e.key)) we.fire();
  });

  window.APFmt = APFmt; window.APStations = APStations; window.APHold = APHold; window.APCharge = APCharge;
  window.APRoi = APRoi; window.APQuote = APQuote; window.APWallet = APWallet; window.APRequest = APRequest;
})();
