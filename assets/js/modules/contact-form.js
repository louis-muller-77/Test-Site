/**
 * Formulaire de contact : validation dans le navigateur puis envoi à Formspree.
 * L'adresse d'envoi se règle dans config.js (Site.config.contactFormEndpoint).
 * Tant qu'elle est vide, le formulaire tourne en mode démo : il valide mais n'envoie rien.
 */
window.Site = window.Site || {};

Site.contactForm = (function () {
  var rules = {
    name: function (v) { return v.length >= 2 || "Indiquez votre nom (2 caractères minimum)."; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Indiquez une adresse e-mail valide."; },
    subject: function (v) { return v !== "" || "Choisissez un sujet."; },
    message: function (v) { return v.length >= 10 || "Votre message doit faire au moins 10 caractères."; },
    consent: function (v, field) { return field.checked || "Merci d'accepter d'être recontacté·e."; },
  };

  function validateField(field) {
    var rule = rules[field.name];
    if (!rule) return true;
    var result = rule(field.value.trim(), field);
    var error = document.getElementById(field.id + "-error");
    var ok = result === true;
    field.setAttribute("aria-invalid", String(!ok));
    if (error) error.textContent = ok ? "" : result;
    return ok;
  }

  function setStatus(form, type, text) {
    var status = form.querySelector("[data-form-status]");
    status.className = "form-status form-status--" + type;
    status.textContent = text;
    status.hidden = false;
  }

  function init() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    var endpoint = Site.config.contactFormEndpoint;
    var demoNote = form.querySelector("[data-demo-note]");
    if (demoNote) demoNote.hidden = Boolean(endpoint);

    // Valide un champ quand on le quitte, puis à chaque frappe s'il était en erreur.
    form.addEventListener("focusout", function (e) {
      if (e.target.name) validateField(e.target);
    });
    form.addEventListener("input", function (e) {
      if (e.target.getAttribute("aria-invalid") === "true") validateField(e.target);
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fields = Array.prototype.slice.call(form.elements).filter(function (f) { return rules[f.name]; });
      var invalid = fields.filter(function (f) { return !validateField(f); });
      if (invalid.length) {
        invalid[0].focus();
        setStatus(form, "error", "Merci de corriger les champs en rouge.");
        return;
      }

      var button = form.querySelector('[type="submit"]');
      button.disabled = true;
      button.textContent = "Envoi…";

      var done = function (ok, text) {
        button.disabled = false;
        button.textContent = "Envoyer";
        setStatus(form, ok ? "success" : "error", text);
        if (ok) form.reset();
      };

      if (!endpoint) {
        setTimeout(function () {
          done(true, "Mode démo : le message est valide mais n'a pas été envoyé (aucune adresse Formspree configurée).");
        }, 600);
        return;
      }

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          if (res.ok) done(true, "Merci ! Votre message a bien été envoyé, nous vous répondons rapidement.");
          else done(false, "L'envoi a échoué. Réessayez ou écrivez-nous à " + Site.config.email + ".");
        })
        .catch(function () {
          done(false, "Connexion impossible. Vérifiez votre réseau et réessayez.");
        });
    });
  }

  return { init: init };
})();
