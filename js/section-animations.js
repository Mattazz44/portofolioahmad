/* ==========================================================================
   MODULE 5: js/section-animations.js
   Responsibilities:
   - Editorial GSAP + ScrollTrigger Motion Choreography Across All Sections
   - GPU-Only Properties (transform, opacity, strokeDashoffset) & Smooth Easing
   - Full prefers-reduced-motion compliance & zero layout thrashing
   ========================================================================== */

(function () {
  "use strict";

  const app = window.CyclopsApp;
  if (!app || !app.hasGSAP || app.prefersReducedMotion) return;

  app.inContext(() => {
    const gsap = app.gsap;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    /* ----------------------------------------------------------------------
       1. INITIAL PAGE-LOAD CHOREOGRAPHY (NAVBAR + HERO INNER ELEMENTS)
       ---------------------------------------------------------------------- */
    const navItems = gsap.utils.toArray(".nav-wordmark, .nav-actions");
    if (navItems.length > 0) {
      gsap.from(navItems, {
        y: -14,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }

    const heroMaskSvg = document.getElementById("hero-mask-svg");
    const heroHudChildren = gsap.utils.toArray("#visor-telemetry-widget, #optic-lock-btn");
    if (heroMaskSvg) {
      gsap.from(heroMaskSvg, {
        y: 28,
        scale: 0.975,
        opacity: 0,
        duration: 0.9,
        delay: 0.08,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }
    if (heroHudChildren.length > 0) {
      gsap.from(heroHudChildren, {
        y: 20,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        delay: 0.22,
        ease: "expo.out",
        clearProps: "transform,opacity",
      });
    }

    /* ----------------------------------------------------------------------
       2. STATEMENT SECTION: CREST & METADATA REVEAL (#statement)
       ---------------------------------------------------------------------- */
    const statementSection = document.getElementById("statement");
    if (statementSection) {
      const crest = statementSection.querySelector(".statement-crest");
      const meta = statementSection.querySelector(".statement-meta");

      if (crest) {
        gsap.from(crest, {
          y: 22,
          opacity: 0,
          scale: 0.94,
          duration: 0.72,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: statementSection,
            start: "top 86%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      if (meta) {
        gsap.from(meta, {
          y: 18,
          opacity: 0,
          duration: 0.68,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: statementSection,
            start: "top 78%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }
    }

    /* ----------------------------------------------------------------------
       3. CORE CAPABILITIES: DARK TACTICAL 2x2 CROSSHAIR GRID REVEAL
       ---------------------------------------------------------------------- */
    const capSection = document.getElementById("capabilities");
    if (capSection) {
      const capLaser = capSection.querySelector(".cap-laser-bar");
      const capHeadEls = capSection.querySelectorAll(".cap-eyebrow, .cap-display-title, .cap-helper-note");
      const capReticleEl = capSection.querySelector(".cap-center-reticle");

      if (capLaser) {
        gsap.from(capLaser, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.68,
          ease: "expo.out",
          scrollTrigger: {
            trigger: capSection,
            start: "top 88%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      if (capHeadEls.length > 0) {
        gsap.from(capHeadEls, {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: capSection,
            start: "top 88%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      if (capReticleEl) {
        gsap.from(capReticleEl, {
          scale: 0,
          rotation: -90,
          opacity: 0,
          duration: 0.64,
          delay: 0.12,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cap-tactical-grid",
            start: "top 88%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      capSection.querySelectorAll(".cap-cell").forEach((cell, idx) => {
        const head = cell.querySelector(".cap-cell-head");
        const pills = cell.querySelectorAll(".cap-module-pill");

        if (head) {
          gsap.from(head, {
            y: 18,
            opacity: 0,
            duration: 0.58,
            delay: (idx % 2) * 0.06,
            ease: "expo.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: cell,
              start: "top 90%",
              end: "bottom 6%",
              toggleActions: "play reverse play reverse",
            },
          });
        }

        if (pills.length > 0) {
          gsap.from(pills, {
            y: 12,
            opacity: 0,
            duration: 0.44,
            stagger: 0.025,
            delay: (idx % 2) * 0.06 + 0.05,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: cell,
              start: "top 90%",
              end: "bottom 6%",
              toggleActions: "play reverse play reverse",
            },
          });
        }
      });
    }

    /* ----------------------------------------------------------------------
       4. ON SCREEN / OFF SCREEN: SUBTLE 3D CURSOR DEPTH PARALLAX
       ---------------------------------------------------------------------- */
    const splitSection = document.getElementById("on-off-screen");
    if (splitSection && isFinePointer) {
      const leftImg = splitSection.querySelector("#split-prop-left img");
      const rightImg = splitSection.querySelector("#split-prop-right img");
      const colLeft = document.getElementById("split-col-left");
      const colRight = document.getElementById("split-col-right");

      if (leftImg && rightImg) {
        const lx = gsap.quickTo(leftImg, "x", { duration: 0.45, ease: "power3.out" });
        const ly = gsap.quickTo(leftImg, "y", { duration: 0.45, ease: "power3.out" });
        const ls = gsap.quickTo(leftImg, "scale", { duration: 0.42, ease: "power3.out" });
        const rx = gsap.quickTo(rightImg, "x", { duration: 0.45, ease: "power3.out" });
        const ry = gsap.quickTo(rightImg, "y", { duration: 0.45, ease: "power3.out" });
        const rs = gsap.quickTo(rightImg, "scale", { duration: 0.42, ease: "power3.out" });

        splitSection.addEventListener("pointermove", (e) => {
          const rect = splitSection.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const nx = (e.clientX - rect.left) / rect.width - 0.5;
          const ny = (e.clientY - rect.top) / rect.height - 0.5;
          lx(nx * -18);
          ly(ny * -14);
          rx(nx * 18);
          ry(ny * 14);
        });

        splitSection.addEventListener("pointerleave", () => {
          lx(0);
          ly(0);
          ls(1);
          rx(0);
          ry(0);
          rs(1);
        });

        if (colLeft) {
          colLeft.addEventListener("mouseenter", () => ls(1.045));
          colLeft.addEventListener("mouseleave", () => ls(1));
        }
        if (colRight) {
          colRight.addEventListener("mouseenter", () => rs(1.045));
          colRight.addEventListener("mouseleave", () => rs(1));
        }
      }
    }

    /* ----------------------------------------------------------------------
       5. HALL OF BUILDS: HEADER, TOOLBAR & PER-CARD IMAGE CURTAIN REVEAL
       ---------------------------------------------------------------------- */
    const hallSection = document.querySelector(".hall-section");
    if (hallSection) {
      const hallRule = hallSection.querySelector(".eyebrow-rule");
      const hallHeaderEls = hallSection.querySelectorAll(".hall-header .eyebrow-mono, .hall-giant-title, .hall-lead, .hall-header .btn-gold");
      const hallToolbar = hallSection.querySelector(".hall-toolbar");
      const buildCards = gsap.utils.toArray(".hall-grid .build-card");

      if (hallRule) {
        gsap.from(hallRule, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.64,
          ease: "expo.out",
          scrollTrigger: {
            trigger: hallSection,
            start: "top 88%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      if (hallHeaderEls.length > 0) {
        gsap.from(hallHeaderEls, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          stagger: 0.07,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".hall-header",
            start: "top 88%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      if (hallToolbar) {
        gsap.from(hallToolbar, {
          y: 20,
          opacity: 0,
          duration: 0.6,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: hallToolbar,
            start: "top 90%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      buildCards.forEach((card, idx) => {
        const previewImg = card.querySelector(".build-preview-slot img");
        gsap.from(card, {
          y: 32,
          opacity: 0,
          duration: 0.66,
          delay: (idx % 3) * 0.05,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 90%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });

        if (previewImg) {
          gsap.from(previewImg, {
            scale: 1.09,
            duration: 0.9,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              end: "bottom 6%",
              toggleActions: "play reverse play reverse",
            },
          });
        }
      });
    }

    /* ----------------------------------------------------------------------
       6. THROUGH THE LENS: HEADER & SOCIAL CHANNEL STAGGER
       ---------------------------------------------------------------------- */
    const lensSection = document.getElementById("through-the-lens");
    if (lensSection) {
      const lensHeaderEls = lensSection.querySelectorAll(".lens-header .eyebrow-mono, .lens-title, .lens-header .btn-gold");
      const socialLinks = lensSection.querySelectorAll(".lens-social-link, .lens-sep");

      if (lensHeaderEls.length > 0) {
        gsap.from(lensHeaderEls, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.07,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: lensSection,
            start: "top 88%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });
      }

      if (socialLinks.length > 0) {
        gsap.from(socialLinks, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.035,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".lens-social-nav",
            start: "top 92%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }
    }

    /* ----------------------------------------------------------------------
       7. CURVED DARK FOOTER: GOLD ARCH RIM DRAW & SYMMETRICAL LINK CONVERGENCE
       ---------------------------------------------------------------------- */
    const footer = document.getElementById("footer");
    if (footer) {
      const goldRim = footer.querySelector('.footer-curve-svg path[stroke="#FACC15"]');
      if (goldRim && typeof goldRim.getTotalLength === "function") {
        const rimLen = Math.ceil(goldRim.getTotalLength());
        gsap.set(goldRim, { strokeDasharray: rimLen, strokeDashoffset: rimLen });
        gsap.to(goldRim, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: footer,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const footerHeading = footer.querySelector(".footer-big-heading");
      if (footerHeading) {
        gsap.from(footerHeading, {
          y: 36,
          opacity: 0,
          duration: 0.78,
          ease: "expo.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footer,
            start: "top 82%",
            toggleActions: "play none none reverse",
          },
        });
      }

      const leftLinks = footer.querySelectorAll(".footer-col--left .footer-col-label, .footer-col--left .footer-links li");
      const rightLinks = footer.querySelectorAll(".footer-col--right .footer-col-label, .footer-col--right .footer-links li");

      if (leftLinks.length > 0) {
        gsap.from(leftLinks, {
          x: -20,
          opacity: 0,
          duration: 0.56,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".footer-sym-grid",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      }

      if (rightLinks.length > 0) {
        gsap.from(rightLinks, {
          x: 20,
          opacity: 0,
          duration: 0.56,
          stagger: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".footer-sym-grid",
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        });
      }
    }

    /* ----------------------------------------------------------------------
       8. SUBTLE MAGNETIC MICRO-INTERACTION ON PRIMARY TACTILE CONTROLS
       ---------------------------------------------------------------------- */
    if (isFinePointer) {
      document.querySelectorAll(".btn-gold--nav, .burger-btn, .track-sq-btn, .back-top-btn").forEach((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.24, ease: "power3.out" });
        const my = gsap.quickTo(el, "y", { duration: 0.24, ease: "power3.out" });

        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          mx(dx * 4.5);
          my(dy * 4.5);
        });

        el.addEventListener("pointerleave", () => {
          mx(0);
          my(0);
        });
      });
    }
  });
})();
