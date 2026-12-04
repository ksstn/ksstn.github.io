/* Works page: paginated project list. */
(() => {
  const { $, attrs, delay, pad, initReveal, preview, fitPreviews, pagerHtml } = window.KS;
  const { projects } = window.SITE;

  const PAGE_SIZE = 4;
  const pages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
  const list = $("[data-projects]");
  const count = $("[data-count]");
  const pager = $("[data-pagination]");
  let page = 1;

  const projectHtml = (p, i) => `
    <article class="project reveal" ${delay(i)}>
      <a class="project-thumb" href="${p.live}"${attrs(p.live)} tabindex="-1" aria-hidden="true">
        ${preview(p.live, p.title)}
      </a>
      <div class="project-body">
        <div class="project-index"><span>${pad(p.number)}</span></div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-actions">
          <a class="btn-solid" href="${p.live}"${attrs(p.live)}>View</a>
          <a class="btn-dark" href="${p.repo}"${attrs(p.repo)}>GitHub Repository</a>
        </div>
      </div>
    </article>`;

  const show = () => {
    const start = (page - 1) * PAGE_SIZE;
    const slice = projects.slice(start, start + PAGE_SIZE).map((p, i) => ({ ...p, number: start + i + 1 }));
    list.innerHTML = slice.map(projectHtml).join("");
    count.textContent = `${pad(start + 1)} — ${pad(start + slice.length)}`;
    pager.innerHTML = pagerHtml(page, pages);
    fitPreviews(list);
    initReveal(list);
  };

  pager.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled) return;
    const next = Number(btn.dataset.page);
    if (next === page) return;
    page = next;
    list.classList.add("is-changing");
    setTimeout(() => {
      show();
      list.classList.remove("is-changing");
      $("#collection").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  });

  show();
})();