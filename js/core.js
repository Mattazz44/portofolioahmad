/* ==========================================================================
   MODULE 1: js/core.js
   Responsibilities:
   - Lenis smooth scrolling initialization & gsap.ticker + ScrollTrigger sync
   - Shared gsap.context() manager (window.CyclopsApp)
   - Adaptive Floating Navbar contrast & Curved Full-Screen Menu choreography
   ========================================================================== */

(function () {
  "use strict";

  const hasGSAP =
    typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.ScrollTrigger.config({ ignoreMobileResize: true });
  }

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  /* ------------------------------------------------------------------------
     1. LENIS SMOOTH SCROLL + GSAP TICKER & SCROLLTRIGGER SYNC
     ------------------------------------------------------------------------ */
  let lenis = null;

  if (!prefersReducedMotion && typeof window.Lenis !== "undefined" && hasGSAP) {
    lenis = new window.Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.15,
    });

    lenis.on("scroll", window.ScrollTrigger.update);

    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    window.gsap.ticker.lagSmoothing(0);
  }

  /* ------------------------------------------------------------------------
     2. SHARED APP NAMESPACE & GSAP.CONTEXT() WRAPPER
     ------------------------------------------------------------------------ */
  const contexts = [];
  const state = {
    menuOpen: false,
    navDark: false,
    heroDarkProgress: 0,
    hGalleryDarkProgress: 0,
  };

  const siteHeader = document.getElementById("site-header");

  function syncHeaderTheme() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-on-dark", state.menuOpen || state.navDark);
  }

  function setNavDark(isDark) {
    const next = Boolean(isDark);
    if (state.navDark !== next) {
      state.navDark = next;
      syncHeaderTheme();
    }
  }

  function smoothScrollTo(target) {
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.12 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: prefersReducedMotion ? "auto" : "smooth" });
    } else if (typeof target === "string") {
      const el = document.querySelector(target);
      if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }

  function inContext(setupFn, scopeEl) {
    if (!hasGSAP) return null;
    const ctx = window.gsap.context(setupFn, scopeEl || document.body);
    contexts.push(ctx);
    return ctx;
  }

  window.CyclopsApp = {
    hasGSAP,
    gsap: window.gsap,
    ScrollTrigger: window.ScrollTrigger,
    lenis,
    prefersReducedMotion,
    state,
    setNavDark,
    syncHeaderTheme,
    smoothScrollTo,
    inContext,
  };

  /* ------------------------------------------------------------------------
     3. CURVED FULL-SCREEN MENU OVERLAY & IN-PAGE SMOOTH ANCHORS
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const menuOverlay = document.getElementById("menu-overlay");
  const menuBackdrop = document.getElementById("menu-backdrop");
  const menuCurtain = document.getElementById("menu-curtain");
  const menuLinks = document.querySelectorAll(".menu-nav-link");
  const menuQuads = document.querySelectorAll(".menu-quad");

  function setMenuState(open) {
    if (!menuOverlay || !menuToggle || !menuCurtain) return;
    state.menuOpen = open;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuOverlay.setAttribute("aria-hidden", String(!open));

    if (open) {
      menuOverlay.classList.add("is-open");
      if (lenis) lenis.stop();
      document.body.style.overflow = "hidden";
      syncHeaderTheme();

      if (hasGSAP && !prefersReducedMotion) {
        window.gsap.killTweensOf([menuBackdrop, menuCurtain, menuLinks, menuQuads]);
        window.gsap.to(menuBackdrop, { opacity: 1, duration: 0.28, ease: "power2.out" });
        window.gsap.fromTo(
          menuCurtain,
          {
            y: 0,
            yPercent: -104,
            borderBottomLeftRadius: "120px",
            borderBottomRightRadius: "120px",
          },
          {
            y: 0,
            yPercent: 0,
            borderBottomLeftRadius: "48px",
            borderBottomRightRadius: "48px",
            duration: 0.6,
            ease: "expo.out",
          }
        );
        window.gsap.fromTo(
          menuLinks,
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.44, stagger: 0.055, delay: 0.12, ease: "power3.out" }
        );
        window.gsap.fromTo(
          menuQuads,
          { scale: 0.94, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.42, stagger: 0.05, delay: 0.16, ease: "power2.out" }
        );
      } else {
        menuCurtain.style.transform = "translateY(0)";
        if (menuBackdrop) menuBackdrop.style.opacity = "1";
      }
    } else {
      if (lenis) lenis.start();
      document.body.style.overflow = "";
      syncHeaderTheme();

      if (hasGSAP && !prefersReducedMotion) {
        window.gsap.killTweensOf([menuBackdrop, menuCurtain]);
        window.gsap.to(menuBackdrop, { opacity: 0, duration: 0.24, ease: "power2.in" });
        window.gsap.to(menuCurtain, {
          yPercent: -105,
          borderBottomLeftRadius: "120px",
          borderBottomRightRadius: "120px",
          duration: 0.44,
          ease: "power3.inOut",
          onComplete: () => {
            if (!state.menuOpen) menuOverlay.classList.remove("is-open");
          },
        });
      } else {
        menuCurtain.style.transform = "translateY(-105%)";
        if (menuBackdrop) menuBackdrop.style.opacity = "0";
        menuOverlay.classList.remove("is-open");
      }
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => setMenuState(!state.menuOpen));
  }
  if (menuBackdrop) {
    menuBackdrop.addEventListener("click", () => setMenuState(false));
  }

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.menuOpen) {
      setMenuState(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  menuLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      const targetIdx = link.getAttribute("data-quad-target");
      menuQuads.forEach((q) => {
        q.classList.toggle("is-active", q.getAttribute("data-quad") === targetIdx);
      });
    });

    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        setMenuState(false);
        window.setTimeout(() => smoothScrollTo(href === "#hero" ? 0 : href), 140);
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    if (
      anchor.classList.contains("menu-nav-link") ||
      anchor.classList.contains("menu-quad") ||
      anchor.classList.contains("skip-link")
    ) {
      return;
    }
    anchor.addEventListener("click", (e) => {
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        smoothScrollTo(href === "#hero" ? 0 : href);
      }
    });
  });

  const backTopBtn = document.getElementById("back-top-btn");
  if (backTopBtn) {
    backTopBtn.addEventListener("click", () => smoothScrollTo(0));
  }

  /* ------------------------------------------------------------------------
     4. SCROLLTRIGGER REFRESH & CLICKABLE ICON QUADS IN MENU OVERLAY
     ------------------------------------------------------------------------ */
  menuQuads.forEach((quad) => {
    quad.addEventListener("mouseenter", () => {
      const idx = quad.getAttribute("data-quad");
      menuQuads.forEach((q) => q.classList.toggle("is-active", q.getAttribute("data-quad") === idx));
    });

    quad.addEventListener("click", (e) => {
      const href = quad.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        setMenuState(false);
        window.setTimeout(() => smoothScrollTo(href === "#hero" ? 0 : href), 140);
      }
    });
  });

  window.addEventListener("pageshow", () => {
    if (state.menuOpen) {
      setMenuState(false);
    }
  });

  if (hasGSAP) {
    window.addEventListener("load", () => {
      window.ScrollTrigger.refresh();
    });
  }
})();
