/* ==========================================================================
   MODULE 4: js/interactions.js
   Responsibilities:
   - Statement Block-Wipe Reveal (#FACC15 solid bars scaleX: 1 -> 0)
   - Sticky Horizontal Scroll Gallery + Progressive Light-to-Dark Morph
   - Core Capabilities & On/Off Screen 3D Flanking Convergence + Scribble
   - Optic Zap Copy (#EF4444 Ruby Laser Flash + "OPTIC COPIED!")
   - Hall of Builds Filter, Search & Floating Cursor Preview Card
   - Through The Lens Fanned Deck & Curved Footer Signature Draw
   ========================================================================== */

(function () {
  "use strict";

  const app = window.CyclopsApp;
  const hasGSAP = Boolean(app && app.hasGSAP);
  const prefersReducedMotion = Boolean(app && app.prefersReducedMotion);

  /* ------------------------------------------------------------------------
     1. OPTIC ZAP COPY (#EF4444 RUBY LASER FLASH + "OPTIC COPIED!")
     ------------------------------------------------------------------------ */
  const opticToast = document.getElementById("optic-toast");
  const opticToastText = document.getElementById("optic-toast-text");
  let toastTimeout = null;

  function triggerOpticToast(label) {
    if (!opticToast || !opticToastText) return;
    opticToastText.textContent = "OPTIC COPIED: " + label;
    opticToast.classList.add("is-visible");
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => {
      opticToast.classList.remove("is-visible");
    }, 2100);
  }

  function fireLaserOnButton(btn, labelText) {
    let beam = btn.querySelector(".optic-laser-beam");
    if (!beam) {
      beam = document.createElement("span");
      beam.className = "optic-laser-beam";
      beam.setAttribute("aria-hidden", "true");
      btn.appendChild(beam);
    }

    const labelSpan = btn.querySelector(".optic-btn-label");
    if (labelSpan && !btn.dataset.origLabel) {
      btn.dataset.origLabel = labelSpan.textContent;
    }

    btn.classList.add("is-zapped");
    if (labelSpan) {
      labelSpan.textContent = "OPTIC COPIED!";
    }

    if (hasGSAP && !prefersReducedMotion) {
      app.gsap.killTweensOf(beam);
      app.gsap
        .timeline()
        .set(beam, { transformOrigin: "left center", scaleX: 0, opacity: 1 })
        .to(beam, { scaleX: 1, duration: 0.16, ease: "power3.out" })
        .set(beam, { transformOrigin: "right center" })
        .to(beam, { scaleX: 0, opacity: 0.2, duration: 0.22, ease: "power2.in" });
    }

    window.clearTimeout(Number(btn.dataset.zapTimer || 0));
    const timerId = window.setTimeout(() => {
      btn.classList.remove("is-zapped");
      if (labelSpan && btn.dataset.origLabel) {
        labelSpan.textContent = btn.dataset.origLabel;
      }
    }, 1700);
    btn.dataset.zapTimer = String(timerId);

    triggerOpticToast(labelText);
  }

  document.querySelectorAll(".optic-copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const copyPayload = btn.getAttribute("data-copy") || "";
      const shortName = btn.getAttribute("data-copy-label") || copyPayload.slice(0, 32);
      if (!copyPayload) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyPayload).catch(() => {});
      }
      fireLaserOnButton(btn, shortName);
    });
  });

  // Core Capabilities Optic Zap Copy (Ruby-Gold Pill Flash + "COPIED")
  const capReticle = document.getElementById("cap-center-reticle");

  document.querySelectorAll(".cap-module-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const copyPayload = pill.getAttribute("data-copy") || pill.textContent.trim();
      if (!copyPayload) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(copyPayload).catch(() => {});
      }

      // Brief Ruby -> Gold tactical pill flash
      pill.classList.remove("is-optic-flash");
      void pill.offsetWidth;
      pill.classList.add("is-optic-flash");
      window.clearTimeout(Number(pill.dataset.flashTimer || 0));
      pill.dataset.flashTimer = String(
        window.setTimeout(() => {
          pill.classList.remove("is-optic-flash");
        }, 620)
      );

      // Pulse center 8px Ruby optical reticle on copy lock
      if (capReticle) {
        capReticle.classList.add("is-pulsing");
        window.clearTimeout(Number(capReticle.dataset.pulseTimer || 0));
        capReticle.dataset.pulseTimer = String(
          window.setTimeout(() => {
            capReticle.classList.remove("is-pulsing");
          }, 420)
        );
      }

      // Morph parent cell's status badge into "COPIED" in Luminous Ruby Red
      const cell = pill.closest(".cap-cell");
      const statusBadge = cell ? cell.querySelector(".cap-status-badge") : null;
      if (cell && statusBadge) {
        const defaultText =
          statusBadge.getAttribute("data-default-label") || statusBadge.textContent.trim();
        window.clearTimeout(Number(cell.dataset.copyBadgeTimer || 0));

        statusBadge.classList.add("is-locked");

        if (hasGSAP && !prefersReducedMotion) {
          app.gsap.killTweensOf(statusBadge);
          app.gsap
            .timeline()
            .to(statusBadge, { y: -3, opacity: 0, duration: 0.11, ease: "power2.in" })
            .add(() => {
              statusBadge.textContent = "COPIED";
            })
            .fromTo(
              statusBadge,
              { y: 4, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.22, ease: "expo.out" }
            );
        } else {
          statusBadge.textContent = "COPIED";
        }

        cell.dataset.copyBadgeTimer = String(
          window.setTimeout(() => {
            if (hasGSAP && !prefersReducedMotion) {
              app.gsap.killTweensOf(statusBadge);
              app.gsap
                .timeline()
                .to(statusBadge, { y: -3, opacity: 0, duration: 0.13, ease: "power2.in" })
                .add(() => {
                  statusBadge.textContent = defaultText;
                  statusBadge.classList.remove("is-locked");
                })
                .fromTo(
                  statusBadge,
                  { y: 4, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.22, ease: "expo.out", clearProps: "transform,opacity" }
                );
            } else {
              statusBadge.textContent = defaultText;
              statusBadge.classList.remove("is-locked");
            }
          }, 1850)
        );
      }
    });
  });

  /* ------------------------------------------------------------------------
     2. HALL OF BUILDS: FILTER, SEARCH & FLOATING CURSOR PREVIEW
     Scoped strictly to #hall-grid so On-Screen's #gh-grid never collides
     ------------------------------------------------------------------------ */
  const hallGrid = document.getElementById("hall-grid");

  if (hallGrid) {
    const filterBtns = document.querySelectorAll("#hall-of-builds .hall-filter-btn");
    const searchInput = document.getElementById("hall-search");
    const buildCards = hallGrid.querySelectorAll(".build-card");
    const hallEmpty = document.getElementById("hall-empty");
    const hallResetBtn = document.getElementById("hall-reset-btn");

    let activeCategory = "all";

    function applyHallFilters() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const isFiltered = activeCategory !== "all" || query.length > 0;
      hallGrid.classList.toggle("is-filtered", isFiltered);

      let visibleCount = 0;
      const newlyShown = [];

      buildCards.forEach((card) => {
        const cat = card.getAttribute("data-category") || "";
        const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
        const text = card.textContent.toLowerCase();

        const catMatch = activeCategory === "all" || cat === activeCategory;
        const queryMatch = !query || keywords.includes(query) || text.includes(query);
        const show = catMatch && queryMatch;

        card.hidden = !show;
        if (show) {
          visibleCount++;
          newlyShown.push(card);
        }
      });

      if (hallEmpty) {
        hallEmpty.hidden = visibleCount > 0;
      }

      if (hasGSAP && !prefersReducedMotion && newlyShown.length > 0) {
        app.gsap.fromTo(
          newlyShown,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.32,
            stagger: 0.04,
            ease: "power2.out",
            clearProps: "transform,opacity",
          }
        );
      }

      if (hasGSAP) {
        app.ScrollTrigger.refresh();
      }
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-filter") || "all";
        filterBtns.forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("is-active", isCurrent);
          b.setAttribute("aria-selected", String(isCurrent));
        });
        applyHallFilters();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyHallFilters);
    }

    if (hallResetBtn) {
      hallResetBtn.addEventListener("click", () => {
        activeCategory = "all";
        if (searchInput) searchInput.value = "";
        filterBtns.forEach((b) => {
          const isAll = b.getAttribute("data-filter") === "all";
          b.classList.toggle("is-active", isAll);
          b.setAttribute("aria-selected", String(isAll));
        });
        applyHallFilters();
      });
    }

    // Floating Cursor Preview HUD (only active over 16:10 thumbnail slot)
    const floatPreview = document.getElementById("hall-floating-preview");
    const floatPreviewImg = document.getElementById("hall-floating-img");
    const floatPreviewTitle = document.getElementById("hall-floating-title");
    const floatPreviewTag = document.getElementById("hall-floating-tag");

    if (
      hasGSAP &&
      !prefersReducedMotion &&
      floatPreview &&
      floatPreviewImg &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      const fxTo = app.gsap.quickTo(floatPreview, "x", { duration: 0.2, ease: "power3.out" });
      const fyTo = app.gsap.quickTo(floatPreview, "y", { duration: 0.2, ease: "power3.out" });

      function syncFloatingPreview(card) {
        const cardImg = card.querySelector(".build-preview-slot img");
        const cardTitle = card.querySelector(".build-title");
        const cardBadge = card.querySelector(".build-slot-badge");

        if (cardImg) {
          const nextSrc = cardImg.getAttribute("src") || "";
          if (floatPreviewImg.getAttribute("src") !== nextSrc) {
            floatPreviewImg.src = nextSrc;
            floatPreviewImg.alt = cardImg.getAttribute("alt") || "";
          }
        }
        if (floatPreviewTitle && cardTitle) {
          floatPreviewTitle.textContent = cardTitle.textContent || "";
        }
        if (floatPreviewTag && cardBadge) {
          floatPreviewTag.textContent = cardBadge.textContent || "16:10 UI PREVIEW";
        }
      }

      buildCards.forEach((card) => {
        const slot = card.querySelector(".build-preview-slot");
        if (!slot) return;

        slot.addEventListener("pointerenter", (e) => {
          syncFloatingPreview(card);
          const offsetX = Math.min(window.innerWidth - 280, e.clientX + 24);
          const offsetY = Math.max(20, Math.min(window.innerHeight - 210, e.clientY - 88));
          app.gsap.set(floatPreview, { x: offsetX, y: offsetY });
          floatPreview.classList.add("is-active");
        });

        slot.addEventListener("pointermove", (e) => {
          syncFloatingPreview(card);
          const nextX = Math.min(window.innerWidth - 280, e.clientX + 24);
          const nextY = Math.max(20, Math.min(window.innerHeight - 210, e.clientY - 88));
          fxTo(nextX);
          fyTo(nextY);
        });

        slot.addEventListener("pointerleave", () => {
          floatPreview.classList.remove("is-active");
        });
      });

      window.addEventListener(
        "scroll",
        () => {
          if (floatPreview.classList.contains("is-active")) {
            floatPreview.classList.remove("is-active");
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------------
     3. FOOTER INTERACTIVE 3D SVG CYCLOPS VISOR (TILT + PARALLAX + RUBY SURGE)
     ------------------------------------------------------------------------ */
  const footerVisorBtn = document.getElementById("footer-visor-btn");
  const footerVisor3d = document.getElementById("footer-visor-3d");
  const footerVisorHint = document.getElementById("footer-visor-hint");
  const visorRubyLayer = document.getElementById("visor-ruby-layer");
  const visorSpecular = document.getElementById("visor-specular-sweep");
  let footerVisorSurging = false;

  if (footerVisorBtn && footerVisor3d) {
    if (hasGSAP && !prefersReducedMotion) {
      app.gsap.set(footerVisor3d, { transformPerspective: 760 });

      app.gsap.to(footerVisor3d, {
        y: -7,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const vRotX = app.gsap.quickTo(footerVisor3d, "rotationX", { duration: 0.28, ease: "power3.out" });
      const vRotY = app.gsap.quickTo(footerVisor3d, "rotationY", { duration: 0.28, ease: "power3.out" });
      const rShiftX = visorRubyLayer
        ? app.gsap.quickTo(visorRubyLayer, "x", { duration: 0.28, ease: "power3.out" })
        : null;
      const rShiftY = visorRubyLayer
        ? app.gsap.quickTo(visorRubyLayer, "y", { duration: 0.28, ease: "power3.out" })
        : null;
      const sShiftX = visorSpecular
        ? app.gsap.quickTo(visorSpecular, "x", { duration: 0.24, ease: "power3.out" })
        : null;

      footerVisorBtn.addEventListener("pointermove", (e) => {
        const rect = footerVisorBtn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        vRotY(nx * 26);
        vRotX(-ny * 18);
        if (rShiftX) rShiftX(nx * 5);
        if (rShiftY) rShiftY(ny * 3);
        if (sShiftX) sShiftX(nx * 36);
      });

      footerVisorBtn.addEventListener("pointerleave", () => {
        vRotX(0);
        vRotY(0);
        if (rShiftX) rShiftX(0);
        if (rShiftY) rShiftY(0);
        if (sShiftX) sShiftX(0);
      });
    }

    footerVisorBtn.addEventListener("click", () => {
      footerVisorSurging = !footerVisorSurging;
      footerVisorBtn.classList.toggle("is-surging", footerVisorSurging);
      footerVisorBtn.setAttribute("aria-pressed", String(footerVisorSurging));
      if (footerVisorHint) {
        footerVisorHint.textContent = footerVisorSurging
          ? "OPTIC SURGE ACTIVE · TAP"
          : "VISOR MK-90 · TILT OR TAP";
      }
      if (hasGSAP && !prefersReducedMotion) {
        app.gsap.fromTo(
          footerVisor3d,
          { scale: 0.95 },
          { scale: 1, duration: 0.28, ease: "power3.out" }
        );
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. GSAP.CONTEXT() SCROLL CHOREOGRAPHY FOR ALL SECTIONS
     ------------------------------------------------------------------------ */
  if (!hasGSAP) return;

  app.inContext(() => {
    const gsap = app.gsap;
    const footerSigPath = document.getElementById("footer-signature-path");

    if (footerSigPath && typeof footerSigPath.getTotalLength === "function") {
      const len = Math.ceil(footerSigPath.getTotalLength());
      footerSigPath.style.strokeDasharray = String(len);
      footerSigPath.style.strokeDashoffset = prefersReducedMotion ? "0" : String(len);
    }

    // ON SCREEN / OFF SCREEN Interactive Brush Scribble Switch
    const splitSection = document.getElementById("on-off-screen");
    const splitStage = splitSection ? splitSection.querySelector(".split-stage") : null;
    const splitPropLeft = document.getElementById("split-prop-left");
    const splitPropRight = document.getElementById("split-prop-right");
    const splitColLeft = document.getElementById("split-col-left");
    const splitColRight = document.getElementById("split-col-right");

    if (splitSection && splitStage && splitColLeft && splitColRight) {
      splitSection.querySelectorAll(".scribble-path").forEach((p) => {
        if (typeof p.getTotalLength === "function") {
          const len = Math.ceil(p.getTotalLength());
          p.style.strokeDasharray = String(len);
          p.dataset.scribbleLen = String(len);
        }
      });

      const activateLeftScribble = () => {
        splitColLeft.classList.add("is-scribbled");
        splitColRight.classList.remove("is-scribbled");
        const offPath = splitColRight.querySelector(".scribble-path");
        if (offPath && offPath.dataset.scribbleLen) {
          offPath.style.strokeDashoffset = offPath.dataset.scribbleLen;
        }
        const onPath = splitColLeft.querySelector(".scribble-path");
        if (onPath) onPath.style.strokeDashoffset = "0";
      };

      const activateRightScribble = () => {
        splitColRight.classList.add("is-scribbled");
        splitColLeft.classList.remove("is-scribbled");
        const onPath = splitColLeft.querySelector(".scribble-path");
        if (onPath && onPath.dataset.scribbleLen) {
          onPath.style.strokeDashoffset = onPath.dataset.scribbleLen;
        }
        const offPath = splitColRight.querySelector(".scribble-path");
        if (offPath) offPath.style.strokeDashoffset = "0";
      };

      activateLeftScribble();

      splitColLeft.addEventListener("mouseenter", () => {
        splitStage.classList.add("is-hover-left");
        splitStage.classList.remove("is-hover-right");
        activateLeftScribble();
      });
      splitColLeft.addEventListener("mouseleave", () => {
        splitStage.classList.remove("is-hover-left");
      });

      splitColRight.addEventListener("mouseenter", () => {
        splitStage.classList.add("is-hover-right");
        splitStage.classList.remove("is-hover-left");
        activateRightScribble();
      });
      splitColRight.addEventListener("mouseleave", () => {
        splitStage.classList.remove("is-hover-right");
        activateLeftScribble();
      });
    }

    if (prefersReducedMotion) return;

    // A. Message Statement Block-Wipe Reveal (Loops on scroll down AND up)
    const wipeBlocks = gsap.utils.toArray(".wipe-block");
    if (wipeBlocks.length > 0) {
      gsap.set(wipeBlocks, { scaleX: 1, transformOrigin: "right center" });
      gsap.to(wipeBlocks, {
        scaleX: 0,
        transformOrigin: "right center",
        duration: 0.85,
        stagger: 0.13,
        ease: "expo.inOut",
        scrollTrigger: {
          trigger: "#statement",
          start: "top 82%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // B. Sticky Horizontal Scroll Gallery + Progressive Light-to-Dark Morph
    const hPin = document.querySelector(".h-gallery-pin");
    const hTrack = document.querySelector(".h-gallery-track");
    const hScrollFill = document.getElementById("h-scroll-fill");
    const hScrollLabel = document.getElementById("h-scroll-mode-label");
    const hScrollTrackBar = document.querySelector(".h-scroll-track-bar");

    if (hPin && hTrack) {
      const getOverflowRatio = () => {
        const overflow = Math.max(0, hTrack.scrollWidth - hPin.clientWidth);
        return hTrack.scrollWidth > 0 ? -(overflow / hTrack.scrollWidth) * 100 : 0;
      };

      const getScrollDistance = () => {
        const ov = Math.max(0, hTrack.scrollWidth - hPin.clientWidth);
        const factor = window.innerWidth <= 767 ? 0.68 : 0.82;
        return Math.max(750, Math.round(ov * factor));
      };

      const hMediaCards = gsap.utils.toArray(".h-media-card");
      const hMediaTitles = gsap.utils.toArray(".h-media-title");
      const hMediaTags = gsap.utils.toArray(".h-media-tag");
      const hMediaNotes = gsap.utils.toArray(".h-media-note");
      const hIntroEyebrow = document.querySelector(".h-intro-eyebrow");
      const hIntroTitle = document.querySelector(".h-intro-title");
      const hIntroAccent = document.querySelector(".h-intro-accent");
      const hIntroCopy = document.querySelector(".h-intro-copy");
      const hIntroBtns = gsap.utils.toArray(".h-intro-btn");
      const hQuoteCards = gsap.utils.toArray(".h-quote-card");
      const hQuoteEyebrows = gsap.utils.toArray(".h-quote-eyebrow");
      const hQuoteTexts = gsap.utils.toArray(".h-quote-text");
      const hQuoteSigPaths = gsap.utils.toArray(".h-quote-sig-path");
      const hQuoteBtns = gsap.utils.toArray(".h-quote-btn, .h-quote-link");

      hQuoteSigPaths.forEach((p) => {
        if (typeof p.getTotalLength === "function") {
          const qLen = Math.ceil(p.getTotalLength());
          p.style.strokeDasharray = String(qLen);
          p.style.strokeDashoffset = String(qLen);
        }
      });

      const hTl = gsap.timeline({
        scrollTrigger: {
          trigger: hPin,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const darkMix = Math.max(0, Math.min(1, (self.progress - 0.03) / 0.25));
            const phase2Mix = Math.max(0, Math.min(1, (self.progress - 0.5) / 0.4));
            app.state.hGalleryDarkProgress = darkMix;
            app.state.hGalleryPhase2 = phase2Mix;
            const isDarkPhase = self.progress > 0.14;
            if (hScrollLabel) {
              hScrollLabel.classList.toggle("is-dark-mode", isDarkPhase);
              if (phase2Mix > 0.45) {
                hScrollLabel.textContent = "SCROLL GALLERY · NIGHT MODE";
              } else if (isDarkPhase) {
                hScrollLabel.textContent = "SCROLL GALLERY · CYCLOPS SUIT";
              } else {
                hScrollLabel.textContent = "SCROLL GALLERY · LIGHT";
              }
            }
            if (hScrollTrackBar) {
              hScrollTrackBar.classList.toggle("is-dark-mode", isDarkPhase);
            }
          },
        },
      });

      hTl.to(hTrack, { xPercent: getOverflowRatio, duration: 1, ease: "none" }, 0);

      if (hScrollFill) {
        hTl.fromTo(hScrollFill, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);
      }
      if (hIntroEyebrow) {
        hTl.fromTo(hIntroEyebrow, { color: "#0A1428" }, { color: "#FACC15", duration: 0.24, ease: "none" }, 0.04);
      }
      if (hIntroTitle) {
        hTl.fromTo(hIntroTitle, { color: "#0A1428" }, { color: "#F4F6FA", duration: 0.24, ease: "none" }, 0.04);
      }
      if (hIntroAccent) {
        hTl.fromTo(hIntroAccent, { color: "#0A1428" }, { color: "#FACC15", duration: 0.24, ease: "none" }, 0.04);
      }
      if (hIntroCopy) {
        hTl.fromTo(hIntroCopy, { color: "#223252" }, { color: "#CBD5E4", duration: 0.24, ease: "none" }, 0.04);
      }
      if (hIntroBtns.length > 0) {
        hTl.fromTo(
          hIntroBtns,
          {
            backgroundColor: "#FFFFFF",
            color: "#0A1428",
            borderColor: "rgba(10, 20, 40, 0.24)",
          },
          {
            backgroundColor: "#111E38",
            color: "#F4F6FA",
            borderColor: "rgba(250, 204, 21, 0.38)",
            duration: 0.24,
            ease: "none",
          },
          0.04
        );
      }
      if (hMediaCards.length > 0) {
        hTl.fromTo(
          hMediaCards,
          {
            backgroundColor: "#FFFFFF",
            borderColor: "rgba(10, 20, 40, 0.12)",
          },
          {
            backgroundColor: "#111E38",
            borderColor: "rgba(250, 204, 21, 0.45)",
            duration: 0.16,
            stagger: 0.014,
            ease: "power2.inOut",
          },
          0.05
        );
      }
      if (hMediaTitles.length > 0) {
        hTl.fromTo(
          hMediaTitles,
          { color: "#0A1428" },
          { color: "#F4F6FA", duration: 0.14, stagger: 0.014, ease: "power2.inOut" },
          0.055
        );
      }
      if (hMediaTags.length > 0) {
        hTl.fromTo(
          hMediaTags,
          { color: "#4C5D7E" },
          { color: "#FACC15", duration: 0.14, stagger: 0.014, ease: "power2.inOut" },
          0.055
        );
      }
      if (hMediaNotes.length > 0) {
        hTl.fromTo(
          hMediaNotes,
          { color: "#223252" },
          { color: "#CBD5E4", duration: 0.14, stagger: 0.014, ease: "power2.inOut" },
          0.055
        );
      }
      if (hQuoteCards.length > 0) {
        hTl.fromTo(
          hQuoteCards,
          {
            backgroundColor: "#0A1428",
            borderColor: "#111E38",
          },
          {
            backgroundColor: "#FACC15",
            borderColor: "#FACC15",
            duration: 0.26,
            ease: "power1.inOut",
          },
          0.12
        );
      }
      if (hQuoteEyebrows.length > 0) {
        hTl.fromTo(hQuoteEyebrows, { color: "#FACC15" }, { color: "#0A1428", duration: 0.24, ease: "none" }, 0.14);
      }
      if (hQuoteTexts.length > 0) {
        hTl.fromTo(hQuoteTexts, { color: "#F4F6FA" }, { color: "#0A1428", duration: 0.24, ease: "none" }, 0.14);
      }
      if (hQuoteSigPaths.length > 0) {
        hTl
          .fromTo(hQuoteSigPaths, { stroke: "#FACC15" }, { stroke: "#0A1428", duration: 0.24, ease: "none" }, 0.14)
          .to(hQuoteSigPaths, { strokeDashoffset: 0, duration: 0.26, ease: "power1.out" }, 0.16);
      }
      if (hQuoteBtns.length > 0) {
        hTl.fromTo(
          hQuoteBtns,
          {
            backgroundColor: "#111E38",
            color: "#F4F6FA",
            borderColor: "rgba(250, 204, 21, 0.32)",
          },
          {
            backgroundColor: "#0A1428",
            color: "#FACC15",
            borderColor: "#0A1428",
            duration: 0.24,
            ease: "none",
          },
          0.14
        );
      }

      // Subtle internal image depth parallax across horizontal gallery cards
      const hMediaImgs = gsap.utils.toArray(".h-media-frame img");
      if (hMediaImgs.length > 0) {
        hTl.fromTo(
          hMediaImgs,
          { scale: 1.1, xPercent: -3 },
          { scale: 1.0, xPercent: 3, duration: 1, ease: "none" },
          0
        );
      }
    }

    // D. Split 3D Flanking Convergence (ON SCREEN / OFF SCREEN)
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (splitSection && splitPropLeft && splitPropRight) {
        const splitTl = gsap.timeline({
          scrollTrigger: {
            trigger: splitSection,
            start: "top 85%",
            end: "center 50%",
            scrub: 1,
          },
        });

        splitTl
          .fromTo(
            splitPropLeft,
            { xPercent: -26, yPercent: -50, rotate: -5, opacity: 0.7 },
            { xPercent: 0, yPercent: -50, rotate: 0, opacity: 1, ease: "power2.out" },
            0
          )
          .fromTo(
            splitPropRight,
            { xPercent: 26, yPercent: -50, rotate: 5, opacity: 0.7 },
            { xPercent: 0, yPercent: -50, rotate: 0, opacity: 1, ease: "power2.out" },
            0
          );

        if (splitColLeft && splitColRight) {
          splitTl
            .fromTo(splitColLeft, { x: -24, opacity: 0.65 }, { x: 0, opacity: 1, ease: "power2.out" }, 0)
            .fromTo(splitColRight, { x: 24, opacity: 0.65 }, { x: 0, opacity: 1, ease: "power2.out" }, 0);
        }
      }
    });

    mm.add("(max-width: 767px)", () => {
      if (splitSection && splitPropLeft && splitPropRight) {
        const mobSplitTl = gsap.timeline({
          scrollTrigger: {
            trigger: splitSection,
            start: "top 88%",
            end: "bottom 8%",
            toggleActions: "play reverse play reverse",
          },
        });

        mobSplitTl
          .from(splitPropLeft, { x: -38, rotate: -6, opacity: 0, duration: 0.68, ease: "expo.out", clearProps: "transform,opacity" }, 0)
          .from(splitColLeft, { y: 24, opacity: 0, duration: 0.62, ease: "expo.out", clearProps: "transform,opacity" }, 0.1)
          .from(splitColRight, { y: 24, opacity: 0, duration: 0.62, ease: "expo.out", clearProps: "transform,opacity" }, 0.18)
          .from(splitPropRight, { x: 38, rotate: 6, opacity: 0, duration: 0.68, ease: "expo.out", clearProps: "transform,opacity" }, 0.22);
      }
    });

    // E. Through The Lens: Fanned Deck Spread Reveal (Loops up & down)
    const fanCards = gsap.utils.toArray(".fan-card");
    if (fanCards.length > 0) {
      gsap.from(fanCards, {
        y: 55,
        opacity: 0,
        scale: 0.9,
        duration: 0.7,
        stagger: { each: 0.07, from: "center" },
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#through-the-lens",
          start: "top 84%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // F. Curved Dark Footer: Gold Signature Draw & Rising Cyclops (Loops on return)
    if (footerSigPath) {
      gsap.to(footerSigPath, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#footer",
          start: "top 76%",
          toggleActions: "play none none reverse",
        },
      });
    }

    if (footerVisorBtn) {
      gsap.from(footerVisorBtn, {
        y: 44,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#footer",
          start: "top 74%",
          toggleActions: "play none none reverse",
        },
      });
    }
  });
})();
