// Keep personal details and links in one place so the portfolio is easy to edit.
const PROFILE = {
  githubUsername: "krishna8564",
  name: "Krishna Giri",
  role: "[Your role or short tagline]",
  email: "krishnagiri00700@gmail.com",
  githubUrl: "",
  socialLinks: [
    { label: "Instagram · @krishnagiri433", url: "https://www.instagram.com/krishnagiri433/" },
    { label: "WhatsApp · +977 9703656707", url: "https://wa.me/9779703656707" },
  ],
};

PROFILE.githubUrl = `https://github.com/${PROFILE.githubUsername}`;

const navigation = [
  ["Home", "index.html", "home"],
  ["About", "about.html", "about"],
  ["Projects", "projects.html", "projects"],
  ["Skills", "skills.html", "skills"],
  ["Experience", "experience.html", "experience"],
  ["Contact", "contact.html", "contact"],
];

const projects = [
  {
    title: "[Project title]",
    category: "Web",
    description: "Add a concise description of this project and the problem it solves.",
    technologies: ["[Technology]", "[Technology]"],
    featured: true,
    demoUrl: "",
    repositoryUrl: "",
  },
  {
    title: "[Project title]",
    category: "Design",
    description: "Describe your contribution, approach, and the outcome here.",
    technologies: ["[Technology]", "[Technology]"],
    featured: true,
    demoUrl: "",
    repositoryUrl: "",
  },
  {
    title: "[Project title]",
    category: "Other",
    description: "Replace this placeholder with a real project whenever you're ready.",
    technologies: ["[Technology]"],
    featured: true,
    demoUrl: "",
    repositoryUrl: "",
  },
];

const pageCopy = {
  home: {
    title: "Home",
    eyebrow: "A little introduction",
    heading: `Hello, I'm ${PROFILE.name}.`,
    description: "A thoughtful place to share what you make, what matters to you, and what you'd like to build next.",
  },
  about: {
    title: "A bit about me",
    eyebrow: "About",
    heading: "The person behind the work.",
    description: "A short introduction goes here. Share what you care about, how you got started, and the kind of work you enjoy doing.",
  },
  projects: {
    title: "Things I've made",
    eyebrow: "Selected work",
    heading: "Projects & experiments.",
    description: "A few things I've been working on. Replace these clearly marked cards with your own projects.",
  },
  skills: {
    title: "What I work with",
    eyebrow: "Skills",
    heading: "Tools, craft & curiosity.",
    description: "Add the skills and tools you want to highlight. Proficiency is intentionally left for you to set.",
  },
  experience: {
    title: "Where I've been",
    eyebrow: "Experience",
    heading: "A path, still unfolding.",
    description: "Add the moments, roles, and learning experiences that have shaped your work.",
  },
  contact: {
    title: "Let's talk",
    eyebrow: "Contact",
    heading: "Have something in mind?",
    description: "I’d love to hear what you're working on. Reach out through a social link or leave a note below.",
  },
  "not-found": {
    title: "This page drifted away.",
    eyebrow: "404 · Page not found",
    heading: "Nothing to see here.",
    description: "The page you were looking for may have moved or no longer exists.",
  },
};

function projectCard(project) {
  const links = [
    project.demoUrl ? `<a class="project-action" href="${project.demoUrl}" target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a>` : "",
    project.repositoryUrl ? `<a class="project-action github-action" href="${project.repositoryUrl}" target="_blank" rel="noreferrer"><span class="github-mark" aria-hidden="true">GH</span> GitHub <span aria-hidden="true">↗</span></a>` : "",
  ].filter(Boolean).join("");
  return `
    <article class="project-card glass-card reveal">
      <div class="project-art" aria-hidden="true"><span class="project-orb"></span><span class="project-orb project-orb-small"></span></div>
      <div class="project-card-body">
        <div class="project-meta"><span class="tag">${project.category}</span><span class="project-year">[Year]</span></div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="tag-list" aria-label="Technologies">${project.technologies.map((technology) => `<li class="tag">${technology}</li>`).join("")}</ul>
        <div class="project-links">${links || '<span class="muted small">Add demo or repository links when available.</span>'}</div>
      </div>
    </article>`;
}

