/* v8 quote basket: toll-ticket totals */
(function () {
  var D = window.AP_DATA, $ = V8.$, $$ = V8.$$, esc = V8.esc, I = V8.I;
  V8.header('quote');

  function items() {
    var its = APQuote.items(), el = $('#items');
    if (!its.length) {
      el.innerHTML = '<div class="empty"><b style="font-family:var(--ffc);font-size:30px;text-transform:uppercase">No chargers on the ticket yet.</b><p style="color:var(--ink2)">Pick a charger for your home, car park or highway site.</p><div class="acts" style="justify-content:center"><a class="btn btn-green btn-sm" href="charger.html">Browse chargers</a></div></div>';
    } else {
      el.innerHTML = its.map(function (i) {
        var p = i.product;
        return '<div class="qi"><img src="' + AP_IMG(p.thumb) + '" alt="" width="72" height="72"><div><h3>' + esc(p.name) + '</h3><p class="ln">' + esc(p.outputLabel) + ' · ' + (i.lineTotal != null ? APFmt.inr(p.price) + ' each ' + esc(p.priceNote) : esc(p.priceLabel) + ' (' + esc(p.priceSub) + ')') + '</p></div>' +
          '<div class="ctl"><div class="stepper"><button type="button" data-k="' + i.key + '" data-d="-1" aria-label="One fewer ' + esc(p.name) + '">−</button><output aria-live="polite">' + i.qty + '</output><button type="button" data-k="' + i.key + '" data-d="1" aria-label="One more ' + esc(p.name) + '">+</button></div>' +
          '<b style="font-family:var(--ffc);font-size:24px">' + (i.lineTotal != null ? APFmt.inr(i.lineTotal) : 'Custom quote') + '</b><button type="button" class="rm" data-rm="' + i.key + '">Remove</button></div></div>';
      }).join('');
      $$('[data-d]', el).forEach(function (b) { b.addEventListener('click', function () { var it = APQuote.items().find(function (x) { return x.key === b.dataset.k; }); if (!it) return; if (it.qty + +b.dataset.d < 1) APQuote.remove(it.key); else APQuote.setQty(it.key, it.qty + +b.dataset.d); }); });
      $$('[data-rm]', el).forEach(function (b) { b.addEventListener('click', function () { APQuote.remove(b.dataset.rm); V8.toast('Removed.'); }); });
    }
    var t = APQuote.totals();
    $('#tot').innerHTML = '<div class="th"><b>Indicative<br>total</b><span class="shield">' + APQuote.count() + ' x</span></div>' +
      '<div><div class="r"><span>Hardware subtotal</span><b>' + APFmt.inr(t.subtotal) + '</b></div><div class="r"><span>GST ' + D.settings.gstPct + '%</span><b>' + APFmt.inr(t.gst) + '</b></div>' +
      (t.hasCustom ? '<div class="r"><span>Ultra DC Hub</span><b>Custom quote</b></div>' : '') + '<div class="r t"><span>Total</span><span>' + (t.hasCustom && !t.subtotal ? 'Custom quote' : APFmt.inr(t.total) + (t.hasCustom ? ' + custom' : '')) + '</span></div></div>' +
      '<p class="note">' + esc(t.note) + '</p>' +
      '<a class="btn btn-green" href="#request" style="width:100%;margin-top:16px">Continue to your details</a>' +
      '<p class="note">We reply ' + esc(D.brand.responseTime.toLowerCase()) + '. Questions: <a href="mailto:' + D.brand.email + '" style="font-weight:700">' + D.brand.email + '</a></p>';
  }

  /* site */
  var TYPES = [['home', 'Home'], ['apartment', 'Apartment'], ['office', 'Office'], ['retail', 'Retail'], ['highway', 'Highway'], ['depot', 'Depot']];
  var site = APQuote.site();
  function typeChips() {
    $('#s-type').innerHTML = TYPES.map(function (t) { return '<button type="button" class="fchip" data-t="' + t[0] + '" aria-pressed="' + (APQuote.site().type === t[0]) + '">' + t[1] + '</button>'; }).join('');
    $$('#s-type .fchip').forEach(function (b) { b.addEventListener('click', function () { APQuote.setSite({ type: b.dataset.t }); typeChips(); }); });
  }
  typeChips();
  $('#s-city').value = site.city || ''; $('#s-supply').value = site.supply || ''; $('#s-park').value = site.parking || '';
  $('#s-city').addEventListener('change', function () { APQuote.setSite({ city: this.value.trim() }); });
  $('#s-supply').addEventListener('change', function () { APQuote.setSite({ supply: this.value }); });
  $('#s-park').addEventListener('change', function () { APQuote.setSite({ parking: this.value }); });
  var scopeMap = { home: 'Home charger', apartment: 'Apartment or office', office: 'Apartment or office', retail: 'Mall, hotel or restaurant', highway: 'Highway site', depot: 'Fleet depot' };
  if (site.type) $('#form').scope.value = scopeMap[site.type] || '';

  /* form */
  var MSG = { first: 'Please add your first name.', last: 'Please add your last name.', email: 'Please add an email we can reply to.', phone: 'Please add a phone number so the survey engineer can call.', scope: 'Please choose what the project is.' };
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault(); var f = this, bad = null;
    ['first', 'last', 'email', 'phone', 'scope'].forEach(function (k) {
      var el = f[k], v = el.value.trim(), m = '';
      if (!v) m = MSG[k];
      else if (k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) m = 'That email looks incomplete. Could you check it?';
      else if (k === 'phone' && v.replace(/\D/g, '').length < 10) m = 'Please use a 10-digit phone number.';
      el.setAttribute('aria-invalid', m ? 'true' : 'false'); el.parentNode.querySelector('.err').textContent = m;
      if (m && !bad) bad = el;
    });
    if (bad) { bad.focus(); return; }
    var data = {}; ['first', 'last', 'email', 'phone', 'scope', 'message'].forEach(function (k) { data[k] = f[k].value.trim(); });
    $('#ok').classList.add('on');
    location.href = APRequest.mailto(data);
  });

  items(); APQuote.onChange(items);
  V8.footer(); V8.mbar('#request');
})();
