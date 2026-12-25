"use strict";

/* ========================================================================
   BLOCO 1: UTILITÁRIOS DE IDIOMA E DADOS
   ======================================================================== */
function getLang() {
  return window.CV_I18N ? window.CV_I18N.getLang() : "pt";
}

function getStrings() {
  return window.CV_I18N.getStrings(getLang());
}

function getData() {
  return window.CV_I18N.getResumeData(getLang());
}

function getSectionsMeta() {
  return getStrings().sectionsMeta;
}

/* ========================================================================
   BLOCO 2: ÍCONES SVG DISCRETOS (SEM DEPENDÊNCIAS EXTERNAS)
   ======================================================================== */
const ICONS = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M22 7l-10 7L2 7"></path></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"></path></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"></path></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"></path></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>',
  chevron: '<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>',
  external: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"></path></svg>',
  sun: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>',
  moon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"></path></svg>'
};

/* Estado do observer de seção ativa */
let activeSectionObserver = null;

/* ========================================================================
   BLOCO 3: FUNÇÕES UTILITÁRIAS E RENDERIZAÇÃO
   ======================================================================== */
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function levelClass(level) {
  if (!level) return "";
  const norm = level.toLowerCase();
  if (norm.includes("avan") || norm.includes("adv")) return "lvl-avancado";
  if (norm.includes("inter")) return "lvl-intermediario";
  if (norm.includes("bás") || norm.includes("bas")) return "lvl-basico";
  return "";
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

function updateStaticChrome() {
  const t = getStrings();
  const lang = getLang();

  document.documentElement.setAttribute("lang", t.htmlLang);
  document.title = t.pageTitle;

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", t.metaDescription);

  const skipLink = document.querySelector(".skip-link");
  if (skipLink) skipLink.textContent = t.skipLink;

  const brand = document.querySelector(".nav-brand");
  if (brand) brand.setAttribute("aria-label", t.brandAria);

  const mainNav = document.querySelector("header.top-nav nav");
  if (mainNav) mainNav.setAttribute("aria-label", t.navAria);

  const langSwitcher = document.getElementById("lang-switcher");
  if (langSwitcher) langSwitcher.setAttribute("aria-label", t.langSwitcherAria);
  const langSwitcherMobile = document.getElementById("lang-switcher-mobile");
  if (langSwitcherMobile) langSwitcherMobile.setAttribute("aria-label", t.langSwitcherAria);

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang-btn") === lang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  const viewSwitcher = document.getElementById("view-switcher");
  if (viewSwitcher) viewSwitcher.setAttribute("aria-label", t.viewSwitcherAria);

  const btnFull = document.getElementById("btn-view-full");
  if (btnFull) btnFull.textContent = t.viewFull;
  const btnSummary = document.getElementById("btn-view-summary");
  if (btnSummary) btnSummary.textContent = t.viewSummary;

  const btnToggleAll = document.getElementById("btn-toggle-all");
  if (btnToggleAll) btnToggleAll.setAttribute("aria-label", t.toggleAllAria);

  const btnPrint = document.getElementById("btn-print");
  if (btnPrint) btnPrint.setAttribute("aria-label", t.printBtnAria);
  const printLabel = document.getElementById("print-label");
  if (printLabel) printLabel.textContent = t.printLabel;
  const btnPrintMobile = document.getElementById("btn-print-mobile");
  if (btnPrintMobile) btnPrintMobile.textContent = t.printLabelMobile;

  const drawer = document.getElementById("mobile-drawer");
  const mobileBtn = document.getElementById("btn-mobile-menu");
  if (mobileBtn && drawer) {
    mobileBtn.setAttribute(
      "aria-label",
      drawer.classList.contains("open") ? t.mobileMenuCloseAria : t.mobileMenuOpenAria
    );
  }

  const summaryView = document.getElementById("summary-view");
  if (summaryView) summaryView.setAttribute("aria-label", t.summaryRegionAria);

  const backToTopLink = document.getElementById("back-to-top-link");
  if (backToTopLink) backToTopLink.setAttribute("aria-label", t.backToTopAria);
  const backToTopLabel = document.getElementById("back-to-top-label");
  if (backToTopLabel) backToTopLabel.textContent = t.backToTop;

  updateThemeLabels();
}

function renderNavigation() {
  const desktopNav = document.getElementById("desktop-nav-links");
  const mobileNav = document.getElementById("mobile-nav-links");
  const itemsHtml = getSectionsMeta().map(s =>
    `<li><a href="#${s.id}" data-nav-target="${s.id}">${escapeHtml(s.navLabel)}</a></li>`
  ).join("");
  desktopNav.innerHTML = itemsHtml;
  mobileNav.innerHTML = itemsHtml;
}

function renderPhotoPlaceholder(container, photo) {
  const data = getData();
  const t = getStrings();
  container.innerHTML = `
    <div class="photo-placeholder" role="img" aria-label="${escapeHtml(t.heroPhotoAriaPrefix + data.profile.fullName)}">
      <div class="photo-placeholder-monogram" aria-hidden="true">${escapeHtml(photo.initials || "MC")}</div>
      <span class="photo-placeholder-caption">${escapeHtml(photo.placeholderLabel || "Profile photo")}</span>
    </div>
  `;
}

function renderHero() {
  const data = getData();
  const t = getStrings();
  const p = data.profile;
  const photoSlot = document.getElementById("profile-photo-slot");
  if (p.photo && p.photo.src && p.photo.src.trim() !== "") {
    const img = document.createElement("img");
    img.src = p.photo.src.trim();
    img.alt = p.photo.alt || `${t.heroPhotoAltPrefix}${p.fullName}`;
    img.loading = "eager";
    img.addEventListener("error", () => renderPhotoPlaceholder(photoSlot, p.photo));
    photoSlot.innerHTML = "";
    photoSlot.appendChild(img);
  } else {
    renderPhotoPlaceholder(photoSlot, p.photo);
  }

  const emailContact = data.contact.find(c => c.id === "email");
  const heroIdentity = document.getElementById("hero-identity");
  heroIdentity.innerHTML = `
    <div class="hero-eyebrow"><span class="dot" aria-hidden="true"></span>${escapeHtml(p.eyebrow)}</div>
    <h1 class="hero-name">${escapeHtml(p.fullName)}</h1>
    <p class="hero-role">${escapeHtml(p.title)}</p>
    <div class="hero-meta-row">
      <span class="hero-meta-item">${ICONS.map}<span>${escapeHtml(p.location)}</span></span>
      ${p.workModels ? `<span class="hero-meta-item">${ICONS.check}<span>${escapeHtml(p.workModels)}${p.availabilityNote ? ` · ${escapeHtml(p.availabilityNote)}` : ""}</span></span>` : ""}
      <span class="hero-meta-item">${ICONS.globe}<span>${escapeHtml(t.heroLanguagesLine)}</span></span>
      ${emailContact ? `<span class="hero-meta-item">${ICONS.mail}<a href="${escapeHtml(emailContact.href)}">${escapeHtml(emailContact.value)}</a></span>` : ""}
    </div>
    <div class="hero-pillars" aria-label="${escapeHtml(t.heroPillarsAria)}">
      ${p.pillars.map(item => `<span class="pillar-chip">${escapeHtml(item)}</span>`).join("")}
    </div>
    <div class="hero-cta-row">
      <a href="#contato" class="cta-btn primary">${ICONS.mail}<span>${escapeHtml(t.ctaContact)}</span></a>
      <a href="#projetos" class="cta-btn"><span>${escapeHtml(t.ctaProjects)}</span></a>
      <a href="#certificacoes" class="cta-btn">
        <span>${escapeHtml(t.ctaCerts)}</span>
      </a>
    </div>
  `;
}

function buildSectionShell(meta, countLabel, bodyHtml, isOpen) {
  const openAttr = isOpen ? "true" : "false";
  const openClass = isOpen ? " is-open" : "";

  return `
    <section id="${meta.id}" class="cv-section">
      <h2 class="section-heading">
        <button
          type="button"
          class="section-toggle"
          aria-expanded="${openAttr}"
          aria-controls="panel-${meta.id}"
          data-section-id="${meta.id}"
        >
          <span class="section-toggle-left">
            <span class="section-index" aria-hidden="true">${meta.index}</span>
            <span class="section-title-group">
              <span class="section-title">${escapeHtml(meta.title)}</span>
              <span class="section-subtitle">${escapeHtml(meta.subtitle)}</span>
            </span>
          </span>
          <span class="section-toggle-right">
            ${countLabel ? `<span class="section-count-badge">${escapeHtml(countLabel)}</span>` : ""}
            ${ICONS.chevron}
          </span>
        </button>
      </h2>
      <div class="section-panel${openClass}" id="panel-${meta.id}">
        <div class="section-panel-inner"${isOpen ? "" : " inert"}>
          <div class="section-body">${bodyHtml}</div>
        </div>
      </div>
    </section>
  `;
}

function renderPerfilBody() {
  const p = getData().profile;
  const t = getStrings();
  return `
    <div class="profile-layout">
      <div class="profile-text">
        <blockquote class="quote-lead">${escapeHtml(p.quote)}</blockquote>
        ${p.summaryParagraphs.map(txt => `<p>${escapeHtml(txt)}</p>`).join("")}
      </div>
      <aside class="highlights-box" aria-label="${escapeHtml(t.differentialsAria)}">
        <h3>${escapeHtml(t.differentialsTitle)}</h3>
        <ul class="highlights-list">
          ${p.differentials.map(item => `<li>${ICONS.check}<span>${escapeHtml(item)}</span></li>`).join("")}
        </ul>
      </aside>
    </div>
  `;
}

function renderContatoBody() {
  const data = getData();
  const t = getStrings();
  const cards = data.contact.map(item => {
    const valueHtml = item.href
      ? `<a href="${escapeHtml(item.href)}" class="contact-value"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(item.value)}${item.external ? ` ${ICONS.external}` : ""}</a>`
      : `<span class="contact-value">${escapeHtml(item.value)}</span>`;
    const copyBtn = item.copyable
      ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(item.value)}" aria-label="${escapeHtml(t.copyAriaPrefix + item.label)}">${escapeHtml(t.copyLabel)}</button>`
      : "";
    return `
      <div class="contact-card">
        <div class="contact-main">
          <div class="contact-icon">${ICONS[item.icon] || ICONS.link}</div>
          <div>
            <span class="contact-label">${escapeHtml(item.label)}</span>
            ${valueHtml}
            ${item.subvalue ? `<span class="cert-info" style="display:block; margin-top:2px;">${escapeHtml(item.subvalue)}</span>` : ""}
          </div>
        </div>
        ${copyBtn}
      </div>
    `;
  }).join("");

  return `<div class="contact-grid">${cards}</div>`;
}

