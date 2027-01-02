(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* Hero: break, buzz, claim, replay */
  var hero = $("#hero"), breakBtn = $("#break"), label = $("#breakLabel"), status = $("#heroStatus");
  var units = $$(".unit"), timers = [];
  units.forEach(function (u) {
    var who = u.dataset.who;
    $(".ui", u).innerHTML =
      '<p class="clock" aria-hidden="true">02:<span class="mm">13</span></p>' +
      '<div class="push"><svg aria-hidden="true"><use href="#logo"/></svg><p><span>ops</span>New high-priority event</p></div>' +
      '<button type="button" class="got" disabled aria-label="I\'ve got this, on ' + who + '\'s phone">I\'ve got this</button>' +
      '<div class="taken" aria-hidden="true"><span class="face"></span><b></b><span class="job">Nightly backup failed</span></div>';
    $(".got", u).addEventListener("click", function () { claim(who); });
  });
  function setState(s) { hero.dataset.state = s; }
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function mins(m) { $$(".mm", hero).forEach(function (e) { e.textContent = m; }); }

  breakBtn.addEventListener("click", function () {
    var s = hero.dataset.state;
    if (s === "idle") return ring();
    if (s === "taken") reset();
  });
  function ring() {
    timers.forEach(clearTimeout); timers = [];
    setState("ringing");
    label.textContent = "Now tap a phone";
    breakBtn.disabled = true;
    mins("14");
    status.textContent = "The backup failed. Priya, Sam and Dev all got an alert. Choose who takes it.";
    units.forEach(function (u) { $(".got", u).disabled = false; });
    later(function () { $(".got", units[0]).focus({ preventScroll: true }); }, 60);
  }
  function claim(who) {
    if (hero.dataset.state !== "ringing") return;
    units.forEach(function (u) {
      var mine = u.dataset.who === who;
      u.classList.toggle("mine", mine);
      $(".got", u).disabled = true;
      $(".face", u).textContent = mine ? "" : who.charAt(0);
      $(".taken b", u).textContent = mine ? "It's yours" : who + "'s got it";
    });
    $$(".js-name").forEach(function (e) { e.textContent = who; });
    $$(".js-poss").forEach(function (e) { e.textContent = who + "'s"; });
    mins("15");
    setState("taken");
    label.textContent = "Break it again";
    breakBtn.disabled = false;
    breakBtn.focus({ preventScroll: true });
    status.textContent = who + " took it. The other two phones now show that " + who + " has it.";
  }
  function reset() {
    units.forEach(function (u) { u.classList.remove("mine"); });
    setState("idle");
    label.textContent = "Break the backup";
    mins("13");
    status.textContent = "";
    breakBtn.disabled = true;
    later(ring, 420);
  }

  /* Decision */
  var ask = $("#ask"), code = $("#askCode"), line = $("#agentLine"), note = $("#askNote"), again = $("#askAgain");
  var picks = $$("[data-pick]", ask);
  function k(t) { return '<span class="k">"' + t + '"</span>'; }
  function v(t) { return '<span class="v">"' + t + '"</span>'; }
  function renderAsk(a) {
    ask.dataset.answer = a;
    picks.forEach(function (b) { b.disabled = a !== "none"; b.classList.toggle("on", b.dataset.pick === a); });
    again.hidden = a === "none";
    if (a === "none") {
      code.innerHTML = k("decision") + ": {\n  " + k("status") + ": " + v("pending") + "\n}";
      line.textContent = "Still waiting. Nothing has been deployed.";
      note.textContent = "Tap one. The first answer wins.";
    } else {
      var L = a === "deploy" ? "Deploy" : "Wait";
      code.innerHTML = k("decision") + ": {\n  " + k("status") + ": " + v("decided") + ",\n  " + k("option_id") + ": <mark>\"" + a + "\"</mark>,\n  " +
        k("decided_by") + ": {\n    " + k("name") + ": " + v("Priya") + "\n  }\n}";
      line.textContent = a === "deploy" ? "The answer is deploy. Your agent ships v2.4." : "The answer is wait. Your agent stops here.";
      note.textContent = "Priya chose " + L + ".";
    }
  }
  picks.forEach(function (b) { b.addEventListener("click", function () { renderAsk(b.dataset.pick); again.focus({ preventScroll: true }); }); });
  again.addEventListener("click", function () { renderAsk("none"); picks[0].focus({ preventScroll: true }); });
  renderAsk("none");

  /* Heartbeat week */
  var days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], skipped = {}, beat = $("#beat");
  beat.innerHTML = days.map(function (d, i) {
    return '<div class="night"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path class="flat" d="M0 70H100"/><path class="pulse" d="M0 70H30L38 58L46 70L54 8L63 96L70 70H100"/></svg>' +
      '<button type="button" aria-pressed="false" data-i="' + i + '" aria-label="Skip the check-in on ' + d + '"><span class="d">' + d + '</span><span class="s">02:14</span></button><p class="out"></p></div>';
  }).join("");
  var nights = $$(".night", beat), beatNote = $("#beatNote"), beatReset = $("#beatReset");
  function renderBeat() {
    var n = 0, alerts = 0, backs = 0;
    nights.forEach(function (el, i) {
      var miss = !!skipped[i], prev = !!skipped[i - 1], out = $(".out", el);
      if (miss) n++;
      el.classList.toggle("miss", miss);
      el.classList.toggle("back", !miss && prev);
      $("button", el).setAttribute("aria-pressed", String(miss));
      $(".s", el).textContent = miss ? "silent" : "02:14";
      if (miss && !prev) { alerts++; out.innerHTML = "<b>" + days[i] + "</b> Nightly backup hasn't checked in"; }
      else if (miss) out.innerHTML = "<b>" + days[i] + "</b> Still quiet. No repeat alert";
      else if (prev) { backs++; out.innerHTML = "<b>" + days[i] + "</b> Nightly backup is back"; }
      else out.innerHTML = "";
    });
    beatReset.hidden = n === 0;
    beatNote.textContent = n === 0 ? "Seven nights, seven check-ins, no alerts. Tap a night to skip it."
      : n + (n === 1 ? " night" : " nights") + " skipped. " + (alerts === 1 ? "One alert" : alerts + " alerts") + " for the silence" + (backs ? ", and " + (backs === 1 ? "one" : backs) + " when the job is back." : ". Nobody has heard from it since.");
  }
  nights.forEach(function (el, i) { $("button", el).addEventListener("click", function () { skipped[i] = !skipped[i]; renderBeat(); }); });
  beatReset.addEventListener("click", function () { skipped = {}; renderBeat(); $("button", nights[0]).focus({ preventScroll: true }); });

  /* Setup */
  var CLI = 'npx pingloom send "Nightly backup failed" --channel ops --priority high';
  var cli = $("#cliText"), agent = $("#agentText"), copy = $("#copy"), setupNote = $("#setupNote"), how = "cli", copyT;
  function renderSetup() {
    cli.hidden = how !== "cli"; agent.hidden = how !== "agent";
    copy.textContent = how === "cli" ? "Copy the line" : "Copy the sentence";
    setupNote.textContent = how === "cli"
      ? "Put your API key in PINGLOOM_API_KEY on your server first. Plain HTTP, Python and Node work too."
      : "Works with Claude Code, Cursor, Codex or any agent that can read a URL. Your key stays on your server.";
  }
  $$("input[name=how]").forEach(function (r) { r.addEventListener("change", function () { how = r.value; renderSetup(); }); });
  function pick(el) { var s = getSelection(), r = document.createRange(); r.selectNodeContents(el); s.removeAllRanges(); s.addRange(r); }
  copy.addEventListener("click", function () {
    var done = function (t) { copy.textContent = t; clearTimeout(copyT); copyT = setTimeout(renderSetup, 1800); };
    var fail = function () { pick(how === "cli" ? cli : agent); done("Selected. Press copy"); };
    try { navigator.clipboard.writeText(how === "cli" ? CLI : agent.textContent).then(function () { done("Copied"); }, fail); } catch (e) { fail(); }
  });
  renderSetup();

  /* Sources: names and events from the webhook docs */
  var S = [["Stripe", "Dispute opened", "High"], ["GitHub", "Deployment failed or errored", "High"], ["Sentry", "Issue alert", "High"], ["Vercel", "Deployment failed", "High"],
    ["Uptime Kuma", "Monitor down", "High"], ["PayPal", "Payment denied", "High"], ["GitLab", "Pipeline failed", "High"], ["Grafana", "Alerts firing", "High"], ["Razorpay", "Payment failed", "High"],
    ["Linear", "SLA breached", "High"], ["WooCommerce", "Order failed", "High"], ["Cal.com", "Booking needs confirmation", "High"], ["Paddle", "Payment failed", "High"], ["Jira", "Highest or High issue created", "High"],
    ["OctoPrint", "Print failed", "High"], ["Typeform", "New form response", "Normal"], ["Cashfree", "Payment failed", "High"], ["Home Assistant", "A leak, a power cut or an open door", ""],
    ["Tally", "New form response", "Normal"], ["Lemon Squeezy", "Subscription payment failed", "High"], ["Alertmanager", "Alerts firing", "High"], ["Dodo Payments", "Dispute opened", "High"]];
  var wall = $("#wallnames"), out = $("#srcOut");
  wall.innerHTML = S.map(function (s, i) { return '<button type="button" data-i="' + i + '">' + s[0] + "</button>"; }).join(" ");
  function src(i) {
    $$("button", wall).forEach(function (b, j) { b.setAttribute("aria-pressed", String(i === j)); });
    out.innerHTML = "<b>" + S[i][1] + "</b> <span>from " + S[i][0] + (S[i][2] ? ". " + S[i][2] + " priority." : ".") + "</span>";
  }
  wall.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) src(+b.dataset.i); });
  src(14);
})();
