// Validation personnalisée du formulaire de réservation.
const form = document.querySelector("#reservation-form");

if (form) {
  const summary = document.querySelector("#form-summary");
  const fields = [...form.querySelectorAll("input[required], select[required]")];
  const messages = {
    valueMissing: "Ce champ est obligatoire.",
    typeMismatch: "Veuillez saisir une adresse e-mail valide.",
    patternMismatch: "Veuillez vérifier le format saisi.",
    tooShort: "La saisie est trop courte."
  };

  function validateField(field) {
    const error = document.querySelector(`#${field.id}-error`);
    let message = "";
    if (!field.validity.valid) {
      for (const key of Object.keys(messages)) {
        if (field.validity[key]) { message = messages[key]; break; }
      }
      if (!message) message = "Veuillez vérifier ce champ.";
    }
    field.setAttribute("aria-invalid", String(Boolean(message)));
    if (error) error.textContent = message;
    return !message;
  }

  fields.forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
    field.addEventListener("input", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
    field.addEventListener("change", () => {
      if (field.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  const dateField = form.querySelector("#date");
  if (dateField) dateField.min = new Date().toISOString().slice(0, 10);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const valid = fields.map(validateField).every(Boolean);
    if (!valid) {
      summary.hidden = false;
      summary.className = "form-status form-status--error";
      summary.textContent = "Certains champs sont à corriger. Vérifiez les messages affichés sous les champs.";
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    summary.hidden = false;
    summary.className = "form-status form-status--success";
    summary.textContent = "Merci ! Votre demande est prête. Cette démonstration ne transmet pas les données à un serveur.";
    form.reset();
    fields.forEach((field) => {
      field.removeAttribute("aria-invalid");
      const error = document.querySelector(`#${field.id}-error`);
      if (error) error.textContent = "";
    });
  });
}
