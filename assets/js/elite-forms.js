/* Browser post to the LeadConnector webhook. Success only after a readable 2xx. */
(function () {
  "use strict";

  var PHONE_MSG = "Your message did not go through. Call (443) 718-9432 and the office can help.";

  function showError(status) {
    if (!status) return;
    status.hidden = false;
    status.textContent = PHONE_MSG;
  }

  document.querySelectorAll("[data-ei-form]").forEach(function (form) {
    var busy = false;
    var button = form.querySelector('button[type="submit"]');
    var status = form.querySelector(".ei-form__status");
    var idle = button ? button.textContent : "Submit";

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (busy) return;
      if (typeof form.checkValidity === "function" && !form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var honey = form.elements.company_website;
      if (honey && String(honey.value || "").trim() !== "") {
        showError(status);
        return;
      }

      var params = new URLSearchParams(window.location.search);
      var formKey = form.id === "contact-form" ? "contact"
        : form.id === "schedule-form" ? "request-a-call"
        : "";
      var payload = {
        name: String(form.elements.name.value || "").trim(),
        email: String(form.elements.email.value || "").trim(),
        phone: String(form.elements.phone.value || "").trim(),
        message: String(form.elements.message.value || "").trim(),
        utm_source: params.get("utm_source") || ""
      };
      if (formKey) {
        payload.form = formKey;
        payload.page = window.location.pathname;
      }

      busy = true;
      if (button) {
        button.disabled = true;
        button.textContent = "Sending...";
      }
      if (status) status.hidden = true;

      fetch(form.getAttribute("data-endpoint"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json, text/plain, */*"
        },
        body: JSON.stringify(payload)
      }).then(function (res) {
        return res.text().then(function (body) {
          if (!res.ok) {
            var err = new Error("Webhook returned " + res.status);
            err.status = res.status;
            err.body = body;
            throw err;
          }
          var thanks = form.getAttribute("data-thanks");
          if (thanks) window.location.assign(thanks);
        });
      }).catch(function () {
        busy = false;
        if (button) {
          button.disabled = false;
          button.textContent = idle;
        }
        showError(status);
      });
    });
  });
})();
