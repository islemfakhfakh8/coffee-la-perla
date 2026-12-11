// Menu mobile accessible au clavier.
const toggle = document.querySelector(".nav-toggle");
const navList = document.querySelector("#navigation-principale");

function closeMenu(returnFocus = false) {
  if (!toggle || !navList) return;
  toggle.setAttribute("aria-expanded", "false");
  navList.classList.remove("is-open");
  if (returnFocus) toggle.focus();
}

toggle?.addEventListener("click", () => {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isOpen));
  navList?.classList.toggle("is-open", !isOpen);
});

navList?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") closeMenu(true);
});

window.matchMedia("(min-width: 760px)").addEventListener?.("change", (event) => {
  if (event.matches) closeMenu();
});
