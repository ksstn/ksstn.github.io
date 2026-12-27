/* CV page: renders education and certifications from data.js. */ 
(() => {
  const { $, render, delay, initReveal } = window.KS;
  const { cv } = window.SITE;

  $("[data-cv-file]").href = cv.file;

  render("[data-cv-sections]", cv.sections.map((section, s) => `
    <section class="cv-section">
      <h3 class="cv-heading reveal" ${delay(s)}>${section.title}</h3>
      ${section.entries.map((e, i) => `
        <article class="cv-entry reveal" ${delay(s + i + 1)}>
          <h4 class="cv-label">${e.label}</h4>
          ${e.lines.map((line) => `<p class="cv-line">${line}</p>`).join("")}
          <p class="cv-period">${e.period}</p>
        </article>`).join("")}
    </section>`).join(""));

  initReveal();
})();
