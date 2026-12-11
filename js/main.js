// Point d'entrée : chaque module initialise uniquement les éléments présents sur la page.
import "./theme.js";
import "./nav.js";
import "./menu.js";
import "./plat.js";
import "./form.js";

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());
