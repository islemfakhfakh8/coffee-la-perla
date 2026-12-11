// Affiche le produit demandé à partir du paramètre ?id= de l'URL.
const detailContainer = document.querySelector("#plat-detail");
const errorMessage = document.querySelector("#plat-error");

if (detailContainer) {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  fetch("data/menu.json")
    .then((response) => {
      if (!response.ok) throw new Error("Chargement impossible.");
      return response.json();
    })
    .then((items) => {
      const item = items.find((product) => product.id === productId);
      if (!item) throw new Error("Produit introuvable.");

      const allergens = item.allergenes?.length ? item.allergenes.join(", ") : "Aucun allergène déclaré";
      detailContainer.innerHTML = `
        <div class="detail-visual" aria-hidden="true">${item.image || "☕"}</div>
        <div class="stack">
          <p class="eyebrow">${item.categorie}</p>
          <h2>${item.nom}</h2>
          <p>${item.description}</p>
          <p class="card__price">${Number(item.prix).toFixed(2).replace(".", ",")} DT</p>
          <div><strong>Ingrédients</strong><p>${(item.ingredients || []).join(", ") || "Non précisés"}</p></div>
          <div><strong>Allergènes</strong><p>${allergens}</p></div>
          <a class="button" href="reservation.html">Réserver une table</a>
          <a href="menu.html">← Retour au menu</a>
        </div>`;
    })
    .catch(() => {
      if (errorMessage) errorMessage.hidden = false;
    });
}
