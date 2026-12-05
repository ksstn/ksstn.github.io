/* Site content. Edit here; no markup changes needed. */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

/* Icon helpers. Every tool uses a full-colour icon. */
const DI = (name, style = "original") => `${DEVICON}/${name}/${name}-${style}.svg`;  /* devicon, coloured */
const SI = (slug, hex) => `https://cdn.simpleicons.org/${slug}${hex ? "/" + hex : ""}`; /* Simple Icons in a brand colour */
const svg = (markup) => "data:image/svg+xml;utf8," + encodeURIComponent(markup); /* built-in icons, no download needed */

const ICON_SQL = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1e6fd0"/><stop offset=".5" stop-color="#4da3ff"/><stop offset="1" stop-color="#1e6fd0"/></linearGradient></defs><path d="M3 5.5v13c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5v-13z" fill="url(#a)"/><ellipse cx="12" cy="5.5" rx="9" ry="3.5" fill="#8cc4ff"/><path d="M3 11.5c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" fill="none" stroke="#cfe7ff" stroke-width=".8" opacity=".8"/><text x="12" y="17.6" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="6.4" fill="#fff">SQL</text></svg>`);
const ICON_XML = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#f26b21"/><path d="M9 8l-4 4 4 4M15 8l4 4-4 4M13.5 6l-3 12" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`);
const ICON_LOVABLE = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="g" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8a3d"/><stop offset=".55" stop-color="#ff3d77"/><stop offset="1" stop-color="#5b6cff"/></linearGradient></defs><path fill="url(#g)" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`);
const ICON_EXCEL = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="8" y="2.5" width="14.5" height="19" rx="2.2" fill="#33c481"/><path d="M15 2.5h5.3a2.2 2.2 0 0 1 2.2 2.2V8H15z" fill="#21a366"/><path d="M15 14h7.5v5.3a2.2 2.2 0 0 1-2.2 2.2H15z" fill="#107c41"/><rect x="1.5" y="6" width="13" height="12" rx="2.2" fill="#107c41"/><path d="M5.3 9.3l5.4 5.4M10.7 9.3l-5.4 5.4" stroke="#fff" stroke-width="1.9" stroke-linecap="round"/></svg>`);
const ICON_CANVA = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><defs><linearGradient id="c" x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#00c4cc"/><stop offset="1" stop-color="#7d2ae8"/></linearGradient></defs><circle cx="12" cy="12" r="11.5" fill="url(#c)"/><path d="M16.4 8.9a5 5 0 1 0 .1 6.3" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round"/></svg>`);
const ICON_ANDROID_STUDIO = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M6.8 3.6l1.6 2.3M17.2 3.6l-1.6 2.3" stroke="#3ddc84" stroke-width="1.4" stroke-linecap="round"/><path d="M4.5 14.5a7.5 7.5 0 0 1 15 0z" fill="#3ddc84"/><circle cx="9.3" cy="11.4" r="1" fill="#073042"/><circle cx="14.7" cy="11.4" r="1" fill="#073042"/><rect x="4.5" y="15.8" width="15" height="5.2" rx="1.6" fill="#4285f4"/><rect x="7" y="17.5" width="4" height="1.8" rx=".9" fill="#fff"/></svg>`);
const ICON_CHATGPT = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11.5" fill="#10a37f"/><g fill="none" stroke="#fff" stroke-width="1.35" stroke-linejoin="round"><rect x="7.4" y="4.4" width="9.2" height="15.2" rx="4.6"/><rect x="7.4" y="4.4" width="9.2" height="15.2" rx="4.6" transform="rotate(60 12 12)"/><rect x="7.4" y="4.4" width="9.2" height="15.2" rx="4.6" transform="rotate(120 12 12)"/></g></svg>`);
const ICON_POWERBI = svg(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect x="3" y="11" width="4.5" height="10" rx="1.2" fill="#f2c811"/><rect x="9.75" y="6" width="4.5" height="15" rx="1.2" fill="#f2a900"/><rect x="16.5" y="2" width="4.5" height="19" rx="1.2" fill="#e8890c"/></svg>`);

window.SITE = {
  nav: [
    { label: "Home", href: "index.html#home" },
    { label: "About", href: "index.html#about" },
    { label: "Work", href: "works.html" },
    { label: "Art", href: "arts.html" },
    { label: "CV", href: "cv.html" },
  ],
  skills: ["UI/UX Designer", "Logo Designer", "Web Development", "Digital Designer", "It Support", "App Development"],
  /* Tools & Technologies: add, remove or rename freely.
     icon = main image, fallback = used if the main one fails to load.
     If both fail, a coloured letter badge is shown, so no tool is ever blank. */
  tools: [
    { group: "Web Development", items: [
      { name: "HTML", icon: DI("html5") },
      { name: "CSS", icon: DI("css3") },
      { name: "JavaScript", icon: DI("javascript") },
      { name: "Bootstrap", icon: DI("bootstrap") },
    ]},
    { group: "Database Management", items: [
      { name: "MySQL", icon: DI("mysql") },
      { name: "Firebase", icon: SI("firebase"), fallback: DI("firebase", "plain") },
      { name: "SQL", icon: ICON_SQL },
    ]},
    { group: "Data Analytics & BI", items: [
      { name: "Power BI", icon: SI("powerbi", "F2C811"), fallback: ICON_POWERBI },
      { name: "Excel", icon: ICON_EXCEL },
    ]},
    { group: "AI Tools", items: [
      { name: "ChatGPT", icon: ICON_CHATGPT },
      { name: "Claude", icon: SI("claude") },
      { name: "GitHub Copilot", icon: SI("githubcopilot", "A371F7") },
      { name: "Lovable", icon: ICON_LOVABLE },
    ]},
    { group: "UI/UX & Design", items: [
      { name: "Figma", icon: DI("figma") },
      { name: "Canva", icon: ICON_CANVA },
    ]},
    { group: "Mobile Development", items: [
      { name: "Android Studio", icon: ICON_ANDROID_STUDIO },
      { name: "Kotlin", icon: DI("kotlin") },
      { name: "XML", icon: ICON_XML },
    ]},
    { group: "Development Tools", items: [
      { name: "Git", icon: DI("git") },
      { name: "GitHub", icon: SI("github", "FFFFFF"), fallback: DI("github") },
      { name: "VS Code", icon: DI("vscode") },
    ]},
  ],
  services: [
    { icon: "bi-vector-pen", title: "UI & UX Designing", text: "I design clean and creative interfaces focused on usability and visual appeal." },
    { icon: "bi-code-slash", title: "Web Development", text: "I build responsive, user-friendly websites with HTML, CSS, JavaScript, and Bootstrap." },
    { icon: "bi-bar-chart-line", title: "Data Analytics & BI", text: "I turn raw data into clear dashboards and reports that support better decisions." },
    { icon: "bi-phone", title: "Mobile Development", text: "I develop Android apps with Kotlin and Android Studio, built for smooth everyday use." },
    { icon: "bi-headset", title: "IT Support", text: "I resolve technical issues, stabilize workflows, and keep systems running smoothly." },
  ],
  /* Used by the home page (first 3) and the works page (all, paginated) */
  projects: [
    { tag: "Product / Web Design", title: "iPhone 13",
      description: "A product page presenting the iPhone 13 specifications and design highlights.",
      live: "https://ksstn.github.io/iphone.pj", repo: "https://github.com/ksstn/iphone.pj" },
    { tag: "Travel / Web Design", title: "Singapore",
      description: "A travel landing page that invites visitors to explore the city's skyline and culture.",
      live: "https://ksstn.github.io/singapore.pj/", repo: "https://github.com/ksstn/singapore.pj" },
    { tag: "Creative / Web Design", title: "SpongeBob SquarePants",
      description: "A character-themed page with playful visuals and layout.",
      live: "https://ksstn.github.io/spongebob.pj/", repo: "https://github.com/ksstn/spongebob.pj" },
    { tag: "Creative / Web Design", title: "Dragon Ball Super",
      description: "A fan-made page that captures the series' energy through bold imagery.",
      live: "https://ksstn.github.io/dragonball.pj/", repo: "https://github.com/ksstn/dragonball.pj" },
  ],
  /* Arts page. Columns fill top to bottom, so list order = visual order. */
  artCategories: ["All", "Portrait", "Typographic", "Maximalism", "Gradient"],
  artworks: [
    { src: "images/arts/starboy.jpg", title: "Starboy", category: "Typographic" },
    { src: "images/arts/found-something.jpg", title: "Found something you like?", category: "Gradient" },
    { src: "images/arts/violet-hand.jpg", title: "Violet hand", category: "Gradient" },
    { src: "images/arts/maximalism-man.jpg", title: "Maximalism portrait", category: "Maximalism" },
    { src: "images/arts/disintegration.jpg", title: "Disintegration", category: "Portrait" },
    { src: "images/arts/heroes.jpg", title: "Heroes on screen", category: "Maximalism" },
    { src: "images/arts/quality.jpg", title: "Quality", category: "Portrait" },
    { src: "images/arts/be-your-own.jpg", title: "Be your own", category: "Typographic" },
    { src: "images/arts/vector-collection.jpg", title: "Vector collection", category: "Gradient" },
    { src: "images/arts/unwind.jpg", title: "Unwind", category: "Gradient" },
    { src: "images/arts/maximalism-jp.jpg", title: "Maximalism", category: "Maximalism" },
    { src: "images/arts/iphone-13.jpg", title: "iPhone 13", category: "Gradient" },
  ],
  /* CV page */
  cv: {
    file: "files/Kristine-maglinao-resume.pdf",
    sections: [
      { title: "Education", entries: [
        { label: "College",
          lines: ["Polytechnic University of the Philippines - Sto. Tomas", "Bachelor of Science in Information Technology"],
          period: "2023-Present" },
      ]},
      { title: "Certifications", entries: [
        { label: "Certificate title",
          lines: ["Issuing organization", "Short description of the certification"],
          period: "Year" },
      ]},
    ],
  },
  contact: [
    { icon: "bi-geo-alt", text: "Batangas, Philippines" },
    { icon: "bi-envelope", text: "kristineannmaglinao@gmail.com", href: "mailto:kristineannmaglinao@gmail.com" },
    { icon: "bi-telephone", text: "+63 926 708 4699", href: "tel:+639267084699" },
  ],
  socials: [
    { icon: "bi-facebook", label: "Facebook", href: "https://facebook.com" },
    { icon: "bi-instagram", label: "Instagram", href: "https://instagram.com" },
    { icon: "bi-github", label: "GitHub", href: "https://github.com/ksstn" },
    { icon: "bi-linkedin", label: "LinkedIn", href: "https://linkedin.com" },
  ],
};