function renderCompetenciasBody() {
  const data = getData();
  const t = getStrings();
  const uniqueFilters = [t.skillsAll, ...new Set(data.skillCategories.map(c => c.filter))];
  const filtersHtml = uniqueFilters.map((f, idx) =>
    `<button type="button" class="filter-chip${idx === 0 ? " active" : ""}" data-skill-filter="${escapeHtml(f)}" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(f)}</button>`
  ).join("");

  const groupsHtml = data.skillCategories.map(cat => `
    <div class="skill-group-card" data-skill-category="${escapeHtml(cat.filter)}">
      <div class="skill-group-header">
        <h3 class="skill-group-title">${escapeHtml(cat.title)}</h3>
      </div>
      <div class="tags-wrap">
        ${cat.items.map(skill => {
          const cls = levelClass(skill.level);
          const lvlTag = skill.level ? `<span class="skill-lvl-dot">· ${escapeHtml(skill.level)}</span>` : "";
          return `<span class="skill-tag ${cls}">${escapeHtml(skill.name)} ${lvlTag}</span>`;
        }).join("")}
      </div>
      ${cat.note ? `<p class="skill-group-note">${escapeHtml(cat.note)}</p>` : ""}
    </div>
  `).join("");

  const langsHtml = data.languages.map(l => `
    <div class="lang-card">
      <div class="lang-name">
        <span>${escapeHtml(l.name)}</span>
        <span class="lang-level">${escapeHtml(l.level)}</span>
      </div>
      <p class="lang-note">${escapeHtml(l.note)}</p>
    </div>
  `).join("");

  return `
    <div class="filter-bar" role="group" aria-label="${escapeHtml(t.skillsFilterAria)}">${filtersHtml}</div>
    <div class="level-legend">
      <strong>${escapeHtml(t.skillsLegendTitle)}</strong>
      <span class="legend-item"><span class="skill-tag lvl-avancado">${escapeHtml(t.levelAdvanced)}</span></span>
      <span class="legend-item"><span class="skill-tag lvl-intermediario">${escapeHtml(t.levelIntermediate)}</span></span>
      <span class="legend-item"><span class="skill-tag lvl-basico">${escapeHtml(t.levelBasic)}</span></span>
      <span class="legend-item"><span class="skill-tag">${escapeHtml(t.levelUndeclared)}</span></span>
    </div>
    <div class="skills-grid" id="skills-grid">${groupsHtml}</div>
    <div class="languages-strip">
      <h3>${escapeHtml(t.languagesTitle)}</h3>
      <div class="languages-grid">${langsHtml}</div>
    </div>
  `;
}

