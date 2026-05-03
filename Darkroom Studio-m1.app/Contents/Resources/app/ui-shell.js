// UI shell: menu bar dropdowns, collapsible right-panel sections,
// and sidebar Import button -> existing fileInput.
// Loads after app.js so all the original IDs already have listeners attached.

(function () {
  const $ = (id) => document.getElementById(id);

  // ---------------- Menu bar dropdowns ----------------
  const menuItems = document.querySelectorAll(".menu-item[data-menu]");
  const menuPanels = document.querySelectorAll(".menu-dropdown[data-menu-panel]");

  function closeAllMenus() {
    menuItems.forEach((b) => b.classList.remove("open"));
    menuPanels.forEach((p) => p.classList.remove("is-open"));
  }

  menuItems.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      const id = btn.dataset.menu;
      const isOpen = btn.classList.contains("open");
      closeAllMenus();
      if (!isOpen) {
        btn.classList.add("open");
        const panel = document.querySelector(`.menu-dropdown[data-menu-panel="${id}"]`);
        if (panel) panel.classList.add("is-open");
      }
    });
    btn.addEventListener("mouseenter", () => {
      // If any menu is already open, switch to this one on hover
      const anyOpen = document.querySelector(".menu-item.open");
      if (!anyOpen || anyOpen === btn) return;
      const id = btn.dataset.menu;
      closeAllMenus();
      btn.classList.add("open");
      const panel = document.querySelector(`.menu-dropdown[data-menu-panel="${id}"]`);
      if (panel) panel.classList.add("is-open");
    });
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest(".menu-item, .menu-dropdown")) return;
    closeAllMenus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllMenus();
  });

  // ---------------- Menu actions -> trigger existing UI ----------------
  // Each action delegates to an existing button or label in the topbar/right panel.
  const click = (id) => {
    const el = $(id);
    if (el) el.click();
  };

  const setMode = (mode) => {
    const tab = document.querySelector(`[data-mode="${mode}"]`);
    if (tab) tab.click();
  };

  const actions = {
    import: () => {
      // The topbar Import is a <label>, not a button — its <input> is what holds the file picker.
      const fi = $("fileInput");
      if (fi) fi.click();
    },
    cameraImport: () => {
      const fi = $("cameraFolderInput");
      if (fi) fi.click();
    },
    export: () => click("exportBtn"),
    saveAs: () => click("saveAsBtn"),

    undo: () => click("undoBtn"),
    redo: () => click("redoBtn"),
    copyEdit: () => click("copyEditBtn"),
    pasteEdit: () => click("pasteEditBtn"),
    reset: () => click("resetBtn"),

    auto: () => click("autoBtn"),
    suggest: () => click("suggestBtn"),
    autoCrop: () => click("autoCropBtn"),
    bgBlur: () => click("bgBlurBtn"),
    retouch: () => click("retouchBtn"),
    upscale: () => click("upscaleBtn"),
    rotateLeft: () => click("rotateLeftBtn"),
    rotateRight: () => click("rotateRightBtn"),
    cropToggle: () => click("cropToggleBtn"),

    fit: () => click("fitBtn"),
    zoomIn: () => click("zoomInBtn"),
    zoomOut: () => click("zoomOutBtn"),
    zoomReset: () => click("zoomResetBtn"),
    before: () => click("beforeBtn"),
    split: () => click("splitBtn"),
    loupe: () => click("loupeBtn"),
    togglePanels: () => {
      const app = document.querySelector(".app");
      if (app) app.classList.toggle("panels-hidden");
    },

    modeLibrary: () => setMode("library"),
    modeDevelop: () => setMode("develop"),
    modeMasking: () => setMode("masking"),
    modeExport: () => setMode("export"),

    apiKey: () => click("openApiKeyBtn"),
    about: () => alert("Darkroom Studio 2026 — Lightroom-style desktop photo editor."),
  };

  document.querySelectorAll(".menu-dropdown [data-action]").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      closeAllMenus();
      const fn = actions[btn.dataset.action];
      if (fn) fn();
    });
  });

  // ---------------- Sidebar Import button ----------------
  const sidebarImport = $("sidebarImportBtn");
  if (sidebarImport) {
    sidebarImport.addEventListener("click", () => {
      const fi = $("fileInput");
      if (fi) fi.click();
    });
  }

  // ---------------- Sidebar nav active highlight ----------------
  // Only the items that are also library nav (data-nav) actually change library view;
  // the others are visual placeholders. Keep the active highlight in sync.
  document.querySelectorAll(".left-panel .nav-item").forEach((item) => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".left-panel .nav-item").forEach((b) => b.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // ---------------- Collapsible right-panel sections ----------------
  document.querySelectorAll(".right-panel section .panel-title").forEach((title) => {
    title.addEventListener("click", (event) => {
      // Don't collapse when clicking a child interactive element (rare since panel-title is text+chevron).
      if (event.target !== title) return;
      const section = title.parentElement;
      if (!section) return;
      section.classList.toggle("collapsed");
    });
  });

  // ---------------- Search input (visual stub for now) ----------------
  const search = $("searchInput");
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      // Filter filmstrip thumbs by alt text / id
      document.querySelectorAll(".thumb").forEach((thumb) => {
        if (!q) {
          thumb.style.display = "";
          return;
        }
        const alt = (thumb.querySelector("img")?.alt || "").toLowerCase();
        thumb.style.display = alt.includes(q) ? "" : "none";
      });
    });
  }

  // ---------------- Profile chip is purely visual for now ----------------
})();
