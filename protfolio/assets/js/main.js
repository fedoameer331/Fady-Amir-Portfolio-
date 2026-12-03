/**
 * Main application script for index.html.
 * Renders dynamic sections from portfolioData and wires interactive controls.
 */
(() => {
  const PROJECTS_BATCH_SIZE = 4;
  let activeCategory = "All";
  let visibleProjectsLimit = PROJECTS_BATCH_SIZE;
  let lastFocusedBeforeModal = null;

  /* ------------------------------------------------------------------------
   * PROFILE, HERO & ABOUT
   * ---------------------------------------------------------------------- */
  function renderProfileAndAbout() {
    const { profile } = portfolioData;
    if (!profile) return;

    PortfolioUI.syncBrandIdentity(profile);

    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el && text !== undefined) el.textContent = text;
    };

    setText("hero-role-label", profile.roleLabel);
    setText("hero-heading", profile.heroHeadline);
    setText("hero-intro", profile.heroIntro);
    setText("about-intro", profile.aboutIntro);
    setText("about-philosophy", profile.designPhilosophy);
    setText("about-approach", profile.designApproach);

    const heroImg = document.getElementById("hero-image");
    if (heroImg) {
      heroImg.src = profile.heroImage;
      heroImg.alt = profile.heroImageAlt;
    }

    const aboutImg = document.getElementById("about-image");
    if (aboutImg) {
      aboutImg.src = profile.aboutImage;
      aboutImg.alt = profile.aboutImageAlt;
    }

    const cvBtn = document.getElementById("download-cv-btn");
    if (cvBtn && profile.cvPath) {
      cvBtn.href = profile.cvPath;
      if (profile.cvFileName) cvBtn.setAttribute("download", profile.cvFileName);
    }
  }

  /* ------------------------------------------------------------------------
   * STATISTICS & COUNTER ANIMATION
   * ---------------------------------------------------------------------- */
  function renderStatistics() {
    const container = document.getElementById("stats-grid");
    if (!container || !Array.isArray(portfolioData.statistics)) return;

    container.innerHTML = portfolioData.statistics
      .map((stat) => {
        const target = Number(stat.value) || 0;
        const suffix = stat.suffix || "";
        const initialDisplay = target === 0 ? `00${suffix}` : `0${suffix}`;
        const noteHtml =
          target === 0 && stat.placeholderNote
            ? `<p class="stat-card__note">${PortfolioUI.escapeHtml(stat.placeholderNote)}</p>`
            : "";

        return `
          <article class="glass-card stat-card reveal">
            <div class="stat-card__value" data-stat-target="${target}" data-stat-suffix="${PortfolioUI.escapeHtml(suffix)}">
              ${PortfolioUI.escapeHtml(initialDisplay)}
            </div>
            <h3 class="stat-card__label">${PortfolioUI.escapeHtml(stat.label)}</h3>
            ${noteHtml}
          </article>
        `;
      })
      .join("");
  }

  function animateCounters() {
    const counters = document.querySelectorAll("[data-stat-target]");
    if (!counters.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const runCounter = (el) => {
      if (el.dataset.counted === "true") return;
      el.dataset.counted = "true";

      const target = Number(el.dataset.statTarget) || 0;
      const suffix = el.dataset.statSuffix || "";

      if (target === 0) {
        el.textContent = `00${suffix}`;
        return;
      }

      if (prefersReducedMotion) {
        el.textContent = `${target}${suffix}`;
        return;
      }

      const duration = 900;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    if (!("IntersectionObserver" in window)) {
      counters.forEach(runCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
   * EDUCATION TIMELINE
   * ---------------------------------------------------------------------- */
  function renderEducation() {
    const container = document.getElementById("education-timeline");
    if (!container || !Array.isArray(portfolioData.education)) return;

    container.innerHTML = portfolioData.education
      .map((edu) => {
        const logoHtml = edu.logo
          ? `<img src="${PortfolioUI.escapeHtml(edu.logo)}" alt="${PortfolioUI.escapeHtml(edu.institution)} logo" class="timeline-item__logo" loading="lazy" />`
          : `<span class="timeline-item__logo-fallback">${PortfolioUI.getIcon("graduation")}</span>`;

        return `
          <article class="glass-card timeline-item reveal">
            <div class="timeline-item__header">
              <div class="timeline-item__brand">
                ${logoHtml}
                <div>
                  <h3 class="timeline-item__degree">${PortfolioUI.escapeHtml(edu.degree)}</h3>
                  <p class="timeline-item__institution">${PortfolioUI.escapeHtml(edu.institution)}</p>
                </div>
              </div>
              <span class="timeline-item__dates">
                ${PortfolioUI.escapeHtml(edu.startDate)} — ${PortfolioUI.escapeHtml(edu.endDate)}
              </span>
            </div>
            ${edu.major ? `<p class="timeline-item__major">${PortfolioUI.escapeHtml(edu.major)}</p>` : ""}
            <p class="timeline-item__description">${PortfolioUI.escapeHtml(edu.description)}</p>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
   * SKILLS BENTO GRID
   * ---------------------------------------------------------------------- */
  function renderSkills() {
    const container = document.getElementById("skills-bento-grid");
    if (!container || !portfolioData.skills) return;

    const groups = Object.values(portfolioData.skills);
    container.innerHTML = groups
      .map((group) => {
        const chipsHtml = (group.items || [])
          .map(
            (skill) => `
            <div class="skill-chip">
              <span class="skill-chip__icon">${PortfolioUI.getIcon(skill.icon)}</span>
              <span>${PortfolioUI.escapeHtml(skill.name)}</span>
            </div>
          `
          )
          .join("");

        return `
          <article class="glass-card bento-card reveal">
            <h3 class="bento-card__title">${PortfolioUI.escapeHtml(group.title)}</h3>
            <p class="bento-card__subtitle">${PortfolioUI.escapeHtml(group.subtitle)}</p>
            <div class="skill-chips">${chipsHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
   * PROJECTS, FILTERS & LOAD MORE
   * ---------------------------------------------------------------------- */
  function renderProjectFilters() {
    const filterContainer = document.getElementById("project-filters");
    if (!filterContainer || !Array.isArray(portfolioData.projects)) return;

    const categories = [
      "All",
      ...new Set(portfolioData.projects.map((p) => p.category).filter(Boolean))
    ];

    filterContainer.innerHTML = categories
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-btn ${cat === activeCategory ? "is-active" : ""}"
          data-filter-category="${PortfolioUI.escapeHtml(cat)}"
          aria-pressed="${cat === activeCategory}"
        >
          ${PortfolioUI.escapeHtml(cat)}
        </button>
      `
      )
      .join("");

    filterContainer.querySelectorAll("[data-filter-category]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.filterCategory;
        visibleProjectsLimit = PROJECTS_BATCH_SIZE;
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const loadMoreBtn = document.getElementById("load-more-projects");
    if (!grid || !Array.isArray(portfolioData.projects)) return;

    const filtered =
      activeCategory === "All"
        ? portfolioData.projects
        : portfolioData.projects.filter((p) => p.category === activeCategory);

    const visibleItems = filtered.slice(0, visibleProjectsLimit);

    if (visibleItems.length === 0) {
      grid.innerHTML = `
        <div class="glass-card feedback-empty" style="grid-column: 1 / -1;">
          <h3 class="feedback-empty__title">No projects in this category yet</h3>
          <p class="feedback-empty__text">Select another filter or add projects in assets/js/data.js.</p>
        </div>
      `;
    } else {
      grid.innerHTML = visibleItems
        .map((project) => {
          const caseUrl = `project-details.html?project=${encodeURIComponent(project.slug)}`;
          const behanceBtn = project.behanceUrl
            ? `<a href="${PortfolioUI.escapeHtml(project.behanceUrl)}" class="btn btn--ghost" target="_blank" rel="noopener noreferrer">Behance ${PortfolioUI.getIcon("external")}</a>`
            : "";
          const figmaBtn = project.figmaUrl
            ? `<a href="${PortfolioUI.escapeHtml(project.figmaUrl)}" class="btn btn--ghost" target="_blank" rel="noopener noreferrer">Figma ${PortfolioUI.getIcon("external")}</a>`
            : "";

          return `
            <article class="glass-card project-card">
              <div class="project-card__media">
                <img
                  src="${PortfolioUI.escapeHtml(project.previewImage)}"
                  alt="${PortfolioUI.escapeHtml(project.previewAlt || project.title)}"
                  class="project-card__image"
                  loading="lazy"
                />
                <span class="project-card__badge">${PortfolioUI.escapeHtml(project.category)}</span>
              </div>
              <div class="project-card__body">
                <h3 class="project-card__title">${PortfolioUI.escapeHtml(project.title)}</h3>
                <p class="project-card__description">${PortfolioUI.escapeHtml(project.shortDescription)}</p>
                <div class="project-card__actions">
                  <a href="${caseUrl}" class="btn btn--primary">View Case Study</a>
                  ${behanceBtn}
                  ${figmaBtn}
                </div>
              </div>
            </article>
          `;
        })
        .join("");
    }

    if (loadMoreBtn) {
      loadMoreBtn.hidden = filtered.length <= visibleProjectsLimit;
    }
  }

  function initProjectsLoadMore() {
    const loadMoreBtn = document.getElementById("load-more-projects");
    if (!loadMoreBtn) return;

    loadMoreBtn.addEventListener("click", () => {
      visibleProjectsLimit += PROJECTS_BATCH_SIZE;
      renderProjects();
    });
  }

  /* ------------------------------------------------------------------------
   * CERTIFICATIONS & ACCESSIBLE MODAL
   * ---------------------------------------------------------------------- */
  function openModal(modal) {
    if (!modal) return;
    lastFocusedBeforeModal = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
    }
  }

  function initModals() {
    const modals = document.querySelectorAll(".modal");
    modals.forEach((modal) => {
      modal.querySelectorAll("[data-modal-close], .modal__close").forEach((trigger) => {
        trigger.addEventListener("click", () => closeModal(modal));
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        modals.forEach((modal) => {
          if (!modal.hidden) closeModal(modal);
        });
      }
    });
  }

  function renderCertifications() {
    const grid = document.getElementById("certifications-grid");
    if (!grid || !Array.isArray(portfolioData.certifications)) return;

    grid.innerHTML = portfolioData.certifications
      .map(
        (cert, index) => `
        <article class="glass-card cert-card reveal">
          <div class="cert-card__media">
            <img
              src="${PortfolioUI.escapeHtml(cert.image)}"
              alt="${PortfolioUI.escapeHtml(cert.alt || cert.title)}"
              class="cert-card__image"
              loading="lazy"
            />
          </div>
          <div class="cert-card__body">
            <h3 class="cert-card__title">${PortfolioUI.escapeHtml(cert.title)}</h3>
            <p class="cert-card__meta">
              ${PortfolioUI.escapeHtml(cert.issuer)} &bull; ${PortfolioUI.escapeHtml(cert.date)}
            </p>
            <div class="cert-card__actions">
              <button type="button" class="btn btn--secondary" data-cert-index="${index}">
                View Certificate
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    const modal = document.getElementById("certificate-modal");
    const modalImg = document.getElementById("cert-modal-image");
    const modalTitle = document.getElementById("cert-modal-title");
    const modalMeta = document.getElementById("cert-modal-meta");

    grid.querySelectorAll("[data-cert-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cert = portfolioData.certifications[Number(btn.dataset.certIndex)];
        if (!cert || !modal) return;
        modalImg.src = cert.image;
        modalImg.alt = cert.alt || cert.title;
        modalTitle.textContent = cert.title;
        modalMeta.textContent = `${cert.issuer} • ${cert.date}`;
        openModal(modal);
      });
    });
  }

  /* ------------------------------------------------------------------------
   * FEEDBACK / TESTIMONIALS
   * ---------------------------------------------------------------------- */
  function renderFeedback() {
    const container = document.getElementById("feedback-container");
    if (!container) return;

    const items = Array.isArray(portfolioData.testimonials) ? portfolioData.testimonials : [];

    if (items.length === 0) {
      container.innerHTML = `
        <div class="glass-card feedback-empty reveal">
          <h3 class="feedback-empty__title">Client &amp; Colleague Feedback Coming Soon</h3>
          <p class="feedback-empty__text">
            Only verified feedback from clients, colleagues, and team members is published here.
            Add genuine testimonials inside <code>assets/js/data.js</code> when ready.
          </p>
          <div class="feedback-empty__actions">
            <a href="#contact" class="btn btn--secondary">Collaborate With Me</a>
          </div>
        </div>
      `;
      return;
    }

    const starSvg =
      '<svg class="testimonial-card__star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';

    container.innerHTML = `
      <div class="testimonials-grid">
        ${items
          .map((item) => {
            const rating = Math.max(1, Math.min(5, Number(item.rating) || 5));
            const stars = starSvg.repeat(rating);
            const relation = item.relationship ? ` (${item.relationship})` : "";

            return `
              <article class="glass-card testimonial-card reveal">
                <div class="testimonial-card__stars" aria-label="${rating} out of 5 stars">
                  ${stars}
                </div>
                <p class="testimonial-card__quote">&ldquo;${PortfolioUI.escapeHtml(item.text)}&rdquo;</p>
                <div class="testimonial-card__author">
                  <img
                    src="${PortfolioUI.escapeHtml(item.image || "assets/images/testimonials/avatar-placeholder.png")}"
                    alt="${PortfolioUI.escapeHtml(item.name)}"
                    class="testimonial-card__avatar"
                    loading="lazy"
                  />
                  <div>
                    <h3 class="testimonial-card__name">${PortfolioUI.escapeHtml(item.name)}</h3>
                    <p class="testimonial-card__role">${PortfolioUI.escapeHtml(item.role)}${PortfolioUI.escapeHtml(relation)}</p>
                  </div>
                </div>
              </article>
            `;
          })
          .join("")}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
   * SERVICES
   * ---------------------------------------------------------------------- */
  function navigateToContactWith({ serviceTitle, bundleName } = {}) {
    if (serviceTitle) PortfolioContact.selectService(serviceTitle);
    if (bundleName) PortfolioContact.selectBundle(bundleName);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  function renderServices() {
    const grid = document.getElementById("services-grid");
    if (!grid || !Array.isArray(portfolioData.services)) return;

    grid.innerHTML = portfolioData.services
      .map(
        (service, index) => `
        <article class="glass-card service-card reveal">
          <div class="service-card__icon">${PortfolioUI.getIcon(service.icon)}</div>
          <h3 class="service-card__title">${PortfolioUI.escapeHtml(service.title)}</h3>
          <p class="service-card__description">${PortfolioUI.escapeHtml(service.shortDescription)}</p>
          <div class="service-card__actions">
            <button type="button" class="btn btn--ghost" data-service-detail="${index}">
              Learn More
            </button>
            <button type="button" class="btn btn--primary" data-service-contact="${PortfolioUI.escapeHtml(service.title)}">
              Contact
            </button>
          </div>
        </article>
      `
      )
      .join("");

    const modal = document.getElementById("service-modal");
    const modalTitle = document.getElementById("service-modal-title");
    const modalDesc = document.getElementById("service-modal-description");
    const modalList = document.getElementById("service-modal-deliverables");
    const modalContactBtn = document.getElementById("service-modal-contact-btn");
    let activeServiceTitle = "";

    grid.querySelectorAll("[data-service-detail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const service = portfolioData.services[Number(btn.dataset.serviceDetail)];
        if (!service || !modal) return;
        activeServiceTitle = service.title;
        modalTitle.textContent = service.title;
        modalDesc.textContent = service.details || service.shortDescription;
        modalList.innerHTML = (service.deliverables || [])
          .map((d) => `<li>${PortfolioUI.escapeHtml(d)}</li>`)
          .join("");
        openModal(modal);
      });
    });

    if (modalContactBtn) {
      modalContactBtn.addEventListener("click", () => {
        closeModal(modal);
        navigateToContactWith({ serviceTitle: activeServiceTitle });
      });
    }

    grid.querySelectorAll("[data-service-contact]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateToContactWith({ serviceTitle: btn.dataset.serviceContact });
      });
    });
  }

  /* ------------------------------------------------------------------------
   * BUNDLES / PACKAGES
   * ---------------------------------------------------------------------- */
  function renderBundles() {
    const grid = document.getElementById("bundles-grid");
    if (!grid || !Array.isArray(portfolioData.bundles)) return;

    grid.innerHTML = portfolioData.bundles
      .map((bundle) => {
        const servicesTags = (bundle.includedServices || [])
          .map((s) => `<span class="bundle-card__service-tag">${PortfolioUI.escapeHtml(s)}</span>`)
          .join("");

        const featuresHtml = (bundle.features || [])
          .map(
            (feat) => `
            <li class="bundle-card__feature">
              ${PortfolioUI.getIcon("check")}
              <span>${PortfolioUI.escapeHtml(feat)}</span>
            </li>
          `
          )
          .join("");

        return `
          <article class="glass-card bundle-card ${bundle.highlighted ? "bundle-card--highlighted" : ""} reveal">
            <span class="bundle-card__tagline">${PortfolioUI.escapeHtml(bundle.tagline)}</span>
            <h3 class="bundle-card__name">${PortfolioUI.escapeHtml(bundle.name)}</h3>
            <p class="bundle-card__price-label">${PortfolioUI.escapeHtml(bundle.priceLabel)}</p>
            <p class="bundle-card__description">${PortfolioUI.escapeHtml(bundle.description)}</p>
            <div class="bundle-card__services">${servicesTags}</div>
            <ul class="bundle-card__features">${featuresHtml}</ul>
            <div class="bundle-card__actions">
              <button
                type="button"
                class="btn ${bundle.highlighted ? "btn--primary" : "btn--secondary"}"
                data-bundle-select="${PortfolioUI.escapeHtml(bundle.name)}"
              >
                Contact for Pricing
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-bundle-select]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateToContactWith({ bundleName: btn.dataset.bundleSelect });
      });
    });
  }

  /* ------------------------------------------------------------------------
   * ACTIVE NAVIGATION HIGHLIGHTING & SCROLL REVEAL
   * ---------------------------------------------------------------------- */
  function initActiveNavHighlighting() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".navbar__link[data-nav-section]");
    if (!sections.length || !navLinks.length) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.dataset.navSection === id);
      });
    };

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
   * BOOTSTRAP
   * ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderProfileAndAbout();
    renderStatistics();
    renderEducation();
    renderSkills();
    renderProjectFilters();
    renderProjects();
    initProjectsLoadMore();
    renderCertifications();
    renderFeedback();
    renderServices();
    renderBundles();

    PortfolioContact.init();
    PortfolioUI.initNavbar();
    PortfolioUI.initScrollIndicators();
    initModals();
    initActiveNavHighlighting();
    initScrollReveal();
    animateCounters();
  });
})();