function renderExperienciaBody() {
  const data = getData();
  const items = data.experiences.map(exp => {
    const bulletsHtml = exp.bullets && exp.bullets.length
      ? `<ul class="exp-bullets">${exp.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join("")}</ul>`
      : "";
    const subrolesHtml = exp.subroles && exp.subroles.length
      ? `<div class="subroles-list">${exp.subroles.map(sr => `
          <div class="subrole-card">
            <div class="subrole-header">
              <span class="subrole-title">${escapeHtml(sr.title)}</span>
              <span class="subrole-period">${escapeHtml(sr.period)}</span>
            </div>
            <p class="subrole-desc">${escapeHtml(sr.description)}</p>
          </div>
        `).join("")}</div>`
      : "";
    const techHtml = exp.tech && exp.tech.length
      ? `<div class="exp-tech-row">${exp.tech.map(tk => `<span class="mini-tag">${escapeHtml(tk)}</span>`).join("")}</div>`
      : "";

    return `
      <article class="timeline-item">
        <div class="exp-header">
          <div>
            <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
            <div class="exp-company">${escapeHtml(exp.company)}${exp.client ? `<div style="font-size:0.86rem; font-weight:500; color:var(--text-secondary); margin-top:2px;">${escapeHtml(exp.client)}</div>` : ""}</div>
          </div>
          <div class="exp-meta">
            <span class="exp-period">${escapeHtml(exp.period)}</span>
            <span>${escapeHtml(exp.location)}</span>
          </div>
        </div>
        <p class="exp-summary">${escapeHtml(exp.summary)}</p>
        ${bulletsHtml}
        ${subrolesHtml}
        ${techHtml}
      </article>
    `;
  }).join("");

  return `<div class="timeline">${items}</div>`;
}

