/* v4 quote basket */
(function () {
  var D = window.AP_DATA, $ = V4.$, $$ = V4.$$, esc = V4.esc, I = V4.I;
  V4.header('quote');
  var a = V4.audObj();
  var H = { driver: ['A charger of your own', 'Home or office, we survey, file the paperwork and install.'], host: ['Put a charger at your site', 'Tell us about the site; a firm quote follows the survey.'], fleet: ['Plan your depot', 'Tell us about the depot and the fleet; a firm quote follows the survey.'], home: ['Get Home Pro installed', 'A survey, the paperwork and a licensed install, in one request.'] };
  if (a) { $('#q-h').textContent = H[a.id][0]; $('#q-p').textContent = H[a.id][1]; }

  function items() {
    var its = APQuote.items(), el = $('#items');
    if (!its.length) {
      el.innerHTML = '<div class="empty"><b style="font-family:var(--ff-d);font-size:22px">Your quote is empty.</b><p style="color:var(--ink2)">Pick a charger, or take the three-question quiz and we will pick one for you.</p><div class="acts" style="justify-content:center"><a class="btn btn-ink btn-sm" href="charger.html">Browse chargers</a><a class="btn btn-acc btn-sm" href="index.html#quiz">Take the quiz</a></div></div>';
    } else {
      el.innerHTML = its.map(function (i) {
        var p = i.product;
        return '<div class="qi"><img src="' + AP_IMG(p.thumb) + '" alt="" width="72" height="72"><div><h3>' + esc(p.name) + '</h3><p class="ln">' + esc(p.outputLabel) + ' · ' + (i.lineTotal != null ? APFmt.inr(p.price) + ' each ' + esc(p.priceNote) : esc(p.priceLabel) + ' (' + esc(p.priceSub) + ')') + '</p></div>' +
          '<div class="ctl"><div class="stepper"><button type="button" data-k="' + i.key + '" data-d="-1" aria-label="One fewer ' + esc(p.name) + '">−</button><output aria-live="polite">' + i.qty + '</output><button type="button" data-k="' + i.key + '" data-d="1" aria-label="One more ' + esc(p.name) + '">+</button></div>' +
          '<b style="font-family:var(--ff-d);font-size:20px">' + (i.lineTotal != null ? APFmt.inr(i.lineTotal) : 'Custom quote') + '</b><button type="button" class="rm" data-rm="' + i.key + '">Remove</button></div></div>';
      }).join('');
      $$('[data-d]', el).forEach(function (b) { b.addEventListener('click', function () { var it = APQuote.items().find(function (x) { return x.key === b.dataset.k; }); if (!it) return; if (it.qty + +b.dataset.d < 1) APQuote.remove(it.key); else APQuote.setQty(it.key, it.qty + +b.dataset.d); }); });
      $$('[data-rm]', el).forEach(function (b) { b.addEventListener('click', function () { APQuote.remove(b.dataset.rm); V4.toast('Removed.'); }); });
    }
    var t = APQuote.totals();
    $('#tot').innerHTML = '<span class="eyebrow" style="color:#C9CEDC">Indicative total</span>' +
      '<div style="margin-top:12px"><div class="r"><span>Hardware subtotal</span><b>' + APFmt.inr(t.subtotal) + '</b></div><div class="r"><span>GST ' + D.settings.gstPct + '%</span><b>' + APFmt.inr(t.gst) + '</b></div>' +
      (t.hasCustom ? '<div class="r"><span>Ultra DC Hub</span><b>Custom quote</b></div>' : '') + '<div class="r t"><span>Total</span><span>' + (t.hasCustom && !t.subtotal ? 'Custom quote' : APFmt.inr(t.total) + (t.hasCustom ? ' + custom' : '')) + '</span></div></div>' +
      '<p class="note">' + esc(t.note) + '</p>' +
      '<a class="btn btn-acc" href="#request" style="width:100%;margin-top:16px">Continue to your details' + I.arrow + '</a>' +
      '<p class="note">We reply ' + esc(D.brand.responseTime.toLowerCase()) + '. Questions: <a href="mailto:' + D.brand.email + '" style="color:#fff">' + D.brand.email + '</a></p>';
  }

  /* site */
  var TYPES = [['home', 'Home'], ['apartment', 'Apartment'], ['office', 'Office'], ['retail', 'Retail'], ['highway', 'Highway'], ['depot', 'Depot']];
  var site = APQuote.site();
  if (!site.type && a) { APQuote.setSite({ type: a.site }); site = APQuote.site(); }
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
  V4.footer(); V4.mbar({ reqHref: '#request' });
})();
