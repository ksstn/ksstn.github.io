/* Home page only: about contacts, tools, services, featured works, contact form. */
(() => {
  const { $, $$, render, attrs, delay, pad, initReveal, preview, fitPreviews } = window.KS;
  const { tools, services, projects, contact } = window.SITE;

  const contactItems = contact.map((c) => `
    <li><i class="bi ${c.icon}" aria-hidden="true"></i>
      ${c.href ? `<a href="${c.href}">${c.text}</a>` : `<span>${c.text}</span>`}
    </li>`).join("");

  /* About card contact list */
  render("[data-about-contact]", contactItems);

  /* Tools: full-colour icons; hover, focus or tap highlights one and shows its name */
  render("[data-tools]", tools.map((g) => `
    <div class="stack-group">
      <h3 class="stack-label">${g.group}</h3>
      <div class="stack-list">
        ${g.items.map((t) => `
          <button type="button" class="stack-item" aria-label="${t.name}">
            <img class="stack-icon" src="${t.icon}" data-fallback="${t.fallback || ""}" alt="" width="30" height="30" loading="lazy">
            <span class="stack-name">${t.name}</span>
          </button>`).join("")}
      </div>
    </div>`).join(""));

  /* Icon fallback: try the backup image, then show a letter badge, so no tool is ever blank */
  $("[data-tools]").addEventListener("error", (e) => {
    const img = e.target;
    if (!(img instanceof HTMLImageElement) || !img.classList.contains("stack-icon")) return;
    const backup = img.dataset.fallback;
    if (backup && !img.dataset.tried) { img.dataset.tried = "1"; img.src = backup; return; }
    const badge = document.createElement("span");
    badge.className = "stack-badge";
    badge.setAttribute("aria-hidden", "true");
    badge.textContent = (img.closest(".stack-item").getAttribute("aria-label") || "?").trim().charAt(0).toUpperCase();
    img.replaceWith(badge);
  }, true);

  /* Tap support for touch screens: one active icon at a time, tap elsewhere to close */
  const clearActive = () => $$(".stack-item.is-active").forEach((i) => i.classList.remove("is-active"));
  document.addEventListener("click", (e) => {
    const item = e.target.closest(".stack-item");
    const wasActive = item && item.classList.contains("is-active");
    clearActive();
    if (item && !wasActive) item.classList.add("is-active");
  });

  /* Services: hover or tap a card to turn it bright red with a running top line */
  render("[data-services]", services.map((s, i) => `
    <article class="svc reveal" ${delay(i)} tabindex="0">
      <div class="svc-top">
        <i class="bi ${s.icon}" aria-hidden="true"></i>
        <span class="svc-num">${pad(i + 1)}</span>
      </div>
      <h3 class="svc-title">${s.title}</h3>
      <p class="svc-text">${s.text}</p>
    </article>`).join(""));

  const activateCard = (card) => {
    const was = card && card.classList.contains("is-active");
    $$(".svc.is-active").forEach((c) => c.classList.remove("is-active"));
    if (card && !was) card.classList.add("is-active");
  };
  document.addEventListener("click", (e) => activateCard(e.target.closest(".svc")));
  /* Mouse hover is also applied by script, as a backup to the CSS :hover rule */
  document.addEventListener("pointerover", (e) => {
    if (e.pointerType === "touch") return;
    const card = e.target.closest(".svc");
    $$(".svc.is-hover").forEach((c) => { if (c !== card) c.classList.remove("is-hover"); });
    if (card) card.classList.add("is-hover");
  });
  document.addEventListener("pointerleave", () => $$(".svc.is-hover").forEach((c) => c.classList.remove("is-hover")), true);
  document.addEventListener("keydown", (e) => {
    const card = e.target.closest && e.target.closest(".svc");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); activateCard(card); }
  });

  render("[data-works]", projects.slice(0, 3).map((p, i) => `
    <div class="col-md-4 reveal" ${delay(i)}>
      <a class="work" href="${p.live}"${attrs(p.live)}>
        <div class="work-thumb">${preview(p.live, p.title)}</div>
        <span class="work-tag">${p.tag}</span>
        <h3 class="work-title">${p.title}</h3>
      </a>
    </div>`).join(""));

  render("[data-contact]", contactItems);

  /* Contact form: validate, then open the visitor's email app */
  const form = $("#contactForm");
  const status = $("#formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    $$("input, textarea", form).forEach((f) => {
      const ok = f.checkValidity() && f.value.trim() !== "";
      f.classList.toggle("is-invalid", !ok);
      valid = valid && ok;
    });
    if (!valid) { status.textContent = "Please fill in all fields with a valid email."; return; }

    const { name, email, message } = Object.fromEntries(new FormData(form));
    const to = contact.find((c) => c.href?.startsWith("mailto:")).text;
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app to send the message.";
    form.reset();
  });

  /* Typing role: types a word, holds, erases it, then moves to the next (loops) */
  (() => {
    const el = $("[data-typewriter]");
    if (!el) return;
    const out = $("[data-typed]", el);
    const words = (el.dataset.words || "").split("|").map((w) => w.trim()).filter(Boolean);
    if (!words.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const TYPE = 85, ERASE = 45, HOLD = 1700, GAP = 350;
    let w = 0, i = 0, erasing = false;
    out.textContent = "";

    const tick = () => {
      const word = words[w];
      let wait;
      if (!erasing) {
        el.classList.add("is-typing");
        out.textContent = word.slice(0, ++i);
        if (i === word.length) { erasing = true; el.classList.remove("is-typing"); wait = HOLD; }
        else wait = TYPE;
      } else {
        el.classList.add("is-typing");
        out.textContent = word.slice(0, --i);
        if (i === 0) { erasing = false; w = (w + 1) % words.length; el.classList.remove("is-typing"); wait = GAP; }
        else wait = ERASE;
      }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 600);
  })();

  fitPreviews();
  initReveal();
})();