function renderProjetosBody() {
  const data = getData();
  const t = getStrings();
  const uniqueFilters = [t.projectsAll, ...new Set(data.projects.map(p => p.category))];
  const filtersHtml = uniqueFilters.map((f, idx) =>
    `<button type="button" class="filter-chip${idx === 0 ? " active" : ""}" data-project-filter="${escapeHtml(f)}" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(f)}</button>`
  ).join("");

  const cardsHtml = data.projects.map(proj => {
    const deliverablesHtml = proj.deliverables && proj.deliverables.length
      ? `<ul class="project-list">${proj.deliverables.map(d => `<li>${escapeHtml(d)}</li>`).join("")}</ul>`
      : "";
    const linkHtml = proj.link
      ? `<a href="${escapeHtml(proj.link)}" target="_blank" rel="noopener noreferrer" class="cert-verify">${escapeHtml(t.projectLinkLabel)} ${ICONS.external}</a>`
      : `<span class="cert-info">${escapeHtml(t.projectNoLink)}</span>`;
    const classes = ["project-card", proj.featured ? "featured" : "", proj.pending ? "pending" : ""].filter(Boolean).join(" ");

    return `
      <article class="${classes}" data-project-category="${escapeHtml(proj.category)}">
        <div class="project-top">
          <div>
            <span class="project-context">${escapeHtml(proj.context)}</span>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          </div>
          <span class="status-badge ${escapeHtml(proj.statusBadge.tone)}">${escapeHtml(proj.statusBadge.text)}</span>
        </div>
        <p class="project-field">${escapeHtml(proj.description)}</p>
        <p class="project-field"><strong>${escapeHtml(t.projectObjective)}</strong> ${escapeHtml(proj.objective)}</p>
        <p class="project-field"><strong>${escapeHtml(t.projectRole)}</strong> ${escapeHtml(proj.role)}</p>
        ${deliverablesHtml}
        <p class="project-field"><strong>${escapeHtml(t.projectResults)}</strong> ${escapeHtml(proj.results)}</p>
        ${proj.note ? `<div class="inline-note">${escapeHtml(proj.note)}</div>` : ""}
        <div class="project-footer">
          <div class="tags-wrap">
            ${proj.tech.map(tk => `<span class="mini-tag">${escapeHtml(tk)}</span>`).join("")}
          </div>
          ${linkHtml}
        </div>
      </article>
    `;
  }).join("");

  return `
    <div class="filter-bar" role="group" aria-label="${escapeHtml(t.projectsFilterAria)}">${filtersHtml}</div>
    <div class="projects-grid" id="projects-grid">${cardsHtml}</div>
  `;
}

