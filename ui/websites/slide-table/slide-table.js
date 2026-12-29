(function () {
  const SLIDES = [
    {
      id: "01",
      title: "Pavilion",
      year: "2026",
      role: "Spatial Web",
      src: "pavilion.webp",
      desc: "Architectural web monograph shaped around dusk water reflections and zero chrome.",
      swatches: ["#1c242c", "#586776", "#9a958b", "#d8d4cb"],
      scatter: { left: 10, top: 20, rot: -3.8 },
      grid: { left: 16, top: 18, rot: 0 }
    },
    {
      id: "02",
      title: "Rotary",
      year: "2026",
      role: "Hardware UI",
      src: "rotary.webp",
      desc: "Tactile aluminum dial gesture language and offline audio player.",
      swatches: ["#171719", "#696b70", "#c4c6ca", "#d94e34"],
      scatter: { left: 37, top: 14, rot: 2.4 },
      grid: { left: 52, top: 18, rot: 0 }
    },
    {
      id: "03",
      title: "Gallery",
      year: "2025",
      role: "Editorial System",
      src: "gallery.webp",
      desc: "Warm travertine typography and architectural shadow rhythm for print.",
      swatches: ["#3c352b", "#8d8272", "#d4cab9", "#f2ede3"],
      scatter: { left: 65, top: 24, rot: -2.0 },
      grid: { left: 16, top: 54, rot: 0 }
    },
    {
      id: "04",
      title: "Refraction",
      year: "2026",
      role: "Optical Motion",
      src: "refraction.webp",
      desc: "Light-bending glass dispersion translated into quiet micro-interactions.",
      swatches: ["#0d1014", "#364659", "#c89f68", "#e8eef5"],
      scatter: { left: 26, top: 52, rot: 1.6 },
      grid: { left: 52, top: 54, rot: 0 }
    }
  ];

  const state = {
    aligned: false,
    loupe: false,
    sound: false,
    activeSlideIdx: 0,
    zTop: 10
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  let audioCtx = null;
  function playClick(freq = 640) {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + 0.03);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.034);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.036);
    } catch (e) {}
  }

  function updateBacklight(val) {
    const t = (val - 15) / (100 - 15);
    document.documentElement.style.setProperty("--lum", t.toFixed(2));

    const cR = Math.round(28 + t * (255 - 28));
    const cG = Math.round(26 + t * (255 - 26));
    const cB = Math.round(24 + t * (255 - 24));

    const eR = Math.round(13 + t * (224 - 13));
    const eG = Math.round(13 + t * (228 - 13));
    const eB = Math.round(15 + t * (234 - 15));

    $("#light-surface").style.background =
      `radial-gradient(ellipse 76% 72% at 50% 48%, rgb(${cR},${cG},${cB}) 0%, rgb(${eR},${eG},${eB}) 100%)`;

    const dark = t < 0.45;
    document.documentElement.style.setProperty("--table-ink", dark ? "#f2f2f7" : "#161618");
    document.documentElement.style.setProperty("--table-faint", dark ? "rgba(242,242,247,0.34)" : "rgba(22,22,24,0.28)");
    const kelvin = Math.round(2700 + t * 2900);
    $("#dimmer-readout").textContent = kelvin + "K";
  }

  const dimmer = $("#dimmer-slider");
  dimmer.addEventListener("input", (e) => updateBacklight(Number(e.target.value)));
  updateBacklight(Number(dimmer.value));

  const slidesLayer = $("#slides-layer");
  const slideEls = [];

  function buildSlides() {
    slidesLayer.innerHTML = "";
    SLIDES.forEach((s, idx) => {
      const el = document.createElement("article");
      el.className = "slide-mount";
      el.dataset.idx = String(idx);
      el.innerHTML = `
        <span class="mount-notch" aria-hidden="true"></span>
        <div class="mount-gate">
          <div class="mount-window">
            <img src="${s.src}" alt="${s.title}" />
          </div>
        </div>
        <div class="mount-bottom">
          <span class="mount-title">${s.title}</span>
          <span class="mount-index num">${s.id}</span>
        </div>
      `;

      let startX = 0, startY = 0, origLeft = 0, origTop = 0, moved = false, dragging = false;

      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        dragging = true;
        moved = false;
        state.zTop += 1;
        el.style.zIndex = String(state.zTop);
        el.classList.add("dragging");
        el.setPointerCapture(e.pointerId);
        startX = e.clientX;
        startY = e.clientY;
        const rect = el.getBoundingClientRect();
        const parentRect = $("#light-surface").getBoundingClientRect();
        origLeft = rect.left - parentRect.left;
        origTop = rect.top - parentRect.top;
        el.style.left = origLeft + "px";
        el.style.top = origTop + "px";
        playClick(520);
      });

      el.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 5 || Math.abs(dy) > 5) moved = true;
        const parentRect = $("#light-surface").getBoundingClientRect();
        const nx = Math.max(10, Math.min(parentRect.width - el.offsetWidth - 10, origLeft + dx));
        const ny = Math.max(18, Math.min(parentRect.height - el.offsetHeight - 10, origTop + dy));
        el.style.left = nx + "px";
        el.style.top = ny + "px";
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        el.classList.remove("dragging");
        if (!moved) {
          openProjector(idx);
        } else {
          playClick(420);
        }
      };

      el.addEventListener("pointerup", endDrag);
      el.addEventListener("pointercancel", endDrag);

      slidesLayer.appendChild(el);
      slideEls.push(el);
    });
    positionSlides(false);
  }

  function positionSlides(aligned) {
    state.aligned = aligned;
    $("#layout-btn").classList.toggle("active", aligned);
    const parentRect = $("#light-surface").getBoundingClientRect();
    const isNarrow = parentRect.width < 680;

    SLIDES.forEach((s, i) => {
      const el = slideEls[i];
      if (!el) return;
      if (isNarrow) {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = col === 0 ? 14 : Math.max(190, parentRect.width - el.offsetWidth - 14);
        const y = 74 + row * 184;
        el.style.left = x + "px";
        el.style.top = y + "px";
        el.style.transform = aligned ? "rotate(0deg)" : `rotate(${s.scatter.rot * 0.5}deg)`;
      } else {
        const pos = aligned ? s.grid : s.scatter;
        el.style.left = pos.left + "%";
        el.style.top = pos.top + "%";
        el.style.transform = `rotate(${pos.rot}deg)`;
      }
    });
  }

  $("#layout-btn").addEventListener("click", () => {
    playClick(760);
    positionSlides(!state.aligned);
  });

  window.addEventListener("resize", () => positionSlides(state.aligned));

  const loupeEl = $("#loupe");
  function toggleLoupe(force) {
    state.loupe = typeof force === "boolean" ? force : !state.loupe;
    $("#loupe-btn").classList.toggle("active", state.loupe);
    loupeEl.classList.toggle("active", state.loupe);
    playClick(820);
  }

  $("#loupe-btn").addEventListener("click", () => toggleLoupe());
  document.addEventListener("pointermove", (e) => {
    if (!state.loupe) return;
    loupeEl.style.left = e.clientX + "px";
    loupeEl.style.top = e.clientY + "px";
  });

  $("#sound-btn").addEventListener("click", () => {
    state.sound = !state.sound;
    $("#sound-btn").classList.toggle("active", state.sound);
    if (state.sound) playClick(700);
  });

  const projector = $("#projector");
  function renderProjector() {
    const s = SLIDES[state.activeSlideIdx];
    $("#gate-img").src = s.src;
    $("#gate-meta").textContent = `${s.id} · ${s.role} · ${s.year}`;
    $("#gate-title").textContent = s.title;
    $("#gate-desc").textContent = s.desc;
    $("#gate-swatches").innerHTML = s.swatches
      .map((hex) => `<span class="swatch" style="background:${hex};" title="${hex}"></span>`)
      .join("");
  }

  function openProjector(idx) {
    state.activeSlideIdx = idx;
    renderProjector();
    projector.classList.add("open");
    playClick(880);
  }

  function closeProjector() {
    projector.classList.remove("open");
    playClick(460);
  }

  $("#prev-slide").addEventListener("click", () => {
    state.activeSlideIdx = (state.activeSlideIdx - 1 + SLIDES.length) % SLIDES.length;
    renderProjector();
    playClick(740);
  });

  $("#next-slide").addEventListener("click", () => {
    state.activeSlideIdx = (state.activeSlideIdx + 1) % SLIDES.length;
    renderProjector();
    playClick(740);
  });

  $("#close-projector").addEventListener("click", closeProjector);
  projector.addEventListener("click", (e) => { if (e.target === projector) closeProjector(); });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") return;
    if (e.key.toLowerCase() === "l") {
      toggleLoupe();
    } else if (e.key === "Escape") {
      if (projector.classList.contains("open")) closeProjector();
      else if (state.loupe) toggleLoupe(false);
    } else if (projector.classList.contains("open") && e.key === "ArrowRight") {
      $("#next-slide").click();
    } else if (projector.classList.contains("open") && e.key === "ArrowLeft") {
      $("#prev-slide").click();
    }
  });

  buildSlides();
})();
