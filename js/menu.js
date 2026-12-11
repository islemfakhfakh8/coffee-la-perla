// Chargement des plats depuis le fichier JSON et filtrage par catégorie.
const menuGrid = document.querySelector("#menu-grid");
const filterButtons = document.querySelectorAll("[data-filter]");
const menuStatus = document.querySelector("#menu-status");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[character]);
}

function createCard(item) {
  const id = encodeURIComponent(item.id);
  const category = escapeHTML(item.categorie);
  const name = escapeHTML(item.nom);
  const description = escapeHTML(item.description);
  const image = escapeHTML(item.image || "☕");
  const price = Number(item.prix).toFixed(2).replace(".", ",");
  return `<article class="card menu-card" data-category="${category}">
    <div class="card__visual" aria-hidden="true">${image}</div>
    <div class="card__body">
      <div class="card__meta"><span class="badge">${category}</span><span class="card__price">${price} DT</span></div>
      <h2>${name}</h2><p>${description}</p>
      <a class="button button--outline button--small" href="plat.html?id=${id}">Voir le détail</a>
    </div>
  </article>`;
}

function filterMenu(category) {
  const cards = menuGrid?.querySelectorAll(".menu-card") ?? [];
  let visible = 0;
  cards.forEach((card) => {
    const show = category === "Tout" || card.dataset.category === category;
    card.hidden = !show;
    if (show) visible += 1;
  });
  filterButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === category)));
  if (menuStatus) menuStatus.textContent = `${visible} ${visible > 1 ? "produits affichés" : "produit affiché"}.`;
}

filterButtons.forEach((button) => button.addEventListener("click", () => filterMenu(button.dataset.filter)));

if (menuGrid) {
  fetch("data/menu.json")
    .then((response) => {
      if (!response.ok) throw new Error("Impossible de charger la carte.");
      return response.json();
    })
    .then((items) => {
      if (!Array.isArray(items)) throw new Error("Format de menu invalide.");
      menuGrid.innerHTML = items.map(createCard).join("");
      filterMenu("Tout");
    })
    .catch(() => {
      // Les huit cartes HTML restent visibles si fetch échoue (ouverture directe du fichier).
      if (menuStatus) menuStatus.textContent = "Carte de démonstration affichée.";
    });
}
