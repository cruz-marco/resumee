"use strict";

/* ============================================================================
   INTERNACIONALIZAÇÃO (PT-BR / EN)
   Centraliza strings de interface, metadados de seções e troca de idioma.
   ============================================================================ */
(function () {
  const LANG_KEY = "mc_cv_lang";

  const UI_STRINGS = {
    pt: {
      htmlLang: "pt-BR",
      pageTitle: "Marco Antônio da Silva Cruz — Currículo Digital Interativo",
      metaDescription: "Currículo digital interativo de Marco Antônio da Silva Cruz — Engenharia de Soluções e Dados, Automação (RPA), ITAM, Observabilidade, Infraestrutura Híbrida e Gestão de Projetos Ágeis.",
      skipLink: "Pular para o conteúdo principal",
      brandAria: "Voltar ao início do currículo",
      navAria: "Navegação principal do currículo",
      langToggleLabel: "EN",
      langToggleLabelMobile: "English",
      langToggleAria: "Switch to English",
      viewFull: "Completa",
      viewSummary: "Resumida",
      viewFullAria: "Ver versão completa",
      viewSummaryAria: "Ver versão resumida",
      viewFullMobile: "Ver versão completa",
      viewSummaryMobile: "Ver versão resumida",
      toggleAllAria: "Expandir ou recolher todas as seções",
      collapseAll: "Recolher tudo",
      expandAll: "Expandir tudo",
      themeBtnAriaLight: "Ativar tema claro",
      themeBtnAriaDark: "Ativar tema escuro",
      themeLight: "Claro",
      themeDark: "Escuro",
      printBtnAria: "Imprimir ou salvar currículo em PDF",
      printLabel: "PDF / Imprimir",
      printLabelMobile: "Imprimir / Salvar PDF",
      mobileMenuOpenAria: "Abrir menu de navegação",
      mobileMenuCloseAria: "Fechar menu de navegação",
      summaryRegionAria: "Versão resumida imprimível do currículo (3 páginas)",
      backToTopAria: "Voltar ao topo da página",
      backToTop: "Voltar ao topo",
      updatedLabel: "Atualizado em:",
      heroLanguagesLine: "Português (Nativo) · Inglês (Avançado · B2) · Espanhol (Intermediário)",
      heroPillarsAria: "Principais áreas de atuação",
      heroPhotoAriaPrefix: "Fotografia reservada para ",
      heroPhotoAltPrefix: "Fotografia de ",
      ctaContact: "Entrar em contato",
      ctaProjects: "Explorar projetos",
      ctaCerts: "Ver certificações",
      sectionsMeta: [
        { id: "perfil", index: "01", navLabel: "Perfil", title: "Apresentação & Perfil Profissional", subtitle: "Resumo da trajetória, visão técnica e diferenciais", defaultOpen: true },
        { id: "contato", index: "02", navLabel: "Contato", title: "Informações de Contato & Perfis", subtitle: "Canais diretos, disponibilidade e links profissionais", defaultOpen: true },
        { id: "competencias", index: "03", navLabel: "Competências", title: "Competências, Habilidades & Idiomas", subtitle: "Organizadas por área técnica, gestão e idiomas", defaultOpen: true },
        { id: "experiencia", index: "04", navLabel: "Experiência", title: "Experiência Profissional", subtitle: "Linha do tempo em ordem cronológica inversa", defaultOpen: true },
        { id: "projetos", index: "05", navLabel: "Projetos", title: "Projetos Profissionais & Acadêmicos", subtitle: "Entregas práticas em dados, automação e infraestrutura", defaultOpen: true },
        { id: "formacao", index: "06", navLabel: "Formação", title: "Formação Acadêmica", subtitle: "Graduação e pós-graduação (ordem cronológica inversa)", defaultOpen: true },
        { id: "certificacoes", index: "07", navLabel: "Certificações", title: "Cursos & Certificações", subtitle: "Certificações profissionais, formação livre, proficiência e cursos", defaultOpen: true }
      ],
      counts: {
        contato: (n) => `${n} canais`,
        competencias: (n) => `${n} grupos`,
        experiencia: (n) => `${n} registros`,
        projetos: (n) => `${n} itens`,
        formacao: (n) => `${n} formações`,
        certificacoes: (n) => `${n} registros`
      },
      differentialsTitle: "Diferenciais Consolidados",
      differentialsAria: "Principais diferenciais",
      copyLabel: "Copiar",
      copiedLabel: "Copiado",
      copyAriaPrefix: "Copiar ",
      toastCopiedPrefix: "Copiado: ",
      toastCopyFailed: "Não foi possível copiar automaticamente.",
      toastLangChanged: "Idioma alterado para Português.",
      skillsFilterAria: "Filtrar competências por categoria",
      skillsAll: "Todas",
      skillsLegendTitle: "Referência de níveis (autoavaliação profissional, sem barras percentuais):",
      levelAdvanced: "Avançado",
      levelIntermediate: "Intermediário",
      levelBasic: "Básico",
      levelUndeclared: "Sem nível declarado",
      languagesTitle: "Idiomas",
      projectsFilterAria: "Filtrar projetos por contexto",
      projectsAll: "Todos",
      projectObjective: "Objetivo:",
      projectRole: "Participação:",
      projectResults: "Resultados:",
      projectLinkLabel: "Acessar projeto",
      projectNoLink: "Projeto corporativo / acadêmico sem link público disponível.",
      certsFilterAria: "Filtrar certificações por tipo",
      certsAll: "Todos",
      certTypes: [
        "Certificação Profissional",
        "Formação Livre / Especialização",
        "Proficiência em Idiomas",
        "Curso Livre / Treinamento"
      ],
      certTypeProfessional: "Certificação Profissional",
      certTypeProgram: "Formação Livre / Especialização",
      certTypeLanguage: "Proficiência em Idiomas",
      certTypeCourse: "Curso Livre / Treinamento",
      certVerified: "Comprovado",
      certUnverified: "Não confirmado",
      certDate: "Data:",
      certHours: "Carga:",
      certValidity: "Validade:",
      certCodePrefix: "Registro:",
      certVerifyLink: "Verificar credencial oficial",
      certCriteriaNote: "<strong>Critério de organização:</strong> Certificações profissionais, formação livre, avaliação de proficiência em idiomas e cursos livres / treinamentos estão explicitamente separados e ordenados em ordem cronológica inversa dentro de cada categoria. Nenhum certificado listado apresenta data de expiração.",
      printFilenamePrefix: "Marco_Antonio_da_Silva_Cruz_Curriculo_",
      printSuffixFull: "Completo",
      printSuffixSummary: "Resumido",
      summary: {
        toolbarTitle: "Versão resumida (prévia A4 · 3 páginas)",
        toolbarDesc: "— ideal para envio rápido e impressão.",
        backToFull: "Voltar à versão completa",
        printBtn: "Imprimir / Salvar PDF",
        pageLabel: (n) => `Página ${n} de 3 · Prévia A4`,
        runningPage2: "Currículo Resumido · Experiência & Projetos",
        runningPage3: "Currículo Resumido · Formação & Certificações",
        secProfile: "Perfil Profissional",
        secSkills: "Competências Técnicas & Idiomas",
        secExp: "Experiência Profissional",
        secProj: "Projetos Profissionais & Acadêmicos",
        secEdu: "Formação Acadêmica",
        secCerts: "Certificações & Formações em Destaque",
        skillsNoteWithBasic: "Itens em <strong>negrito</strong> indicam nível Avançado; demais itens correspondem aos níveis Intermediário, Básico ou sem nível declarado.",
        skillsNoteNoBasic: "Itens em <strong>negrito</strong> indicam nível Avançado; demais itens correspondem ao nível Intermediário (ou sem nível declarado). Conhecimentos básicos constam na versão completa.",
        stackLabel: "Stack / Foco:",
        techLabel: "Tecnologias:",
        roleLabel: "Participação:",
        resultsLabel: "Resultados:",
        repoPrefix: "Repositório: ",
        dateLabel: "Data:",
        regPrefix: "Reg.: ",
        verifyLink: "Verificar credencial oficial",
        certsSubtitle: (total) => `Seleção das principais certificações profissionais, formação livre, proficiência em inglês e cursos estratégicos (versão completa contém todos os ${total} registros).`,
        remainingNote: (picked, rem) => `<strong>Histórico completo de qualificações:</strong> Além das ${picked} credenciais principais acima, a versão completa deste currículo reúne mais ${rem} cursos livres e treinamentos verificáveis (incluindo módulos de LGPD/Proteção de Dados, Compliance, SQL, Python, Java, Machine Learning, Gestão de Riscos ISO 31000, Gestão de Contratos e Documentos), todos sem expiração informada.`,
        footerLeft: "Versão resumida (3 páginas)",
        footerUpdated: "Atualizado em:"
      }
    },
    en: {
      htmlLang: "en",
      pageTitle: "Marco Antônio da Silva Cruz — Interactive Digital Resume",
      metaDescription: "Interactive digital resume of Marco Antônio da Silva Cruz — Solutions & Data Engineering, Automation (RPA), ITAM, Observability, Hybrid Infrastructure, and Agile Project Management.",
      skipLink: "Skip to main content",
      brandAria: "Back to top of resume",
      navAria: "Main resume navigation",
      langToggleLabel: "PT",
      langToggleLabelMobile: "Português",
      langToggleAria: "Mudar para Português",
      viewFull: "Full",
      viewSummary: "Summary",
      viewFullAria: "View full version",
      viewSummaryAria: "View summary version",
      viewFullMobile: "View full version",
      viewSummaryMobile: "View summary version",
      toggleAllAria: "Expand or collapse all sections",
      collapseAll: "Collapse all",
      expandAll: "Expand all",
      themeBtnAriaLight: "Switch to light theme",
      themeBtnAriaDark: "Switch to dark theme",
      themeLight: "Light",
      themeDark: "Dark",
      printBtnAria: "Print or save resume as PDF",
      printLabel: "PDF / Print",
      printLabelMobile: "Print / Save PDF",
      mobileMenuOpenAria: "Open navigation menu",
      mobileMenuCloseAria: "Close navigation menu",
      summaryRegionAria: "Printable summary version of the resume (3 pages)",
      backToTopAria: "Back to top of page",
      backToTop: "Back to top",
      updatedLabel: "Last updated:",
      heroLanguagesLine: "Portuguese (Native) · English (Advanced · B2) · Spanish (Intermediate)",
      heroPillarsAria: "Core areas of expertise",
      heroPhotoAriaPrefix: "Placeholder for profile photo of ",
      heroPhotoAltPrefix: "Portrait of ",
      ctaContact: "Get in touch",
      ctaProjects: "Explore projects",
      ctaCerts: "View certifications",
      sectionsMeta: [
        { id: "perfil", index: "01", navLabel: "Profile", title: "Introduction & Professional Profile", subtitle: "Career summary, technical vision, and key differentiators", defaultOpen: true },
        { id: "contato", index: "02", navLabel: "Contact", title: "Contact Information & Profiles", subtitle: "Direct channels, availability, and professional links", defaultOpen: true },
        { id: "competencias", index: "03", navLabel: "Skills", title: "Skills, Competencies & Languages", subtitle: "Organized by technical domain, management, and languages", defaultOpen: true },
        { id: "experiencia", index: "04", navLabel: "Experience", title: "Professional Experience", subtitle: "Timeline in reverse chronological order", defaultOpen: true },
        { id: "projetos", index: "05", navLabel: "Projects", title: "Professional & Academic Projects", subtitle: "Practical deliveries in data, automation, and infrastructure", defaultOpen: true },
        { id: "formacao", index: "06", navLabel: "Education", title: "Academic Background", subtitle: "Undergraduate and postgraduate degrees (reverse chronological order)", defaultOpen: true },
        { id: "certificacoes", index: "07", navLabel: "Certifications", title: "Courses & Certifications", subtitle: "Professional certifications, intensive programs, language proficiency, and courses", defaultOpen: true }
      ],
      counts: {
        contato: (n) => `${n} channels`,
        competencias: (n) => `${n} groups`,
        experiencia: (n) => `${n} entries`,
        projetos: (n) => `${n} items`,
        formacao: (n) => `${n} degrees`,
        certificacoes: (n) => `${n} entries`
      },
      differentialsTitle: "Key Differentiators",
      differentialsAria: "Key differentiators",
      copyLabel: "Copy",
      copiedLabel: "Copied",
      copyAriaPrefix: "Copy ",
      toastCopiedPrefix: "Copied: ",
      toastCopyFailed: "Could not copy automatically.",
      toastLangChanged: "Language switched to English.",
      skillsFilterAria: "Filter skills by category",
      skillsAll: "All",
      skillsLegendTitle: "Proficiency reference (professional self-assessment, no percentage bars):",
      levelAdvanced: "Advanced",
      levelIntermediate: "Intermediate",
      levelBasic: "Basic",
      levelUndeclared: "No declared level",
      languagesTitle: "Languages",
      projectsFilterAria: "Filter projects by context",
      projectsAll: "All",
      projectObjective: "Objective:",
      projectRole: "Role:",
      projectResults: "Results:",
      projectLinkLabel: "View project",
      projectNoLink: "Corporate / academic project with no public link available.",
      certsFilterAria: "Filter certifications by type",
      certsAll: "All",
      certTypes: [
        "Professional Certification",
        "Intensive Program / Specialization",
        "Language Proficiency",
        "Independent Course / Training"
      ],
      certTypeProfessional: "Professional Certification",
      certTypeProgram: "Intensive Program / Specialization",
      certTypeLanguage: "Language Proficiency",
      certTypeCourse: "Independent Course / Training",
      certVerified: "Verified",
      certUnverified: "Unconfirmed",
      certDate: "Date:",
      certHours: "Workload:",
      certValidity: "Expiration:",
      certCodePrefix: "Credential ID:",
      certVerifyLink: "Verify official credential",
      certCriteriaNote: "<strong>Organization criteria:</strong> Professional certifications, intensive programs, language proficiency assessments, and independent courses / trainings are explicitly separated and ordered in reverse chronological order within each category. No listed certificate shows an expiration date.",
      printFilenamePrefix: "Marco_Antonio_da_Silva_Cruz_Resume_",
      printSuffixFull: "Full",
      printSuffixSummary: "Summary",
      summary: {
        toolbarTitle: "Summary version (A4 preview · 3 pages)",
        toolbarDesc: "— ideal for quick sharing and printing.",
        backToFull: "Back to full version",
        printBtn: "Print / Save PDF",
        pageLabel: (n) => `Page ${n} of 3 · A4 Preview`,
        runningPage2: "Summary Resume · Experience & Projects",
        runningPage3: "Summary Resume · Education & Certifications",
        secProfile: "Professional Profile",
        secSkills: "Technical Skills & Languages",
        secExp: "Professional Experience",
        secProj: "Professional & Academic Projects",
        secEdu: "Academic Background",
        secCerts: "Featured Certifications & Training",
        skillsNoteWithBasic: "Items in <strong>bold</strong> indicate Advanced proficiency; remaining items correspond to Intermediate, Basic, or undeclared levels.",
        skillsNoteNoBasic: "Items in <strong>bold</strong> indicate Advanced proficiency; remaining items correspond to Intermediate level (or undeclared). Basic-level skills are listed in the full version.",
        stackLabel: "Stack / Focus:",
        techLabel: "Technologies:",
        roleLabel: "Role:",
        resultsLabel: "Results:",
        repoPrefix: "Repository: ",
        dateLabel: "Date:",
        regPrefix: "ID: ",
        verifyLink: "Verify official credential",
        certsSubtitle: (total) => `Selection of top professional certifications, intensive training, English proficiency, and strategic courses (full version contains all ${total} entries).`,
        remainingNote: (picked, rem) => `<strong>Complete training history:</strong> In addition to the ${picked} highlighted credentials above, the full version of this resume includes ${rem} more verifiable courses and trainings (covering Data Protection/LGPD, Compliance, SQL, Python, Java, Machine Learning, ISO 31000 Risk Management, Contract and Document Management), all with no expiration date.`,
        footerLeft: "Summary version (3 pages)",
        footerUpdated: "Last updated:"
      }
    }
  };

  function resolveInitialLang() {
    var attr = document.documentElement.getAttribute("data-lang");
    if (attr === "en" || attr === "pt") return attr;
    try {
      var saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "pt") return saved;
    } catch (e) {
      // Ignore storage errors
    }
    return "pt";
  }

  var currentLang = resolveInitialLang();

  function getLang() {
    return currentLang;
  }

  function getStrings(lang) {
    return UI_STRINGS[lang === "en" ? "en" : "pt"];
  }

  function getResumeData(lang) {
    var resolved = lang || currentLang;
    if (resolved === "en" && typeof RESUME_DATA_EN !== "undefined") {
      return RESUME_DATA_EN;
    }
    return typeof RESUME_DATA !== "undefined" ? RESUME_DATA : null;
  }

  function getSummaryConfig(lang) {
    var resolved = lang || currentLang;
    if (resolved === "en" && typeof SUMMARY_CONFIG_EN !== "undefined") {
      return SUMMARY_CONFIG_EN;
    }
    return typeof SUMMARY_CONFIG !== "undefined" ? SUMMARY_CONFIG : null;
  }

  function setLang(lang, options) {
    var resolved = lang === "en" ? "en" : "pt";
    var opts = options || {};
    var changed = resolved !== currentLang;
    currentLang = resolved;

    document.documentElement.setAttribute("data-lang", resolved);
    document.documentElement.setAttribute("lang", UI_STRINGS[resolved].htmlLang);

    if (opts.persist !== false) {
      try {
        localStorage.setItem(LANG_KEY, resolved);
      } catch (e) {
        // Ignore storage errors
      }
    }

    if (opts.dispatch !== false && (changed || opts.force)) {
      document.dispatchEvent(new CustomEvent("cv:langchange", {
        detail: { lang: resolved, userInitiated: Boolean(opts.userInitiated) }
      }));
    }
  }

  window.CV_I18N = {
    LANG_KEY: LANG_KEY,
    UI_STRINGS: UI_STRINGS,
    getLang: getLang,
    setLang: setLang,
    getStrings: getStrings,
    getResumeData: getResumeData,
    getSummaryConfig: getSummaryConfig
  };
})();
