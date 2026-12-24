/*
  Inicialização imediata do tema (evita flash visual ao carregar).
  Prioridade: preferência salva em localStorage -> preferência do sistema operacional -> tema claro.
*/
(function () {
  try {
    var STORAGE_KEY = "mc_cv_theme";
    var saved = localStorage.getItem(STORAGE_KEY);
    var theme = saved === "dark" || saved === "light"
      ? saved
      : (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();