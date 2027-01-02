/* v9 work order */
(function () {
  var D = AP_DATA, V = V9, $ = V.$, $$ = V.$$, esc = V.esc;
  function draw() {
    var it = APQuote.items();
    $('#qn').textContent = APQuote.count() + ' units';
    $('#items').innerHTML = it.length ? it.map(function (i) {
      var p = i.product;
      return '<div class="qrow"><img src="' + AP_IMG(p.thumb) + '" alt="" width="72" height="72"><div><a href="charger.html?id=' + p.id + '" style="text-decoration:none;font-weight:600">' + esc(p.name) + '</a><br><span class="mono" style="color:var(--dim);font-size:.76rem">' + esc(p.outputLabel) + ' · ' + esc(p.priceLabel) + (p.price ? ' ' + esc(p.priceNote) + ' each' : ' (' + esc(p.priceSub) + ')') + '</span>' +
        '<div class="ln"><span class="stp"><button data-d="' + i.key + '" aria-label="One fewer ' + esc(p.name) + '">−</button><span>' + i.qty + '</span><button data-i="' + i.key + '" aria-label="One more ' + esc(p.name) + '">+</button></span><b class="mono">' + (i.lineTotal != null ? APFmt.inr(i.lineTotal) : 'Custom quote') + '</b><button class="rm" data-r="' + i.key + '">Remove</button></div></div></div>';
    }).join('') : '<div class="empty"><p class="mono" style="color:var(--dim)">NO HARDWARE SELECTED.</p><p style="color:var(--dim)">Add a charger, or just send the site details and we will recommend one.</p><div class="chipl" style="justify-content:center">' + D.products.map(function (p) { return '<a class="btn btn-o btn-sm" href="charger.html?id=' + p.id + '">' + esc(p.name.replace('Alterect ', '')) + '</a>'; }).join('') + '</div></div>';
    $$('[data-i]').forEach(function (b) { b.addEventListener('click', function () { var x = APQuote.items().find(function (i) { return i.key === b.dataset.i; }); APQuote.setQty(x.key, x.qty + 1); }); });
    $$('[data-d]').forEach(function (b) { b.addEventListener('click', function () { var x = APQuote.items().find(function (i) { return i.key === b.dataset.d; }); if (x.qty <= 1) APQuote.remove(x.key); else APQuote.setQty(x.key, x.qty - 1); }); });
    $$('[data-r]').forEach(function (b) { b.addEventListener('click', function () { APQuote.remove(b.dataset.r); }); });
    var t = APQuote.totals();
    $('#tot').innerHTML = '<div class="tr"><span>Hardware subtotal</span><span>' + APFmt.inr(t.subtotal) + '</span></div><div class="tr"><span>GST ' + D.settings.gstPct + '%</span><span>' + APFmt.inr(t.gst) + '</span></div>' +
      (t.hasCustom ? '<div class="tr"><span>Ultra DC Hub</span><span style="color:var(--amber)">Custom quote</span></div>' : '') +
      '<div class="tr t"><span>Total</span><span>' + (t.hasCustom && !t.subtotal ? 'On survey' : APFmt.inr(t.total) + (t.hasCustom ? ' + DC' : '')) + '</span></div><p class="assume" style="margin-top:8px">' + esc(t.note) + '</p>';
  }
  draw(); APQuote.onChange(draw);

  var s = APQuote.site();
  $('#types').innerHTML = [['home', 'Home'], ['apartment', 'Apartment'], ['office', 'Office'], ['retail', 'Retail'], ['highway', 'Highway'], ['depot', 'Depot']].map(function (t) { return '<label><input type="radio" name="type" value="' + t[0] + '"' + (s.type === t[0] ? ' checked' : '') + '><span>' + t[1] + '</span></label>'; }).join('');
  $('#supply').innerHTML = [['single-phase', 'Single-phase'], ['three-phase', 'Three-phase'], ['not sure', 'Not sure']].map(function (t) { return '<label><input type="radio" name="supply" value="' + t[0] + '"' + (s.supply === t[0] ? ' checked' : '') + '><span>' + t[1] + '</span></label>'; }).join('');
  $('#sCity').value = s.city || ''; $('#sPark').value = s.parking || '';
  $('#siteForm').addEventListener('change', function (e) { if (!e.target.name) return; var o = {}; o[e.target.name] = e.target.value; APQuote.setSite(o); });
  $('#sCity').addEventListener('input', function (e) { APQuote.setSite({ city: e.target.value }); });
  $('#siteForm').addEventListener('submit', function (e) { e.preventDefault(); });

  $('#reqForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = {}, bad = null;
    ['first', 'last', 'email', 'phone', 'scope', 'message'].forEach(function (k) { f[k] = $('#' + k).value.trim(); });
    var msgs = { first: 'Please add your first name.', last: 'Please add your last name.', email: 'Please add an email we can reply to.', phone: 'Please add a phone number.', scope: 'Please choose the project scope.' };
    Object.keys(msgs).forEach(function (k) {
      var m = !f[k] ? msgs[k] : (k === 'email' && !/^\S+@\S+\.\S+$/.test(f[k])) ? 'That email looks incomplete.' : (k === 'phone' && f[k].replace(/\D/g, '').length < 10) ? 'Please use a 10-digit number.' : '';
      $('#e-' + k).textContent = m; $('#' + k).setAttribute('aria-invalid', m ? 'true' : 'false'); if (m && !bad) bad = k;
    });
    if (bad) { $('#' + bad).focus(); return; }
    $('#ok').classList.add('on');
    location.href = APRequest.mailto(f);
  });
})();
