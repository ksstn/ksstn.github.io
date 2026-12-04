/* Home page only: tools, services, featured works, contact form. */
(() => {
  const { $, $$, render, attrs, delay, pad, initReveal, preview, fitPreviews } = window.KS;
  const { tools, services, projects, contact } = window.SITE;

  render("[data-tools]", tools.map((g) => `
    <div class="tool-group">
      <h3 class="panel-label">${g.group}</h3>
      <div class="tool-list">
        ${g.items.map((t) => `
          <div class="tool">
            <img src="${t.icon}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
            <span>${t.name}</span>
          </div>`).join("")}
      </div>
    </div>`).join(""));

  render("[data-services]", services.map((s, i) => `
    <div class="col-md-4 col-sm-6 reveal" ${delay(i)}>
      <article class="service">
        <span class="service-index">${pad(i + 1)}</span>
        <i class="bi ${s.icon}" aria-hidden="true"></i>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </article>
    </div>`).join(""));

  render("[data-works]", projects.slice(0, 3).map((p, i) => `
    <div class="col-md-4 reveal" ${delay(i)}>
      <a class="work" href="${p.live}"${attrs(p.live)}>
        <div class="work-thumb">${preview(p.live, p.title)}</div>
        <span class="work-tag">${p.tag}</span>
        <h3 class="work-title">${p.title}</h3>
      </a>
    </div>`).join(""));

  render("[data-contact]", contact.map((c) => `
    <li><i class="bi ${c.icon}" aria-hidden="true"></i>
      ${c.href ? `<a href="${c.href}">${c.text}</a>` : `<span>${c.text}</span>`}
    </li>`).join(""));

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

  fitPreviews();
  initReveal();
})();