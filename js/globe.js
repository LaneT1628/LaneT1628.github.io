import * as THREE from "three";

const EARTH_TEXTURE_URL = "https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg";

function latLonToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function createPinTexture(color) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  ctx.beginPath();
  ctx.arc(32, 32, 22, 0, Math.PI * 2);
  ctx.fillStyle = "#fffaf3";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = color;
  ctx.stroke();
  return new THREE.CanvasTexture(canvas);
}

function initGlobe() {
  const wrap = document.getElementById("globe-wrap");
  const detailPanel = document.getElementById("location-detail");
  const locations = window.locations;
  if (!wrap || !detailPanel || !locations) return;

  // Warm the browser cache for every pin's photo up front so clicking a
  // pin later swaps in an already-decoded image instead of visibly
  // loading in (and shifting the crop into place as it decodes).
  locations.forEach((loc) => {
    if (loc.photo) new Image().src = loc.photo;
  });

  let width = wrap.clientWidth;
  let height = wrap.clientHeight;

  const MIN_ZOOM = 1.5;
  const MAX_ZOOM = 4.2;
  let zoom = 2.95; // one zoom-out step (0.35) further out than the old 2.6 default
  const DEFAULT_ZOOM = zoom;
  const BASE_PIN_SCALE = 0.05;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
  camera.position.set(0, 0, zoom);
  camera.lookAt(0, 0, 0);

  // Sprites hold a fixed world-space size, so without this they'd actually
  // grow on screen while zooming in (perspective makes closer objects
  // bigger). Scaling them down in step with zoom keeps pins from taking
  // over the view up close.
  function setZoom(next) {
    zoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next));
    camera.position.z = zoom;
    const pinScale = BASE_PIN_SCALE * (zoom / DEFAULT_ZOOM);
    pinSprites.forEach((sprite) => sprite.scale.set(pinScale, pinScale, 1));
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.display = "block";
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.cursor = "grab";
  wrap.appendChild(renderer.domElement);

  const earthGroup = new THREE.Group();
  earthGroup.rotation.x = -0.15;
  earthGroup.rotation.y = 0.2;
  scene.add(earthGroup);

  const sphereMaterial = new THREE.MeshPhongMaterial({ color: 0x2b6bd1, shininess: 6 });
  const earthMesh = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 64), sphereMaterial);
  earthGroup.add(earthMesh);

  new THREE.TextureLoader().load(
    EARTH_TEXTURE_URL,
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      sphereMaterial.map = texture;
      sphereMaterial.color.set(0xffffff);
      sphereMaterial.needsUpdate = true;
    },
    undefined,
    () => console.warn("Earth texture failed to load; showing fallback color instead.")
  );

  scene.add(new THREE.AmbientLight(0xffffff, 0.55));
  const sunLight = new THREE.DirectionalLight(0xffffff, 1.1);
  sunLight.position.set(5, 3, 5);
  scene.add(sunLight);

  const pinTextureDefault = createPinTexture("#ff6b4a");
  const pinTextureActive = createPinTexture("#2b2620");

  const pinSprites = locations.map((loc, i) => {
    const material = new THREE.SpriteMaterial({ map: pinTextureDefault, transparent: true });
    const sprite = new THREE.Sprite(material);
    sprite.position.copy(latLonToVector3(loc.lat, loc.lon, 1.03));
    sprite.scale.set(BASE_PIN_SCALE, BASE_PIN_SCALE, 1);
    sprite.userData.index = i;
    earthGroup.add(sprite);
    return sprite;
  });

  const tooltip = document.createElement("div");
  tooltip.className = "globe-tooltip";
  tooltip.style.display = "none";
  wrap.appendChild(tooltip);

  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let activeIndex = null;

  // Built once and updated in place on every pin click, rather than
  // torn down and rebuilt via innerHTML — keeps the panel's box size
  // (and the browser's decoded copy of each photo, already warmed above)
  // stable across clicks instead of flashing/reflowing on each swap.
  const detailPhoto = document.createElement("img");
  detailPhoto.className = "location-photo";
  detailPhoto.decoding = "async";
  detailPhoto.style.display = "none";

  const detailPlaceholder = document.createElement("div");
  detailPlaceholder.className = "location-photo location-photo-placeholder";
  detailPlaceholder.setAttribute("aria-hidden", "true");
  detailPlaceholder.textContent = "📍";
  detailPlaceholder.style.display = "none";

  const detailHeading = document.createElement("h3");
  const detailText = document.createElement("p");

  detailPanel.replaceChildren(detailPhoto, detailPlaceholder, detailHeading, detailText);

  function renderDetail(loc) {
    if (loc.photo) {
      detailPhoto.src = loc.photo;
      detailPhoto.alt = `Photo from ${loc.name}`;
      detailPhoto.style.objectPosition = loc.photoPosition || "";
      detailPhoto.style.display = "";
      detailPlaceholder.style.display = "none";
    } else {
      detailPhoto.style.display = "none";
      detailPlaceholder.style.display = "";
    }
    detailHeading.textContent = loc.name;
    detailText.textContent = loc.description;
  }

  function setActive(index) {
    if (activeIndex !== null && pinSprites[activeIndex]) {
      pinSprites[activeIndex].material.map = pinTextureDefault;
    }
    activeIndex = index;
    pinSprites[index].material.map = pinTextureActive;
    renderDetail(locations[index]);
  }

  function pickPin(e) {
    const rect = wrap.getBoundingClientRect();
    pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, camera);
    const hits = raycaster.intersectObjects(pinSprites);
    return hits.length > 0 ? hits[0].object.userData.index : null;
  }

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let autoRotate = true;
  let idleTimer = null;
  const ROT_X_LIMIT = 1.1;

  // Tracks every pointer currently down, keyed by pointerId, so two
  // simultaneous touches can be told apart from a single drag — that's
  // what makes pinch-to-zoom possible alongside drag-to-rotate.
  const activePointers = new Map();
  let pinchStartDist = null;
  let pinchStartZoom = zoom;

  function pointerDistance() {
    const pts = Array.from(activePointers.values());
    return Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }

  function pauseAutoRotate() {
    autoRotate = false;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      autoRotate = true;
    }, 3000);
  }

  wrap.addEventListener("pointerdown", (e) => {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    wrap.setPointerCapture(e.pointerId);
    pauseAutoRotate();
    tooltip.style.display = "none";

    if (activePointers.size === 2) {
      dragging = false;
      pinchStartDist = pointerDistance();
      pinchStartZoom = zoom;
    } else if (activePointers.size === 1) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.style.cursor = "grabbing";
    }
  });

  wrap.addEventListener("pointermove", (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointers.size === 2 && pinchStartDist) {
      const dist = pointerDistance();
      if (dist > 0) setZoom(pinchStartZoom * (pinchStartDist / dist));
      return;
    }

    if (dragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      earthGroup.rotation.y += dx * 0.008;
      earthGroup.rotation.x = Math.max(
        -ROT_X_LIMIT,
        Math.min(ROT_X_LIMIT, earthGroup.rotation.x + dy * 0.008)
      );
      return;
    }

    const index = pickPin(e);
    if (index !== null) {
      const loc = locations[index];
      const rect = wrap.getBoundingClientRect();
      tooltip.textContent = loc.name;
      tooltip.style.display = "block";
      tooltip.style.left = `${e.clientX - rect.left}px`;
      tooltip.style.top = `${e.clientY - rect.top}px`;
      renderer.domElement.style.cursor = "pointer";
    } else {
      tooltip.style.display = "none";
      renderer.domElement.style.cursor = "grab";
    }
  });

  function releasePointer(e) {
    activePointers.delete(e.pointerId);
    if (wrap.hasPointerCapture && wrap.hasPointerCapture(e.pointerId)) {
      wrap.releasePointerCapture(e.pointerId);
    }
    if (activePointers.size < 2) pinchStartDist = null;

    if (activePointers.size === 1) {
      const [, pos] = Array.from(activePointers.entries())[0];
      dragging = true;
      lastX = pos.x;
      lastY = pos.y;
    } else if (activePointers.size === 0) {
      dragging = false;
      renderer.domElement.style.cursor = "grab";
    }
    pauseAutoRotate();
  }

  wrap.addEventListener("pointerup", releasePointer);
  wrap.addEventListener("pointercancel", releasePointer);

  wrap.addEventListener("pointerleave", () => {
    tooltip.style.display = "none";
  });

  wrap.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      setZoom(zoom + e.deltaY * 0.0015);
      pauseAutoRotate();
    },
    { passive: false }
  );

  wrap.addEventListener("click", (e) => {
    const index = pickPin(e);
    if (index !== null) setActive(index);
  });

  wrap.addEventListener("mouseenter", pauseAutoRotate);

  const zoomInBtn = document.getElementById("globe-zoom-in");
  const zoomOutBtn = document.getElementById("globe-zoom-out");
  const ZOOM_STEP = 0.35;

  // Stop these from bubbling to the wrap's own pointerdown/click handlers —
  // otherwise pressing a zoom button would also start a drag-rotate and
  // run a pin raycast at the button's screen position.
  [zoomInBtn, zoomOutBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("pointerdown", (e) => e.stopPropagation());
    btn.addEventListener("click", (e) => e.stopPropagation());
  });

  if (zoomInBtn) {
    zoomInBtn.addEventListener("click", () => {
      setZoom(zoom - ZOOM_STEP);
      pauseAutoRotate();
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener("click", () => {
      setZoom(zoom + ZOOM_STEP);
      pauseAutoRotate();
    });
  }

  window.addEventListener("resize", () => {
    width = wrap.clientWidth;
    height = wrap.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  });

  function frame() {
    if (autoRotate && !dragging) {
      earthGroup.rotation.y += 0.0018;
    }
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  if (locations.length > 0) setActive(0);
  requestAnimationFrame(frame);
}

initGlobe();