function renderFormacaoBody() {
  const data = getData();
  const items = data.education.map(edu => `
    <article class="edu-card">
      <div class="edu-header">
        <div>
          <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
          <div class="edu-institution">${escapeHtml(edu.institution)} · ${escapeHtml(edu.level)}</div>
        </div>
        <div class="edu-period">
          <div>${escapeHtml(edu.period)}</div>
          <div style="margin-top:4px;"><span class="status-badge ${escapeHtml(edu.status.tone)}">${escapeHtml(edu.status.text)}</span></div>
        </div>
      </div>
      <p class="edu-details">${escapeHtml(edu.details)}</p>
    </article>
  `).join("");

  return `<div class="education-list">${items}</div>`;
}

function renderCertificacoesBody() {
  const data = getData();
  const t = getStrings();
  const types = [t.certsAll, ...t.certTypes];
  const filtersHtml = types.map((tp, idx) =>
    `<button type="button" class="filter-chip${idx === 0 ? " active" : ""}" data-cert-filter="${escapeHtml(tp)}" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(tp)}</button>`
  ).join("");

  const cards = data.certifications.map(cert => {
    const isTop = cert.type === t.certTypeProfessional || cert.type === t.certTypeProgram || cert.type === t.certTypeLanguage;
    const badgeTone = cert.verified ? (isTop ? "ok" : "info") : "warn";
    const statusText = cert.verified ? t.certVerified : t.certUnverified;
    const verifyHtml = cert.verifyUrl
      ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="cert-verify">${escapeHtml(t.certVerifyLink)} ${ICONS.external}</a>`
      : "";
    const codeHtml = cert.code
      ? `<div class="cert-code">${escapeHtml(t.certCodePrefix)} ${escapeHtml(cert.code)}</div>`
      : "";

    return `
      <article class="cert-card${cert.verified ? "" : " unverified"}" data-cert-type="${escapeHtml(cert.type)}">
        <div class="cert-top">
          <span class="status-badge ${badgeTone}">${escapeHtml(cert.type)}</span>
          <span class="cert-info" style="font-weight:600;">${escapeHtml(statusText)}</span>
        </div>
        <h3 class="cert-name">${escapeHtml(cert.title)}</h3>
        <div class="cert-issuer">${escapeHtml(cert.issuer)}</div>
        <div class="cert-info">
          <strong>${escapeHtml(t.certDate)}</strong> ${escapeHtml(cert.date)} · <strong>${escapeHtml(t.certHours)}</strong> ${escapeHtml(cert.hours)} · <strong>${escapeHtml(t.certValidity)}</strong> ${escapeHtml(cert.validity)}
        </div>
        <p class="cert-modules">${escapeHtml(cert.details)}</p>
        ${codeHtml}
        ${verifyHtml}
      </article>
    `;
  }).join("");

  return `
    <div class="cert-meta-bar">${t.certCriteriaNote}</div>
    <div class="filter-bar" role="group" aria-label="${escapeHtml(t.certsFilterAria)}">${filtersHtml}</div>
    <div class="certs-grid" id="certs-grid">${cards}</div>
  `;
}

function getOpenSectionStates() {
  const states = {};
  document.querySelectorAll(".section-toggle[data-section-id]").forEach(btn => {
    states[btn.getAttribute("data-section-id")] = btn.getAttribute("aria-expanded") === "true";
  });
  return states;
}

function renderAllSections(preserveStates) {
  const data = getData();
  const t = getStrings();
  const root = document.getElementById("sections-root");
  const prevStates = preserveStates ? getOpenSectionStates() : {};

  const builders = {
    perfil: () => renderPerfilBody(),
    contato: () => renderContatoBody(),
    competencias: () => renderCompetenciasBody(),
    experiencia: () => renderExperienciaBody(),
    projetos: () => renderProjetosBody(),
    formacao: () => renderFormacaoBody(),
    certificacoes: () => renderCertificacoesBody()
  };
  const counts = {
    perfil: null,
    contato: t.counts.contato(data.contact.length),
    competencias: t.counts.competencias(data.skillCategories.length),
    experiencia: t.counts.experiencia(data.experiences.length),
    projetos: t.counts.projetos(data.projects.length),
    formacao: t.counts.formacao(data.education.length),
    certificacoes: t.counts.certificacoes(data.certifications.length)
  };

  root.innerHTML = getSectionsMeta().map(meta => {
    const isOpen = Object.prototype.hasOwnProperty.call(prevStates, meta.id)
      ? prevStates[meta.id]
      : meta.defaultOpen;
    return buildSectionShell(meta, counts[meta.id], builders[meta.id](), isOpen);
  }).join("");

  document.getElementById("footer-text").textContent =
    `${data.meta.footerNote} ${t.updatedLabel} ${data.meta.lastReviewDate}.`;
}

function observeSections() {
  if (!("IntersectionObserver" in window)) return;
  if (activeSectionObserver) {
    activeSectionObserver.disconnect();
  }
  const navLinks = Array.from(document.querySelectorAll("[data-nav-target]"));
  const setActive = (id) => {
    navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("data-nav-target") === id));
  };
  activeSectionObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length > 0) {
      setActive(visible[0].target.id);
    }
  }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

  getSectionsMeta().forEach(s => {
    const el = document.getElementById(s.id);
    if (el) activeSectionObserver.observe(el);
  });
}

function renderFullApp(preserveStates) {
  const t = getStrings();
  updateStaticChrome();
  renderNavigation();
  renderHero();
  renderAllSections(preserveStates);
  bindFilterGroup("data-skill-filter", "#skills-grid .skill-group-card", "data-skill-category", t.skillsAll);
  bindFilterGroup("data-project-filter", "#projects-grid .project-card", "data-project-category", t.projectsAll);
  bindFilterGroup("data-cert-filter", "#certs-grid .cert-card", "data-cert-type", t.certsAll);
  updateToggleAllLabels();
  observeSections();
}

/* ========================================================================
   BLOCO 4: INTERATIVIDADE (ACORDEÃO, TEMA, IDIOMA, FILTROS, COPIAR, NAV)
   ======================================================================== */
function setSectionOpen(sectionId, shouldOpen) {
  const btn = document.querySelector(`.section-toggle[data-section-id="${sectionId}"]`);
  const panel = document.getElementById(`panel-${sectionId}`);
  if (!btn || !panel) return;
  const inner = panel.querySelector(".section-panel-inner");
  btn.setAttribute("aria-expanded", String(shouldOpen));
  panel.classList.toggle("is-open", shouldOpen);
  if (inner) {
    if (shouldOpen) {
      inner.removeAttribute("inert");
    } else {
      inner.setAttribute("inert", "");
    }
  }
  updateToggleAllLabels();
}

function areAllMainSectionsOpen() {
  const toggles = Array.from(document.querySelectorAll(".section-toggle"));
  return toggles.every(t => t.getAttribute("aria-expanded") === "true");
}

function updateToggleAllLabels() {
  const t = getStrings();
  const allOpen = areAllMainSectionsOpen();
  const text = allOpen ? t.collapseAll : t.expandAll;
  const desktopLabel = document.getElementById("toggle-all-label");
  const mobileLabel = document.getElementById("toggle-all-label-mobile");
  if (desktopLabel) desktopLabel.textContent = text;
  if (mobileLabel) mobileLabel.textContent = text;
}

function toggleAllSections() {
  const openAll = !areAllMainSectionsOpen();
  getSectionsMeta().forEach(s => setSectionOpen(s.id, openAll));
}

/* Tema claro / escuro com persistência em localStorage */
const THEME_KEY = "mc_cv_theme";

function updateThemeLabels() {
  const t = getStrings();
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const isDark = current === "dark";
  const btn = document.getElementById("btn-theme");
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  if (btn) {
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", isDark ? t.themeBtnAriaLight : t.themeBtnAriaDark);
  }
  if (icon) icon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
  if (label) label.textContent = isDark ? t.themeLight : t.themeDark;
}

function applyTheme(theme, persist) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", resolved);
  if (persist) {
    try {
      localStorage.setItem(THEME_KEY, resolved);
    } catch (e) {
      // Ignora caso localStorage esteja bloqueado pelo navegador
    }
  }
  updateThemeLabels();
}

function initTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current, false);

  document.getElementById("btn-theme").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  if (window.matchMedia) {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event) => {
      try {
        if (!localStorage.getItem(THEME_KEY)) {
          applyTheme(event.matches ? "dark" : "light", false);
        }
      } catch (e) {
        applyTheme(event.matches ? "dark" : "light", false);
      }
    };
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", onSystemChange);
    }
  }
}

/* Seletor de idioma PT / EN */
function initLanguageSwitcher() {
  document.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-lang-btn]");
    if (!btn) return;
    const targetLang = btn.getAttribute("data-lang-btn");
    if (!targetLang || targetLang === getLang()) return;
    window.CV_I18N.setLang(targetLang, { persist: true, userInitiated: true });
  });

  document.addEventListener("cv:langchange", (event) => {
    renderFullApp(true);
    if (event.detail && event.detail.userInitiated) {
      showToast(getStrings().toastLangChanged);
    }
  });
}

/* Filtros genéricos */
function bindFilterGroup(buttonAttr, itemSelector, itemAttr, allValue) {
  const buttons = Array.from(document.querySelectorAll(`[${buttonAttr}]`));
  const items = Array.from(document.querySelectorAll(itemSelector));
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute(buttonAttr);
      buttons.forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      items.forEach(el => {
        const match = selected === allValue || el.getAttribute(itemAttr) === selected;
        el.style.display = match ? "" : "none";
        el.setAttribute("data-filtered-out", String(!match));
      });
    });
  });
}

/* Copiar contato */
function initCopyButtons() {
  document.getElementById("sections-root").addEventListener("click", async (event) => {
    const copyBtn = event.target.closest(".copy-btn");
    if (!copyBtn) return;
    const value = copyBtn.getAttribute("data-copy");
    if (!value) return;
    const t = getStrings();

    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        copied = true;
      } catch (e) {
        copied = false;
      }
    }
    if (!copied) {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        copied = document.execCommand("copy");
      } catch (e) {
        copied = false;
      }
      document.body.removeChild(textarea);
    }

    if (copied) {
      const original = copyBtn.textContent;
      copyBtn.textContent = t.copiedLabel;
      copyBtn.classList.add("copied");
      showToast(`${t.toastCopiedPrefix}${value}`);
      window.setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.classList.remove("copied");
      }, 1800);
    } else {
      showToast(t.toastCopyFailed);
    }
  });
}

/* Menu móvel, barra de progresso e destaque de seção ativa */
function initNavigationAndScroll() {
  const mobileBtn = document.getElementById("btn-mobile-menu");
  const drawer = document.getElementById("mobile-drawer");

  function closeDrawer() {
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileBtn.setAttribute("aria-label", getStrings().mobileMenuOpenAria);
  }

  mobileBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    const t = getStrings();
    drawer.setAttribute("aria-hidden", String(!isOpen));
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileBtn.setAttribute("aria-label", isOpen ? t.mobileMenuCloseAria : t.mobileMenuOpenAria);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
      mobileBtn.focus();
    }
  });

  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const targetId = anchor.getAttribute("href").slice(1);
    if (!targetId) return;
    if (getSectionsMeta().some(s => s.id === targetId)) {
      setSectionOpen(targetId, true);
    }
    if (drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  const progressBar = document.getElementById("reading-progress");
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();
}

function initPrint() {
  const printAction = () => window.print();
  document.getElementById("btn-print").addEventListener("click", printAction);
  document.getElementById("btn-print-mobile").addEventListener("click", printAction);
}

function initAccordions() {
  document.getElementById("sections-root").addEventListener("click", (event) => {
    const btn = event.target.closest(".section-toggle");
    if (!btn) return;
    const sectionId = btn.getAttribute("data-section-id");
    const isExpanded = btn.getAttribute("aria-expanded") === "true";
    setSectionOpen(sectionId, !isExpanded);
  });

  document.getElementById("btn-toggle-all").addEventListener("click", toggleAllSections);
  document.getElementById("btn-toggle-all-mobile").addEventListener("click", toggleAllSections);
  updateToggleAllLabels();
}

/* Inicialização principal */
document.addEventListener("DOMContentLoaded", () => {
  if (typeof window.CV_I18N === "undefined" || !getData()) {
    console.error("Dados ou módulo i18n não encontrados. Verifique o carregamento de data.js, data-en.js e i18n.js antes de app.js.");
    return;
  }

  initTheme();
  renderFullApp(false);
  initAccordions();
  initCopyButtons();
  initNavigationAndScroll();
  initLanguageSwitcher();
  initPrint();
});
