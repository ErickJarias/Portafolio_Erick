/**
 * Validación accesible y envío honesto del formulario de contacto.
 * - Nunca simula envío exitoso si no existe un endpoint real configurado.
 * - Si no hay endpoint, abre un borrador estructurado mediante mailto:.
 */
(function initContactSection() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailValue = copyBtn?.dataset.email || "";

  copyBtn?.addEventListener("click", async () => {
    if (!emailValue) return;
    const original = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(emailValue);
      copyBtn.textContent = "Copiado";
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 2000);
    } catch {
      copyBtn.textContent = emailValue;
    }
  });

  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("contactSubmitBtn");

  if (!form || !statusEl || !submitBtn) return;

  const setFieldError = (input, message) => {
    const errEl = document.getElementById(`${input.id}Error`);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
  };

  const validate = () => {
    const name = form.querySelector("#contactName");
    const email = form.querySelector("#contactEmail");
    const subject = form.querySelector("#contactSubject");
    const message = form.querySelector("#contactMessage");
    let firstInvalid = null;

    if (!name.value.trim()) {
      setFieldError(name, "Ingresa tu nombre.");
      firstInvalid = firstInvalid || name;
    } else {
      setFieldError(name, "");
    }

    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      setFieldError(email, "Ingresa un correo electrónico válido.");
      firstInvalid = firstInvalid || email;
    } else {
      setFieldError(email, "");
    }

    if (!subject.value.trim()) {
      setFieldError(subject, "Indica brevemente el asunto.");
      firstInvalid = firstInvalid || subject;
    } else {
      setFieldError(subject, "");
    }

    if (message.value.trim().length < 10) {
      setFieldError(message, "Describe tu consulta con al menos 10 caracteres.");
      firstInvalid = firstInvalid || message;
    } else {
      setFieldError(message, "");
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    if (!validate()) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Revisa los campos marcados antes de enviar.";
      return;
    }

    const endpoint = (form.dataset.endpoint || "").trim();
    const fallbackEmail = (form.dataset.fallbackEmail || "").trim();

    if (!endpoint) {
      if (fallbackEmail) {
        const subject = encodeURIComponent(form.querySelector("#contactSubject").value.trim());
        const body = encodeURIComponent(
          `Nombre: ${form.querySelector("#contactName").value.trim()}\nCorreo: ${form.querySelector("#contactEmail").value.trim()}\n\n${form.querySelector("#contactMessage").value.trim()}`
        );
        window.location.href = `mailto:${fallbackEmail}?subject=${subject}&body=${body}`;
        statusEl.textContent = "Se abrió tu cliente de correo con el mensaje preparado.";
      } else {
        statusEl.classList.add("is-error");
        statusEl.textContent = "No hay un backend de correo configurado en src/data/site.js.";
      }
      return;
    }

    submitBtn.disabled = true;
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Enviando...";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      statusEl.classList.add("is-success");
      statusEl.textContent = "Mensaje enviado correctamente. Gracias por escribir.";
      form.reset();
    } catch {
      statusEl.classList.add("is-error");
      statusEl.textContent =
        "No se pudo completar el envío automático. Puedes escribir directamente por correo o LinkedIn.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  });
})();
