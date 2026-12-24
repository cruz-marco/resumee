"use strict";

/* ========================================================================
   BLOCO 1: CONFIGURAÇÃO DE SEÇÕES & NAVEGAÇÃO
   ======================================================================== */
const SECTIONS_META = [
  { id: "perfil", index: "01", navLabel: "Perfil", title: "Apresentação & Perfil Profissional", subtitle: "Resumo da trajetória, visão técnica e diferenciais", defaultOpen: true },
  { id: "contato", index: "02", navLabel: "Contato", title: "Informações de Contato & Perfis", subtitle: "Canais diretos, disponibilidade e links profissionais", defaultOpen: true },
  { id: "competencias", index: "03", navLabel: "Competências", title: "Competências, Habilidades & Idiomas", subtitle: "Organizadas por área técnica, gestão e idiomas", defaultOpen: true },
  { id: "experiencia", index: "04", navLabel: "Experiência", title: "Experiência Profissional", subtitle: "Linha do tempo em ordem cronológica inversa", defaultOpen: true },
  { id: "projetos", index: "05", navLabel: "Projetos", title: "Projetos Profissionais & Acadêmicos", subtitle: "Entregas práticas em dados, automação e infraestrutura", defaultOpen: true },
  { id: "formacao", index: "06", navLabel: "Formação", title: "Formação Acadêmica", subtitle: "Graduação e pós-graduação (ordem cronológica inversa)", defaultOpen: true },
  { id: "certificacoes", index: "07", navLabel: "Certificações", title: "Cursos & Certificações", subtitle: "Certificações profissionais, formação livre, proficiência e cursos", defaultOpen: true }
];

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
  if (norm.includes("avan")) return "lvl-avancado";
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

function renderNavigation() {
  const desktopNav = document.getElementById("desktop-nav-links");
  const mobileNav = document.getElementById("mobile-nav-links");
  const itemsHtml = SECTIONS_META.map(s =>
    `<li><a href="#${s.id}" data-nav-target="${s.id}">${escapeHtml(s.navLabel)}</a></li>`
  ).join("");
  desktopNav.innerHTML = itemsHtml;
  mobileNav.innerHTML = itemsHtml;
}

function renderPhotoPlaceholder(container, photo) {
  container.innerHTML = `
    <div class="photo-placeholder" role="img" aria-label="Espaço reservado para fotografia pessoal de ${escapeHtml(RESUME_DATA.profile.fullName)}">
      <div class="photo-placeholder-monogram" aria-hidden="true">${escapeHtml(photo.initials || "MC")}</div>
      <span class="photo-placeholder-caption">${escapeHtml(photo.placeholderLabel || "Foto de perfil")}</span>
    </div>
  `;
}

function renderHero() {
  const p = RESUME_DATA.profile;
  const photoSlot = document.getElementById("profile-photo-slot");
  if (p.photo && p.photo.src && p.photo.src.trim() !== "") {
    const img = document.createElement("img");
    img.src = p.photo.src.trim();
    img.alt = p.photo.alt || `Fotografia de ${p.fullName}`;
    img.loading = "eager";
    img.addEventListener("error", () => renderPhotoPlaceholder(photoSlot, p.photo));
    photoSlot.innerHTML = "";
    photoSlot.appendChild(img);
  } else {
    renderPhotoPlaceholder(photoSlot, p.photo);
  }

  const emailContact = RESUME_DATA.contact.find(c => c.id === "email");
  const heroIdentity = document.getElementById("hero-identity");
  heroIdentity.innerHTML = `
    <div class="hero-eyebrow"><span class="dot" aria-hidden="true"></span>${escapeHtml(p.eyebrow)}</div>
    <h1 class="hero-name">${escapeHtml(p.fullName)}</h1>
    <p class="hero-role">${escapeHtml(p.title)}</p>
    <div class="hero-meta-row">
      <span class="hero-meta-item">${ICONS.map}<span>${escapeHtml(p.location)}</span></span>
      ${p.workModels ? `<span class="hero-meta-item">${ICONS.check}<span>${escapeHtml(p.workModels)}${p.availabilityNote ? ` · ${escapeHtml(p.availabilityNote)}` : ""}</span></span>` : ""}
      <span class="hero-meta-item">${ICONS.globe}<span>Português (Nativo) · Inglês (Avançado · B2) · Espanhol (Intermediário)</span></span>
      ${emailContact ? `<span class="hero-meta-item">${ICONS.mail}<a href="${escapeHtml(emailContact.href)}">${escapeHtml(emailContact.value)}</a></span>` : ""}
    </div>
    <div class="hero-pillars" aria-label="Principais áreas de atuação">
      ${p.pillars.map(item => `<span class="pillar-chip">${escapeHtml(item)}</span>`).join("")}
    </div>
    <div class="hero-cta-row">
      <a href="#contato" class="cta-btn primary">${ICONS.mail}<span>Entrar em contato</span></a>
      <a href="#projetos" class="cta-btn"><span>Explorar projetos</span></a>
      <a href="#certificacoes" class="cta-btn">
        <span>Ver certificações</span>
      </a>
    </div>
  `;
}

