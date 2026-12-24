(function () {
  "use strict";

  var ORIGINAL_TITLE = document.title;
  var currentView = "full";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getSummaryConfig() {
    if (typeof SUMMARY_CONFIG !== "undefined" && SUMMARY_CONFIG) {
      return SUMMARY_CONFIG;
    }
    return {
      includeBasicSkills: false,
      showProjectRole: false,
      showExperienceSummary: { "quality-digital-bmte": false },
      highlightCertTitles: []
    };
  }

  function isBasic(level) {
    if (!level) return false;
    var norm = level.toLowerCase();
    return norm.indexOf("bás") !== -1 || norm.indexOf("bas") !== -1;
  }

  function isAdvanced(level) {
    if (!level) return false;
    return level.toLowerCase().indexOf("avan") !== -1;
  }

  function formatSkillsLine(items, includeBasic) {
    var filtered = includeBasic
      ? items
      : items.filter(function (s) { return !isBasic(s.level); });

    if (!filtered.length) return "";

    return filtered.map(function (s) {
      var label = esc(s.name);
      if (isAdvanced(s.level)) {
        return '<span class="sum-skill-adv">' + label + "</span>";
      }
      return label;
    }).join(" · ");
  }

  function renderHero(data) {
    var p = data.profile;
    var contacts = data.contact || [];
    var photo = p.photo || {};

    var photoHtml = photo.src && photo.src.trim() !== ""
      ? '<img src="' + esc(photo.src.trim()) + '" alt="' + esc(photo.alt || p.fullName) + '" data-sum-fallback="' + esc(photo.initials || "MC") + '">'
      : '<span class="sum-photo-initials">' + esc(photo.initials || "MC") + "</span>";

    var contactHtml = contacts.map(function (c) {
      if (c.id === "location") return "";
      var content = c.href
        ? '<a href="' + esc(c.href) + '"' + (c.external ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + esc(c.value) + "</a>"
        : "<span>" + esc(c.value) + "</span>";
      return "<div><strong>" + esc(c.label) + ":</strong> " + content + "</div>";
    }).join("");

    var availability = [p.location, p.workModels, p.availabilityNote].filter(Boolean).join(" · ");

    return (
      '<header class="sum-hero">' +
        '<div class="sum-photo">' + photoHtml + "</div>" +
        "<div>" +
          '<h1 class="sum-name">' + esc(p.fullName) + "</h1>" +
          '<p class="sum-role">' + esc(p.title) + "</p>" +
          '<div class="sum-meta">' + esc(availability) + "</div>" +
        "</div>" +
        '<div class="sum-contact-strip">' + contactHtml + "</div>" +
      "</header>"
    );
  }

  function renderRunningHeader(data, label) {
    return (
      '<div class="sum-running-header">' +
        "<strong>" + esc(data.profile.fullName) + "</strong>" +
        "<span>" + esc(label) + "</span>" +
      "</div>"
    );
  }

  function renderPage1(data, cfg) {
    var p = data.profile;

    var diffHtml = (p.differentials || []).map(function (d) {
      return "<li>" + esc(d) + "</li>";
    }).join("");

    var skillCards = (data.skillCategories || []).map(function (cat) {
      var isFullRow = cat.id === "comportamentais";
      var line = formatSkillsLine(cat.items || [], cfg.includeBasicSkills);
      if (!line) return "";
      return (
        '<div class="sum-skill-box' + (isFullRow ? " full-row" : "") + '">' +
          '<h3 class="sum-skill-title">' + esc(cat.title) + "</h3>" +
          '<p class="sum-skill-items">' + line + "</p>" +
        "</div>"
      );
    }).join("");

    var langsHtml = (data.languages || []).map(function (l) {
      return (
        '<div class="sum-lang-card">' +
          '<div class="sum-lang-head"><span>' + esc(l.name) + "</span><span>" + esc(l.level) + "</span></div>" +
          "<div>" + esc(l.note) + "</div>" +
        "</div>"
      );
    }).join("");

    var skillsNote = cfg.includeBasicSkills
      ? "Itens em <strong>negrito</strong> indicam nível Avançado; demais itens correspondem aos níveis Intermediário, Básico ou sem nível declarado."
      : "Itens em <strong>negrito</strong> indicam nível Avançado; demais itens correspondem ao nível Intermediário (ou sem nível declarado). Conhecimentos básicos constam na versão completa.";

    return (
      '<article class="summary-sheet" id="summary-page-1">' +
        '<div class="summary-page-label">Página 1 de 3 · Prévia A4</div>' +
        renderHero(data) +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">01</span>Perfil Profissional</h2>' +
          '<blockquote class="sum-quote">' + esc(p.quote) + "</blockquote>" +
          (p.summaryParagraphs || []).map(function (t) {
            return '<p class="sum-paragraph">' + esc(t) + "</p>";
          }).join("") +
          '<ul class="sum-diff-grid">' + diffHtml + "</ul>" +
        "</section>" +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">02</span>Competências Técnicas &amp; Idiomas</h2>' +
          '<div class="sum-skills-grid">' + skillCards + "</div>" +
          '<p class="sum-note">' + skillsNote + "</p>" +
          '<div class="sum-langs-grid">' + langsHtml + "</div>" +
        "</section>" +
      "</article>"
    );
  }

  function renderPage2(data, cfg) {
    var expHtml = (data.experiences || []).map(function (exp) {
      var showSummary = true;
      if (cfg.showExperienceSummary && Object.prototype.hasOwnProperty.call(cfg.showExperienceSummary, exp.id)) {
        showSummary = Boolean(cfg.showExperienceSummary[exp.id]);
      }

      var bulletsHtml = exp.bullets && exp.bullets.length
        ? '<ul class="sum-bullets">' + exp.bullets.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") + "</ul>"
        : "";

      var subrolesHtml = exp.subroles && exp.subroles.length
        ? '<div class="sum-subroles">' + exp.subroles.map(function (sr) {
            return (
              '<div class="sum-subrole">' +
                '<div class="sum-subrole-head"><span>' + esc(sr.title) + "</span><span>" + esc(sr.period) + "</span></div>" +
                "<div>" + esc(sr.description) + "</div>" +
              "</div>"
            );
          }).join("") + "</div>"
        : "";

      var techHtml = exp.tech && exp.tech.length
        ? '<div class="sum-tech-line"><strong>Stack / Foco:</strong> ' + esc(exp.tech.join(" · ")) + "</div>"
        : "";

      return (
        '<div class="sum-exp-card">' +
          '<div class="sum-exp-head">' +
            "<div>" +
              '<h3 class="sum-exp-role">' + esc(exp.role) + "</h3>" +
              '<div class="sum-exp-company">' + esc(exp.company) + "</div>" +
              (exp.client ? '<div class="sum-exp-client">' + esc(exp.client) + "</div>" : "") +
            "</div>" +
            '<div class="sum-exp-meta"><strong>' + esc(exp.period) + "</strong><span>" + esc(exp.location) + "</span></div>" +
          "</div>" +
          (showSummary && exp.summary ? '<p class="sum-exp-summary">' + esc(exp.summary) + "</p>" : "") +
          bulletsHtml +
          subrolesHtml +
          techHtml +
        "</div>"
      );
    }).join("");

    var projHtml = (data.projects || []).map(function (proj) {
      var toneClass = proj.statusBadge && proj.statusBadge.tone === "info" ? " info" : "";
      var linkHtml = proj.link
        ? '<a href="' + esc(proj.link) + '" target="_blank" rel="noopener noreferrer" class="sum-proj-link">Repositório: ' + esc(proj.link.replace(/^https?:\/\//, "")) + "</a>"
        : "";

      return (
        '<div class="sum-proj-card">' +
          '<div class="sum-proj-top">' +
            "<div>" +
              '<div class="sum-proj-context">' + esc(proj.context) + "</div>" +
              '<h3 class="sum-proj-title">' + esc(proj.title) + "</h3>" +
            "</div>" +
            '<span class="sum-badge' + toneClass + '">' + esc(proj.statusBadge ? proj.statusBadge.text : "") + "</span>" +
          "</div>" +
          '<p class="sum-proj-text">' + esc(proj.description) + "</p>" +
          (cfg.showProjectRole && proj.role ? '<p class="sum-proj-text"><strong>Participação:</strong> ' + esc(proj.role) + "</p>" : "") +
          '<p class="sum-proj-text"><strong>Resultados:</strong> ' + esc(proj.results) + "</p>" +
          '<div class="sum-proj-footer">' +
            '<div class="sum-tech-line"><strong>Tecnologias:</strong> ' + esc((proj.tech || []).join(" · ")) + "</div>" +
            linkHtml +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<article class="summary-sheet" id="summary-page-2">' +
        '<div class="summary-page-label">Página 2 de 3 · Prévia A4</div>' +
        renderRunningHeader(data, "Currículo Resumido · Experiência & Projetos") +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">03</span>Experiência Profissional</h2>' +
          '<div class="sum-exp-list">' + expHtml + "</div>" +
        "</section>" +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">04</span>Projetos Profissionais &amp; Acadêmicos</h2>' +
          '<div class="sum-projects-grid">' + projHtml + "</div>" +
        "</section>" +
      "</article>"
    );
  }

  function renderPage3(data, cfg) {
    var eduHtml = (data.education || []).map(function (edu) {
      return (
        '<div class="sum-edu-card">' +
          '<div class="sum-edu-head">' +
            "<div>" +
              '<h3 class="sum-edu-degree">' + esc(edu.degree) + "</h3>" +
              '<div class="sum-edu-inst">' + esc(edu.institution) + " · " + esc(edu.level) + "</div>" +
            "</div>" +
            '<div class="sum-edu-period"><div>' + esc(edu.period) + '</div><span class="sum-badge">' + esc(edu.status ? edu.status.text : "") + "</span></div>" +
          "</div>" +
          '<p class="sum-edu-details">' + esc(edu.details) + "</p>" +
        "</div>"
      );
    }).join("");

    var allCerts = data.certifications || [];
    var picked = [];

    if (cfg.highlightCertTitles && cfg.highlightCertTitles.length) {
      cfg.highlightCertTitles.forEach(function (title) {
        var found = allCerts.find(function (c) { return c.title === title; });
        if (found) picked.push(found);
      });
    }
    if (!picked.length) {
      picked = allCerts.slice(0, 12);
    }

    var remaining = Math.max(0, allCerts.length - picked.length);

    var certsHtml = picked.map(function (cert) {
      var toneClass = cert.type === "Curso Livre / Treinamento" ? " info" : "";
      var linkHtml = cert.verifyUrl
        ? '<a href="' + esc(cert.verifyUrl) + '" target="_blank" rel="noopener noreferrer" class="sum-cert-link">Verificar credencial oficial</a>'
        : "";
      return (
        '<div class="sum-cert-card">' +
          '<div class="sum-cert-top">' +
            '<span class="sum-badge' + toneClass + '">' + esc(cert.type) + "</span>" +
            '<span class="sum-cert-meta">' + esc(cert.hours) + "</span>" +
          "</div>" +
          '<h3 class="sum-cert-title">' + esc(cert.title) + "</h3>" +
          '<div class="sum-cert-issuer">' + esc(cert.issuer) + "</div>" +
          '<div class="sum-cert-meta"><strong>Data:</strong> ' + esc(cert.date) + "</div>" +
          (cert.code ? '<div class="sum-cert-code">Reg.: ' + esc(cert.code) + "</div>" : "") +
          linkHtml +
        "</div>"
      );
    }).join("");

    var remainingNote = remaining > 0
      ? '<div class="sum-callout"><strong>Histórico completo de qualificações:</strong> Além das ' +
        picked.length + " credenciais principais acima, a versão completa deste currículo reúne mais " +
        remaining + " cursos livres e treinamentos verificáveis (incluindo módulos de LGPD/Proteção de Dados, Compliance, SQL, Python, Java, Machine Learning, Gestão de Riscos ISO 31000, Gestão de Contratos e Documentos), todos sem expiração informada.</div>"
      : "";

    var meta = data.meta || {};

    return (
      '<article class="summary-sheet" id="summary-page-3">' +
        '<div class="summary-page-label">Página 3 de 3 · Prévia A4</div>' +
        renderRunningHeader(data, "Currículo Resumido · Formação & Certificações") +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">05</span>Formação Acadêmica</h2>' +
          '<div class="sum-edu-list">' + eduHtml + "</div>" +
        "</section>" +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">06</span>Certificações &amp; Formações em Destaque</h2>' +
          '<p class="sum-note">Seleção das principais certificações profissionais, formação livre, proficiência em inglês e cursos estratégicos (versão completa contém todos os ' + allCerts.length + " registros).</p>" +
          '<div class="sum-certs-grid">' + certsHtml + "</div>" +
          remainingNote +
        "</section>" +

        '<footer class="sum-footer">' +
          "<span>" + esc(data.profile.fullName) + " · Versão resumida (3 páginas)</span>" +
          "<span>Atualizado em: " + esc(meta.lastReviewDate || "") + "</span>" +
        "</footer>" +
      "</article>"
    );
  }

  function renderSummary() {
    var root = document.getElementById("summary-view");
    if (!root || typeof RESUME_DATA === "undefined") return;

    var cfg = getSummaryConfig();
    root.innerHTML =
      '<div class="summary-toolbar">' +
        "<div><strong>Versão resumida (prévia A4 · 3 páginas)</strong> — ideal para envio rápido e impressão.</div>" +
        '<div class="summary-toolbar-actions">' +
          '<button type="button" class="sum-tool-btn" id="btn-summary-back">Voltar à versão completa</button>' +
          '<button type="button" class="sum-tool-btn primary" id="btn-summary-print">Imprimir / Salvar PDF</button>' +
        "</div>" +
      "</div>" +
      renderPage1(RESUME_DATA, cfg) +
      renderPage2(RESUME_DATA, cfg) +
      renderPage3(RESUME_DATA, cfg);

    // Fallback caso a imagem local não carregue
    var img = root.querySelector("img[data-sum-fallback]");
    if (img) {
      img.addEventListener("error", function () {
        var span = document.createElement("span");
        span.className = "sum-photo-initials";
        span.textContent = img.getAttribute("data-sum-fallback") || "MC";
        img.replaceWith(span);
      });
    }

    var backBtn = document.getElementById("btn-summary-back");
    var printBtn = document.getElementById("btn-summary-print");
    if (backBtn) backBtn.addEventListener("click", function () { setView("full"); });
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
  }

  function closeMobileDrawer() {
    var drawer = document.getElementById("mobile-drawer");
    var mobileBtn = document.getElementById("btn-mobile-menu");
    if (drawer && drawer.classList.contains("open")) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (mobileBtn) {
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileBtn.setAttribute("aria-label", "Abrir menu de navegação");
    }
  }

  function setView(mode) {
    currentView = mode === "summary" ? "summary" : "full";
    var isSummary = currentView === "summary";
    var summaryRoot = document.getElementById("summary-view");
    var btnFull = document.getElementById("btn-view-full");
    var btnSummary = document.getElementById("btn-view-summary");
    var btnMobile = document.getElementById("btn-view-toggle-mobile");

    document.documentElement.setAttribute("data-cv-view", currentView);
    if (summaryRoot) summaryRoot.hidden = !isSummary;

    if (btnFull) {
      btnFull.classList.toggle("active", !isSummary);
      btnFull.setAttribute("aria-pressed", String(!isSummary));
    }
    if (btnSummary) {
      btnSummary.classList.toggle("active", isSummary);
      btnSummary.setAttribute("aria-pressed", String(isSummary));
    }
    if (btnMobile) {
      btnMobile.textContent = isSummary
        ? "Ver versão completa"
        : "Ver versão resumida (3 págs.)";
    }

    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initPrintFilename() {
    window.addEventListener("beforeprint", function () {
      if (typeof RESUME_DATA === "undefined") return;
      var suffix = currentView === "summary" ? "Resumido" : "Completo";
      document.title = "Marco_Antonio_da_Silva_Cruz_Curriculo_" + suffix;
    });

    window.addEventListener("afterprint", function () {
      document.title = ORIGINAL_TITLE;
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderSummary();
    initPrintFilename();

    var btnFull = document.getElementById("btn-view-full");
    var btnSummary = document.getElementById("btn-view-summary");
    var btnMobile = document.getElementById("btn-view-toggle-mobile");

    if (btnFull) btnFull.addEventListener("click", function () { setView("full"); });
    if (btnSummary) btnSummary.addEventListener("click", function () { setView("summary"); });
    if (btnMobile) {
      btnMobile.addEventListener("click", function () {
        setView(currentView === "summary" ? "full" : "summary");
      });
    }

    // Permite abrir diretamente em modo resumido via ?versao=resumida
    var params = new URLSearchParams(window.location.search);
    var v = (params.get("versao") || params.get("view") || "").toLowerCase();
    setView(v === "resumida" || v === "summary" ? "summary" : "full");
  });
})();