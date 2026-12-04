/* Site content. Edit here; no markup changes needed. */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

window.SITE = {
  nav: [
    { label: "Home", href: "index.html#home" },
    { label: "About", href: "index.html#about" },
    { label: "Work", href: "works.html" },
    { label: "Art", href: "arts.html" },
    { label: "CV", href: "cv.html" },
  ],
  skills: ["UI/UX Designer", "Logo Designer", "Web Development", "Digital Designer", "It Support", "App Development"],
  tools: [
    { group: "Web Development", items: [
      { name: "Figma", icon: `${DEVICON}/figma/figma-original.svg` },
      { name: "HTML", icon: `${DEVICON}/html5/html5-original.svg` },
      { name: "CSS", icon: `${DEVICON}/css3/css3-original.svg` },
      { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "Bootstrap", icon: `${DEVICON}/bootstrap/bootstrap-original.svg` },
    ]},
    { group: "UI/UX & Graphics Design", items: [
      { name: "Canva", icon: `${DEVICON}/canva/canva-original.svg` },
      { name: "Figma", icon: `${DEVICON}/figma/figma-original.svg` },
      { name: "Photoshop", icon: `${DEVICON}/photoshop/photoshop-original.svg` },
    ]},
  ],
  services: [
    { icon: "bi-headset", title: "IT Support", text: "I help teams resolve technical issues, stabilize workflows, and keep systems running smoothly." },
    { icon: "bi-window-sidebar", title: "Web Designing", text: "I build clean, responsive, and user-friendly websites." },
    { icon: "bi-palette", title: "Graphics Designing", text: "I create visually engaging designs that bring ideas and stories to life." },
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