/* ==========================================================================
   Neha — Portfolio Interactions
   Theme toggle, mobile nav, scrollspy, staggered scroll-reveal,
   and bento-tile cursor spotlight with 3D tilt effects.
   ========================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  var hasFinePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;

  /* ---------------------------------------------------------------------
     Theme toggle (dark / light) — persisted in localStorage
     --------------------------------------------------------------------- */
  function initThemeToggle() {
    var body = document.body;
    var desktopToggle = document.getElementById("theme-toggle");
    var mobileToggle = document.getElementById("theme-toggle-mobile");
    var STORAGE_KEY = "neha-portfolio-theme";

    function applyTheme(theme) {
      var isLight = theme === "light";
      body.classList.toggle("light-mode", isLight);
      var icon = isLight ? "🌞" : "🌛";
      if (desktopToggle) desktopToggle.textContent = icon;
      if (mobileToggle) mobileToggle.textContent = icon;
    }

    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      /* storage unavailable */
    }

    if (saved === "light" || saved === "dark") {
      applyTheme(saved);
    } else {
      var systemPrefersLight = window.matchMedia(
        "(prefers-color-scheme: light)",
      ).matches;
      applyTheme(systemPrefersLight ? "light" : "dark");
    }

    function toggleTheme() {
      var next = body.classList.contains("light-mode") ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        /* ignore */
      }
    }

    if (desktopToggle) desktopToggle.addEventListener("click", toggleTheme);
    if (mobileToggle) mobileToggle.addEventListener("click", toggleTheme);
  }

  /* ---------------------------------------------------------------------
     Mobile hamburger menu
     --------------------------------------------------------------------- */
  function initMobileNav() {
    var hamburger = document.getElementById("hamburger");
    var sidebar = document.getElementById("sidebar");
    if (!hamburger || !sidebar) return;

    function closeMenu() {
      hamburger.classList.remove("active");
      sidebar.classList.remove("active");
    }

    function toggleMenu() {
      hamburger.classList.toggle("active");
      sidebar.classList.toggle("active");
    }

    hamburger.addEventListener("click", toggleMenu);

    sidebar.querySelectorAll(".sidebar-link").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", function (e) {
      var isOpen = sidebar.classList.contains("active");
      if (!isOpen) return;
      var clickedInsideSidebar = sidebar.contains(e.target);
      var clickedHamburger = hamburger.contains(e.target);
      if (!clickedInsideSidebar && !clickedHamburger) closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });
  }

  /* ---------------------------------------------------------------------
     Scrollspy — highlight the sidebar link matching the section in view
     --------------------------------------------------------------------- */
  function initScrollSpy() {
    var sections = Array.prototype.slice.call(
      document.querySelectorAll("main section[id]"),
    );
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".sidebar-link"),
    );
    if (!sections.length || !links.length) return;

    var linkById = {};
    links.forEach(function (link) {
      var id = link.getAttribute("href").replace("#", "");
      linkById[id] = link;
    });

    function setActive(id) {
      links.forEach(function (link) {
        link.classList.remove("active");
      });
      if (linkById[id]) linkById[id].classList.add("active");
    }

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
      );

      sections.forEach(function (section) {
        observer.observe(section);
      });
    }
  }

  /* ---------------------------------------------------------------------
     Scroll reveal — fade/slide tiles in as they enter the viewport,
     with a light stagger so bento rows cascade in rather than popping at once.
     --------------------------------------------------------------------- */
  function initScrollReveal() {
    var selector = [
      ".card",
      ".skill-group-card",
      ".journey-item",
      ".section-header",
    ].join(", ");
    var targets = Array.prototype.slice.call(
      document.querySelectorAll(selector),
    );
    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) {
        el.classList.add("reveal", "active");
      });
      return;
    }

    // Assign staggered delay based on position among siblings in parent
    targets.forEach(function (el) {
      el.classList.add("reveal");
    });

    var parentCounts = new Map();
    targets.forEach(function (el) {
      var parent = el.parentElement;
      var count = parentCounts.get(parent) || 0;
      var delay = Math.min(count * 90, 360);
      el.style.transitionDelay = delay + "ms";
      parentCounts.set(parent, count + 1);
    });

    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    targets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     Bento tile spotlight + subtle 3D tilt (desktop, fine-pointer only)
     --------------------------------------------------------------------- */
  function initBentoTileEffects() {
    if (!hasFinePointer || prefersReducedMotion) return;

    var tiles = Array.prototype.slice.call(
      document.querySelectorAll(".card, .skill-group-card"),
    );
    if (!tiles.length) return;

    var MAX_TILT = 5; // degrees

    tiles.forEach(function (tile) {
      tile.addEventListener("mousemove", function (e) {
        var rect = tile.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var px = (x / rect.width) * 100;
        var py = (y / rect.height) * 100;

        tile.style.setProperty("--mx", px + "%");
        tile.style.setProperty("--my", py + "%");

        var rotateY = (x / rect.width - 0.5) * (MAX_TILT * 2);
        var rotateX = (y / rect.height - 0.5) * -(MAX_TILT * 2);
        tile.style.transform =
          "translateY(-4px) rotateX(" +
          rotateX.toFixed(2) +
          "deg) rotateY(" +
          rotateY.toFixed(2) +
          "deg)";
      });

      tile.addEventListener("mouseleave", function () {
        tile.style.transform = "";
      });
    });
  }

  /* ---------------------------------------------------------------------
     Init on DOM load
     --------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initMobileNav();
    initScrollSpy();
    initScrollReveal();
    initBentoTileEffects();
  });
})();
