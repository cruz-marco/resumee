/*
  Inicialização imediata do tema e do idioma (evita flash visual ao carregar).
  Tema: preferência salva em localStorage -> preferência do sistema operacional -> tema claro.
  Idioma: query string (?lang=en / ?idioma=en) -> preferência salva em localStorage -> português ("pt").
*/
(function () {
  try {
    var THEME_KEY = "mc_cv_theme";
    var savedTheme = localStorage.getItem(THEME_KEY);
    var theme = savedTheme === "dark" || savedTheme === "light"
      ? savedTheme
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }

  try {
    var LANG_KEY = "mc_cv_lang";
    var lang = null;
    if (window.URLSearchParams) {
      var params = new URLSearchParams(window.location.search);
      var qLang = (params.get("lang") || params.get("idioma") || "").toLowerCase();
      if (qLang === "en" || qLang === "en-us" || qLang === "english") {
        lang = "en";
      } else if (qLang === "pt" || qLang === "pt-br" || qLang === "portugues") {
        lang = "pt";
      }
    }
    if (!lang) {
      var savedLang = localStorage.getItem(LANG_KEY);
      if (savedLang === "en" || savedLang === "pt") {
        lang = savedLang;
      }
    }
    if (!lang) lang = "pt";
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "en" ? "en" : "pt-BR");
  } catch (e) {
    document.documentElement.setAttribute("data-lang", "pt");
    document.documentElement.setAttribute("lang", "pt-BR");
  }
})();
