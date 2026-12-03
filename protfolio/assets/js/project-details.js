/**
 * Case study page controller for project-details.html.
 * Reads ?project=<slug>, renders available sections only, and handles invalid slugs.
 */
(() => {
  function showNotFound(reason) {
    const root = document.getElementById("case-study-root");
    const fallback = document.getElementById("project-not-found");
    const messageEl = document.getElementById("not-found-message");

    if (root) root.hidden = true;
    if (fallback) fallback.hidden = false;
    if (messageEl && reason) messageEl.textContent = reason;
    document.title = "Project Not Found — Portfolio Case Study";
  }

  function renderTextSection(eyebrow, title, text) {
    if (!text) return "";
    return `
      <section class="glass-card case-section">
        <span class="section-eyebrow">${PortfolioUI.escapeHtml(eyebrow)}</span>
        <h2 class="case-section__title">${PortfolioUI.escapeHtml(title)}</h2>
        <p class="case-section__text">${PortfolioUI.escapeHtml(text)}</p>
      </section>
    `;
  }

  function renderCaseStudy(project) {
    const root = document.getElementById("case-study-root");
    const fallback = document.getElementById("project-not-found");
    if (!root) return;

    if (fallback) fallback.hidden = true;
    root.hidden = false;

    const designerName = portfolioData?.profile?.name || "UI/UX Designer";
    document.title = `${project.title} — ${designerName}`;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && project.shortDescription) {
      metaDesc.setAttribute("content", project.shortDescription);
    }

    const toolsText =
      project.meta?.tools && project.meta.tools.length
        ? project.meta.tools.join(", ")
        : "Not specified";

    const behanceBtn = project.behanceUrl
      ? `<a href="${PortfolioUI.escapeHtml(project.behanceUrl)}" class="btn btn--secondary" target="_blank" rel="noopener noreferrer">View on Behance ${PortfolioUI.getIcon("external")}</a>`
      : "";

    const figmaBtn = project.figmaUrl
      ? `<a href="${PortfolioUI.escapeHtml(project.figmaUrl)}" class="btn btn--secondary" target="_blank" rel="noopener noreferrer">Open Figma File ${PortfolioUI.getIcon("external")}</a>`
      : "";

    const goalsSection =
      Array.isArray(project.goals) && project.goals.length
        ? `
        <section class="glass-card case-section">
          <span class="section-eyebrow">OBJECTIVES</span>
          <h2 class="case-section__title">Project Goals</h2>
          <ul class="case-list">
            ${project.goals.map((g) => `<li>${PortfolioUI.escapeHtml(g)}</li>`).join("")}
          </ul>
        </section>
      `
        : "";

    const personasSection =
      Array.isArray(project.userPersonas) && project.userPersonas.length
        ? `
        <section class="glass-card case-section">
          <span class="section-eyebrow">AUDIENCE</span>
          <h2 class="case-section__title">User Personas</h2>
          <div class="personas-grid">
            ${project.userPersonas
              .map(
                (persona) => `
              <article class="persona-card">
                <h3 class="persona-card__name">${PortfolioUI.escapeHtml(persona.name)}</h3>
                <p class="persona-card__role">${PortfolioUI.escapeHtml(persona.role)}</p>
                <p class="persona-card__summary">${PortfolioUI.escapeHtml(persona.summary)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </section>
      `
        : "";

    const processSection =
      Array.isArray(project.designProcess) && project.designProcess.length
        ? `
        <section class="glass-card case-section">
          <span class="section-eyebrow">WORKFLOW</span>
          <h2 class="case-section__title">Design Process</h2>
          <div class="process-grid">
            ${project.designProcess
              .map(
                (step) => `
              <article class="process-step">
                <h3 class="process-step__phase">${PortfolioUI.escapeHtml(step.phase)}</h3>
                <p class="process-step__detail">${PortfolioUI.escapeHtml(step.detail)}</p>
              </article>
            `
              )
              .join("")}
          </div>
        </section>
      `
        : "";

    const gallerySection =
      Array.isArray(project.gallery) && project.gallery.length
        ? `
        <section class="glass-card case-section">
          <span class="section-eyebrow">VISUAL ARTIFACTS</span>
          <h2 class="case-section__title">Project Image Gallery</h2>
          <div class="gallery-grid">
            ${project.gallery
              .map(
                (item) => `
              <figure class="gallery-item">
                <img
                  src="${PortfolioUI.escapeHtml(item.src)}"
                  alt="${PortfolioUI.escapeHtml(item.alt || project.title)}"
                  class="gallery-item__image"
                  loading="lazy"
                />
                ${item.caption ? `<figcaption class="gallery-item__caption">${PortfolioUI.escapeHtml(item.caption)}</figcaption>` : ""}
              </figure>
            `
              )
              .join("")}
          </div>
        </section>
      `
        : "";

    root.innerHTML = `
      <header class="glass-card case-hero">
        <span class="section-eyebrow">${PortfolioUI.escapeHtml(project.category)}</span>
        <h1 class="case-hero__title">${PortfolioUI.escapeHtml(project.title)}</h1>
        <p class="case-hero__summary">${PortfolioUI.escapeHtml(project.shortDescription)}</p>

        <div class="case-hero__meta">
          <div>
            <span class="case-meta-item__label">Role</span>
            <span class="case-meta-item__value">${PortfolioUI.escapeHtml(project.meta?.role || "UI/UX Designer")}</span>
          </div>
          <div>
            <span class="case-meta-item__label">Timeline</span>
            <span class="case-meta-item__value">${PortfolioUI.escapeHtml(project.meta?.timeline || "Not specified")}</span>
          </div>
          <div>
            <span class="case-meta-item__label">Tools</span>
            <span class="case-meta-item__value">${PortfolioUI.escapeHtml(toolsText)}</span>
          </div>
        </div>

        ${
          behanceBtn || figmaBtn
            ? `<div class="case-hero__links">${behanceBtn}${figmaBtn}</div>`
            : ""
        }

        <div class="case-hero__cover">
          <img
            src="${PortfolioUI.escapeHtml(project.previewImage)}"
            alt="${PortfolioUI.escapeHtml(project.previewAlt || project.title)}"
            class="case-hero__image"
          />
        </div>
      </header>

      <div class="case-sections">
        ${renderTextSection("OVERVIEW", "Project Overview", project.overview)}
        ${renderTextSection("CHALLENGE", "Problem Statement", project.problemStatement)}
        ${goalsSection}
        ${renderTextSection("DISCOVERY", "User Research", project.userResearch)}
        ${personasSection}
        ${renderTextSection("ARCHITECTURE", "User Flows", project.userFlows)}
        ${renderTextSection("EXPLORATION", "Wireframes", project.wireframes)}
        ${processSection}
        ${renderTextSection("EXECUTION", "Final UI Designs", project.finalDesigns)}
        ${renderTextSection("OUTCOMES", "Results & Outcomes", project.results)}
        ${gallerySection}
      </div>
    `;
  }

  document.addEventListener("DOMContentLoaded", () => {
    PortfolioUI.syncBrandIdentity(portfolioData?.profile);
    PortfolioUI.initNavbar();
    PortfolioUI.initScrollIndicators();

    const params = new URLSearchParams(window.location.search);
    const slug = params.get("project");

    if (!slug) {
      showNotFound("No project identifier was specified in the URL.");
      return;
    }

    const projects = Array.isArray(portfolioData?.projects) ? portfolioData.projects : [];
    const match = projects.find((item) => item.slug === slug);

    if (!match) {
      showNotFound(`No case study was found matching "${slug}".`);
      return;
    }

    renderCaseStudy(match);
  });
})();
