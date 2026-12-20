/**
 * ============================================================================
 *  BEZALEL TAN (BEZ) — MULTI-PAGE PORTFOLIO APPLICATION
 * ============================================================================
 *  Zero-dependency vanilla JavaScript powering all 12 static routes AND
 *  hash-routed multi-page navigation inside Google Sites Embed:
 *  - Shared Header (Home, About, Polytechnic dropdown, ITE dropdown, Contact,
 *    Theme toggle, Mobile drawer) with active page & active dropdown states
 *  - Dedicated page views rendered into #page-main based on data-page / hash
 *  - Shared Footer (#site-footer)
 *  - Click-to-zoom Image Lightbox, PDF Preview, Slides & Honors Modals
 *  - Sandboxed-safe Dark/Light theme toggle
 * ============================================================================
 */

(function () {
  "use strict";

  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    return;
  }

  /* --------------------------------------------------------------------------
     1. Route Definitions & Environment Helpers
     -------------------------------------------------------------------------- */
  var STORAGE_KEY = "bez-portfolio-theme";
  var itemRegistry = {};
  var lastFocusedElement = null;

  var ROUTES = {
    home: {
      page: "home",
      path: "",
      hash: "#/",
      title: "Bezalel Tan (Bez) | Polytechnic & ITE Portfolio",
      navGroup: "home"
    },
    about: {
      page: "about",
      path: "about/",
      hash: "#/about",
      title: "About & Education | Bezalel Tan (Bez)",
      navGroup: "about"
    },
    "poly-projects": {
      page: "poly-projects",
      path: "poly/projects/",
      hash: "#/poly/projects",
      title: "Polytechnic Projects | Bezalel Tan (Bez)",
      navGroup: "polytechnic",
      sectionKey: "poly",
      tabId: "projects"
    },
    "poly-certs": {
      page: "poly-certs",
      path: "poly/certs/",
      hash: "#/poly/certs",
      title: "Polytechnic Certifications | Bezalel Tan (Bez)",
      navGroup: "polytechnic",
      sectionKey: "poly",
      tabId: "certifications"
    },
    "poly-contributions": {
      page: "poly-contributions",
      path: "poly/contributions/",
      hash: "#/poly/contributions",
      title: "Polytechnic Contributions | Bezalel Tan (Bez)",
      navGroup: "polytechnic",
      sectionKey: "poly",
      tabId: "contributions"
    },
    "poly-honors": {
      page: "poly-honors",
      path: "poly/honors/",
      hash: "#/poly/honors",
      title: "Polytechnic Director's List & Honors | Bezalel Tan (Bez)",
      navGroup: "polytechnic",
      sectionKey: "poly",
      tabId: "honors"
    },
    "ite-projects": {
      page: "ite-projects",
      path: "ite/projects/",
      hash: "#/ite/projects",
      title: "ITE Projects | Bezalel Tan (Bez)",
      navGroup: "ite",
      sectionKey: "ite",
      tabId: "projects"
    },
    "ite-certs": {
      page: "ite-certs",
      path: "ite/certs/",
      hash: "#/ite/certs",
      title: "ITE Certifications | Bezalel Tan (Bez)",
      navGroup: "ite",
      sectionKey: "ite",
      tabId: "certifications"
    },
    "ite-contributions": {
      page: "ite-contributions",
      path: "ite/contributions/",
      hash: "#/ite/contributions",
      title: "ITE Contributions & CCA | Bezalel Tan (Bez)",
      navGroup: "ite",
      sectionKey: "ite",
      tabId: "contributions"
    },
    "ite-honors": {
      page: "ite-honors",
      path: "ite/honors/",
      hash: "#/ite/honors",
      title: "ITE Internship & Honors | Bezalel Tan (Bez)",
      navGroup: "ite",
      sectionKey: "ite",
      tabId: "honors"
    },
    contact: {
      page: "contact",
      path: "contact/",
      hash: "#/contact",
      title: "Contact | Bezalel Tan (Bez)",
      navGroup: "contact"
    },
    "404": {
      page: "404",
      path: "",
      hash: "#/404",
      title: "Page Not Found | Bezalel Tan (Bez)",
      navGroup: ""
    }
  };

  var POLY_NAV_PAGES = [
    { page: "poly-projects", tabId: "projects", label: "Projects" },
    { page: "poly-certs", tabId: "certifications", label: "Certifications" },
    { page: "poly-contributions", tabId: "contributions", label: "Contributions" },
    { page: "poly-honors", tabId: "honors", label: "Director's List & Honors" }
  ];

  var ITE_NAV_PAGES = [
    { page: "ite-projects", tabId: "projects", label: "Projects" },
    { page: "ite-certs", tabId: "certifications", label: "Certifications" },
    { page: "ite-contributions", tabId: "contributions", label: "Contributions & CCA" },
    { page: "ite-honors", tabId: "honors", label: "Internship & Honors" }
  ];

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeStorageGet(key) {
    try {
      return window.localStorage ? window.localStorage.getItem(key) : null;
    } catch (err) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(key, value);
      }
    } catch (err) {
      // Ignore SecurityError in sandboxed Google Sites iframes
    }
  }

  function isEmbeddedMode() {
    if (window.IS_GOOGLE_SITES_EMBED === true) {
      return true;
    }
    try {
      var host = window.location.hostname || "";
      var proto = window.location.protocol || "";
      if (
        proto === "about:" ||
        proto === "data:" ||
        host.indexOf("googleusercontent.com") !== -1 ||
        host.indexOf("sites.google.com") !== -1
      ) {
        return true;
      }
    } catch (err) {
      return true;
    }
    return false;
  }

  function isFileProtocol() {
    try {
      return window.location.protocol === "file:";
    } catch (err) {
      return false;
    }
  }

  function getBasePath() {
    var base = document.body ? document.body.getAttribute("data-base") : "./";
    if (!base) {
      return "./";
    }
    return base.charAt(base.length - 1) === "/" ? base : base + "/";
  }

  function routeHref(pageId) {
    var route = ROUTES[pageId] || ROUTES.home;
    if (isEmbeddedMode()) {
      return route.hash;
    }
    var base = getBasePath();
    if (isFileProtocol()) {
      return base + route.path + "index.html";
    }
    return base + route.path;
  }

  function resolveAssetUrl(path) {
    var raw = path ? String(path).trim() : "";
    if (!raw) {
      return "";
    }
    if (
      /^https?:\/\//i.test(raw) ||
      raw.indexOf("data:") === 0 ||
      raw.indexOf("/") === 0
    ) {
      return raw;
    }
    return getBasePath() + raw;
  }

  function getDocumentUrl(item) {
    var driveUrl = item && item.driveUrl ? String(item.driveUrl).trim() : "";
    if (driveUrl) {
      return driveUrl;
    }
    return resolveAssetUrl(item && item.filePath);
  }

  function hasUsableDocumentUrl(item) {
    var driveUrl = item && item.driveUrl ? String(item.driveUrl).trim() : "";
    if (driveUrl) {
      return true;
    }
    var filePath = item && item.filePath ? String(item.filePath).trim() : "";
    if (!filePath) {
      return false;
    }
    if (
      isEmbeddedMode() &&
      filePath.indexOf("assets/") === 0 &&
      item.type !== "image"
    ) {
      return false;
    }
    return true;
  }

  function toDrivePreviewUrl(url) {
    if (!url) {
      return "";
    }
    var match = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
    if (match && match[1]) {
      return "https://drive.google.com/file/d/" + match[1] + "/preview";
    }
    return url;
  }

  function getSectionTab(sectionKey, tabId) {
    var section = DATA.sections && DATA.sections[sectionKey];
    if (!section || !Array.isArray(section.tabs)) {
      return null;
    }
    for (var i = 0; i < section.tabs.length; i++) {
      if (section.tabs[i].id === tabId) {
        return section.tabs[i];
      }
    }
    return null;
  }

  function getTabCount(sectionKey, tabId) {
    var tab = getSectionTab(sectionKey, tabId);
    return tab && Array.isArray(tab.items) ? tab.items.length : 0;
  }

  function resolveCurrentPage() {
    if (isEmbeddedMode()) {
      var rawHash = (window.location.hash || "").replace(/^#\/?/, "").replace(/\/+$/, "");
      if (!rawHash) {
        return "home";
      }
      var hashMap = {
        home: "home",
        about: "about",
        "poly/projects": "poly-projects",
        "poly/certs": "poly-certs",
        "poly/contributions": "poly-contributions",
        "poly/honors": "poly-honors",
        "ite/projects": "ite-projects",
        "ite/certs": "ite-certs",
        "ite/contributions": "ite-contributions",
        "ite/honors": "ite-honors",
        contact: "contact"
      };
      return hashMap[rawHash] || "404";
    }
    var attr = document.body ? document.body.getAttribute("data-page") : "home";
    return ROUTES[attr] ? attr : "home";
  }

  /* --------------------------------------------------------------------------
     2. Inline SVG Icons
     -------------------------------------------------------------------------- */
  var ICONS = {
    chevron:
      '<svg class="chevron-icon" width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M5.5 7.75L10 12.25L14.5 7.75" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    sun:
      '<svg class="icon-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="4.5" stroke="currentColor" stroke-width="1.8" />' +
      '<path d="M12 2.5V5M12 19V21.5M4.5 12H2M22 12H19.5M5.64 5.64L7.4 7.4M16.6 16.6L18.36 18.36M18.36 5.64L16.6 7.4M7.4 16.6L5.64 18.36" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />' +
      "</svg>",
    moon:
      '<svg class="icon-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    menu:
      '<svg class="icon-menu" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M4 7H20M4 12H20M4 17H20" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" />' +
      "</svg>",
    zoom:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="2" />' +
      '<path d="M20 20L16.2 16.2M11 8V14M8 11H14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />' +
      "</svg>",
    pdf:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      '<path d="M14 2v6h6M8 13h8M8 17h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    pptx:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.8" />' +
      '<path d="M8 21h8M12 17v4M8 9h8M8 13h5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />' +
      "</svg>",
    link:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<rect x="2" y="6" width="20" height="12" rx="4" stroke="currentColor" stroke-width="1.8" />' +
      '<path d="M8 10v4M6 12h4M15.5 11h.01M18 13h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" />' +
      "</svg>",
    award:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="8.5" r="5.5" stroke="currentColor" stroke-width="1.8" />' +
      '<path d="M8.5 13.5L7 21l5-2.5L17 21l-1.5-7.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    empty:
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M3 7a2 2 0 0 1 2-2h4.5l2 2H19a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      '<path d="M12 11v4M10 13h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />' +
      "</svg>",
    external:
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M14 5h5v5M10 14L19 5M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    arrowRight:
      '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    email:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.8" />' +
      '<path d="M3 7l9 6 9-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    linkedin:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2V9Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      '<circle cx="4" cy="4" r="2" stroke="currentColor" stroke-width="1.8" />' +
      "</svg>",
    github:
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />' +
      "</svg>",
    play:
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.8" />' +
      '<path d="M10 8.5L16 12L10 15.5V8.5Z" fill="currentColor" />' +
      "</svg>"
  };

  /* --------------------------------------------------------------------------
     3. Theme Management (Sandboxed-Safe)
     -------------------------------------------------------------------------- */
  function syncThemeButton() {
    var toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) {
      return;
    }
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    toggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    syncThemeButton();
  }

  function initTheme() {
    var saved = safeStorageGet(STORAGE_KEY);
    applyTheme(saved === "dark" ? "dark" : "light");
  }

  /* --------------------------------------------------------------------------
     4. Shared Header (#site-header) & Footer (#site-footer)
     -------------------------------------------------------------------------- */
  function renderHeader(currentPage) {
    var header = document.getElementById("site-header");
    if (!header) {
      return;
    }

    var route = ROUTES[currentPage] || ROUTES.home;
    var navGroup = route.navGroup;

    var polyDropdownItems = POLY_NAV_PAGES.map(function (item) {
      var isActive = currentPage === item.page;
      var count = getTabCount("poly", item.tabId);
      return (
        '<a href="' +
        escapeHtml(routeHref(item.page)) +
        '" class="dropdown-item' +
        (isActive ? " active" : "") +
        '" data-jump-section="polytechnic" role="menuitem"' +
        (isActive ? ' aria-current="page"' : "") +
        ">" +
        "<span>" +
        escapeHtml(item.label) +
        "</span>" +
        '<span class="tab-count">' +
        count +
        "</span>" +
        "</a>"
      );
    }).join("");

    var iteDropdownItems = ITE_NAV_PAGES.map(function (item) {
      var isActive = currentPage === item.page;
      var count = getTabCount("ite", item.tabId);
      return (
        '<a href="' +
        escapeHtml(routeHref(item.page)) +
        '" class="dropdown-item' +
        (isActive ? " active" : "") +
        '" data-jump-section="ite" role="menuitem"' +
        (isActive ? ' aria-current="page"' : "") +
        ">" +
        "<span>" +
        escapeHtml(item.label) +
        "</span>" +
        '<span class="tab-count">' +
        count +
        "</span>" +
        "</a>"
      );
    }).join("");

    var polyMobileItems = POLY_NAV_PAGES.map(function (item) {
      var isActive = currentPage === item.page;
      return (
        '<a href="' +
        escapeHtml(routeHref(item.page)) +
        '" class="mobile-sub-btn' +
        (isActive ? " active" : "") +
        '" data-jump-section="polytechnic"' +
        (isActive ? ' aria-current="page"' : "") +
        ">" +
        escapeHtml(item.label) +
        "</a>"
      );
    }).join("");

    var iteMobileItems = ITE_NAV_PAGES.map(function (item) {
      var isActive = currentPage === item.page;
      return (
        '<a href="' +
        escapeHtml(routeHref(item.page)) +
        '" class="mobile-sub-btn' +
        (isActive ? " active" : "") +
        '" data-jump-section="ite"' +
        (isActive ? ' aria-current="page"' : "") +
        ">" +
        escapeHtml(item.label) +
        "</a>"
      );
    }).join("");

    header.innerHTML =
      '<div class="nav-container">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '" class="brand" aria-label="Bezalel Tan Portfolio Home">' +
      '<span class="brand-mark" aria-hidden="true">BT</span>' +
      '<span class="brand-text">Bezalel Tan <span class="brand-nick">Bez</span></span>' +
      "</a>" +
      '<nav class="nav-links" aria-label="Primary navigation">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '" class="nav-link' +
      (navGroup === "home" ? " active" : "") +
      '"' +
      (navGroup === "home" ? ' aria-current="page"' : "") +
      ">Home</a>" +
      '<a href="' +
      escapeHtml(routeHref("about")) +
      '" class="nav-link' +
      (navGroup === "about" ? " active" : "") +
      '"' +
      (navGroup === "about" ? ' aria-current="page"' : "") +
      ">About</a>" +
      '<div class="nav-dropdown" data-dropdown="polytechnic">' +
      '<a href="' +
      escapeHtml(routeHref("poly-projects")) +
      '" class="nav-link nav-dropdown-trigger' +
      (navGroup === "polytechnic" ? " active" : "") +
      '" aria-haspopup="true" aria-expanded="false">' +
      "<span>Polytechnic</span>" +
      ICONS.chevron +
      "</a>" +
      '<div class="dropdown-menu" role="menu" aria-label="Polytechnic pages">' +
      polyDropdownItems +
      "</div>" +
      "</div>" +
      '<div class="nav-dropdown" data-dropdown="ite">' +
      '<a href="' +
      escapeHtml(routeHref("ite-projects")) +
      '" class="nav-link nav-dropdown-trigger' +
      (navGroup === "ite" ? " active" : "") +
      '" aria-haspopup="true" aria-expanded="false">' +
      "<span>ITE</span>" +
      ICONS.chevron +
      "</a>" +
      '<div class="dropdown-menu" role="menu" aria-label="ITE pages">' +
      iteDropdownItems +
      "</div>" +
      "</div>" +
      '<a href="' +
      escapeHtml(routeHref("contact")) +
      '" class="nav-link' +
      (navGroup === "contact" ? " active" : "") +
      '"' +
      (navGroup === "contact" ? ' aria-current="page"' : "") +
      ">Contact</a>" +
      "</nav>" +
      '<div class="nav-controls">' +
      '<button type="button" id="theme-toggle" class="icon-btn theme-toggle" aria-label="Toggle dark mode" aria-pressed="false" title="Toggle light/dark theme">' +
      ICONS.sun +
      ICONS.moon +
      "</button>" +
      '<button type="button" id="mobile-menu-btn" class="icon-btn mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobile-nav">' +
      ICONS.menu +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div id="mobile-nav" class="mobile-nav" aria-label="Mobile navigation" aria-hidden="true">' +
      '<div class="mobile-nav-inner">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '" class="mobile-nav-link' +
      (navGroup === "home" ? " active" : "") +
      '"' +
      (navGroup === "home" ? ' aria-current="page"' : "") +
      ">Home</a>" +
      '<a href="' +
      escapeHtml(routeHref("about")) +
      '" class="mobile-nav-link' +
      (navGroup === "about" ? " active" : "") +
      '"' +
      (navGroup === "about" ? ' aria-current="page"' : "") +
      ">About</a>" +
      '<div class="mobile-nav-group group-poly">' +
      '<span class="mobile-nav-group-title">Polytechnic</span>' +
      '<div class="mobile-sub-links">' +
      polyMobileItems +
      "</div>" +
      "</div>" +
      '<div class="mobile-nav-group group-ite">' +
      '<span class="mobile-nav-group-title">ITE</span>' +
      '<div class="mobile-sub-links">' +
      iteMobileItems +
      "</div>" +
      "</div>" +
      '<a href="' +
      escapeHtml(routeHref("contact")) +
      '" class="mobile-nav-link' +
      (navGroup === "contact" ? " active" : "") +
      '"' +
      (navGroup === "contact" ? ' aria-current="page"' : "") +
      ">Contact</a>" +
      "</div>" +
      "</div>";

    syncThemeButton();
  }

  function renderFooter() {
    var footer = document.getElementById("site-footer");
    if (!footer) {
      return;
    }

    footer.innerHTML =
      '<div class="container footer-inner">' +
      '<p class="footer-copy">&copy; 2026 Bezalel Tan (Bez). Polytechnic &amp; ITE Portfolio.</p>' +
      '<nav class="footer-nav" aria-label="Footer navigation" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '" class="footer-top-link">Home</a>' +
      '<a href="' +
      escapeHtml(routeHref("about")) +
      '" class="footer-top-link">About</a>' +
      '<a href="' +
      escapeHtml(routeHref("poly-certs")) +
      '" class="footer-top-link">Polytechnic</a>' +
      '<a href="' +
      escapeHtml(routeHref("ite-projects")) +
      '" class="footer-top-link">ITE</a>' +
      '<a href="' +
      escapeHtml(routeHref("contact")) +
      '" class="footer-top-link">Contact</a>' +
      "</nav>" +
      "</div>";
  }

  /* --------------------------------------------------------------------------
     5. Reusable Card & Section Building Blocks
     -------------------------------------------------------------------------- */
  function buildEducationHtml() {
    if (!Array.isArray(DATA.education)) {
      return "";
    }
    return DATA.education
      .map(function (edu) {
        var level = edu.level === "ite" ? "ite" : "poly";
        var programLine = edu.program || "";
        if (edu.school) {
          programLine += " · " + edu.school;
        }
        var highlightsHtml = Array.isArray(edu.highlights)
          ? '<ul class="timeline-highlights">' +
            edu.highlights
              .map(function (point) {
                return "<li>" + escapeHtml(point) + "</li>";
              })
              .join("") +
            "</ul>"
          : "";

        return (
          '<article class="timeline-item timeline-' +
          escapeHtml(level) +
          '" data-level="' +
          escapeHtml(level) +
          '">' +
          '<span class="timeline-dot" aria-hidden="true"></span>' +
          '<div class="timeline-top">' +
          '<span class="timeline-period">' +
          escapeHtml(edu.period) +
          "</span>" +
          '<span class="timeline-badge">' +
          escapeHtml(edu.status) +
          "</span>" +
          "</div>" +
          '<h3 class="timeline-school">' +
          escapeHtml(edu.institution) +
          "</h3>" +
          '<p class="timeline-program">' +
          escapeHtml(programLine) +
          "</p>" +
          highlightsHtml +
          "</article>"
        );
      })
      .join("");
  }

  function buildSkillsHtml() {
    if (!Array.isArray(DATA.skills)) {
      return "";
    }
    return DATA.skills
      .map(function (group) {
        var tagsHtml = Array.isArray(group.items)
          ? group.items
              .map(function (skill) {
                return '<span class="tag">' + escapeHtml(skill) + "</span>";
              })
              .join("")
          : "";

        return (
          '<article class="skill-card">' +
          '<h3 class="skill-card-title">' +
          escapeHtml(group.category) +
          "</h3>" +
          '<div class="skill-tags">' +
          tagsHtml +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function buildContactCardsHtml() {
    var contact = DATA.profile && DATA.profile.contact;
    if (!contact) {
      return "";
    }

    var cards = [];
    if (contact.email) {
      cards.push({
        label: "Email",
        value: contact.email,
        href: "mailto:" + contact.email,
        icon: ICONS.email,
        external: false
      });
    }
    if (contact.linkedin) {
      cards.push({
        label: "LinkedIn",
        value: contact.linkedin.replace(/^https?:\/\/(www\.)?/i, ""),
        href: contact.linkedin,
        icon: ICONS.linkedin,
        external: true
      });
    }
    if (contact.github) {
      cards.push({
        label: "GitHub",
        value: contact.github.replace(/^https?:\/\/(www\.)?/i, ""),
        href: contact.github,
        icon: ICONS.github,
        external: true
      });
    }

    return cards
      .map(function (card) {
        var targetAttrs = card.external
          ? ' target="_blank" rel="noopener noreferrer"'
          : "";

        return (
          '<a href="' +
          escapeHtml(card.href) +
          '" class="contact-card"' +
          targetAttrs +
          ">" +
          '<span class="contact-icon" aria-hidden="true">' +
          card.icon +
          "</span>" +
          '<span class="contact-info">' +
          '<span class="contact-label">' +
          escapeHtml(card.label) +
          "</span>" +
          '<span class="contact-value">' +
          escapeHtml(card.value) +
          "</span>" +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function renderCardMedia(item) {
    var type = item.type || "award";
    var titleEsc = escapeHtml(item.title);
    var idEsc = escapeHtml(item.id);
    var imgSrc = resolveAssetUrl(item.filePath);

    if (type === "image" && imgSrc) {
      return (
        '<div class="card-media card-media--image is-clickable" role="button" tabindex="0" ' +
        'data-action="preview" data-item-id="' +
        idEsc +
        '" aria-label="Preview image for ' +
        titleEsc +
        '">' +
        '<img src="' +
        escapeHtml(imgSrc) +
        '" alt="' +
        titleEsc +
        '" loading="lazy" />' +
        '<div class="card-zoom-overlay">' +
        '<span class="card-zoom-badge">' +
        ICONS.zoom +
        "<span>Click to Zoom</span></span>" +
        "</div>" +
        "</div>"
      );
    }

    if (type === "video" && imgSrc && !isEmbeddedMode()) {
      return (
        '<div class="card-media card-media--video is-clickable" role="button" tabindex="0" ' +
        'data-action="preview" data-item-id="' +
        idEsc +
        '" aria-label="Watch demo video for ' +
        titleEsc +
        '">' +
        '<video class="card-video" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;background:#0f172a;">' +
        '<source src="' +
        escapeHtml(imgSrc) +
        '" type="video/mp4" />' +
        "</video>" +
        '<div class="card-zoom-overlay" style="opacity:1;background:rgba(15,23,42,0.28);">' +
        '<span class="card-zoom-badge">' +
        ICONS.play +
        "<span>Watch Demo</span></span>" +
        "</div>" +
        "</div>"
      );
    }

    var bannerMeta = {
      pdf: { icon: ICONS.pdf, label: "PDF Document", clickable: true },
      pptx: { icon: ICONS.pptx, label: "Presentation Slides", clickable: true },
      video: { icon: ICONS.play, label: "Demo Video", clickable: true },
      link: { icon: ICONS.link, label: "Interactive · Live", clickable: false },
      award: { icon: ICONS.award, label: "Honors & Recognition", clickable: true }
    };

    var meta = bannerMeta[type] || bannerMeta.award;
    var interactiveAttrs = meta.clickable
      ? ' role="button" tabindex="0" data-action="preview" data-item-id="' +
        idEsc +
        '" aria-label="View details for ' +
        titleEsc +
        '"'
      : "";

    return (
      '<div class="card-media card-media--' +
      escapeHtml(type) +
      (meta.clickable ? " is-clickable" : "") +
      '"' +
      interactiveAttrs +
      ">" +
      '<div class="card-banner type-' +
      escapeHtml(type) +
      '">' +
      '<span class="card-type-icon" aria-hidden="true">' +
      meta.icon +
      "</span>" +
      '<span class="card-type-label">' +
      escapeHtml(meta.label) +
      "</span>" +
      "</div>" +
      "</div>"
    );
  }

  function renderCardActions(item) {
    var type = item.type || "award";
    var idEsc = escapeHtml(item.id);
    var docUrl = getDocumentUrl(item);
    var canOpenDoc = hasUsableDocumentUrl(item);
    var extUrl = item.externalUrl ? String(item.externalUrl).trim() : "";
    var buttons = [];

    if (type === "image") {
      buttons.push(
        '<button type="button" class="btn-sm btn-primary" data-action="preview" data-item-id="' +
          idEsc +
          '">Preview</button>'
      );
      if (extUrl) {
        buttons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Verify ' +
            ICONS.external +
            "</a>"
        );
      } else if (docUrl) {
        buttons.push(
          '<a href="' +
            escapeHtml(docUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Open Image ' +
            ICONS.external +
            "</a>"
        );
      }
    } else if (type === "pdf") {
      buttons.push(
        '<button type="button" class="btn-sm btn-primary" data-action="preview" data-item-id="' +
          idEsc +
          '">Preview PDF</button>'
      );
      if (canOpenDoc) {
        buttons.push(
          '<a href="' +
            escapeHtml(docUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">View / Download ' +
            ICONS.external +
            "</a>"
        );
      }
      if (extUrl) {
        buttons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Verify ' +
            ICONS.external +
            "</a>"
        );
      }
    } else if (type === "pptx") {
      buttons.push(
        '<button type="button" class="btn-sm btn-primary" data-action="preview" data-item-id="' +
          idEsc +
          '">Project Details</button>'
      );
      if (canOpenDoc) {
        buttons.push(
          '<a href="' +
            escapeHtml(docUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Download / View Slides ' +
            ICONS.external +
            "</a>"
        );
      }
    } else if (type === "video") {
      buttons.push(
        '<button type="button" class="btn-sm btn-primary" data-action="preview" data-item-id="' +
          idEsc +
          '">Watch Demo</button>'
      );
      if (canOpenDoc) {
        var videoLinkLabel =
          item.driveUrl && String(item.driveUrl).trim()
            ? "Open in Google Drive "
            : "Download Video ";
        buttons.push(
          '<a href="' +
            escapeHtml(docUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">' +
            videoLinkLabel +
            ICONS.external +
            "</a>"
        );
      }
      if (extUrl) {
        buttons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Verify ' +
            ICONS.external +
            "</a>"
        );
      }
    } else if (type === "link") {
      if (extUrl) {
        buttons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Play / Open Live ' +
            ICONS.external +
            "</a>"
        );
      }
      buttons.push(
        '<button type="button" class="btn-sm" data-action="preview" data-item-id="' +
          idEsc +
          '">Details</button>'
      );
    } else {
      buttons.push(
        '<button type="button" class="btn-sm" data-action="preview" data-item-id="' +
          idEsc +
          '">View Details</button>'
      );
      if (item.driveUrl && String(item.driveUrl).trim()) {
        buttons.push(
          '<a href="' +
            escapeHtml(item.driveUrl.trim()) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">View Document ' +
            ICONS.external +
            "</a>"
        );
      }
    }

    return '<div class="card-actions">' + buttons.join("") + "</div>";
  }

  function renderCard(item) {
    itemRegistry[item.id] = item;

    var tagsHtml =
      Array.isArray(item.tags) && item.tags.length
        ? '<div class="card-tags">' +
          item.tags
            .map(function (tag) {
              return '<span class="tag">' + escapeHtml(tag) + "</span>";
            })
            .join("") +
          "</div>"
        : "";

    return (
      '<article class="card" data-item-id="' +
      escapeHtml(item.id) +
      '" data-item-type="' +
      escapeHtml(item.type || "award") +
      '">' +
      renderCardMedia(item) +
      '<div class="card-body">' +
      '<div class="card-meta">' +
      '<span class="card-issuer">' +
      escapeHtml(item.issuer) +
      "</span>" +
      '<span class="card-date">' +
      escapeHtml(item.date) +
      "</span>" +
      "</div>" +
      '<h2 class="card-title">' +
      escapeHtml(item.title) +
      "</h2>" +
      '<p class="card-desc">' +
      escapeHtml(item.description) +
      "</p>" +
      tagsHtml +
      renderCardActions(item) +
      "</div>" +
      "</article>"
    );
  }

  function renderEmptyState(tab) {
    var title = tab.emptyTitle || "Coming Soon";
    var message =
      tab.emptyMessage || "New items will be added to this section soon.";

    return (
      '<div class="empty-state">' +
      '<div class="empty-state-icon" aria-hidden="true">' +
      ICONS.empty +
      "</div>" +
      '<h2 class="empty-state-title">' +
      escapeHtml(title) +
      "</h2>" +
      '<p class="empty-state-desc">' +
      escapeHtml(message) +
      "</p>" +
      "</div>"
    );
  }

  /* --------------------------------------------------------------------------
     6. Page Views (Home, About, Poly/ITE Subpages, Contact, 404)
     -------------------------------------------------------------------------- */
  function renderHomePage() {
    var poly = DATA.sections && DATA.sections.poly;
    var ite = DATA.sections && DATA.sections.ite;

    var polyLinksHtml = POLY_NAV_PAGES.map(function (item) {
      return (
        '<a href="' +
        escapeHtml(routeHref(item.page)) +
        '" class="overview-link">' +
        "<span>" +
        escapeHtml(item.label) +
        "</span>" +
        '<span class="tab-count">' +
        getTabCount("poly", item.tabId) +
        "</span>" +
        "</a>"
      );
    }).join("");

    var iteLinksHtml = ITE_NAV_PAGES.map(function (item) {
      return (
        '<a href="' +
        escapeHtml(routeHref(item.page)) +
        '" class="overview-link">' +
        "<span>" +
        escapeHtml(item.label) +
        "</span>" +
        '<span class="tab-count">' +
        getTabCount("ite", item.tabId) +
        "</span>" +
        "</a>"
      );
    }).join("");

    return (
      '<section class="hero">' +
      '<div class="container hero-inner">' +
      '<div class="status-pill">' +
      '<span class="status-dot" aria-hidden="true"></span>' +
      "<span>Nanyang Polytechnic · Diploma in Information Technology</span>" +
      "</div>" +
      '<h1 class="hero-title">Bezalel Tan <span class="hero-nick">(Bez)</span></h1>' +
      '<p class="hero-subtitle">' +
      escapeHtml(
        (DATA.profile && DATA.profile.summary) ||
          "Information Technology student at Nanyang Polytechnic building on an ITE College Central Higher Nitec in Immersive Applications & Game foundation."
      ) +
      "</p>" +
      '<div class="hero-highlights" aria-label="Key academic highlights">' +
      '<span class="hero-chip hero-chip-poly">NYP School of IT · Director\'s List</span>' +
      '<span class="hero-chip hero-chip-ite">ITE Net GPA 3.9 · CCA Gold</span>' +
      '<span class="hero-chip">Web, Cloud, AI &amp; Interactive Media</span>' +
      "</div>" +
      '<div class="hero-actions">' +
      '<a href="' +
      escapeHtml(routeHref("poly-certs")) +
      '" class="btn btn-poly">Explore Polytechnic ' +
      ICONS.arrowRight +
      "</a>" +
      '<a href="' +
      escapeHtml(routeHref("ite-projects")) +
      '" class="btn btn-ite">Explore ITE ' +
      ICONS.arrowRight +
      "</a>" +
      '<a href="' +
      escapeHtml(routeHref("about")) +
      '" class="btn btn-ghost">About &amp; Education</a>' +
      "</div>" +
      "</div>" +
      "</section>" +
      '<section class="overview-section">' +
      '<div class="container">' +
      '<div class="section-header">' +
      '<span class="section-eyebrow">Portfolio Directory</span>' +
      '<h2 class="section-title">Explore by Academic Journey</h2>' +
      '<p class="section-subtitle">Jump directly to dedicated pages for Polytechnic and ITE projects, certifications, community contributions, and academic honors.</p>' +
      "</div>" +
      '<div class="overview-grid">' +
      '<article class="overview-card overview-card-poly">' +
      '<div class="overview-card-header">' +
      '<span class="section-badge badge-poly">' +
      escapeHtml((poly && poly.badge) || "Current · School of IT") +
      "</span>" +
      '<h3 class="overview-card-title">Polytechnic</h3>' +
      '<p class="overview-card-subtitle">' +
      escapeHtml(
        (poly && poly.subtitle) ||
          "Nanyang Polytechnic · Diploma in Information Technology"
      ) +
      "</p>" +
      "</div>" +
      '<p class="overview-card-desc">Current Diploma in Information Technology journey at NYP — Director\'s List (AY 2026/27 Sem 1), Chengdu International Research &amp; Study Exchange, IBM SkillsBuild credentials, AWS &amp; GDG workshops, and community digital literacy volunteering.</p>' +
      '<div class="overview-links">' +
      polyLinksHtml +
      "</div>" +
      "</article>" +
      '<article class="overview-card overview-card-ite">' +
      '<div class="overview-card-header">' +
      '<span class="section-badge badge-ite">' +
      escapeHtml((ite && ite.badge) || "2023 – 2025 · Net GPA 3.9 · CCA Gold") +
      "</span>" +
      '<h3 class="overview-card-title">ITE</h3>' +
      '<p class="overview-card-subtitle">' +
      escapeHtml(
        (ite && ite.subtitle) ||
          "ITE College Central · Higher Nitec in Immersive Applications & Game"
      ) +
      "</p>" +
      "</div>" +
      '<p class="overview-card-desc">Graduated with Net GPA 3.9, 3x Director\'s List, and CCA Gold Honors — spanning Unity 3D game dev, UX &amp; web projects, AI4I &amp; Google IT certifications, 7-month IT internship with CEO Testimonial, and MOE Edusave awards.</p>' +
      '<div class="overview-links">' +
      iteLinksHtml +
      "</div>" +
      "</article>" +
      "</div>" +
      '<div class="overview-quick-row">' +
      '<article class="overview-card">' +
      '<div class="overview-card-header">' +
      '<span class="section-eyebrow">Profile &amp; Skills</span>' +
      '<h3 class="overview-card-title">About &amp; Education</h3>' +
      '<p class="overview-card-desc">View my Polytechnic-to-ITE education timeline and grouped technical competencies across Web, Cloud, AI, Game/UX, and IT Security.</p>' +
      "</div>" +
      '<div style="margin-top:auto;">' +
      '<a href="' +
      escapeHtml(routeHref("about")) +
      '" class="btn btn-ghost">View About &amp; Education ' +
      ICONS.arrowRight +
      "</a>" +
      "</div>" +
      "</article>" +
      '<article class="overview-card">' +
      '<div class="overview-card-header">' +
      '<span class="section-eyebrow">Connect</span>' +
      '<h3 class="overview-card-title">Get in Touch</h3>' +
      '<p class="overview-card-desc">Open to internships, software and web projects, and collaboration opportunities in Singapore. Reach out via Email, LinkedIn, or GitHub.</p>' +
      "</div>" +
      '<div style="margin-top:auto;">' +
      '<a href="' +
      escapeHtml(routeHref("contact")) +
      '" class="btn btn-ghost">Go to Contact ' +
      ICONS.arrowRight +
      "</a>" +
      "</div>" +
      "</article>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderAboutPage() {
    return (
      '<section class="page-hero">' +
      '<div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '">Home</a>' +
      '<span class="breadcrumb-sep" aria-hidden="true">/</span>' +
      '<span class="breadcrumb-current" aria-current="page">About &amp; Education</span>' +
      "</nav>" +
      '<span class="section-eyebrow">Profile &amp; Background</span>' +
      '<h1 class="section-title">About &amp; Education</h1>' +
      '<p class="section-subtitle">' +
      escapeHtml(
        (DATA.profile && DATA.profile.summary) ||
          "Passionate about building practical web applications, interactive experiences, and reliable IT systems."
      ) +
      "</p>" +
      "</div>" +
      "</section>" +
      '<section class="about-section">' +
      '<div class="container">' +
      '<div class="about-grid">' +
      '<div class="about-column">' +
      '<h2 class="about-subheading">Education Timeline</h2>' +
      '<div id="education-timeline" class="timeline" aria-label="Education history">' +
      buildEducationHtml() +
      "</div>" +
      "</div>" +
      '<div class="about-column">' +
      '<h2 class="about-subheading">Skills &amp; Competencies</h2>' +
      '<div id="skills-grid" class="skills-grid" aria-label="Technical and professional skills">' +
      buildSkillsHtml() +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSectionSubpage(route) {
    var sectionKey = route.sectionKey;
    var sectionData = DATA.sections && DATA.sections[sectionKey];
    var tab = getSectionTab(sectionKey, route.tabId);
    if (!sectionData || !tab) {
      return renderNotFoundPage();
    }

    var isPoly = sectionKey === "poly";
    var sectionClass = isPoly ? "section-poly" : "section-ite";
    var badgeClass = isPoly ? "badge-poly" : "badge-ite";
    var siblingPages = isPoly ? POLY_NAV_PAGES : ITE_NAV_PAGES;
    var firstSiblingPage = isPoly ? "poly-projects" : "ite-projects";

    var pillsHtml = siblingPages
      .map(function (sib) {
        var isActive = sib.page === route.page;
        var count = getTabCount(sectionKey, sib.tabId);
        return (
          '<a href="' +
          escapeHtml(routeHref(sib.page)) +
          '" class="subnav-pill' +
          (isActive ? " active" : "") +
          '"' +
          (isActive ? ' aria-current="page"' : "") +
          ">" +
          "<span>" +
          escapeHtml(sib.label) +
          "</span>" +
          '<span class="tab-count">' +
          count +
          "</span>" +
          "</a>"
        );
      })
      .join("");

    var contentHtml =
      Array.isArray(tab.items) && tab.items.length > 0
        ? tab.items.map(renderCard).join("")
        : renderEmptyState(tab);

    return (
      '<section class="page-hero ' +
      sectionClass +
      '">' +
      '<div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '">Home</a>' +
      '<span class="breadcrumb-sep" aria-hidden="true">/</span>' +
      '<a href="' +
      escapeHtml(routeHref(firstSiblingPage)) +
      '">' +
      escapeHtml(sectionData.title) +
      "</a>" +
      '<span class="breadcrumb-sep" aria-hidden="true">/</span>' +
      '<span class="breadcrumb-current" aria-current="page">' +
      escapeHtml(tab.label) +
      "</span>" +
      "</nav>" +
      '<span class="section-badge ' +
      badgeClass +
      '">' +
      escapeHtml(sectionData.badge) +
      "</span>" +
      '<h1 class="section-title">' +
      escapeHtml(sectionData.title) +
      " — " +
      escapeHtml(tab.label) +
      "</h1>" +
      '<p class="section-subtitle">' +
      escapeHtml(sectionData.subtitle) +
      "</p>" +
      '<nav class="subnav-pills" aria-label="' +
      escapeHtml(sectionData.title) +
      ' categories">' +
      pillsHtml +
      "</nav>" +
      "</div>" +
      "</section>" +
      '<section class="subpage-content ' +
      sectionClass +
      '">' +
      '<div class="container">' +
      '<div class="cards-grid">' +
      contentHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderContactPage() {
    return (
      '<section class="page-hero">' +
      '<div class="container">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '">Home</a>' +
      '<span class="breadcrumb-sep" aria-hidden="true">/</span>' +
      '<span class="breadcrumb-current" aria-current="page">Contact</span>' +
      "</nav>" +
      '<span class="section-eyebrow">Connect</span>' +
      '<h1 class="section-title">Contact</h1>' +
      '<p class="section-subtitle">Interested in internships, software and web projects, or collaboration opportunities in Singapore.</p>' +
      "</div>" +
      "</section>" +
      '<section class="contact-section">' +
      '<div class="container">' +
      '<div id="contact-links" class="contact-grid">' +
      buildContactCardsHtml() +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderNotFoundPage() {
    return (
      '<section class="not-found-section">' +
      '<div class="container">' +
      '<div class="not-found-card">' +
      '<span class="not-found-code">404</span>' +
      '<h1 class="not-found-title">Page Not Found</h1>' +
      '<p class="not-found-desc">The page you are looking for doesn\'t exist or may have been moved. Use the links below to explore Bezalel Tan\'s Polytechnic and ITE portfolio.</p>' +
      '<div class="not-found-actions">' +
      '<a href="' +
      escapeHtml(routeHref("home")) +
      '" class="btn btn-poly">Back to Home</a>' +
      '<a href="' +
      escapeHtml(routeHref("ite-projects")) +
      '" class="btn btn-ite">Explore ITE</a>' +
      '<a href="' +
      escapeHtml(routeHref("about")) +
      '" class="btn btn-ghost">About &amp; Education</a>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderCurrentView() {
    var currentPage = resolveCurrentPage();
    var route = ROUTES[currentPage] || ROUTES["404"];

    if (isEmbeddedMode() && route.title) {
      document.title = route.title;
    }

    itemRegistry = {};
    renderHeader(currentPage);
    renderFooter();

    var mainEl = document.getElementById("page-main");
    if (!mainEl) {
      return;
    }

    if (currentPage === "home") {
      mainEl.innerHTML = renderHomePage();
    } else if (currentPage === "about") {
      mainEl.innerHTML = renderAboutPage();
    } else if (currentPage === "contact") {
      mainEl.innerHTML = renderContactPage();
    } else if (route.sectionKey && route.tabId) {
      mainEl.innerHTML = renderSectionSubpage(route);
    } else {
      mainEl.innerHTML = renderNotFoundPage();
    }
  }

  /* --------------------------------------------------------------------------
     7. Preview / Lightbox Modal (#preview-modal)
     -------------------------------------------------------------------------- */
  function closeModal() {
    var modal = document.getElementById("preview-modal");
    var modalBody = document.getElementById("modal-body");
    var modalActions = document.getElementById("modal-actions");
    if (!modal || !modal.classList.contains("open")) {
      return;
    }
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (modalBody) {
      var activeVideos = modalBody.querySelectorAll("video");
      for (var i = 0; i < activeVideos.length; i++) {
        try {
          activeVideos[i].pause();
          activeVideos[i].removeAttribute("src");
        } catch (err) {
          // Ignore playback cleanup errors
        }
      }
      modalBody.innerHTML = "";
    }
    if (modalActions) {
      modalActions.innerHTML = "";
    }
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
  }

  function openModal(item, triggerEl) {
    var modal = document.getElementById("preview-modal");
    var modalTitle = document.getElementById("modal-title");
    var modalMeta = document.getElementById("modal-meta");
    var modalBody = document.getElementById("modal-body");
    var modalActions = document.getElementById("modal-actions");
    var modalClose = document.getElementById("modal-close");

    if (!item || !modal || !modalTitle || !modalMeta || !modalBody || !modalActions) {
      return;
    }

    lastFocusedElement = triggerEl || document.activeElement;
    modalTitle.textContent = item.title || "Preview";

    var metaParts = [];
    if (item.issuer) {
      metaParts.push(item.issuer);
    }
    if (item.date) {
      metaParts.push(item.date);
    }
    modalMeta.textContent = metaParts.join(" · ");

    var type = item.type || "award";
    var localFileUrl = resolveAssetUrl(item.filePath);
    var docUrl = getDocumentUrl(item);
    var canOpenDoc = hasUsableDocumentUrl(item);
    var extUrl = item.externalUrl ? String(item.externalUrl).trim() : "";
    var driveUrl = item.driveUrl ? String(item.driveUrl).trim() : "";

    var tagsHtml =
      Array.isArray(item.tags) && item.tags.length
        ? '<div class="modal-tags">' +
          item.tags
            .map(function (tag) {
              return '<span class="tag">' + escapeHtml(tag) + "</span>";
            })
            .join("") +
          "</div>"
        : "";

    var footerButtons = [];

    if (type === "image" && localFileUrl) {
      modalBody.innerHTML =
        '<img src="' +
        escapeHtml(localFileUrl) +
        '" alt="' +
        escapeHtml(item.title) +
        '" class="modal-preview-img" />';

      if (extUrl) {
        footerButtons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Verify Credential ' +
            ICONS.external +
            "</a>"
        );
      }
      footerButtons.push(
        '<a href="' +
          escapeHtml(docUrl || localFileUrl) +
          '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Open / Download Image ' +
          ICONS.external +
          "</a>"
      );
    } else if (type === "pdf") {
      if (extUrl) {
        footerButtons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm">Verify Credential ' +
            ICONS.external +
            "</a>"
        );
      }
      if (isEmbeddedMode() && driveUrl) {
        modalBody.innerHTML =
          '<iframe class="pdf-frame" src="' +
          escapeHtml(toDrivePreviewUrl(driveUrl)) +
          '" title="' +
          escapeHtml(item.title) +
          '"></iframe>';
        footerButtons.push(
          '<a href="' +
            escapeHtml(driveUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Open in Google Drive ' +
            ICONS.external +
            "</a>"
        );
      } else if (!isEmbeddedMode() && localFileUrl) {
        modalBody.innerHTML =
          '<iframe class="pdf-frame" src="' +
          escapeHtml(localFileUrl) +
          '" title="' +
          escapeHtml(item.title) +
          '"></iframe>';
        footerButtons.push(
          '<a href="' +
            escapeHtml(driveUrl || localFileUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">' +
            (driveUrl ? "Open in Google Drive " : "Open / Download PDF ") +
            ICONS.external +
            "</a>"
        );
      } else if (driveUrl) {
        modalBody.innerHTML =
          '<iframe class="pdf-frame" src="' +
          escapeHtml(toDrivePreviewUrl(driveUrl)) +
          '" title="' +
          escapeHtml(item.title) +
          '"></iframe>';
        footerButtons.push(
          '<a href="' +
            escapeHtml(driveUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Open in Google Drive ' +
            ICONS.external +
            "</a>"
        );
      } else {
        modalBody.innerHTML =
          '<div class="modal-doc-info">' +
          '<span class="card-type-icon" aria-hidden="true">' +
          ICONS.pdf +
          "</span>" +
          '<p class="modal-desc">' +
          escapeHtml(item.description) +
          "</p>" +
          tagsHtml +
          '<p class="modal-desc"><strong>Document hosted on Google Drive — link coming soon.</strong> Available upon request.</p>' +
          "</div>";
      }
    } else if (type === "pptx") {
      var slideNote = canOpenDoc
        ? "Click the button below to view or download the presentation slides."
        : "Presentation slides hosted on Google Drive — link coming soon. Available upon request.";

      modalBody.innerHTML =
        '<div class="modal-doc-info">' +
        '<span class="card-type-icon" aria-hidden="true">' +
        ICONS.pptx +
        "</span>" +
        '<p class="modal-desc">' +
        escapeHtml(item.description) +
        "</p>" +
        tagsHtml +
        '<p class="modal-desc">' +
        escapeHtml(slideNote) +
        "</p>" +
        "</div>";

      if (canOpenDoc) {
        footerButtons.push(
          '<a href="' +
            escapeHtml(docUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Download / View Slides ' +
            ICONS.external +
            "</a>"
        );
      }
    } else if (type === "video") {
      if (!isEmbeddedMode() && localFileUrl) {
        modalBody.innerHTML =
          '<video controls autoplay playsinline style="width:100%;max-height:70vh;border-radius:10px;background:#000;display:block;">' +
          '<source src="' +
          escapeHtml(localFileUrl) +
          '" type="video/mp4" />' +
          "Your browser does not support embedded video playback." +
          "</video>";
        footerButtons.push(
          '<a href="' +
            escapeHtml(driveUrl || localFileUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">' +
            (driveUrl ? "Open in Google Drive " : "Open / Download Video ") +
            ICONS.external +
            "</a>"
        );
      } else if (driveUrl) {
        modalBody.innerHTML =
          '<iframe class="pdf-frame" src="' +
          escapeHtml(toDrivePreviewUrl(driveUrl)) +
          '" title="' +
          escapeHtml(item.title) +
          '" allow="autoplay; fullscreen" allowfullscreen></iframe>';
        footerButtons.push(
          '<a href="' +
            escapeHtml(driveUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Open in Google Drive ' +
            ICONS.external +
            "</a>"
        );
      } else {
        modalBody.innerHTML =
          '<div class="modal-doc-info">' +
          '<span class="card-type-icon" aria-hidden="true">' +
          ICONS.play +
          "</span>" +
          '<p class="modal-desc">' +
          escapeHtml(item.description) +
          "</p>" +
          tagsHtml +
          '<p class="modal-desc"><strong>Demo video hosted on Google Drive — link coming soon.</strong> Available upon request.</p>' +
          "</div>";
      }
    } else if (type === "link") {
      modalBody.innerHTML =
        '<div class="modal-doc-info">' +
        '<span class="card-type-icon" aria-hidden="true">' +
        ICONS.link +
        "</span>" +
        '<p class="modal-desc">' +
        escapeHtml(item.description) +
        "</p>" +
        tagsHtml +
        "</div>";

      if (extUrl) {
        footerButtons.push(
          '<a href="' +
            escapeHtml(extUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">Play / Open Live ' +
            ICONS.external +
            "</a>"
        );
      }
    } else {
      modalBody.innerHTML =
        '<div class="modal-doc-info">' +
        '<span class="card-type-icon" aria-hidden="true">' +
        ICONS.award +
        "</span>" +
        '<p class="modal-desc">' +
        escapeHtml(item.description) +
        "</p>" +
        tagsHtml +
        '<p class="modal-desc">Official documentation available upon request for privacy protection.</p>' +
        "</div>";

      if (driveUrl) {
        footerButtons.push(
          '<a href="' +
            escapeHtml(driveUrl) +
            '" target="_blank" rel="noopener noreferrer" class="btn-sm btn-primary">View Document ' +
            ICONS.external +
            "</a>"
        );
      }
    }

    footerButtons.push(
      '<button type="button" class="btn-sm" data-modal-dismiss="true">Close</button>'
    );
    modalActions.innerHTML = footerButtons.join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    if (modalClose) {
      modalClose.focus();
    }
  }

  /* --------------------------------------------------------------------------
     8. Global Event Delegation (Theme, Mobile Nav, Dropdowns, Modals, Hash)
     -------------------------------------------------------------------------- */
  function closeMobileNav() {
    var mobileNav = document.getElementById("mobile-nav");
    var mobileBtn = document.getElementById("mobile-menu-btn");
    if (!mobileNav || !mobileBtn) {
      return;
    }
    mobileNav.classList.remove("open");
    mobileNav.setAttribute("aria-hidden", "true");
    mobileBtn.setAttribute("aria-expanded", "false");
  }

  function closeDropdowns() {
    var openDropdowns = document.querySelectorAll(".nav-dropdown.open");
    for (var i = 0; i < openDropdowns.length; i++) {
      openDropdowns[i].classList.remove("open");
      var trigger = openDropdowns[i].querySelector(".nav-dropdown-trigger");
      if (trigger) {
        trigger.setAttribute("aria-expanded", "false");
      }
    }
  }

  function bindGlobalEvents() {
    document.addEventListener("click", function (event) {
      // Theme toggle
      if (event.target.closest("#theme-toggle")) {
        var isCurrentlyDark =
          document.documentElement.getAttribute("data-theme") === "dark";
        var nextTheme = isCurrentlyDark ? "light" : "dark";
        applyTheme(nextTheme);
        safeStorageSet(STORAGE_KEY, nextTheme);
        return;
      }

      // Mobile drawer toggle
      if (event.target.closest("#mobile-menu-btn")) {
        var mobileNav = document.getElementById("mobile-nav");
        var mobileBtn = document.getElementById("mobile-menu-btn");
        if (mobileNav && mobileBtn) {
          var isOpen = mobileNav.classList.toggle("open");
          mobileNav.setAttribute("aria-hidden", isOpen ? "false" : "true");
          mobileBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
        return;
      }

      // Close mobile drawer when clicking a link inside it
      if (event.target.closest("#mobile-nav a")) {
        closeMobileNav();
      }

      // Modal close button, dismiss button, or backdrop
      var modal = document.getElementById("preview-modal");
      if (
        modal &&
        (event.target === modal ||
          event.target.closest("#modal-close") ||
          event.target.closest('[data-modal-dismiss="true"]'))
      ) {
        closeModal();
        return;
      }

      // Preview triggers on cards
      var previewTrigger = event.target.closest(
        '[data-action="preview"][data-item-id]'
      );
      if (previewTrigger) {
        var itemId = previewTrigger.getAttribute("data-item-id");
        if (itemRegistry[itemId]) {
          openModal(itemRegistry[itemId], previewTrigger);
        }
        return;
      }

      // Close dropdowns when clicking outside
      if (!event.target.closest(".nav-dropdown")) {
        closeDropdowns();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeModal();
        closeMobileNav();
        closeDropdowns();
        return;
      }

      if (event.key === "Enter" || event.key === " ") {
        var cardMedia = event.target.closest(
          '.card-media[data-action="preview"][data-item-id]'
        );
        if (cardMedia) {
          event.preventDefault();
          var itemId = cardMedia.getAttribute("data-item-id");
          if (itemRegistry[itemId]) {
            openModal(itemRegistry[itemId], cardMedia);
          }
        }
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) {
        closeMobileNav();
      }
    });

    // Sticky header elevation on scroll
    var ticking = false;
    window.addEventListener(
      "scroll",
      function () {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(function () {
            ticking = false;
            var header = document.getElementById("site-header");
            if (header) {
              header.classList.toggle("scrolled", window.scrollY > 12);
            }
          });
        }
      },
      { passive: true }
    );

    // Hash-routed multi-page navigation inside Google Sites Embed
    if (isEmbeddedMode()) {
      window.addEventListener("hashchange", function () {
        closeModal();
        closeMobileNav();
        closeDropdowns();
        renderCurrentView();
        window.scrollTo(0, 0);
      });
    }
  }

  /* --------------------------------------------------------------------------
     9. Bootstrap
     -------------------------------------------------------------------------- */
  function init() {
    initTheme();
    renderCurrentView();
    bindGlobalEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