function pageHeader(copy, extraClass = "") {
  return `
    <section class="page-intro ${extraClass}">
      <p class="eyebrow"><span class="eyebrow-dot"></span>${copy.eyebrow}</p>
      <h1>${copy.heading}</h1>
      <p class="lead">${copy.description}</p>
    </section>`;
}

function renderHome() {
  const copy = pageCopy.home;
  return `
    <div class="ambient ambient-home" aria-hidden="true"><span class="orb orb-one"></span><span class="orb orb-two"></span><span class="orb orb-three"></span></div>
    <section class="hero page-width">
      <div class="hero-copy reveal">
        <p class="eyebrow"><span class="eyebrow-dot"></span>${copy.eyebrow}</p>
        <h1>${copy.heading}<br /><span class="gradient-text">${PROFILE.role}</span></h1>
        <p class="lead">${copy.description}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="projects.html">View my work <span aria-hidden="true">↗</span></a>
          <a class="button button-secondary" href="contact.html">Contact me</a>
        </div>
        <div class="hero-social"><span class="status-pip"></span><span>Open to meaningful connections</span><a href="${PROFILE.githubUrl}" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="hero-visual reveal">
        <div class="portrait-frame glass-card">
          <div class="portrait-placeholder" role="img" aria-label="Profile photo placeholder">
            <span class="portrait-halo"></span><span class="portrait-initial" aria-hidden="true">✳</span>
            <span class="portrait-caption">Your portrait goes here</span>
          </div>
          <div class="floating-note note-top"><span class="note-icon">✦</span><span>[A detail about you]</span></div>
          <div class="floating-note note-bottom"><span class="note-pulse"></span><span>Making ideas tangible</span></div>
        </div>
        <span class="visual-spark spark-one" aria-hidden="true">✳</span><span class="visual-spark spark-two" aria-hidden="true">·</span>
      </div>
    </section>
    <section class="section-block page-width" aria-labelledby="featured-title">
      <div class="section-heading reveal"><div><p class="eyebrow">A few highlights</p><h2 id="featured-title">Selected projects</h2></div><a class="text-link" href="projects.html">Explore all projects <span aria-hidden="true">→</span></a></div>
      <div class="project-grid">${projects.filter((project) => project.featured).map(projectCard).join("")}</div>
    </section>
    <section class="closing-band page-width reveal">
      <div><p class="eyebrow">Have a good one in mind?</p><h2>Let's make something<br /><span class="gradient-text">worth remembering.</span></h2></div>
      <a class="button button-primary" href="contact.html">Get in touch <span aria-hidden="true">↗</span></a>
    </section>`;
}

function renderAbout() {
  return `${pageHeader(pageCopy.about)}
    <section class="content-grid page-width section-block">
      <article class="glass-card story-card reveal"><p class="eyebrow">A short introduction</p><h2>Your story, in your words.</h2><p>Use this space for a warm, honest introduction. What do you do? What keeps you curious? What would you like people to remember after meeting you?</p><p>[Add your biography here. A few personal details make a portfolio feel human—share only what feels right to you.]</p></article>
      <div class="about-side">
        <article class="glass-card info-card reveal"><span class="card-icon">◌</span><p class="eyebrow">Background</p><h3>[Your background]</h3><p>Add a line or two about where you come from or how you found your way here.</p></article>
        <article class="glass-card info-card reveal"><span class="card-icon">✳</span><p class="eyebrow">Outside the work</p><h3>[Your interests]</h3><p>What do you enjoy learning, making, or exploring in your own time?</p></article>
      </div>
    </section>
    <section class="quote-block page-width reveal"><span aria-hidden="true">“</span><p>[A personal principle, favorite idea, or reminder you carry with you.]</p></section>`;
}

function renderProjects() {
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  return `${pageHeader(pageCopy.projects)}
    <section class="page-width section-block project-browser">
      <div class="project-controls reveal">
        <label class="search-field"><span class="sr-only">Search projects</span><span aria-hidden="true">⌕</span><input id="project-search" type="search" placeholder="Search projects..." autocomplete="off" /></label>
        <div class="filter-list" role="group" aria-label="Filter projects by category">${categories.map((category, index) => `<button class="filter-button${index === 0 ? " is-active" : ""}" type="button" data-filter="${category}" aria-pressed="${index === 0}">${category}</button>`).join("")}</div>
      </div>
      <p id="project-count" class="sr-only" aria-live="polite"></p>
      <div class="project-grid project-grid-full" id="project-grid">${projects.map(projectCard).join("")}</div>
      <p id="no-projects" class="empty-state" hidden>No projects match that search. Try another term or category.</p>
    </section>`;
}

