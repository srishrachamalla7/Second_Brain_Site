/* v7 quote basket + site + request */
(function () {
  var D = AP_DATA, V = V7, $ = V.$, $$ = V.$$, esc = V.esc;
  function items() {
    var it = APQuote.items();
    $('#items').innerHTML = it.length ? it.map(function (i) {
      var p = i.product;
      return '<div class="qitem glass"><img src="' + AP_IMG(p.thumb) + '" alt="" width="84" height="84"><div><h3><a href="charger.html?id=' + p.id + '" style="text-decoration:none">' + esc(p.name) + '</a></h3><span class="small muted">' + esc(p.outputLabel) + ' · ' + esc(p.priceLabel) + ' ' + esc(p.price ? p.priceNote + ' each' : '(' + p.priceSub + ')') + '</span>' +
        '<div class="ln"><span class="stepper"><button data-dec="' + i.key + '" aria-label="One fewer ' + esc(p.name) + '">−</button><span aria-live="polite">' + i.qty + '</span><button data-inc="' + i.key + '" aria-label="One more ' + esc(p.name) + '">+</button></span>' +
        '<b style="font-family:Sora">' + (i.lineTotal != null ? APFmt.inr(i.lineTotal) : 'Custom quote') + '</b><button class="rm" data-rm="' + i.key + '">Remove</button></div></div></div>';
    }).join('') : '<div class="glass empty"><h3>Your quote is empty</h3><p class="muted">Add a charger to see indicative prices, or just send us your site details below.</p><div class="chips" style="justify-content:center">' +
      D.products.map(function (p) { return '<a class="btn btn-ghost btn-sm" href="charger.html?id=' + p.id + '">' + esc(p.name) + '</a>'; }).join('') + '</div></div>';
    $$('[data-inc]').forEach(function (b) { b.addEventListener('click', function () { var x = APQuote.items().find(function (i) { return i.key === b.dataset.inc; }); APQuote.setQty(x.key, x.qty + 1); }); });
    $$('[data-dec]').forEach(function (b) { b.addEventListener('click', function () { var x = APQuote.items().find(function (i) { return i.key === b.dataset.dec; }); if (x.qty <= 1) APQuote.remove(x.key); else APQuote.setQty(x.key, x.qty - 1); }); });
    $$('[data-rm]').forEach(function (b) { b.addEventListener('click', function () { APQuote.remove(b.dataset.rm); V.toast('Removed'); }); });
    var t = APQuote.totals();
    $('#totals').innerHTML = '<h2 style="font-size:1.4rem">Indicative total</h2>' +
      '<div class="tr"><span>Hardware subtotal</span><b>' + APFmt.inr(t.subtotal) + '</b></div>' +
      '<div class="tr"><span>GST ' + D.settings.gstPct + '%</span><b>' + APFmt.inr(t.gst) + '</b></div>' +
      (t.hasCustom ? '<div class="tr"><span>Ultra DC Hub</span><b>Custom quote</b></div>' : '') +
      '<div class="tr t"><span>Total</span><span>' + (t.hasCustom && !t.subtotal ? 'On survey' : APFmt.inr(t.total) + (t.hasCustom ? ' + DC Hub' : '')) + '</span></div>' +
      '<p class="small muted" style="margin:10px 0 0">' + esc(t.note) + '</p>';
  }
  items(); APQuote.onChange(items);

  /* site */
  var site = APQuote.site();
  var types = [['home', 'Home'], ['apartment', 'Apartment'], ['office', 'Office'], ['retail', 'Retail'], ['highway', 'Highway'], ['depot', 'Fleet depot']];
  $('#siteType').innerHTML = types.map(function (t) { return '<label><input type="radio" name="type" value="' + t[0] + '"' + (site.type === t[0] ? ' checked' : '') + '><span>' + t[1] + '</span></label>'; }).join('');
  $('#supply').innerHTML = [['single-phase', 'Single-phase'], ['three-phase', 'Three-phase'], ['not sure', 'Not sure']].map(function (t) { return '<label><input type="radio" name="supply" value="' + t[0] + '"' + (site.supply === t[0] ? ' checked' : '') + '><span>' + t[1] + '</span></label>'; }).join('');
  $('#sCity').value = site.city || ''; $('#sPark').value = site.parking || '';
  $('#siteForm').addEventListener('change', function (e) { var o = {}; o[e.target.name] = e.target.value; APQuote.setSite(o); });
  $('#sCity').addEventListener('input', function (e) { APQuote.setSite({ city: e.target.value }); });
  $('#siteForm').addEventListener('submit', function (e) { e.preventDefault(); });

  /* request */
  $('#reqForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = {}, bad = null;
    ['first', 'last', 'email', 'phone', 'scope', 'message'].forEach(function (k) { f[k] = $('#' + k).value.trim(); });
    var msgs = { first: 'Please add your first name.', last: 'Please add your last name.', email: 'Please add an email we can reply to.', phone: 'Please add a phone number.', scope: 'Please choose what the project is.' };
    Object.keys(msgs).forEach(function (k) {
      var m = !f[k] ? msgs[k] : (k === 'email' && !/^\S+@\S+\.\S+$/.test(f[k])) ? 'That email does not look complete.' : (k === 'phone' && f[k].replace(/\D/g, '').length < 10) ? 'Please use a 10-digit number.' : '';
      $('#e-' + k).textContent = m; $('#' + k).setAttribute('aria-invalid', m ? 'true' : 'false');
      if (m && !bad) bad = k;
    });
    if (bad) { $('#' + bad).focus(); return; }
    $('#ok').classList.add('on');
    location.href = APRequest.mailto(f);
  });
})();
