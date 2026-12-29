(function () {
  const state = {
    view: "home",
    tool: "select",
    filter: "all",
    movedObjects: false,
    pendingPin: null,
    pins: [
      {
        id: "starter-1",
        xPct: 71,
        yPct: 37,
        author: "Template Note",
        text: "Try dragging the floating objects or pressing C to pin your own note.",
        open: false
      }
    ]
  };

  const PROJECTS = [
    {
      id: "p1",
      title: "Quiet Audio Player",
      category: "mobile",
      year: "2026",
      role: "Android · Product & UI",
      summary: "Ad-free offline music player built around synced lyrics, listening modes, and zero-clutter typography.",
      tags: ["Kotlin", "Jetpack Compose", "Offline-first"],
      svg: `<svg width="210" height="128" viewBox="0 0 210 128" fill="none"><defs><radialGradient id="g1" cx="50%" cy="40%" r="60%"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.24"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs><rect width="210" height="128" fill="url(#g1)"/><rect x="34" y="20" width="142" height="88" rx="20" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/><rect x="48" y="36" width="44" height="44" rx="12" fill="var(--surface-muted)" stroke="var(--border)"/><circle cx="70" cy="58" r="13" stroke="var(--text)" stroke-width="1.5" stroke-dasharray="3 2"/><circle cx="79" cy="67" r="3" fill="var(--accent)"/><rect x="102" y="42" width="56" height="6" rx="3" fill="var(--text)"/><rect x="102" y="54" width="38" height="4" rx="2" fill="var(--text-faint)"/><rect x="102" y="68" width="56" height="4" rx="2" fill="var(--border-strong)"/><rect x="102" y="68" width="28" height="4" rx="2" fill="var(--accent)"/><circle cx="105" cy="92" r="3" fill="var(--text-faint)"/><circle cx="118" cy="92" r="5" fill="var(--text)"/><circle cx="131" cy="92" r="3" fill="var(--text-faint)"/></svg>`
    },
    {
      id: "p2",
      title: "Focus Launcher",
      category: "mobile",
      year: "2026",
      role: "Android · Systems Design",
      summary: "A calmer home screen limited to five intentional apps with a three-second mindful pause before distractions.",
      tags: ["Minimal UI", "Focus Tool", "Typography"],
      svg: `<svg width="210" height="128" viewBox="0 0 210 128" fill="none"><defs><radialGradient id="g2" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs><rect width="210" height="128" fill="url(#g2)"/><rect x="72" y="10" width="66" height="108" rx="16" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.3"/><rect x="94" y="16" width="22" height="4" rx="2" fill="var(--border-strong)"/><text x="84" y="47" fill="var(--text)" font-size="16" font-weight="300" font-family="-apple-system,sans-serif">12:48</text><circle cx="123" cy="40" r="3" fill="var(--accent)"/><rect x="84" y="62" width="42" height="20" rx="7" fill="var(--surface-muted)" stroke="var(--border)"/><rect x="91" y="70" width="28" height="4" rx="2" fill="var(--accent)"/><path d="M85 94h24M85 103h18" stroke="var(--text-faint)" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      id: "p3",
      title: "Editorial Portfolio Kit",
      category: "web",
      year: "2026",
      role: "Web · Design System",
      summary: "Spatial single-page portfolio template combining Swiss grid discipline with tactile draggable objects.",
      tags: ["HTML/CSS", "Micro-interactions", "Responsive"],
      svg: `<svg width="210" height="128" viewBox="0 0 210 128" fill="none"><defs><radialGradient id="g3" cx="50%" cy="45%" r="58%"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.20"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs><rect width="210" height="128" fill="url(#g3)"/><rect x="26" y="18" width="158" height="92" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/><circle cx="40" cy="30" r="3" fill="#ff5f56"/><circle cx="50" cy="30" r="3" fill="#ffbd2e"/><circle cx="60" cy="30" r="3" fill="#27c93f"/><line x1="26" y1="40" x2="184" y2="40" stroke="var(--border)"/><rect x="64" y="54" width="82" height="22" rx="4" stroke="var(--accent)" stroke-width="1.4" fill="var(--accent-soft)"/><rect x="61" y="51" width="5" height="5" fill="var(--surface)" stroke="var(--accent)"/><rect x="144" y="51" width="5" height="5" fill="var(--surface)" stroke="var(--accent)"/><rect x="61" y="74" width="5" height="5" fill="var(--surface)" stroke="var(--accent)"/><rect x="144" y="74" width="5" height="5" fill="var(--surface)" stroke="var(--accent)"/><rect x="74" y="88" width="62" height="10" rx="5" fill="var(--text)"/></svg>`
    },
    {
      id: "p4",
      title: "Monochrome Component Tokens",
      category: "system",
      year: "2025",
      role: "Design Engineering",
      summary: "Cross-platform light and dark surface token architecture with strict optical contrast and zero visual bloat.",
      tags: ["CSS Tokens", "Accessibility", "Documentation"],
      svg: `<svg width="210" height="128" viewBox="0 0 210 128" fill="none"><defs><radialGradient id="g4" cx="50%" cy="50%" r="55%"><stop offset="0%" stop-color="var(--accent)" stop-opacity="0.22"/><stop offset="100%" stop-color="var(--accent)" stop-opacity="0"/></radialGradient></defs><rect width="210" height="128" fill="url(#g4)"/><rect x="38" y="26" width="42" height="76" rx="14" fill="var(--text)"/><rect x="84" y="26" width="42" height="76" rx="14" fill="var(--surface)" stroke="var(--border-strong)" stroke-width="1.2"/><rect x="130" y="26" width="42" height="76" rx="14" fill="var(--accent)"/><circle cx="59" cy="84" r="4" fill="var(--bg)" opacity="0.5"/><circle cx="105" cy="84" r="4" fill="var(--text)" opacity="0.25"/><circle cx="151" cy="84" r="4" fill="#ffffff" opacity="0.65"/></svg>`
    }
  ];

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  // Theme & Accent
  function initTheme() {
    try {
      const savedTheme = localStorage.getItem("cf_theme");
      const savedAccent = localStorage.getItem("cf_accent");
      if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
      if (savedAccent) setAccent(savedAccent, false);
    } catch (e) {}
  }

  function setAccent(accent, persist = true) {
    document.documentElement.setAttribute("data-accent", accent);
    $$(".accent-dot").forEach((d) => d.classList.toggle("active", d.dataset.accent === accent));
    if (persist) {
      try { localStorage.setItem("cf_accent", accent); } catch (e) {}
    }
  }

  $("#theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("cf_theme", next); } catch (e) {}
  });

  $$(".accent-dot").forEach((btn) => {
    btn.addEventListener("click", () => setAccent(btn.dataset.accent));
  });

  // Editable Figma Selection Name
  const nameInput = $("#name-input");
  const nameDims = $("#name-dims");
  const avatarInitials = $("#avatar-initials");

  function syncNameBox() {
    const val = nameInput.value.trim() || "Your Name";
    nameInput.style.width = Math.max(8, val.length + 0.6) + "ch";
    const rect = $("#name-box").getBoundingClientRect();
    nameDims.textContent = Math.round(rect.width) + " × " + Math.round(rect.height);
    const parts = val.split(/\s+/).filter(Boolean);
    avatarInitials.textContent = parts.slice(0, 2).map((p) => p[0].toUpperCase()).join("") || "YN";
  }

  nameInput.addEventListener("input", syncNameBox);
  window.addEventListener("resize", syncNameBox);
  setTimeout(syncNameBox, 60);

  // View Switching
  function setView(viewName) {
    state.view = viewName;
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + viewName));
    $$(".dock-tab").forEach((t) => t.classList.toggle("active", t.dataset.view === viewName));
    if (viewName !== "home" && state.tool === "comment") {
      setTool("select");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $$(".dock-tab").forEach((tab) => {
    tab.addEventListener("click", () => setView(tab.dataset.view));
  });

  $("#goto-works-btn").addEventListener("click", () => setView("works"));

  // Tool Switching (Select V / Comment C)
  function setTool(tool) {
    state.tool = tool;
    $("#tool-select").classList.toggle("active", tool === "select");
    $("#tool-comment").classList.toggle("active", tool === "comment");
    document.body.classList.toggle("comment-mode", tool === "comment");
    if (tool === "comment") {
      if (state.view !== "home") setView("home");
      showToast("Comment mode — click anywhere on the canvas");
    } else {
      closeComposer();
    }
  }

  $("#tool-select").addEventListener("click", () => setTool("select"));
  $("#tool-comment").addEventListener("click", () => setTool(state.tool === "comment" ? "select" : "comment"));

  // Keyboard Shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea") {
      if (e.key === "Escape") {
        e.target.blur();
        closeComposer();
      }
      return;
    }
    if (e.key.toLowerCase() === "c") {
      e.preventDefault();
      setTool(state.tool === "comment" ? "select" : "comment");
    } else if (e.key.toLowerCase() === "v") {
      e.preventDefault();
      setTool("select");
    } else if (e.key === "Escape") {
      setTool("select");
      closeAllModals();
    }
  });

  // Live Cursor Coordinates
  document.addEventListener("pointermove", (e) => {
    const x = String(Math.round(e.clientX)).padStart(3, "0");
    const y = String(Math.round(e.clientY)).padStart(3, "0");
    $("#coords-hud").textContent = "X " + x + " · Y " + y;
  });

  // Draggable Floating Objects
  const objects = $$(".canvas-object");
  objects.forEach((el) => {
    let startX = 0, startY = 0, origTx = 0, origTy = 0, dragging = false;

    el.addEventListener("pointerdown", (e) => {
      if (state.tool === "comment") return;
      e.preventDefault();
      e.stopPropagation();
      dragging = true;
      el.classList.add("dragging");
      el.setPointerCapture(e.pointerId);
      startX = e.clientX;
      startY = e.clientY;
      origTx = parseFloat(el.dataset.tx || "0");
      origTy = parseFloat(el.dataset.ty || "0");
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const nx = origTx + dx;
      const ny = origTy + dy;
      el.dataset.tx = nx;
      el.dataset.ty = ny;
      el.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        state.movedObjects = true;
        $("#reset-canvas-btn").classList.add("visible");
      }
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("dragging");
    };
    el.addEventListener("pointerup", endDrag);
    el.addEventListener("pointercancel", endDrag);
  });

  $("#reset-canvas-btn").addEventListener("click", () => {
    objects.forEach((el) => {
      el.dataset.tx = "0";
      el.dataset.ty = "0";
      el.style.transform = "";
    });
    state.movedObjects = false;
    $("#reset-canvas-btn").classList.remove("visible");
    showToast("Canvas layout reset");
  });

  // Comment Pins Rendering & Creation
  function renderPins() {
    const layer = $("#pin-layer");
    layer.innerHTML = "";
    $("#pin-count").textContent = String(state.pins.length);

    state.pins.forEach((pin, idx) => {
      const wrap = document.createElement("div");
      wrap.className = "pin-wrap" + (pin.open ? " open" : "");
      wrap.style.left = pin.xPct + "%";
      wrap.style.top = pin.yPct + "%";

      const dot = document.createElement("button");
      dot.className = "pin-dot mono";
      dot.type = "button";
      dot.textContent = String(idx + 1);
      dot.title = "Open note";
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        const wasOpen = pin.open;
        state.pins.forEach((p) => (p.open = false));
        pin.open = !wasOpen;
        renderPins();
      });

      const pop = document.createElement("div");
      pop.className = "pin-popover";
      pop.addEventListener("click", (e) => e.stopPropagation());

      const meta = document.createElement("div");
      meta.className = "pin-meta";
      meta.innerHTML = `<span>${pin.author}</span><span class="mono">#${idx + 1}</span>`;

      const body = document.createElement("div");
      body.className = "pin-body";
      body.textContent = pin.text;

      const del = document.createElement("button");
      del.className = "pin-del";
      del.type = "button";
      del.textContent = "Resolve";
      del.addEventListener("click", () => {
        state.pins = state.pins.filter((p) => p.id !== pin.id);
        renderPins();
        showToast("Note resolved");
      });

      pop.appendChild(meta);
      pop.appendChild(body);
      pop.appendChild(del);
      wrap.appendChild(dot);
      wrap.appendChild(pop);
      layer.appendChild(wrap);
    });
  }

  const composer = $("#pin-composer");
  const pinInput = $("#pin-input");

  function closeComposer() {
    composer.classList.remove("open");
    state.pendingPin = null;
    pinInput.value = "";
  }

  $("#view-home").addEventListener("click", (e) => {
    if (state.tool !== "comment") {
      if (state.pins.some((p) => p.open)) {
        state.pins.forEach((p) => (p.open = false));
        renderPins();
      }
      return;
    }
    if (e.target.closest(".hero-card, .pin-wrap, .pin-composer")) return;
    const rect = $("#view-home").getBoundingClientRect();
    const xPct = Math.min(92, Math.max(8, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.min(82, Math.max(14, ((e.clientY - rect.top) / rect.height) * 100));
    state.pendingPin = { xPct, yPct };

    const left = Math.min(window.innerWidth - 260, Math.max(16, e.clientX));
    const top = Math.min(window.innerHeight - 150, Math.max(64, e.clientY));
    composer.style.left = left + "px";
    composer.style.top = top + "px";
    composer.classList.add("open");
    pinInput.focus();
  });

  $("#pin-cancel").addEventListener("click", closeComposer);
  $("#pin-save").addEventListener("click", () => {
    const text = pinInput.value.trim();
    if (!text || !state.pendingPin) return;
    state.pins.forEach((p) => (p.open = false));
    state.pins.push({
      id: "pin-" + Date.now(),
      xPct: state.pendingPin.xPct,
      yPct: state.pendingPin.yPct,
      author: "Visitor",
      text,
      open: true
    });
    closeComposer();
    setTool("select");
    renderPins();
    showToast("Note pinned to canvas");
  });

  // Works Grid & Filters
  function renderWorks() {
    const grid = $("#works-grid");
    const list = state.filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.category === state.filter);
    grid.innerHTML = "";
    list.forEach((proj) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "work-card";
      card.innerHTML = `
        <div class="work-thumb">${proj.svg}</div>
        <div class="work-body">
          <div class="work-top">
            <span class="work-name">${proj.title}</span>
            <span class="work-tag mono">${proj.year}</span>
          </div>
          <p class="work-desc">${proj.summary}</p>
        </div>
      `;
      card.addEventListener("click", () => openProjectModal(proj));
      grid.appendChild(card);
    });
  }

  $$("#works-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.filter;
      $$("#works-filters .filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderWorks();
    });
  });

  // Modals
  function closeAllModals() {
    $("#contact-modal").classList.remove("open");
    $("#project-modal").classList.remove("open");
  }

  function openProjectModal(proj) {
    $("#pm-meta").textContent = proj.role + " · " + proj.year;
    $("#pm-title").textContent = proj.title;
    $("#pm-desc").textContent = proj.summary;
    $("#pm-tags").innerHTML = proj.tags.map((t) => `<span class="chip">${t}</span>`).join("");
    $("#project-modal").classList.add("open");
  }

  $("#open-contact-btn").addEventListener("click", () => $("#contact-modal").classList.add("open"));
  $("#close-contact-btn").addEventListener("click", closeAllModals);
  $("#close-project-btn").addEventListener("click", closeAllModals);
  $("#contact-modal").addEventListener("click", (e) => { if (e.target.id === "contact-modal") closeAllModals(); });
  $("#project-modal").addEventListener("click", (e) => { if (e.target.id === "project-modal") closeAllModals(); });

  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    closeAllModals();
    e.target.reset();
    showToast("Message sent (template preview)");
  });

  // Copy Email with Fallback
  $("#copy-email-btn").addEventListener("click", () => {
    const email = "hello@yourstudio.dev";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => showToast("Email copied")).catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  });

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Email copied"); } catch (e) {}
    document.body.removeChild(ta);
  }

  initTheme();
  renderPins();
  renderWorks();
})();