function renderSkills() {
  const groups = [
    ["[Skill category]", "[Skill]", "[Skill]", "[Skill]"],
    ["[Skill category]", "[Skill]", "[Skill]", "[Skill]"],
    ["[Skill category]", "[Skill]", "[Skill]", "[Skill]"],
  ];
  return `${pageHeader(pageCopy.skills)}
    <section class="page-width section-block skill-grid">
      ${groups.map(([category, ...items], index) => `<article class="glass-card skill-card reveal"><div class="skill-card-top"><span class="skill-index">0${index + 1}</span><span class="card-icon">${["⌘", "✳", "◌"][index]}</span></div><h2>${category}</h2><ul class="skill-list">${items.map((skill) => `<li><span>${skill}</span><span class="skill-level">[Add proficiency]</span></li>`).join("")}</ul></article>`).join("")}
    </section>
    <p class="page-width skills-note reveal">Add or remove categories and skills in <code>app.js</code>. Proficiency indicators are placeholders, not ratings.</p>`;
}

function renderExperience() {
  const milestones = [
    ["[Dates]", "[Role, degree, or milestone]", "[Organization or institution]", "Add a short description of what you did, learned, or contributed."],
    ["[Dates]", "[Role, degree, or milestone]", "[Organization or institution]", "Describe an accomplishment or experience you would like to highlight."],
    ["[Dates]", "[Role, degree, or milestone]", "[Organization or institution]", "Add another moment from your professional or personal journey."],
  ];
  return `${pageHeader(pageCopy.experience)}
    <section class="page-width section-block timeline" aria-label="Experience timeline">
      ${milestones.map(([dates, role, organization, description]) => `<article class="timeline-item reveal"><div class="timeline-marker" aria-hidden="true"><span></span></div><div class="glass-card timeline-card"><p class="eyebrow">${dates}</p><h2>${role}</h2><p class="timeline-org">${organization}</p><p>${description}</p><span class="tag">[Education / Work / Volunteering]</span></div></article>`).join("")}
    </section>`;
}

function renderContact() {
  const emailLink = PROFILE.email.startsWith("[")
    ? `<span class="contact-email">${PROFILE.email}</span>`
    : `<a class="contact-email" href="mailto:${PROFILE.email}">${PROFILE.email} <span aria-hidden="true">↗</span></a>`;
  const additionalSocials = PROFILE.socialLinks.map(({ label, url }) => url
    ? `<a class="social-card glass-card" href="${url}" target="_blank" rel="noreferrer"><span class="social-glyph" aria-hidden="true">↗</span><div><p class="eyebrow">Social profile</p><span>${label}</span></div></a>`
    : `<div class="social-card glass-card"><span class="social-glyph" aria-hidden="true">+</span><div><p class="eyebrow">Additional social link</p><span class="social-placeholder">${label} · add URL in app.js</span></div></div>`).join("");
  return `${pageHeader(pageCopy.contact)}
    <section class="page-width section-block contact-layout">
      <div class="contact-details reveal">
        <article class="glass-card contact-card"><p class="eyebrow">Start a conversation</p><h2>Say hello, anytime.</h2><p>Whether you have a question, an idea, or just want to connect, my inbox is open.</p>${emailLink}</article>
        <div class="social-card glass-card"><span class="social-glyph" aria-hidden="true">GH</span><div><p class="eyebrow">Find me on GitHub</p><a href="${PROFILE.githubUrl}" target="_blank" rel="noreferrer">@${PROFILE.githubUsername} <span aria-hidden="true">↗</span></a></div></div>
        ${additionalSocials}
      </div>
      <form class="glass-card contact-form reveal" id="contact-form" novalidate>
        <p class="eyebrow">Send a note</p>
        <div class="form-row">
          <div class="field"><label for="contact-name">Name</label><input id="contact-name" name="name" type="text" autocomplete="name" placeholder="Your name" required minlength="2" /></div>
          <div class="field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required /></div>
        </div>
        <div class="field"><label for="contact-subject">Subject</label><input id="contact-subject" name="subject" type="text" placeholder="What's this about?" required minlength="2" /></div>
        <div class="field"><label for="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" placeholder="A few words..." required minlength="10"></textarea></div>
        <button class="button button-primary form-submit" type="submit">Review message <span aria-hidden="true">↗</span></button>
        <p class="form-status" id="form-status" role="status" aria-live="polite"></p>
      </form>
    </section>
    <p class="page-width form-note">The form is ready for a service integration, but no message service is connected yet. Submitting will not send or store your message.</p>`;
}

