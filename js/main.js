/* Shared behaviour for every page: nav, marquee, footer, reveal-on-scroll.
   Requires js/data.js to be loaded first. Page scripts use window.KS. */
(() => {
  document.documentElement.classList.add("js");

  /* ---------- Helpers shared with page scripts ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const render = (sel, html) => $$(sel).forEach((el) => (el.innerHTML = html));
  const attrs = (href) => (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : "");
  const delay = (i) => `style="--delay:${i * 0.12}s"`;
  const pad = (n) => String(n).padStart(2, "0");

  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible");
      obs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  const initReveal = (root = document) =>
    $$(".reveal:not(.is-visible)", root).forEach((el) => revealObserver.observe(el));

  /* Live preview: a desktop-width iframe scaled down to fit its box */
  const PREVIEW_WIDTH = 1280;
  const preview = (url, title) => `
    <div class="preview">
      <iframe src="${url}" title="Preview of ${title}" loading="lazy" tabindex="-1"
        sandbox="allow-scripts allow-same-origin" referrerpolicy="no-referrer"></iframe>
    </div>`;

  const fitObserver = new ResizeObserver((entries) => entries.forEach(({ target }) => {
    const scale = target.clientWidth / PREVIEW_WIDTH;
    const frame = target.firstElementChild;
    frame.style.setProperty("--scale", scale);
    frame.style.height = `${target.clientHeight / scale}px`;
  }));
  const fitPreviews = (root = document) => $$(".preview", root).forEach((el) => fitObserver.observe(el));

  /* Pagination buttons: all pages when few, otherwise first/last/current with gaps */
  const pagerHtml = (page, pages) => {
    const nums = pages <= 6
      ? Array.from({ length: pages }, (_, i) => i + 1)
      : [...new Set([1, page - 1, page, page + 1, pages])].filter((n) => n >= 1 && n <= pages).sort((a, b) => a - b);
    const arrow = (to, icon, label, off) =>
      `<button type="button" class="page-btn" data-page="${to}" aria-label="${label}" ${off ? "disabled" : ""}><i class="bi ${icon}"></i></button>`;
    let last = 0;
    const middle = nums.map((n) => {
      const gap = n - last > 1 ? '<span class="page-gap" aria-hidden="true">…</span>' : "";
      last = n;
      return `${gap}<button type="button" class="page-btn${n === page ? " is-active" : ""}" data-page="${n}"
        aria-label="Page ${n}"${n === page ? ' aria-current="page"' : ""}>${n}</button>`;
    }).join("");
    return arrow(page - 1, "bi-chevron-left", "Previous page", page === 1) + middle +
           arrow(page + 1, "bi-chevron-right", "Next page", page === pages);
  };

  window.KS = { pagerHtml, $, $$, render, attrs, delay, pad, initReveal, preview, fitPreviews };

  /* ---------- Shared rendering ---------- */
  const { nav, skills, socials } = window.SITE;

  render("[data-nav]", nav.map((n) =>
    `<li class="nav-item"><a class="nav-link" href="${n.href}">${n.label}</a></li>`).join(""));
  render("[data-nav-footer]", nav.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join(""));

  const items = [...skills, ...skills].map((s) => `<span>${s}</span>`).join("");
  render("[data-marquee]", items + items); // doubled so the -50% loop is seamless

  render("[data-socials]", socials.map((s) =>
    `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}"><i class="bi ${s.icon}"></i></a>`).join(""));

  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Navbar ---------- */
  const header = $("#siteNav");
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const links = $$("#navMenu .nav-link");
  const here = location.pathname.split("/").pop() || "index.html";

  // Page links (no hash) are active when they match the current file
  links.forEach((l) => {
    const [file, hash] = l.getAttribute("href").split("#");
    l.classList.toggle("active", !hash && file === here);
  });

  // On the home page, highlight the section being viewed
  const sections = $$("main section[id]");
  if (sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("active", l.hash === `#${e.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  // Close the mobile menu after choosing a link 
  const menu = $("#navMenu");
  links.forEach((l) => l.addEventListener("click", () => {
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }));

  initReveal();
})();