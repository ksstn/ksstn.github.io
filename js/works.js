/* Works page: project cards, filters, ribbons and share button. */
(() => {
  const { $, $$, render, attrs, initReveal, preview, fitPreviews } = window.KS;

  /* Titles, tags, descriptions and links come from js/data.js (first four projects).
     Only the card layout and artwork are set here, in the same order. */
  const looks = [
    { area: "a", type: "digital", year: 2026, img: "images/works/iphone.jpg", small: "Meet your next", big: "SUPERPOWER." },
    { area: "b", type: "digital", year: 2026, img: "images/works/singapore.jpg", small: "Small island. Endless possibilities.", big: "SINGAPORE" },
    { area: "d", type: "art", year: 2025, img: "images/works/spongebob.jpg", small: "Straight from Bikini Bottom.", big: "SPONGEBOB" },
    { area: "e", type: "art", year: 2025, img: "images/works/dragonball.jpg", small: "Power beyond limits.", big: "DRAGON BALL" },
  ];
  const works = window.SITE.projects.slice(0, looks.length).map((p, i) => (
    { ...looks[i], tag: p.tag, title: p.title, text: p.description, href: p.live }));

  const card = (w, i) => `
    <article class="wk-card wk-${w.area}" data-type="${w.type}">
      <div class="wk-top"><span>0${i + 1} &nbsp;/&nbsp; ${w.year}</span><span>${w.tag}</span></div>
      <a class="wk-art" href="${w.href}"${attrs(w.href)} aria-label="Open ${w.title}">
        <img src="${w.img}" alt="${w.title} preview" loading="lazy">
        <p><small>${w.small}</small>${w.big}</p>
        <i class="bi bi-arrow-up-right wk-arrow" aria-hidden="true"></i>
      </a>
      <div class="wk-body">
        <h3>${w.title}</h3>
        <p>${w.text}</p>
        <a class="wk-view" href="${w.href}"${attrs(w.href)}>View project <i class="bi bi-arrow-up-right"></i></a>
      </div>
    </article>`;

  const grid = $("[data-grid]");
  grid.innerHTML = works.map(card).join("") + `
    <a class="wk-note wk-c" href="index.html#contacts" data-open aria-haspopup="dialog">
      <small>The design manifesto</small><i class="bi bi-arrow-up-right"></i>
      <strong>LESS SAFE.<br>MORE ICONIC.</strong><em>Unapologetically.</em>
    </a>
    <div class="wk-note wk-f">
      <small>A signature, not a template.</small><b aria-hidden="true">&#10035;</b>
      <strong>GOOD TASTE.<em>Bad attitude.</em></strong>
      <small>Thoughtfully made.<br>Impossible to ignore.</small>
    </div>`;

  /* No image file yet: show a live preview of the project instead */
  $$(".wk-art img", grid).forEach((img, i) => img.addEventListener("error", () => {
    const art = img.parentElement;
    $("p", art).remove();
    img.outerHTML = preview(works[i].href, works[i].title);
    fitPreviews(art);
  }, { once: true }));

  const words = ["Brand Identity", "Web Development", "Art Direction", "Good Design, Bad Attitude", "UI/UX Design"];
  const set = words.map((w) => `<span>${w}</span>`).join("");
  render("[data-ribbon]", set.repeat(6)); /* even repeats keep the loop seamless */

  $$("[data-filter]").forEach((btn) => btn.addEventListener("click", () => {
    const f = btn.dataset.filter;
    $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", b === btn));
    grid.classList.toggle("is-filtered", f !== "all");
    $$(".wk-card", grid).forEach((c) => (c.hidden = f !== "all" && c.dataset.type !== f));
  }));

  const share = $("[data-share]");
  share.addEventListener("click", async () => {
    try {
      if (navigator.share) return await navigator.share({ title: document.title, url: location.href });
      await navigator.clipboard.writeText(location.href);
      $("span", share).textContent = "Link copied";
    } catch (e) { /* share cancelled or blocked */ }
  });

  /* Smooth scrolling (skipped when the device asks for reduced motion) */
  let lenis = null;
  if (window.Lenis && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lenis = new window.Lenis({ lerp: 0.09 });
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  $('.wk-end a[href="#top"]').addEventListener("click", (e) => {
    if (!lenis) return;
    e.preventDefault();
    lenis.scrollTo(0);
  });

  /* Contact modal */ 
  const modal = $("[data-modal]");
  $("[data-wk-contact]").innerHTML = window.SITE.contact.map((c) => `
    <li><i class="bi ${c.icon}" aria-hidden="true"></i>${c.href ? `<a href="${c.href}">${c.text}</a>` : c.text}</li>`).join("");
  $$("[data-open]").forEach((el) => el.addEventListener("click", (e) => {
    e.preventDefault();
    modal.showModal();
    lenis?.stop();
  }));
  $("[data-close]").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); /* backdrop click */
  modal.addEventListener("close", () => lenis?.start());

  initReveal();
})();