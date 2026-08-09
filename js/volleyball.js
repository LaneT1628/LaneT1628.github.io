// Beach volleyball photo album — one photo at a time, with arrows to step
// through the set and a caption that updates with the current photo.
function initVolleyballGallery() {
  const photoEl = document.getElementById("volleyball-photo");
  const captionEl = document.getElementById("volleyball-caption");
  const counterEl = document.getElementById("volleyball-counter");
  const prevBtn = document.getElementById("volleyball-prev");
  const nextBtn = document.getElementById("volleyball-next");
  const items = window.volleyballGallery;
  if (!photoEl || !captionEl || !prevBtn || !nextBtn || !items || !items.length) return;

  let index = 0;

  function render() {
    const item = items[index];
    photoEl.src = item.photo;
    photoEl.alt = item.caption;
    photoEl.style.objectPosition = item.photoPosition || "";
    captionEl.textContent = item.caption;
    if (counterEl) counterEl.textContent = `${index + 1}/${items.length}`;
  }

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + items.length) % items.length;
    render();
  });

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % items.length;
    render();
  });

  render();
}

initVolleyballGallery();
