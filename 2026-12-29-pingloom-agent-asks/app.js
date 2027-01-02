"use strict";
(() => {
  const $ = (id) => document.getElementById(id);
  const body = document.body;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const SECONDS = 45;

  const NOBODY = { status: "expired", option_id: null, label: null, decided_by: null, via: null };
  const decided = (id, label) => ({ status: "decided", option_id: id, label, decided_by: { name: "You" }, via: "web" });

  const OUTCOME = {
    deploy: {
      verdict: "You said<br>deploy.", loomi: "thumbsup", bar: "You said deploy. Ask again?", read: decided("deploy", "Deploy"),
      then: ["The answer is \"deploy\", so I go ahead.", "Running the production deploy for v2.4.", "Done. Production is on v2.4."],
    },
    wait: {
      verdict: "You said<br>wait.", loomi: "shh", bar: "You said wait. Ask again?", read: decided("wait", "Wait"),
      then: ["The answer is \"wait\", so I stop here.", "I did not run the deploy.", "Production stays on v2.3."],
    },
    expired: {
      verdict: "Nobody<br>answered.", loomi: "sleep", bar: "It expired. Ask again?", read: NOBODY,
      then: ["No answer in time. That is not a yes.", "I did not run the deploy.", "Production stays on v2.3."],
    },
  };

  /* Copy further down the page that depends on the answer. */
  const SAY = {
    sentence: {
      pending: "An agent is still waiting for you at the top of this page. Yours can do the same.",
      deploy: "The deploy ran because you said so. Get your own agent to ask.",
      wait: "The deploy stopped because you said so. Get your own agent to ask.",
      expired: "The deploy stopped because nobody said yes. Get your own agent to ask.",
    },
    options: {
      pending: "Your agent gets back the id of the one you tap.",
      deploy: "You tapped Deploy, so your agent got the id \"deploy\".",
      wait: "You tapped Wait, so your agent got the id \"wait\".",
      expired: "You tapped neither, so your agent got no id.",
    },
    expires: {
      pending: "After that the status is \"expired\", and the agent should not go ahead.",
      deploy: "You answered in time. Without you, the status would be \"expired\".",
      wait: "You answered in time. Without you, the status would be \"expired\".",
      expired: "This is the line that stopped your deploy.",
    },
    others: {
      pending: "Your agent can stop before anything you would rather decide yourself. Answer these too.",
      deploy: "You let the deploy through. Now try the ones that cannot be rolled back.",
      wait: "You held the deploy. Would you hold these too?",
      expired: "You let the last one expire. These wait as long as you like.",
    },
    never: {
      pending: "Whatever you answer, PingLoom will not deploy anything.",
      deploy: "You said deploy, and the agent did the deploying.",
      wait: "You said wait, and the agent did the waiting.",
      expired: "Nobody answered, and the agent left production alone.",
    },
    foot: {
      pending: "The agent is still waiting for your answer.",
      deploy: "You said deploy. Nothing was really deployed.",
      wait: "You said wait. Good call, probably.",
      expired: "You let it expire. Production is fine.",
    },
  };

  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const json = (o) => esc(JSON.stringify(o, null, 2).replace(/\{\n\s+("name": "[^"]*")\n\s+\}/, "{ $1 }"))
    .replace(/^(\s*)("[^"]+")(: )(\{ )?("name")?(: )?("[^"]*"|null)?/gm, (m, sp, k, c, br, nk, nc, v) =>
      `${sp}<span class="k">${k}</span>${c}${br || ""}${nk ? `<span class="k">${nk}</span>` : ""}${nc || ""}${v ? `<span class="${v === "null" ? "n" : "v"}">${v}</span>` : ""}`);

  /* ---------- the question ---------- */
  let answer = "pending", left = SECONDS;
  const clockText = () => `0:${String(left).padStart(2, "0")}`;
  const showClock = () => {
    $("digits").textContent = clockText();
    if (answer === "pending") $("barStatus").textContent = `Waiting for you, ${clockText()}`;
  };

  function speak() {
    document.querySelectorAll("[data-say]").forEach((n) => { n.textContent = SAY[n.dataset.say][answer]; });
    $("barStatus").textContent = answer === "pending" ? `Waiting for you, ${clockText()}` : OUTCOME[answer].bar;
  }

  /* Changing the answer changes heights above the reader; hold the section they are reading in place. */
  function keepPlace(change) {
    const seen = [...document.querySelectorAll("main > section")].find((s) => s.getBoundingClientRect().bottom > 80);
    const hold = seen && seen.id !== "ask" ? seen : null;
    const before = hold ? hold.getBoundingClientRect().top : 0;
    change();
    if (hold) scrollBy({ top: hold.getBoundingClientRect().top - before, behavior: "instant" });
  }

  function settle(id, focus) {
    if (answer !== "pending") return;
    const o = OUTCOME[id], term = $("term"), from = term.getBoundingClientRect().top;
    keepPlace(() => {
      answer = id;
      body.dataset.answer = id;
      $("verdict").innerHTML = o.verdict;
      $("resultLoomi").src = `assets/${o.loomi}.webp`;
      $("resultLoomi").parentNode.classList.toggle("is-sleep", o.loomi === "sleep");
      $("readback").innerHTML = json(o.read);
      $("then").innerHTML = o.then.map((t) => `<li><b>Agent</b>${esc(t)}</li>`).join("");
      $("pendingUi").hidden = $("termWait").hidden = true;
      $("resultUi").hidden = $("termDone").hidden = false;
      speak();
    });
    const shift = from - term.getBoundingClientRect().top;
    if (!calm.matches && term.animate && shift > 0 && from < innerHeight) {
      term.animate([{ transform: `translateY(${shift}px)` }, { transform: "none" }], { duration: 460, easing: "cubic-bezier(.22,1,.36,1)" });
    }
    if (focus) $("verdict").focus({ preventScroll: true });
    $("live").textContent = id === "expired" ? "The question expired. The agent does not deploy." : `You said ${id}. ${o.then[2]}`;
  }

  function ask() {
    keepPlace(() => {
      answer = "pending"; left = SECONDS;
      body.dataset.answer = "pending";
      $("pendingUi").hidden = $("termWait").hidden = false;
      $("resultUi").hidden = $("termDone").hidden = true;
      showClock(); speak();
    });
    $("live").textContent = "";
    scrollTo({ top: 0 });
    $("question").focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-pick]").forEach((b) => b.addEventListener("click", () => settle(b.dataset.pick, true)));
  $("letRun").addEventListener("click", () => { left = 0; showClock(); settle("expired", true); });
  $("again").addEventListener("click", ask);
  $("footAgain").addEventListener("click", ask);
  $("barStatus").addEventListener("click", (e) => { e.preventDefault(); if (answer === "pending") scrollTo({ top: 0 }); else ask(); });

  setInterval(() => {
    if (answer !== "pending" || document.hidden) return;
    left -= 1;
    showClock();
    if (left <= 0) settle("expired", $("pendingUi").contains(document.activeElement));
  }, 1000);

  const bar = $("bar"), stick = () => bar.classList.toggle("stuck", scrollY > 24);
  addEventListener("scroll", stick, { passive: true });

  /* ---------- copy ---------- */
  function oldCopy(text) {
    const t = document.createElement("textarea");
    t.value = text; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;top:0;left:0;opacity:0";
    body.append(t); t.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { ok = false; }
    t.remove();
    return ok;
  }
  $("copy").addEventListener("click", async () => {
    const text = $("prompt").textContent;
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch { ok = oldCopy(text); }
    if (!ok) {
      const r = document.createRange(); r.selectNodeContents($("prompt"));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    }
    $("copy").focus({ preventScroll: true });
    $("copyMsg").textContent = ok ? "Copied. Paste it into your agent." : "Selected. Copy it with your keyboard or menu.";
  });

  /* ---------- other questions ---------- */
  const I = ["var(--indigo)", "#fff"], M = ["var(--marigold)", "var(--ink)"], R = ["var(--red)", "#fff"], G = ["var(--green)", "#fff"];
  const QUESTIONS = [
    { tab: "Refund", q: "Refund order #8812?", options: [
      ["refund_full", "Refund all", G, "The agent refunds the whole order through your payment provider."],
      ["refund_partial", "Refund 50%", M, "The agent refunds half of the order, and nothing more."],
      ["reject", "Reject", R, "The agent leaves the money where it is and closes the request."]] },
    { tab: "Backups", q: "Delete the old backups?", options: [
      ["delete", "Delete", R, "The agent deletes them. This is the one you wanted to be asked about."],
      ["keep", "Keep", G, "The agent deletes nothing. You pay for a little more storage and sleep well."]] },
    { tab: "Newsletter", q: "Send the newsletter?", options: [
      ["send_now", "Send now", I, "The agent sends it to your list. There is no unsend, so it asked."],
      ["tomorrow", "Tomorrow", M, "The agent schedules it for the morning and tells you when it is set."],
      ["cancel", "Cancel", R, "The agent keeps the draft and sends nothing."]] },
  ];
  let at = 0;
  const picked = QUESTIONS.map(() => null);
  const paint = (el, [c, oc]) => { el.style.setProperty("--c", c); el.style.setProperty("--oc", oc); };

  QUESTIONS.forEach((x, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.id = `tab-${i}`; b.textContent = x.tab;
    b.setAttribute("role", "tab"); b.setAttribute("aria-controls", "other-panel");
    b.addEventListener("click", () => show(i));
    b.addEventListener("keydown", (e) => {
      const n = QUESTIONS.length;
      const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i + n - 1) % n, Home: 0, End: n - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault(); show(to); $(`tab-${to}`).focus();
    });
    $("tabs").append(b);
  });

  function show(i) {
    at = i;
    const x = QUESTIONS[i];
    [...$("tabs").children].forEach((b, k) => { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
    $("other-panel").setAttribute("aria-labelledby", `tab-${i}`);
    $("other-q").textContent = x.q;
    $("cols").replaceChildren(...x.options.map(([, label, colour], k) => {
      const b = document.createElement("button"), s = document.createElement("span");
      b.type = "button"; s.textContent = label; b.append(s); paint(b, colour);
      b.addEventListener("click", () => choose(k, b));
      return b;
    }));
    if (picked[i] === null) closeFlood(); else fill(picked[i]);
  }
  function fill(k) {
    const [id, label, colour, text] = QUESTIONS[at].options[k];
    paint($("flood"), colour);
    $("floodLabel").textContent = label;
    $("floodText").textContent = text;
    $("floodJson").innerHTML = json(decided(id, label));
    $("flood").hidden = false; $("cols").inert = true;
  }
  function closeFlood() { $("flood").hidden = true; $("cols").inert = false; }
  function choose(k, el) {
    const a = el.getBoundingClientRect(), b = $("board").getBoundingClientRect();
    picked[at] = k; fill(k);
    const cut = `inset(${a.top - b.top}px ${b.right - a.right}px ${Math.max(0, b.bottom - a.bottom)}px ${a.left - b.left}px)`;
    if (!calm.matches && $("flood").animate) $("flood").animate([{ clipPath: cut }, { clipPath: "inset(0px)" }], { duration: 380, easing: "cubic-bezier(.22,1,.36,1)" });
    $("floodLabel").focus({ preventScroll: true });
  }
  $("nextQ").addEventListener("click", () => { show((at + 1) % QUESTIONS.length); $("other-q").focus({ preventScroll: true }); });
  $("changeQ").addEventListener("click", () => { picked[at] = null; closeFlood(); $("cols").firstElementChild.focus({ preventScroll: true }); });

  show(0); showClock(); speak(); stick();
})();
