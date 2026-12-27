/* Home page only: about contacts, tools, services, featured works, contacts. */ 
(() => {
  const { $, $$, render, attrs, delay, pad, initReveal, preview, fitPreviews } = window.KS;
  const { tools, services, projects, artworks, contact } = window.SITE;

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

  /* Services: numbered list; hover, focus or tap makes a row grow and turn red */
  /* One line icon per service, matched by the "icon" name in data.js */
  const svcShapes = {
    "bi-vector-pen": `<path d="M25 6c-9 10-17 20-17 31 0 9 8 15 17 15s17-6 17-15C42 26 34 16 25 6Z" transform="translate(4 2) scale(.84)"/>
      <ellipse cx="25" cy="101" rx="14" ry="53"/>
      <path d="M52 22c30-14 66 6 66 40s-34 55-66 40"/>
      <rect x="75" y="65" width="80" height="85" rx="18"/>`,
    "bi-code-slash": `<rect x="8" y="20" width="144" height="120" rx="18"/>
      <path d="M8 52h144M28 36h2M48 36h2M54 74 34 96l20 22M106 74l20 22-20 22M90 70l-20 52"/>`,
    "bi-phone": `<rect x="40" y="6" width="80" height="148" rx="18"/>
      <path d="M68 26h24M72 134h16"/>`,
    "bi-bar-chart-line": `<path d="M10 10v140h140M42 124V98M78 124V76M114 124V90M38 66l36-30 36 18 36-38M122 16h24v24"/>`,
    "bi-headset": `<path d="M24 92V74a56 56 0 0 1 112 0v18"/>
      <rect x="14" y="82" width="30" height="48" rx="12"/>
      <rect x="116" y="82" width="30" height="48" rx="12"/>
      <path d="M131 130c0 14-14 20-40 20"/>
      <rect x="66" y="141" width="26" height="14" rx="7"/>`,
  };
  const svcIcon = (name) => `<svg class="svc-icon" viewBox="0 0 160 160" fill="none" stroke="currentColor" stroke-width="9"
      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svcShapes[name] || ""}</svg>`;
  render("[data-services]", services.map((s, i) => `
    <li class="svc-item reveal" ${delay(i)}>
      <div class="svc" tabindex="0">
        <span class="svc-num">${pad(i + 1)}</span>
        ${svcIcon(s.icon)}
        <div>
          <h3 class="svc-title">${s.title}</h3>
          <p class="svc-text">${s.text}</p>
        </div>
      </div>
    </li>`).join(""));

  /* Side strips: two identical halves so the loop has no seam */
  const stripWords = ["UI/UX Designer", "Graphics Designer", "Web Development", "Logo Designer"];
  const stripSet = stripWords.map((w) => `<span>${w}</span><b>&#10022;</b>`).join("");
  const stripHalf = `<div class="vstrip-group">${stripSet.repeat(3)}</div>`;
  render("[data-vstrip]", stripHalf + stripHalf);

  const activateCard = (card) => {
    const was = card && card.classList.contains("is-active");
    $$(".svc.is-active").forEach((c) => c.classList.remove("is-active"));
    if (card && !was) card.classList.add("is-active");
  };
  document.addEventListener("click", (e) => activateCard(e.target.closest(".svc")));
  document.addEventListener("keydown", (e) => {
    const card = e.target.closest && e.target.closest(".svc");
    if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); activateCard(card); }
  });

  /* Projects: two card stacks that switch with the arrows or a swipe */
  const SHOWN = 3; /* cards in each stack */
  const card = (href, art, tag, title, i) => `
    <a class="pj-card" href="${href}"${attrs(href)}>
      <div class="pj-art">${art}</div>
      <div class="pj-bar">
        <span class="pj-num">${pad(i + 1)}</span>
        <span class="pj-info"><span class="pj-tag">${tag}</span><span class="pj-name">${title}</span></span>
        <span class="pj-view">View &#8599;</span>
      </div>
    </a>`;
  const decks = {
    works: projects.slice(0, SHOWN).map((p, i) => card(p.live, preview(p.live, p.title), p.tag, p.title, i)),
    arts: artworks.slice(0, SHOWN).map((a, i) =>
      card("arts.html", `<img src="${a.src}" alt="${a.title}" loading="lazy">`, a.category, a.title, i)),
  };

  $$("[data-deck]").forEach((deck) => {
    const stack = $(".pj-stack", deck);
    stack.innerHTML = decks[deck.dataset.deck].join("");
    const cards = $$(".pj-card", stack);
    const total = cards.length;
    let current = 0;
    let busy = false;

    const place = () => {
      cards.forEach((c, i) => {
        const pos = (i - current + total) % total;
        c.dataset.pos = pos;
        c.tabIndex = pos ? -1 : 0;
        c.setAttribute("aria-hidden", pos ? "true" : "false");
      });
      $(".pj-count", deck).innerHTML = `<b>${pad(current + 1)}</b> / ${pad(total)}`;
    };

    const go = (step) => {
      if (busy || total < 2) return;
      const next = (current + step + total) % total;
      if (step < 0) { current = next; place(); return; }
      busy = true;
      const leaving = cards[current];
      leaving.classList.add("is-leaving");
      setTimeout(() => { current = next; place(); leaving.classList.remove("is-leaving"); busy = false; }, 280);
    };

    $$("[data-step]", deck).forEach((btn) => btn.addEventListener("click", () => go(Number(btn.dataset.step))));

    let startX = null;
    let swiped = false;
    stack.addEventListener("pointerdown", (e) => { startX = e.clientX; swiped = false; });
    stack.addEventListener("pointerup", (e) => {
      if (startX === null) return;
      const moved = e.clientX - startX;
      startX = null;
      if (Math.abs(moved) > 40) { swiped = true; go(moved < 0 ? 1 : -1); }
    });
    stack.addEventListener("click", (e) => { if (swiped) { e.preventDefault(); swiped = false; } });
    stack.addEventListener("dragstart", (e) => e.preventDefault());

    place();
  });

  render("[data-contact]", contactItems);

  fitPreviews();
  initReveal();
})();