function renderNotFound() {
  return `<section class="not-found page-width"><div class="not-found-orbit" aria-hidden="true"><span>404</span></div>${pageHeader(pageCopy["not-found"], "not-found-copy")}<a class="button button-primary" href="index.html">Back to home <span aria-hidden="true">↗</span></a></section>`;
}

function renderHeader(currentPage) {
  const links = navigation.map(([label, href, page]) => `<a href="${href}"${page === currentPage ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<header class="site-header"><div class="header-inner page-width"><a class="brand" href="index.html" aria-label="Portfolio home"><span class="brand-mark">k<span>.</span></span><span class="brand-name">${PROFILE.name}</span></a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation"><span></span><span></span><span class="sr-only">Toggle navigation</span></button><nav class="primary-navigation" id="primary-navigation" aria-label="Main navigation">${links}<a class="nav-cta" href="contact.html">Let's talk <span aria-hidden="true">↗</span></a></nav></div></header>`;
}

function renderFooter() {
  return `<footer class="site-footer"><div class="footer-inner page-width"><a class="brand" href="index.html"><span class="brand-mark">k<span>.</span></span><span class="brand-name">${PROFILE.name}</span></a><p>Made with care <span aria-hidden="true">✳</span></p><div class="footer-links"><a href="${PROFILE.githubUrl}" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a><a href="contact.html">Contact</a></div></div><div class="footer-bottom page-width"><span>© <span id="current-year"></span> ${PROFILE.name}</span><a href="#main-content">Back to top ↑</a></div></footer>`;
}

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-navigation");
  if (!toggle || !nav) return;
  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("is-open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach((element) => observer.observe(element));
}

function initProjectFilters() {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;
  const search = document.querySelector("#project-search");
  const count = document.querySelector("#project-count");
  const empty = document.querySelector("#no-projects");
  let activeCategory = "All";

  const update = () => {
    const query = search.value.trim().toLowerCase();
    let visibleCount = 0;
    grid.querySelectorAll(".project-card").forEach((card, index) => {
      const project = projects[index];
      const matchesCategory = activeCategory === "All" || project.category === activeCategory;
      const matchesSearch = `${project.title} ${project.description} ${project.category} ${project.technologies.join(" ")}`.toLowerCase().includes(query);
      const visible = matchesCategory && matchesSearch;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    count.textContent = `${visibleCount} ${visibleCount === 1 ? "project" : "projects"} shown`;
    empty.hidden = visibleCount > 0;
  };

  search.addEventListener("input", update);
  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      document.querySelectorAll(".filter-button").forEach((item) => {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      update();
    });
  });
  update();
}

function initContactForm() {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("is-error", "is-info");
    const invalidField = [...form.elements].find((field) => field.willValidate && !field.checkValidity());
    if (invalidField) {
      status.textContent = "Please check the highlighted fields and try again. Your message has not been sent.";
      status.classList.add("is-error");
      invalidField.focus();
      invalidField.reportValidity();
      return;
    }
    status.textContent = "Your message has not been sent. Connect a form service to enable delivery, or email me directly.";
    status.classList.add("is-info");
  });
}

const currentPage = document.body.dataset.page || "not-found";
const copy = pageCopy[currentPage] || pageCopy["not-found"];
document.title = `${copy.title} — ${PROFILE.name}`;
document.querySelector("#site-header").innerHTML = renderHeader(currentPage);
document.querySelector("#site-footer").innerHTML = renderFooter();
document.querySelector("#main-content").innerHTML = ({
  home: renderHome,
  about: renderAbout,
  projects: renderProjects,
  skills: renderSkills,
  experience: renderExperience,
  contact: renderContact,
  "not-found": renderNotFound,
}[currentPage] || renderNotFound)();
document.querySelector("#current-year").textContent = new Date().getFullYear();
initNavigation();
initReveal();
initProjectFilters();
initContactForm();
