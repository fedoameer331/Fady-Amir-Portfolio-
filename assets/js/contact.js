/**
 * ============================================================================
 * CONTACT FORM, EMAILJS & WHATSAPP INTEGRATION
 * ============================================================================
 *
 * 1. EMAILJS SETUP:
 *    - Create a free account at https://www.emailjs.com/
 *    - Add an Email Service (copy the Service ID)
 *    - Create an Email Template using variables:
 *      {{from_name}}, {{from_email}}, {{subject}}, {{service_required}},
 *      {{selected_bundle}}, {{budget}}, {{message}}
 *    - Copy your Public Key from Account -> General.
 *    - Replace the three placeholder strings in EMAILJS_CONFIG below.
 *
 * 2. WHATSAPP SETUP:
 *    - Set portfolioData.socialLinks.whatsappNumber in assets/js/data.js
 *      using international digits only (no "+" or spaces), e.g., "15551234567".
 * ============================================================================
 */

const EMAILJS_CONFIG = {
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID"
};

const PortfolioContact = (() => {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let isSubmitting = false;

  function isEmailJSConfigured() {
    const { publicKey, serviceId, templateId } = EMAILJS_CONFIG;
    return Boolean(
      publicKey &&
        serviceId &&
        templateId &&
        !publicKey.startsWith("YOUR_") &&
        !serviceId.startsWith("YOUR_") &&
        !templateId.startsWith("YOUR_")
    );
  }

  function getWhatsAppNumber() {
    const raw = portfolioData?.socialLinks?.whatsappNumber || "";
    const digits = raw.replace(/\D/g, "");
    return digits.length >= 7 ? digits : "";
  }

  function renderContactChannels() {
    const introEl = document.getElementById("contact-intro");
    const availEl = document.getElementById("contact-availability");
    const locEl = document.getElementById("contact-location");
    const listEl = document.getElementById("contact-channels");
    const footerSocials = document.getElementById("footer-socials");

    const info = portfolioData.contactInformation || {};
    const social = portfolioData.socialLinks || {};

    if (introEl) introEl.textContent = info.intro || "";
    if (availEl) availEl.textContent = info.availabilityNote || "";
    if (locEl) locEl.textContent = info.location || "";

    const waNumber = getWhatsAppNumber();
    const channels = [
      {
        label: "Email",
        value: social.email,
        href: social.email ? `mailto:${social.email}` : "",
        iconKey: "message"
      },
      {
        label: "LinkedIn",
        value: social.linkedin,
        href: social.linkedin || "",
        iconKey: "globe"
      },
      {
        label: "Behance",
        value: social.behance,
        href: social.behance || "",
        iconKey: "layout"
      },
      {
        label: "WhatsApp",
        value: waNumber ? `+${waNumber}` : "",
        href: waNumber ? `https://wa.me/${waNumber}` : "",
        iconKey: "smartphone"
      },
      {
        label: "Dribbble",
        value: social.dribbble,
        href: social.dribbble || "",
        iconKey: "sparkles"
      }
    ];

    if (listEl) {
      listEl.innerHTML = channels
        .map((ch) => {
          const icon = `<span class="contact-channel__icon">${PortfolioUI.getIcon(ch.iconKey)}</span>`;
          const display = ch.value ? PortfolioUI.escapeHtml(ch.value) : "Not configured — edit data.js";
          if (ch.href) {
            const externalAttrs = ch.href.startsWith("http")
              ? 'target="_blank" rel="noopener noreferrer"'
              : "";
            return `
              <li>
                <a class="contact-channel" href="${PortfolioUI.escapeHtml(ch.href)}" ${externalAttrs}>
                  <span class="contact-channel__left">
                    ${icon}
                    <span class="contact-channel__label">${PortfolioUI.escapeHtml(ch.label)}</span>
                  </span>
                  <span class="contact-channel__value">${display}</span>
                </a>
              </li>
            `;
          }
          return `
            <li>
              <div class="contact-channel" aria-disabled="true">
                <span class="contact-channel__left">
                  ${icon}
                  <span class="contact-channel__label">${PortfolioUI.escapeHtml(ch.label)}</span>
                </span>
                <span class="contact-channel__value">${display}</span>
              </div>
            </li>
          `;
        })
        .join("");
    }

    if (footerSocials) {
      const configuredSocials = channels.filter((ch) => Boolean(ch.href));
      if (configuredSocials.length === 0) {
        footerSocials.innerHTML =
          '<span class="footer__copyright">Add social links in assets/js/data.js</span>';
      } else {
        footerSocials.innerHTML = configuredSocials
          .map((ch) => {
            const externalAttrs = ch.href.startsWith("http")
              ? 'target="_blank" rel="noopener noreferrer"'
              : "";
            return `<a class="social-pill" href="${PortfolioUI.escapeHtml(ch.href)}" ${externalAttrs}>${PortfolioUI.escapeHtml(ch.label)}</a>`;
          })
          .join("");
      }
    }
  }

  function populateFormSelects() {
    const serviceSelect = document.getElementById("contact-service");
    const bundleSelect = document.getElementById("contact-bundle");

    if (serviceSelect && Array.isArray(portfolioData.services)) {
      portfolioData.services.forEach((service) => {
        const option = document.createElement("option");
        option.value = service.title;
        option.textContent = service.title;
        serviceSelect.appendChild(option);
      });
    }

    if (bundleSelect && Array.isArray(portfolioData.bundles)) {
      portfolioData.bundles.forEach((bundle) => {
        const option = document.createElement("option");
        option.value = bundle.name;
        option.textContent = `${bundle.name} (${bundle.priceLabel})`;
        bundleSelect.appendChild(option);
      });
    }
  }

  function selectBundle(bundleName) {
    const bundleSelect = document.getElementById("contact-bundle");
    if (!bundleSelect) return;
    bundleSelect.value = bundleName;
    bundleSelect.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function selectService(serviceTitle) {
    const serviceSelect = document.getElementById("contact-service");
    if (!serviceSelect) return;
    serviceSelect.value = serviceTitle;
    clearFieldError("service", serviceSelect);
  }

  function setFieldError(fieldName, inputEl, message) {
    const errorEl = document.getElementById(`error-${fieldName}`);
    if (errorEl) errorEl.textContent = message;
    if (inputEl) {
      inputEl.classList.toggle("is-invalid", Boolean(message));
      inputEl.setAttribute("aria-invalid", message ? "true" : "false");
    }
  }

  function clearFieldError(fieldName, inputEl) {
    setFieldError(fieldName, inputEl, "");
  }

  function validateForm(form) {
    const fields = {
      fullName: form.elements.fullName,
      email: form.elements.email,
      subject: form.elements.subject,
      service: form.elements.service,
      message: form.elements.message
    };

    let valid = true;
    let firstInvalid = null;

    const check = (key, condition, msg) => {
      const el = fields[key];
      if (!condition) {
        setFieldError(key, el, msg);
        valid = false;
        if (!firstInvalid) firstInvalid = el;
      } else {
        clearFieldError(key, el);
      }
    };

    check("fullName", fields.fullName.value.trim().length >= 2, "Please enter your full name.");
    check(
      "email",
      EMAIL_REGEX.test(fields.email.value.trim()),
      "Please enter a valid email address."
    );
    check("subject", fields.subject.value.trim().length >= 3, "Please enter a brief subject.");
    check("service", fields.service.value.trim() !== "", "Please select a required service.");
    check(
      "message",
      fields.message.value.trim().length >= 10,
      "Please enter a message of at least 10 characters."
    );

    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function showStatus(type, message) {
    const statusEl = document.getElementById("form-status");
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.className = `form-status form-status--${type}`;
    statusEl.textContent = message;
  }

  function clearStatus() {
    const statusEl = document.getElementById("form-status");
    if (!statusEl) return;
    statusEl.hidden = true;
    statusEl.textContent = "";
    statusEl.className = "form-status";
  }

  function setLoadingState(loading) {
    isSubmitting = loading;
    const submitBtn = document.getElementById("submit-email-btn");
    const waBtn = document.getElementById("submit-whatsapp-btn");
    if (submitBtn) {
      submitBtn.disabled = loading;
      const spinner = submitBtn.querySelector(".btn__spinner");
      const label = submitBtn.querySelector(".btn__label");
      if (spinner) spinner.hidden = !loading;
      if (label) label.textContent = loading ? "Sending..." : "Send Message";
    }
    if (waBtn) waBtn.disabled = loading;
  }

  function getFormDataPayload(form) {
    return {
      from_name: form.elements.fullName.value.trim(),
      from_email: form.elements.email.value.trim(),
      subject: form.elements.subject.value.trim(),
      service_required: form.elements.service.value.trim(),
      selected_bundle: form.elements.bundle.value.trim() || "None selected",
      budget: form.elements.budget.value.trim() || "Not specified",
      message: form.elements.message.value.trim()
    };
  }

  async function handleEmailSubmit(form) {
    clearStatus();
    if (isSubmitting) return;
    if (!validateForm(form)) return;

    if (!isEmailJSConfigured()) {
      showStatus(
        "error",
        "EmailJS is not configured yet. Please add your EmailJS Public Key, Service ID, and Template ID in assets/js/contact.js before sending email inquiries."
      );
      return;
    }

    const payload = getFormDataPayload(form);
    setLoadingState(true);

    try {
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.serviceId,
          template_id: EMAILJS_CONFIG.templateId,
          user_id: EMAILJS_CONFIG.publicKey,
          template_params: payload
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || `Request failed with status ${response.status}`);
      }

      form.reset();
      showStatus(
        "success",
        "Thank you! Your message has been sent successfully. Expect a reply soon."
      );
    } catch (error) {
      showStatus(
        "error",
        `Unable to send message right now (${error.message}). Please verify your EmailJS configuration or try another contact channel.`
      );
    } finally {
      setLoadingState(false);
    }
  }

  function handleWhatsAppSubmit(form) {
    clearStatus();
    if (isSubmitting) return;
    if (!validateForm(form)) return;

    const waNumber = getWhatsAppNumber();
    if (!waNumber) {
      showStatus(
        "error",
        "WhatsApp number is not configured yet. Please set portfolioData.socialLinks.whatsappNumber in assets/js/data.js."
      );
      return;
    }

    const data = getFormDataPayload(form);
    const lines = [
      "Hello, I would like to discuss a UI/UX project:",
      `Name: ${data.from_name}`,
      `Email: ${data.from_email}`,
      `Subject: ${data.subject}`,
      `Service Required: ${data.service_required}`,
      `Selected Bundle: ${data.selected_bundle}`,
      `Project Budget: ${data.budget}`,
      `Message: ${data.message}`
    ];

    const url = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    showStatus("success", "WhatsApp has been opened with your pre-filled inquiry details.");
  }

  function init() {
    renderContactChannels();
    populateFormSelects();

    const form = document.getElementById("contact-form");
    const waBtn = document.getElementById("submit-whatsapp-btn");
    if (!form) return;

    // Clear inline validation messages as the user edits fields
    ["fullName", "email", "subject", "service", "message"].forEach((name) => {
      const el = form.elements[name];
      if (!el) return;
      const evt = el.tagName === "SELECT" ? "change" : "input";
      el.addEventListener(evt, () => clearFieldError(name, el));
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      handleEmailSubmit(form);
    });

    if (waBtn) {
      waBtn.addEventListener("click", () => handleWhatsAppSubmit(form));
    }
  }

  return {
    init,
    selectBundle,
    selectService
  };
})();