function buildSectionShell(meta, countLabel, bodyHtml) {
  const openAttr = meta.defaultOpen ? "true" : "false";
  const openClass = meta.defaultOpen ? " is-open" : "";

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
        <div class="section-panel-inner"${meta.defaultOpen ? "" : " inert"}>
          <div class="section-body">${bodyHtml}</div>
        </div>
      </div>
    </section>
  `;
}

function renderPerfilBody() {
  const p = RESUME_DATA.profile;
  return `
    <div class="profile-layout">
      <div class="profile-text">
        <blockquote class="quote-lead">${escapeHtml(p.quote)}</blockquote>
        ${p.summaryParagraphs.map(txt => `<p>${escapeHtml(txt)}</p>`).join("")}
      </div>
      <aside class="highlights-box" aria-label="Principais diferenciais">
        <h3>Diferenciais Consolidados</h3>
        <ul class="highlights-list">
          ${p.differentials.map(item => `<li>${ICONS.check}<span>${escapeHtml(item)}</span></li>`).join("")}
        </ul>
      </aside>
    </div>
  `;
}

function renderContatoBody() {
  const cards = RESUME_DATA.contact.map(item => {
    const valueHtml = item.href
      ? `<a href="${escapeHtml(item.href)}" class="contact-value"${item.external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${escapeHtml(item.value)}${item.external ? ` ${ICONS.external}` : ""}</a>`
      : `<span class="contact-value">${escapeHtml(item.value)}</span>`;
    const copyBtn = item.copyable
      ? `<button type="button" class="copy-btn" data-copy="${escapeHtml(item.value)}" aria-label="Copiar ${escapeHtml(item.label)}">Copiar</button>`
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
  const uniqueFilters = ["Todas", ...new Set(RESUME_DATA.skillCategories.map(c => c.filter))];
  const filtersHtml = uniqueFilters.map((f, idx) =>
    `<button type="button" class="filter-chip${idx === 0 ? " active" : ""}" data-skill-filter="${escapeHtml(f)}" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(f)}</button>`
  ).join("");

  const groupsHtml = RESUME_DATA.skillCategories.map(cat => `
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

  const langsHtml = RESUME_DATA.languages.map(l => `
    <div class="lang-card">
      <div class="lang-name">
        <span>${escapeHtml(l.name)}</span>
        <span class="lang-level">${escapeHtml(l.level)}</span>
      </div>
      <p class="lang-note">${escapeHtml(l.note)}</p>
    </div>
  `).join("");

  return `
    <div class="filter-bar" role="group" aria-label="Filtrar competências por categoria">${filtersHtml}</div>
    <div class="level-legend">
      <strong>Referência de níveis (autoavaliação profissional, sem barras percentuais):</strong>
      <span class="legend-item"><span class="skill-tag lvl-avancado">Avançado</span></span>
      <span class="legend-item"><span class="skill-tag lvl-intermediario">Intermediário</span></span>
      <span class="legend-item"><span class="skill-tag lvl-basico">Básico</span></span>
      <span class="legend-item"><span class="skill-tag">Sem nível declarado</span></span>
    </div>
    <div class="skills-grid" id="skills-grid">${groupsHtml}</div>
    <div class="languages-strip">
      <h3>Idiomas</h3>
      <div class="languages-grid">${langsHtml}</div>
    </div>
  `;
}

