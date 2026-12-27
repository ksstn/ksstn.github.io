/* Arts page: category filter, paginated masonry gallery, lightbox. */ 
(() => {
  const { $, pad, delay, initReveal, pagerHtml } = window.KS;
  const { artworks, artCategories } = window.SITE;

  const PAGE_SIZE = 12;
  const grid = $("[data-arts]");
  const filters = $("[data-filters]");
  const count = $("[data-count]");
  const pager = $("[data-pagination]");
  const lightbox = $("#lightbox");

  let category = "All";
  let page = 1;

  const filtered = () => artworks.filter((a) => category === "All" || a.category === category);
  const pageCount = () => Math.max(1, Math.ceil(filtered().length / PAGE_SIZE));

  const filtersHtml = () => artCategories.map((c) =>
    `<button type="button" class="filter-btn${c === category ? " is-active" : ""}" data-category="${c}"
      aria-pressed="${c === category}">${c}</button>`).join("");

  const artHtml = (a, i) => `
    <button type="button" class="art reveal" ${delay((i % 3) + Math.floor(i / 3) * 0.3)}
      data-src="${a.src}" data-title="${a.title}" aria-label="View ${a.title}">
      <img src="${a.src}" alt="${a.title}" decoding="async">
    </button>`;

  const show = () => {
    const items = filtered();
    const start = (page - 1) * PAGE_SIZE;
    const slice = items.slice(start, start + PAGE_SIZE);

    filters.innerHTML = filtersHtml();
    grid.innerHTML = slice.length
      ? slice.map(artHtml).join("")
      : '<p class="empty">No artworks in this category yet.</p>';
    count.textContent = slice.length ? `${pad(start + 1)} — ${pad(start + slice.length)}` : "00";
    pager.innerHTML = pagerHtml(page, pageCount());
    initReveal(grid);
  };

  // Fade the grid out, swap content, fade back in
  const change = (update, scroll) => {
    grid.classList.add("is-changing");
    setTimeout(() => {
      update();
      show();
      grid.classList.remove("is-changing");
      if (scroll) $("#collection").scrollIntoView({ behavior: "smooth", block: "start" });
    }, 250);
  };

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn || btn.dataset.category === category) return;
    change(() => { category = btn.dataset.category; page = 1; }, false);
  });

  pager.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-page]");
    if (!btn || btn.disabled || Number(btn.dataset.page) === page) return;
    change(() => { page = Number(btn.dataset.page); }, true);
  });

  /* Lightbox */
  grid.addEventListener("click", (e) => {
    const art = e.target.closest(".art");
    if (!art) return;
    $("img", lightbox).src = art.dataset.src;
    $("img", lightbox).alt = art.dataset.title;
    $(".lightbox-caption", lightbox).textContent = art.dataset.title;
    lightbox.showModal();
  });
  lightbox.addEventListener("click", () => lightbox.close());

  show();
})();
