// Gestion du thème clair/sombre avec mémorisation facultative.
const themeButton = document.querySelector(".theme-toggle");
const root = document.documentElement;
const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

function readSavedTheme() {
  try { return localStorage.getItem("la-perla-theme"); }
  catch { return null; }
}

function applyTheme(theme) {
  if (theme === "dark") root.dataset.theme = "dark";
  else if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;

  const darkIsActive = theme === "dark" || (!theme && mediaQuery.matches);
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(darkIsActive));
    themeButton.setAttribute("aria-label", darkIsActive ? "Activer le thème clair" : "Activer le thème sombre");
    themeButton.title = darkIsActive ? "Passer au thème clair" : "Passer au thème sombre";
  }
}

let currentTheme = readSavedTheme();
if (currentTheme !== "dark" && currentTheme !== "light") currentTheme = null;
applyTheme(currentTheme);

themeButton?.addEventListener("click", () => {
  const darkIsActive = root.dataset.theme === "dark" || (!root.dataset.theme && mediaQuery.matches);
  currentTheme = darkIsActive ? "light" : "dark";
  applyTheme(currentTheme);
  try { localStorage.setItem("la-perla-theme", currentTheme); } catch { /* Le site reste utilisable sans stockage. */ }
});

mediaQuery.addEventListener?.("change", () => {
  if (!readSavedTheme()) applyTheme(null);
});
