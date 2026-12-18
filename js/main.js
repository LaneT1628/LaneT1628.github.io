// Wraps number-like tokens (1M+, 30k+, 95%+, 180-degree, 3+, ...) in <strong>
// so stats stand out in the project detail bullet list.
const NUMBER_PATTERN = /\d{1,3}(?:,\d{3})*(?:\.\d+)?(?:%\+?|[kKmM]\+|\+|°)?/g;

function boldNumbers(text) {
  return text.replace(NUMBER_PATTERN, (match) => `<strong>${match}</strong>`);
}

// Per-note look on the pin board, cycled by index so the layout is stable.
const NOTE_TILTS = [-2.2, 1.6, -1.1, 2.4, -1.7, 1.1, 2, -2.6];
const PIN_COLORS = ["var(--accent)", "#3fa7a0", "#f2b134", "#5b7fd6", "#d65b8f"];
const NOTE_VARIANTS = 3;

const UNPIN_MS = 280; // pin pops off + note lifts (matches .unpinning CSS)
const FLY_MS = 340; // note flies to/from the center (matches .note-modal transition)

// Transform that makes an element sitting at `to` appear at `from`.
function flipTransform(from, to, tiltDeg) {
  const dx = from.left + from.width / 2 - (to.left + to.width / 2);
  const dy = from.top + from.height / 2 - (to.top + to.height / 2);
  const sx = from.width / to.width;
  const sy = from.height / to.height;
  return `translate(${dx}px, ${dy}px) scale(${sx}, ${sy}) rotate(${tiltDeg}deg)`;
}

// Render the project pin board from data/projects.js. Each note shows the
// title, tagline and a few tags; clicking it unpins the note and opens it
// up with the full fact list.
function renderProjects() {
  const grid = document.getElementById("project-grid");
  const overlay = document.getElementById("project-modal-overlay");
  const modal = document.getElementById("project-modal");
  const modalBody = document.getElementById("project-modal-body");
  const closeBtn = document.getElementById("project-modal-close");
  if (!grid || typeof projects === "undefined") return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeCard = null;
  let busy = false;

  function noteVariant(i) {
    return `note-${(i % NOTE_VARIANTS) + 1}`;
  }

  function fillModal(project, index) {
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
      <span class="note-pinhole" aria-hidden="true"></span>
      <h3 id="project-modal-title">${project.title}</h3>
      ${project.tagline ? `<p class="note-tagline">${project.tagline}</p>` : ""}
      ${factsHtml ? `<p class="note-section">Highlights</p><ul class="modal-facts">${factsHtml}</ul>` : ""}
      ${tagsHtml ? `<p class="note-section">Built with</p><div class="project-tags">${tagsHtml}</div>` : ""}
      <div class="modal-links">${linksHtml}</div>
    `;

    modal.classList.remove("note-1", "note-2", "note-3");
    modal.classList.add(noteVariant(index));
  }

  function showOverlay() {
    overlay.hidden = false;
    document.body.classList.add("modal-open");
    modal.scrollTop = 0;
  }

  function openNote(card) {
    if (busy || !overlay.hidden) return;
    const index = Number(card.dataset.index);
    activeCard = card;
    fillModal(projects[index], index);

    if (reducedMotion.matches) {
      card.classList.add("unpinned");
      showOverlay();
      overlay.classList.add("visible");
      closeBtn.focus();
      return;
    }

    busy = true;
    card.classList.add("unpinning");

    setTimeout(() => {
      const from = card.getBoundingClientRect();
      card.classList.remove("unpinning");
      card.classList.add("unpinned");

      showOverlay();
      const to = modal.getBoundingClientRect();
      modal.style.transition = "none";
      modal.style.transform = flipTransform(from, to, card.style.getPropertyValue("--tilt").replace("deg", "") || 0);
      void modal.offsetWidth; // commit the starting position before animating
      modal.style.transition = "";
      modal.style.transform = "";
      overlay.classList.add("visible");

      setTimeout(() => {
        busy = false;
        closeBtn.focus();
      }, FLY_MS);
    }, UNPIN_MS);
  }

  function pinBack(card) {
    overlay.hidden = true;
    document.body.classList.remove("modal-open");
    card.classList.remove("unpinned");
    card.classList.add("repinning");
    setTimeout(() => card.classList.remove("repinning"), 400);
    card.focus();
    activeCard = null;
    busy = false;
  }

  function closeNote() {
    if (busy || overlay.hidden || !activeCard) return;
    const card = activeCard;
    overlay.classList.remove("visible");

    if (reducedMotion.matches) {
      pinBack(card);
      return;
    }

    busy = true;
    const to = card.getBoundingClientRect();
    const from = modal.getBoundingClientRect();
    modal.style.transform = flipTransform(to, from, card.style.getPropertyValue("--tilt").replace("deg", "") || 0);

    setTimeout(() => {
      modal.style.transition = "none";
      modal.style.transform = "";
      void modal.offsetWidth;
      modal.style.transition = "";
      pinBack(card);
    }, FLY_MS);
  }

  closeBtn.addEventListener("click", closeNote);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeNote();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !overlay.hidden) closeNote();
  });

  grid.innerHTML = projects
    .map((p, i) => {
      const tilt = NOTE_TILTS[i % NOTE_TILTS.length];
      const pin = PIN_COLORS[i % PIN_COLORS.length];
      const tags = (p.tags || [])
        .slice(0, 3)
        .map((tag) => `<span>${tag}</span>`)
        .join("");
      return `
      <article class="project-card ${noteVariant(i)}" style="--tilt: ${tilt}deg" tabindex="0" role="button" aria-haspopup="dialog" aria-label="${p.title}: open details" data-index="${i}">
        <span class="pin" style="--pin-color: ${pin}" aria-hidden="true"></span>
        <h3>${p.title}</h3>
        <p>${p.tagline}</p>
        ${tags ? `<div class="project-tags">${tags}</div>` : ""}
        <span class="note-hint" aria-hidden="true">Click to unpin ↗</span>
      </article>
    `;
    })
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openNote(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openNote(card);
      }
    });
  });
}

renderProjects();
