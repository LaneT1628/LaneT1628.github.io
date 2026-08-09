// Wraps number-like tokens (1M+, 30k+, 95%+, 180-degree, 3+, ...) in <strong>
// so stats stand out in the project modal's bullet list.
const NUMBER_PATTERN = /\d{1,3}(?:,\d{3})*(?:\.\d+)?(?:%\+?|[kKmM]\+|\+|°)?/g;

function boldNumbers(text) {
  return text.replace(NUMBER_PATTERN, (match) => `<strong>${match}</strong>`);
}

// Render project cards from data/projects.js — each card shows just the
// title + tagline; clicking it opens a modal with the full fact list.
function renderProjects() {
  const grid = document.getElementById("project-grid");
  const overlay = document.getElementById("project-modal-overlay");
  const modalBody = document.getElementById("project-modal-body");
  const closeBtn = document.getElementById("project-modal-close");
  if (!grid || typeof projects === "undefined") return;

  let lastFocused = null;

  function openModal(project) {
    const factsHtml = (project.facts || [])
      .map((fact) => `<li>${boldNumbers(fact)}</li>`)
      .join("");

    const tagsHtml = (project.tags || [])
      .map((tag) => `<span>${tag}</span>`)
      .join("");

    const linksHtml = `
      ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener" class="btn btn-primary">Live</a>` : ""}
      ${project.repo ? `<a href="${project.repo}" target="_blank" rel="noopener" class="btn btn-secondary">Code</a>` : ""}
    `;

    modalBody.innerHTML = `
      <h3 id="project-modal-title">${project.title}</h3>
      <ul class="modal-facts">${factsHtml}</ul>
      <div class="project-tags">${tagsHtml}</div>
      <div class="modal-links">${linksHtml}</div>
    `;

    lastFocused = document.activeElement;
    overlay.hidden = false;
    document.body.classList.add("modal-open");
    closeBtn.focus();
  }

  function closeModal() {
    overlay.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused) lastFocused.focus();
  }

  closeBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeModal();
  });

  grid.innerHTML = projects
    .map(
      (p, i) => `
      <article class="project-card" tabindex="0" role="button" aria-haspopup="dialog" data-index="${i}">
        <h3>${p.title}</h3>
        <p>${p.tagline}</p>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const project = projects[Number(card.dataset.index)];

    card.addEventListener("click", () => openModal(project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(project);
      }
    });
  });
}

renderProjects();
