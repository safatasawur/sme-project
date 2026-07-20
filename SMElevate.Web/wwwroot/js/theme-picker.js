(function () {
  "use strict";

  var SWATCHES = [
    { key: "blue", hex: "#066fd1", label: "Blue" },
    { key: "azure", hex: "#4299e1", label: "Azure" },
    { key: "indigo", hex: "#4263eb", label: "Indigo" },
    { key: "purple", hex: "#ae3ec9", label: "Purple" },
    { key: "pink", hex: "#d6336c", label: "Pink" },
    { key: "red", hex: "#d63939", label: "Red" },
    { key: "orange", hex: "#f76707", label: "Orange" },
    { key: "yellow", hex: "#f59f00", label: "Yellow" },
    { key: "lime", hex: "#74b816", label: "Lime" },
    { key: "green", hex: "#2fb344", label: "Green" },
    { key: "teal", hex: "#0ca678", label: "Teal" },
    { key: "cyan", hex: "#17a2b8", label: "Cyan" }
  ];

  var DEFAULT_PRIMARY = "blue";
  var DEFAULT_FONT = "sans-serif";
  var FONTS = [
    { key: "sans-serif", label: "Sans-serif" },
    { key: "serif", label: "Serif" },
    { key: "monospace", label: "Monospace" }
  ];

  function getPrimary() {
    return localStorage.getItem("tabler-theme-primary") || DEFAULT_PRIMARY;
  }

  function getMode() {
    return localStorage.getItem("tabler-theme") || "light";
  }

  function getFont() {
    return localStorage.getItem("tabler-theme-font") || DEFAULT_FONT;
  }

  function applyPrimary(key) {
    localStorage.setItem("tabler-theme-primary", key);
    document.documentElement.setAttribute("data-bs-theme-primary", key);
  }

  function applyMode(mode) {
    localStorage.setItem("tabler-theme", mode);
    document.documentElement.setAttribute("data-bs-theme", mode);
  }

  function applyFont(key) {
    localStorage.setItem("tabler-theme-font", key);
    document.documentElement.setAttribute("data-bs-theme-font", key);
  }

  function buildPanel() {
    var panel = document.createElement("div");
    panel.className = "theme-picker-panel";
    panel.id = "theme-picker-panel";

    var heading = document.createElement("h6");
    heading.textContent = "Portal Accent Color";
    panel.appendChild(heading);

    var grid = document.createElement("div");
    grid.className = "theme-picker-swatches";

    SWATCHES.forEach(function (swatch) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-picker-swatch";
      btn.style.background = swatch.hex;
      btn.title = swatch.label;
      btn.setAttribute("aria-label", swatch.label);
      btn.dataset.colorKey = swatch.key;
      if (swatch.key === getPrimary()) btn.classList.add("active");
      btn.addEventListener("click", function () {
        applyPrimary(swatch.key);
        grid.querySelectorAll(".theme-picker-swatch").forEach(function (el) {
          el.classList.toggle("active", el.dataset.colorKey === swatch.key);
        });
      });
      grid.appendChild(btn);
    });

    panel.appendChild(grid);

    var modeHeading = document.createElement("h6");
    modeHeading.textContent = "Appearance";
    panel.appendChild(modeHeading);

    var modes = document.createElement("div");
    modes.className = "theme-picker-modes";

    [["light", "Light"], ["dark", "Dark"]].forEach(function (pair) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-picker-mode";
      btn.textContent = pair[1];
      if (pair[0] === getMode()) btn.classList.add("active");
      btn.addEventListener("click", function () {
        applyMode(pair[0]);
        modes.querySelectorAll(".theme-picker-mode").forEach(function (el) {
          el.classList.remove("active");
        });
        btn.classList.add("active");
      });
      modes.appendChild(btn);
    });

    panel.appendChild(modes);

    var fontHeading = document.createElement("h6");
    fontHeading.textContent = "Font Family";
    fontHeading.style.marginTop = "1rem";
    panel.appendChild(fontHeading);

    var fonts = document.createElement("div");
    fonts.className = "theme-picker-fonts";

    FONTS.forEach(function (font) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-picker-font";
      btn.textContent = font.label;
      btn.style.fontFamily = font.key === "serif" ? "Georgia, serif" : font.key === "monospace" ? "monospace" : "inherit";
      if (font.key === getFont()) btn.classList.add("active");
      btn.addEventListener("click", function () {
        applyFont(font.key);
        fonts.querySelectorAll(".theme-picker-font").forEach(function (el) {
          el.classList.remove("active");
        });
        btn.classList.add("active");
      });
      fonts.appendChild(btn);
    });

    panel.appendChild(fonts);
    return panel;
  }

  function initScrollReveal() {
    var els = document.querySelectorAll(".reveal-on-scroll");
    if (!els.length) return;
    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { obs.observe(el); });
  }

  function init() {
    initScrollReveal();

    if (document.getElementById("theme-picker-fab")) return;

    var fab = document.createElement("button");
    fab.type = "button";
    fab.id = "theme-picker-fab";
    fab.className = "theme-picker-fab";
    fab.setAttribute("aria-label", "Choose portal color theme");
    fab.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21a9 9 0 0 1 0 -18c4.97 0 9 3.582 9 8c0 1.06 -.474 2.078 -1.318 2.828c-.844 .75 -1.989 1.172 -3.182 1.172h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25" /><circle cx="7.5" cy="10.5" r="1" fill="currentColor" /><circle cx="12" cy="7.5" r="1" fill="currentColor" /><circle cx="16.5" cy="10.5" r="1" fill="currentColor" /></svg>';

    var panel = buildPanel();

    document.body.appendChild(panel);
    document.body.appendChild(fab);

    fab.addEventListener("click", function (e) {
      e.stopPropagation();
      panel.classList.toggle("show");
    });

    document.addEventListener("click", function (e) {
      if (!panel.contains(e.target) && e.target !== fab) {
        panel.classList.remove("show");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") panel.classList.remove("show");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