function renderExperienciaBody() {
  const items = RESUME_DATA.experiences.map(exp => {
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
      ? `<div class="exp-tech-row">${exp.tech.map(t => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}</div>`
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
  const uniqueFilters = ["Todos", ...new Set(RESUME_DATA.projects.map(p => p.category))];
  const filtersHtml = uniqueFilters.map((f, idx) =>
    `<button type="button" class="filter-chip${idx === 0 ? " active" : ""}" data-project-filter="${escapeHtml(f)}" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(f)}</button>`
  ).join("");

  const cardsHtml = RESUME_DATA.projects.map(proj => {
    const deliverablesHtml = proj.deliverables && proj.deliverables.length
      ? `<ul class="project-list">${proj.deliverables.map(d => `<li>${escapeHtml(d)}</li>`).join("")}</ul>`
      : "";
    const linkHtml = proj.link
      ? `<a href="${escapeHtml(proj.link)}" target="_blank" rel="noopener noreferrer" class="cert-verify">Acessar projeto ${ICONS.external}</a>`
      : `<span class="cert-info">Projeto corporativo / acadêmico sem link público disponível.</span>`;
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
        <p class="project-field"><strong>Objetivo:</strong> ${escapeHtml(proj.objective)}</p>
        <p class="project-field"><strong>Participação:</strong> ${escapeHtml(proj.role)}</p>
        ${deliverablesHtml}
        <p class="project-field"><strong>Resultados:</strong> ${escapeHtml(proj.results)}</p>
        ${proj.note ? `<div class="inline-note">${escapeHtml(proj.note)}</div>` : ""}
        <div class="project-footer">
          <div class="tags-wrap">
            ${proj.tech.map(t => `<span class="mini-tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          ${linkHtml}
        </div>
      </article>
    `;
  }).join("");

  return `
    <div class="filter-bar" role="group" aria-label="Filtrar projetos por contexto">${filtersHtml}</div>
    <div class="projects-grid" id="projects-grid">${cardsHtml}</div>
  `;
}

function renderFormacaoBody() {
  const items = RESUME_DATA.education.map(edu => `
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
  const types = ["Todos", "Certificação Profissional", "Formação Livre / Especialização", "Proficiência em Idiomas", "Curso Livre / Treinamento"];
  const filtersHtml = types.map((t, idx) =>
    `<button type="button" class="filter-chip${idx === 0 ? " active" : ""}" data-cert-filter="${escapeHtml(t)}" aria-pressed="${idx === 0 ? "true" : "false"}">${escapeHtml(t)}</button>`
  ).join("");

  const cards = RESUME_DATA.certifications.map(cert => {
    const badgeTone = cert.verified
      ? (cert.type === "Certificação Profissional" ? "ok" : (cert.type === "Formação Livre / Especialização" || cert.type === "Proficiência em Idiomas" ? "ok" : "info"))
      : "warn";
    const statusText = cert.verified ? "Comprovado" : "Não confirmado";
    const verifyHtml = cert.verifyUrl
      ? `<a href="${escapeHtml(cert.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="cert-verify">Verificar credencial oficial ${ICONS.external}</a>`
      : "";
    const codeHtml = cert.code
      ? `<div class="cert-code">Registro: ${escapeHtml(cert.code)}</div>`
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
          <strong>Data:</strong> ${escapeHtml(cert.date)} · <strong>Carga:</strong> ${escapeHtml(cert.hours)} · <strong>Validade:</strong> ${escapeHtml(cert.validity)}
        </div>
        <p class="cert-modules">${escapeHtml(cert.details)}</p>
        ${codeHtml}
        ${verifyHtml}
      </article>
    `;
  }).join("");

  return `
    <div class="cert-meta-bar">
      <strong>Critério de organização:</strong> Certificações profissionais, formação livre, avaliação de proficiência em idiomas e cursos livres / treinamentos estão explicitamente separados e ordenados em ordem cronológica inversa dentro de cada categoria. Nenhum certificado listado apresenta data de expiração.
    </div>
    <div class="filter-bar" role="group" aria-label="Filtrar certificações por tipo">${filtersHtml}</div>
    <div class="certs-grid" id="certs-grid">${cards}</div>
  `;
}

function renderAllSections() {
  const root = document.getElementById("sections-root");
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
    contato: `${RESUME_DATA.contact.length} canais`,
    competencias: `${RESUME_DATA.skillCategories.length} grupos`,
    experiencia: `${RESUME_DATA.experiences.length} registros`,
    projetos: `${RESUME_DATA.projects.length} itens`,
    formacao: `${RESUME_DATA.education.length} formações`,
    certificacoes: `${RESUME_DATA.certifications.length} registros`
  };

  root.innerHTML = SECTIONS_META.map(meta =>
    buildSectionShell(meta, counts[meta.id], builders[meta.id]())
  ).join("");

  document.getElementById("footer-text").textContent =
    `${RESUME_DATA.meta.footerNote} Atualizado em: ${RESUME_DATA.meta.lastReviewDate}.`;
}

/* ========================================================================
   BLOCO 4: INTERATIVIDADE (ACORDEÃO, TEMA, FILTROS, COPIAR, NAVEGAÇÃO)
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
  const allOpen = areAllMainSectionsOpen();
  const text = allOpen ? "Recolher tudo" : "Expandir tudo";
  const desktopLabel = document.getElementById("toggle-all-label");
  const mobileLabel = document.getElementById("toggle-all-label-mobile");
  if (desktopLabel) desktopLabel.textContent = text;
  if (mobileLabel) mobileLabel.textContent = text;
}

function toggleAllSections() {
  const openAll = !areAllMainSectionsOpen();
  SECTIONS_META.forEach(s => setSectionOpen(s.id, openAll));
}

/* Tema claro / escuro com persistência em localStorage */
const THEME_KEY = "mc_cv_theme";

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
  const btn = document.getElementById("btn-theme");
  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  const isDark = resolved === "dark";
  if (btn) btn.setAttribute("aria-pressed", String(isDark));
  if (icon) icon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
  if (label) label.textContent = isDark ? "Claro" : "Escuro";
  if (btn) btn.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
}

function initTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  applyTheme(current, false);

  document.getElementById("btn-theme").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next, true);
  });

  // Atualiza automaticamente apenas se o visitante não salvou uma preferência manual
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
      copyBtn.textContent = "Copiado";
      copyBtn.classList.add("copied");
      showToast(`Copiado: ${value}`);
      window.setTimeout(() => {
        copyBtn.textContent = original;
        copyBtn.classList.remove("copied");
      }, 1800);
    } else {
      showToast("Não foi possível copiar automaticamente.");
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
    mobileBtn.setAttribute("aria-label", "Abrir menu de navegação");
  }

  mobileBtn.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    drawer.setAttribute("aria-hidden", String(!isOpen));
    mobileBtn.setAttribute("aria-expanded", String(isOpen));
    mobileBtn.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      closeDrawer();
      mobileBtn.focus();
    }
  });

  // Ao clicar em um link de seção, abre automaticamente a seção caso esteja recolhida
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const targetId = anchor.getAttribute("href").slice(1);
    if (!targetId) return;
    if (SECTIONS_META.some(s => s.id === targetId)) {
      setSectionOpen(targetId, true);
    }
    if (drawer.classList.contains("open")) {
      closeDrawer();
    }
  });

  // Progresso de leitura
  const progressBar = document.getElementById("reading-progress");
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressBar.style.width = `${pct.toFixed(1)}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // Destaque da seção visível no menu
  if ("IntersectionObserver" in window) {
    const navLinks = Array.from(document.querySelectorAll("[data-nav-target]"));
    const setActive = (id) => {
      navLinks.forEach(a => a.classList.toggle("active", a.getAttribute("data-nav-target") === id));
    };
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length > 0) {
        setActive(visible[0].target.id);
      }
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

    SECTIONS_META.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
  }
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
  if (typeof RESUME_DATA === "undefined") {
    console.error("RESUME_DATA não encontrado. Verifique se ./statics/data.js é carregado antes de ./statics/app.js.");
    return;
  }

  renderNavigation();
  renderHero();
  renderAllSections();
  initTheme();
  initAccordions();
  bindFilterGroup("data-skill-filter", "#skills-grid .skill-group-card", "data-skill-category", "Todas");
  bindFilterGroup("data-project-filter", "#projects-grid .project-card", "data-project-category", "Todos");
  bindFilterGroup("data-cert-filter", "#certs-grid .cert-card", "data-cert-type", "Todos");
  initCopyButtons();
  initNavigationAndScroll();
  initPrint();
});