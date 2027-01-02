/* v4 calculators: host ROI (APRoi) and home savings (APCharge.savings). */
(function () {
  var D = window.AP_DATA, esc = V4.esc;
  function carOpts(sel) { return APCharge.cars().map(function (c) { return '<option value="' + c.id + '"' + (c.id === sel ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join(''); }

  function roi(el, pid, o) {
    o = o || {}; var R = D.settings.roi;
    var st = { qty: o.qty || 1, sessions: o.sessions != null ? o.sessions : R.defaultSessionsPerDay[pid], kwh: R.defaultKwhPerSession[pid], tariff: R.defaultTariff[pid], elec: R.electricityCost, fee: R.platformFeePct };
    var maxS = pid === 'ultra-dc' ? 60 : 24;
    el.innerHTML = '<div class="calc" aria-live="polite">' +
      '<div class="big-out"><div class="hl"><span class="k">Payback</span><span class="v" data-o="pb"></span></div><div><span class="k">Monthly margin</span><span class="v" data-o="mm"></span></div>' +
      '<div><span class="k">Upfront (hardware + install)</span><span class="v" data-o="cx" style="font-size:20px"></span></div><div><span class="k">Monthly revenue</span><span class="v" data-o="rv" style="font-size:20px"></span></div></div>' +
      '<label>Sessions per charger per day: <output data-v="sessions"></output><input type="range" min="1" max="' + maxS + '" step="1" data-i="sessions" value="' + st.sessions + '"></label>' +
      '<div class="row"><label>Chargers<input class="inp" type="number" min="1" max="50" data-i="qty" value="' + st.qty + '"></label><label>kWh per session<input class="inp" type="number" min="1" max="150" data-i="kwh" value="' + st.kwh + '"></label></div>' +
      '<div class="row"><label>Your tariff (₹/kWh)<input class="inp" type="number" min="1" max="60" step="0.5" data-i="tariff" value="' + st.tariff + '"></label><label>Electricity cost (₹/kWh)<input class="inp" type="number" min="1" max="30" step="0.5" data-i="elec" value="' + st.elec + '"></label></div>' +
      '<label>Platform share (%)<input class="inp" type="number" min="0" max="40" data-i="fee" value="' + st.fee + '"></label>' +
      '<p class="sample" data-o="as"></p></div>';
    function up() {
      V4.$$('[data-i]', el).forEach(function (i) { var v = parseFloat(i.value); if (!isNaN(v)) st[i.dataset.i] = v; });
      var r = APRoi.calc({ productId: pid, qty: Math.max(1, Math.round(st.qty)), sessionsPerDay: st.sessions, kwhPerSession: st.kwh, tariff: st.tariff, electricityCost: st.elec, platformFeePct: st.fee });
      var set = function (k, v) { el.querySelector('[data-o="' + k + '"]').textContent = v; };
      el.querySelector('[data-v="sessions"]').textContent = st.sessions;
      set('pb', r.paybackMonths ? (r.paybackMonths < 1 ? 'Under a month' : Math.round(r.paybackMonths) + ' months') : 'Not at these numbers');
      set('mm', APFmt.inr(r.monthlyMargin)); set('cx', APFmt.inr(r.capex) + (pid === 'ultra-dc' ? '+' : '')); set('rv', APFmt.inr(r.monthlyRevenue));
      set('as', 'Sample assumptions: ' + APFmt.num(r.monthlyKwh) + ' kWh a month, installation estimate ' + APFmt.inr(r.assumptions.installEstimate) + ' per charger' + (pid === 'ultra-dc' ? ', hardware from ' + D.products[2].priceSub : '') + '. Real figures come from the site survey.');
    }
    el.addEventListener('input', up); up();
  }

  function savings(el, o) {
    o = o || {}; var st = { car: o.car || 'nexon-ev', km: o.km || 1200 };
    el.innerHTML = '<div class="calc" aria-live="polite">' +
      '<div class="big-out"><div class="hl"><span class="k">You keep each month</span><span class="v" data-o="sv"></span></div><div><span class="k">Each year</span><span class="v" data-o="yr"></span></div>' +
      '<div><span class="k">Charging at home</span><span class="v" data-o="ev" style="font-size:20px"></span></div><div><span class="k">Same km on petrol</span><span class="v" data-o="pt" style="font-size:20px"></span></div></div>' +
      '<label>Your car<select class="inp" data-i="car">' + carOpts(st.car) + '</select></label>' +
      '<label>Kilometres a month: <output data-v="km"></output><input type="range" min="300" max="4000" step="100" data-i="km" value="' + st.km + '"></label>' +
      '<p class="sample">Sample rates: home electricity ' + APFmt.inr(D.settings.homeTariff, 1) + '/kWh, petrol hatchback ' + APFmt.inr(D.settings.petrolPerKm) + '/km. Car figures are approximate.</p></div>';
    function up() {
      st.car = el.querySelector('[data-i="car"]').value; st.km = +el.querySelector('[data-i="km"]').value;
      var s = APCharge.savings({ kmPerMonth: st.km, carId: st.car }), set = function (k, v) { el.querySelector('[data-o="' + k + '"]').textContent = v; };
      el.querySelector('[data-v="km"]').textContent = APFmt.num(st.km) + ' km';
      set('sv', APFmt.inr(s.saved)); set('yr', APFmt.inr(s.saved * 12)); set('ev', APFmt.inr(s.evCost)); set('pt', APFmt.inr(s.petrolCost));
    }
    el.addEventListener('input', up); el.addEventListener('change', up); up();
  }
  window.V4Calc = { roi: roi, savings: savings };
})();
