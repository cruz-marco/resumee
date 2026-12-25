(function () {
  "use strict";

  var savedTitleBeforePrint = null;
  var currentView = "full";

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getActiveData() {
    if (window.CV_I18N) {
      return window.CV_I18N.getResumeData();
    }
    return typeof RESUME_DATA !== "undefined" ? RESUME_DATA : null;
  }

  function getActiveStrings() {
    return window.CV_I18N ? window.CV_I18N.getStrings() : null;
  }

  function getSummaryConfig() {
    if (window.CV_I18N) {
      var cfg = window.CV_I18N.getSummaryConfig();
      if (cfg) return cfg;
    }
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
    var norm = level.toLowerCase();
    return norm.indexOf("avan") !== -1 || norm.indexOf("adv") !== -1;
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

  function renderPage1(data, cfg, st) {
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

    var skillsNote = cfg.includeBasicSkills ? st.skillsNoteWithBasic : st.skillsNoteNoBasic;

    return (
      '<article class="summary-sheet" id="summary-page-1">' +
        '<div class="summary-page-label">' + esc(st.pageLabel(1)) + "</div>" +
        renderHero(data) +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">01</span>' + esc(st.secProfile) + "</h2>" +
          '<blockquote class="sum-quote">' + esc(p.quote) + "</blockquote>" +
          (p.summaryParagraphs || []).map(function (txt) {
            return '<p class="sum-paragraph">' + esc(txt) + "</p>";
          }).join("") +
          '<ul class="sum-diff-grid">' + diffHtml + "</ul>" +
        "</section>" +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">02</span>' + esc(st.secSkills) + "</h2>" +
          '<div class="sum-skills-grid">' + skillCards + "</div>" +
          '<p class="sum-note">' + skillsNote + "</p>" +
          '<div class="sum-langs-grid">' + langsHtml + "</div>" +
        "</section>" +
      "</article>"
    );
  }

  function renderPage2(data, cfg, st) {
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
        ? '<div class="sum-tech-line"><strong>' + esc(st.stackLabel) + "</strong> " + esc(exp.tech.join(" · ")) + "</div>"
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
        ? '<a href="' + esc(proj.link) + '" target="_blank" rel="noopener noreferrer" class="sum-proj-link">' + esc(st.repoPrefix + proj.link.replace(/^https?:\/\//, "")) + "</a>"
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
          (cfg.showProjectRole && proj.role ? '<p class="sum-proj-text"><strong>' + esc(st.roleLabel) + "</strong> " + esc(proj.role) + "</p>" : "") +
          '<p class="sum-proj-text"><strong>' + esc(st.resultsLabel) + "</strong> " + esc(proj.results) + "</p>" +
          '<div class="sum-proj-footer">' +
            '<div class="sum-tech-line"><strong>' + esc(st.techLabel) + "</strong> " + esc((proj.tech || []).join(" · ")) + "</div>" +
            linkHtml +
          "</div>" +
        "</div>"
      );
    }).join("");

    return (
      '<article class="summary-sheet" id="summary-page-2">' +
        '<div class="summary-page-label">' + esc(st.pageLabel(2)) + "</div>" +
        renderRunningHeader(data, st.runningPage2) +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">03</span>' + esc(st.secExp) + "</h2>" +
          '<div class="sum-exp-list">' + expHtml + "</div>" +
        "</section>" +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">04</span>' + esc(st.secProj) + "</h2>" +
          '<div class="sum-projects-grid">' + projHtml + "</div>" +
        "</section>" +
      "</article>"
    );
  }

  function renderPage3(data, cfg, st, t) {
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
      var isCourse = cert.type === (t ? t.certTypeCourse : "Curso Livre / Treinamento");
      var toneClass = isCourse ? " info" : "";
      var linkHtml = cert.verifyUrl
        ? '<a href="' + esc(cert.verifyUrl) + '" target="_blank" rel="noopener noreferrer" class="sum-cert-link">' + esc(st.verifyLink) + "</a>"
        : "";
      return (
        '<div class="sum-cert-card">' +
          '<div class="sum-cert-top">' +
            '<span class="sum-badge' + toneClass + '">' + esc(cert.type) + "</span>" +
            '<span class="sum-cert-meta">' + esc(cert.hours) + "</span>" +
          "</div>" +
          '<h3 class="sum-cert-title">' + esc(cert.title) + "</h3>" +
          '<div class="sum-cert-issuer">' + esc(cert.issuer) + "</div>" +
          '<div class="sum-cert-meta"><strong>' + esc(st.dateLabel) + "</strong> " + esc(cert.date) + "</div>" +
          (cert.code ? '<div class="sum-cert-code">' + esc(st.regPrefix + cert.code) + "</div>" : "") +
          linkHtml +
        "</div>"
      );
    }).join("");

    var remainingNote = remaining > 0
      ? '<div class="sum-callout">' + st.remainingNote(picked.length, remaining) + "</div>"
      : "";

    var meta = data.meta || {};

    return (
      '<article class="summary-sheet" id="summary-page-3">' +
        '<div class="summary-page-label">' + esc(st.pageLabel(3)) + "</div>" +
        renderRunningHeader(data, st.runningPage3) +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">05</span>' + esc(st.secEdu) + "</h2>" +
          '<div class="sum-edu-list">' + eduHtml + "</div>" +
        "</section>" +

        '<section class="sum-section">' +
          '<h2 class="sum-section-title"><span class="sum-section-idx">06</span>' + esc(st.secCerts) + "</h2>" +
          '<p class="sum-note">' + esc(st.certsSubtitle(allCerts.length)) + "</p>" +
          '<div class="sum-certs-grid">' + certsHtml + "</div>" +
          remainingNote +
        "</section>" +

        '<footer class="sum-footer">' +
          "<span>" + esc(data.profile.fullName) + " · " + esc(st.footerLeft) + "</span>" +
          "<span>" + esc(st.footerUpdated) + " " + esc(meta.lastReviewDate || "") + "</span>" +
        "</footer>" +
      "</article>"
    );
  }

  function renderSummary() {
    var root = document.getElementById("summary-view");
    var data = getActiveData();
    var t = getActiveStrings();
    if (!root || !data || !t) return;

    var st = t.summary;
    var cfg = getSummaryConfig();
    root.innerHTML =
      '<div class="summary-toolbar">' +
        "<div><strong>" + esc(st.toolbarTitle) + "</strong> " + esc(st.toolbarDesc) + "</div>" +
        '<div class="summary-toolbar-actions">' +
          '<button type="button" class="sum-tool-btn" id="btn-summary-back">' + esc(st.backToFull) + "</button>" +
          '<button type="button" class="sum-tool-btn primary" id="btn-summary-print">' + esc(st.printBtn) + "</button>" +
        "</div>" +
      "</div>" +
      renderPage1(data, cfg, st) +
      renderPage2(data, cfg, st) +
      renderPage3(data, cfg, st, t);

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
    var t = getActiveStrings();
    if (drawer && drawer.classList.contains("open")) {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
    }
    if (mobileBtn) {
      mobileBtn.setAttribute("aria-expanded", "false");
      mobileBtn.setAttribute("aria-label", t ? t.mobileMenuOpenAria : "Abrir menu de navegação");
    }
  }

  function updateMobileToggleLabel() {
    var btnMobile = document.getElementById("btn-view-toggle-mobile");
    var t = getActiveStrings();
    if (!btnMobile || !t) return;
    btnMobile.textContent = currentView === "summary" ? t.viewFullMobile : t.viewSummaryMobile;
  }

  function setView(mode) {
    currentView = mode === "summary" ? "summary" : "full";
    var isSummary = currentView === "summary";
    var summaryRoot = document.getElementById("summary-view");
    var btnFull = document.getElementById("btn-view-full");
    var btnSummary = document.getElementById("btn-view-summary");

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
    updateMobileToggleLabel();

    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function initPrintFilename() {
    window.addEventListener("beforeprint", function () {
      var t = getActiveStrings();
      if (!t) return;
      savedTitleBeforePrint = document.title;
      var suffix = currentView === "summary" ? t.printSuffixSummary : t.printSuffixFull;
      document.title = t.printFilenamePrefix + suffix;
    });

    window.addEventListener("afterprint", function () {
      if (savedTitleBeforePrint !== null) {
        document.title = savedTitleBeforePrint;
        savedTitleBeforePrint = null;
      } else {
        var t = getActiveStrings();
        if (t) document.title = t.pageTitle;
      }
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

    document.addEventListener("cv:langchange", function () {
      renderSummary();
      updateMobileToggleLabel();
    });

    // Permite abrir diretamente em modo resumido via ?versao=resumida ou ?view=summary
    var params = new URLSearchParams(window.location.search);
    var v = (params.get("versao") || params.get("view") || "").toLowerCase();
    setView(v === "resumida" || v === "summary" ? "summary" : "full");
  });
})();
