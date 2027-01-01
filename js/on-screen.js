/* ==========================================================================
   MODULE: js/on-screen.js
   Matched 1:1 to Off Screen Choreography + Upgraded Awwwards Motion Polish:
   - Cycling Engineering Line-Art Icons (Code <-> Figma Pen <-> Trophy <-> Visor)
   - Cross-Section 8-Work Morphing Flipbook Spine (Hero -> Marquee -> Manifesto + Gold Sig)
   - Dedicated GitHub Engineering Filter & Search (separate from Figma UI/UX)
   - Competitions & Hackathons Filter (All / Hackathon & UI/UX / Research & Startup)
   - Accessible Project Showcase Lightbox (<dialog>) with Direct External Links
   - GPU-Only GSAP + ScrollTrigger Motion (clip-path, transform, opacity, strokeDashoffset)
   ========================================================================== */

(function () {
  "use strict";

  const app = window.CyclopsApp;
  const hasGSAP = Boolean(app && app.hasGSAP);
  const prefersReducedMotion = Boolean(app && app.prefersReducedMotion);

  const WORKS = [
    {
      id: "skynusa",
      kind: "GitHub Engineering",
      src: "./foto/projects/skynusa.png",
      shortTitle: "SkyNusa",
      title: "SkyNusa: Airspace Telemetry PWA",
      meta: "Dec 2026 · React 19, TypeScript 5.7, MapLibre GL, Tailwind v4, Fastify 5",
      desc: "Real-time Indonesian and Southeast Asian flight tracker pulling live ADS-B data (adsb.lol, adsb.fi, OpenSky Network) with smooth 60 FPS motion, RainViewer weather radar, 33 airport boards, and an offline spotting logbook.",
      primaryLabel: "Live Demo ↗",
      primaryUrl: "https://skynusa-tau.vercel.app/",
      secondaryLabel: "GitHub ↗",
      secondaryUrl: "https://github.com/Mattazz44/SkyNusa",
    },
    {
      id: "tactica",
      kind: "GitHub Engineering",
      src: "./foto/projects/tactica.png",
      shortTitle: "Tactica v2.0",
      title: "Tactica v2.0: AI Tactical Squad & Match Analyzer",
      meta: "Dec 2026 · React 18, Vite 6, Tailwind CSS, FastAPI, Google Gemini Vision, SQLite",
      desc: "Installable local-network eFootball squad manager and match analyzer with camera and screen OCR extraction, an interactive 2D 4-3-3 tap-to-swap pitch, live Line Synergy bars, and substitute match plans.",
      primaryLabel: "Open GitHub ↗",
      primaryUrl: "https://github.com/Mattazz44/tactica",
    },
    {
      id: "traceai",
      kind: "GitHub Engineering",
      src: "./foto/projects/traceai.png",
      shortTitle: "TraceAI",
      title: "TraceAI Authenticity Detector",
      meta: "Sep to Dec 2026 · React 18, Vite 6, Tailwind v4, FastAPI, Swin Transformer, Grad-CAM",
      desc: "Online product photo verification tool detecting AI-generated images with Swin Transformer classification, Grad-CAM visual heatmaps, EXIF inspection, and FastAPI inference.",
      primaryLabel: "Live Demo ↗",
      primaryUrl: "https://trace-ai-detect-onlineproductaiorre.vercel.app/",
      secondaryLabel: "GitHub ↗",
      secondaryUrl: "https://github.com/Mattazz44/TraceAI-DetectOnlineproductaiorreal",
    },
    {
      id: "sabah-bogor",
      kind: "GitHub Engineering",
      src: "./foto/projects/sabah-bogor.png",
      shortTitle: "SabahBogor",
      title: "SabahBogor: Interactive WebGIS PWA",
      meta: "Sep to Dec 2026 · React 19, MapLibre / Leaflet, OSRM Routing, Tailwind CSS, PostGIS",
      desc: "Bogor tourism and culinary WebGIS map app with 3D terrain view, OSRM multi-stop routing, browser geolocation, offline saved places, and PostGIS geofencing.",
      primaryLabel: "Live Demo ↗",
      primaryUrl: "https://sabah.freepage.cc/",
      secondaryLabel: "GitHub ↗",
      secondaryUrl: "https://github.com/Mattazz44/sig-sabah-bogor",
    },
    {
      id: "soundsense",
      kind: "GitHub Engineering",
      src: "./foto/projects/soundsense.png",
      shortTitle: "SoundSense",
      title: "SoundSense: Vinyl Spotify Playlist Curator",
      meta: "Nov 2026 · React 19, Vite 6, Tailwind v4, Gemini API, Spotify Audio Audit",
      desc: "Spotify playlist analyzer and outlier track finder styled like a physical record shelf, built with React 19 and the Gemini API.",
      primaryLabel: "Open GitHub ↗",
      primaryUrl: "https://github.com/Mattazz44/soundsense",
    },
    {
      id: "sidgkigr",
      kind: "GitHub Engineering",
      src: "./foto/projects/sidgkigr.png",
      shortTitle: "SiDigiKK",
      title: "SiDigiKK (SiDgKIGR): Family Card OCR Portal",
      meta: "Nov 2026 · TypeScript, React 19, Tailwind v4, FastAPI, OpenCV + Gemini OCR",
      desc: "User and Admin web portal for digitizing Indonesian Family Cards (Kartu Keluarga) with OpenCV and Pillow preprocessing, Gemini Vision OCR extraction, and split-screen verification.",
      primaryLabel: "Open GitHub ↗",
      primaryUrl: "https://github.com/Mattazz44/SiDigiKK-Scankk",
    },
    {
      id: "ptb-ipb",
      kind: "GitHub Engineering",
      src: "./foto/projects/ptb-ipb.png",
      shortTitle: "PTB IPB",
      title: "PTB IPB: Plant Breeding & Seed Tech Portal",
      meta: "2025 · HTML5, Custom Tailwind CSS Theme, Multi-Page Academic Site",
      desc: "Multi-page department website for IPB University's Plant Breeding and Seed Technology program covering the home page, admissions, articles, history, and faculty showcase.",
      primaryLabel: "Open GitHub ↗",
      primaryUrl: "https://github.com/Mattazz44/projek-pjbl-web-ptb",
    },
    {
      id: "porsche",
      kind: "GitHub Engineering",
      src: "./foto/projects/porsche.png",
      shortTitle: "Porsche",
      title: "Porsche Experience: 13-Page Motorsport Site",
      meta: "2026 · HTML5, CSS3, JavaScript, Bootstrap 5, Responsive Motorsport UI",
      desc: "13-page responsive motorsport website covering Porsche endurance models (Le Mans, 911 GT3 RS, Taycan, and 963) with custom layouts and interactive model browsing.",
      primaryLabel: "Open GitHub ↗",
      primaryUrl: "https://github.com/Mattazz44/porsche-fan-website",
    },
    {
      id: "reservaseat",
      kind: "Figma UI/UX Design",
      src: "./foto/projects/reservaseat.png",
      shortTitle: "ReservaSeat",
      title: "ReservaSeat: Floorplan & Seat Booking UI/UX",
      meta: "Jan to May 2026 · Figma Hi-Fi Prototype, Floorplan UX, Android Kotlin Handoff",
      desc: "Mobile restaurant reservation app designed in Figma around an interactive floorplan map, live seat status states, and quick digital wallet checkout.",
      primaryLabel: "Open Figma ↗",
      primaryUrl: "https://www.figma.com/design/yNBGIxmXUv9iTiCWCu3PfG/Reservaseat-app?node-id=0-1&t=dGZoQObKSYcVqC4c-1",
    },
    {
      id: "sudepi",
      kind: "Figma UI/UX Design",
      src: "./foto/projects/sudepi.png",
      shortTitle: "SUDEPI",
      title: "SUDEPI: Suara Deteksi Rupiah (IFEST 2026 Finalist)",
      meta: "Sep 2026 · Figma, WCAG Accessibility, Voice-Guided Assistive PWA UI",
      desc: "Hackathon IFEST 2026 Finalist (50+ teams, UNPAD and GDG Bandung). High-contrast, screen-reader-friendly voice banknote detection app designed for visually impaired users.",
      primaryLabel: "Open Figma ↗",
      primaryUrl: "https://www.figma.com/design/ohtGIjSj6BGycRNwTY8jiT/ui-ux-sudepi?node-id=143-2",
    },
    {
      id: "cocokin",
      kind: "Figma UI/UX Design",
      src: "./foto/projects/cocokin.png",
      shortTitle: "Cocokin!",
      title: "Cocokin! University Major Recommender UI",
      meta: "Oct 2026 · Figma Design System, Assessment Flows, JOINTS Hackathon",
      desc: "Clean assessment and comparison interface built for high-school applicants to explore matching university majors using modular Figma components.",
      primaryLabel: "Open Figma ↗",
      primaryUrl: "https://www.figma.com/design/7cjqnxwFVnIH22ba3Kof7Z/FIGMA-JOINTS?node-id=18-885",
    },
    {
      id: "portal7",
      kind: "Figma UI/UX Design",
      src: "./foto/projects/portal7.png",
      shortTitle: "GO-Energy",
      title: "GO-Energy: Portal 7 Int’l Semifinalist UI/UX",
      meta: "Aug to Oct 2025 · Figma Design System, Brand Identity, Energy Analytics & Donation UX",
      desc: "Portal 7 International Competition Semifinalist (Team SyntaxVerstappenCabangPortal7). Mobile interface system for tracking clean energy usage and making digital donations.",
      primaryLabel: "Open Figma ↗",
      primaryUrl: "https://www.figma.com/design/nUpjv4YCYdEBaHzYqzRJX0/Portal7-UI-UX?node-id=0-1",
    },
  ];

  const byId = new Map(WORKS.map((w) => [w.id, w]));

  /* ------------------------------------------------------------------------
     1. CYCLING ENGINEERING LINE-ART ICONS
     ------------------------------------------------------------------------ */
  const cyclers = Array.from(document.querySelectorAll(".os-hobby-cycler"));
  if (cyclers.length > 0 && !prefersReducedMotion) {
    let idx = 0;
    window.setInterval(() => {
      idx = (idx + 1) % 4;
      cyclers.forEach((c) => {
        c.querySelectorAll(".os-hobby-icon").forEach((svg, i) => {
          svg.classList.toggle("is-active", i === idx);
        });
      });
    }, 1850);
  }

  /* ------------------------------------------------------------------------
     2. PROJECT SHOWCASE LIGHTBOX (<dialog>)
     ------------------------------------------------------------------------ */
  const lb = document.getElementById("on-lightbox");
  const lbSlot = document.getElementById("on-lb-slot");
  const lbStage = document.getElementById("on-lb-stage");
  const lbImg = document.getElementById("on-lb-img");
  const lbKind = document.getElementById("on-lb-kind");
  const lbTitle = document.getElementById("on-lb-title");
  const lbMeta = document.getElementById("on-lb-meta");
  const lbDesc = document.getElementById("on-lb-desc");
  const lbLinks = document.getElementById("on-lb-links");
  const lbCounter = document.getElementById("on-lb-counter");
  const lbClose = document.getElementById("on-lb-close");
  const lbPrev = document.getElementById("on-lb-prev");
  const lbNext = document.getElementById("on-lb-next");
  const lbStagePrev = document.getElementById("on-lb-stage-prev");
  const lbStageNext = document.getElementById("on-lb-stage-next");

  let activeIdx = 0;
  let lastTrigger = null;

  function openWorkLightbox(index, trigger) {
    if (!lb || !WORKS.length) return;
    activeIdx = (index + WORKS.length) % WORKS.length;
    const item = WORKS[activeIdx];
    if (trigger) lastTrigger = trigger;

    if (lbSlot) {
      lbSlot.textContent = `${item.kind.toUpperCase()} · ${String(activeIdx + 1).padStart(2, "0")} OF ${WORKS.length}`;
    }
    if (lbCounter) {
      lbCounter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(WORKS.length).padStart(2, "0")}`;
    }
    if (lbImg) {
      lbImg.src = item.src;
      lbImg.alt = item.title;
      if (hasGSAP && !prefersReducedMotion) {
        app.gsap.fromTo(
          lbImg,
          { opacity: 0.25, scale: 0.985 },
          { opacity: 1, scale: 1, duration: 0.24, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
    }
    if (lbKind) lbKind.textContent = item.kind;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbMeta) lbMeta.textContent = item.meta;
    if (lbDesc) lbDesc.textContent = item.desc;

    if (lbLinks) {
      let html = `<a href="${item.primaryUrl}" target="_blank" rel="noopener noreferrer" class="btn-gold"><span>${item.primaryLabel}</span></a>`;
      if (item.secondaryUrl && item.secondaryLabel) {
        html += `<a href="${item.secondaryUrl}" target="_blank" rel="noopener noreferrer" class="btn-github"><span>${item.secondaryLabel}</span></a>`;
      }
      lbLinks.innerHTML = html;
    }

    if (!lb.open) {
      lb.showModal();
      if (app && app.lenis) app.lenis.stop();
    }
  }

  function closeWorkLightbox() {
    if (lb && lb.open) lb.close();
  }

  if (lb) {
    lb.addEventListener("close", () => {
      if (app && app.lenis) app.lenis.start();
      if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
    });
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeWorkLightbox();
    });
  }
  if (lbClose) lbClose.addEventListener("click", closeWorkLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => openWorkLightbox(activeIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => openWorkLightbox(activeIdx + 1));
  if (lbStagePrev) lbStagePrev.addEventListener("click", () => openWorkLightbox(activeIdx - 1));
  if (lbStageNext) lbStageNext.addEventListener("click", () => openWorkLightbox(activeIdx + 1));

  // Touch swipe left / right directly on the project stage
  if (lbStage) {
    let swipeStartX = 0;
    let swipeStartY = 0;
    lbStage.addEventListener(
      "touchstart",
      (e) => {
        if (!e.touches || !e.touches[0]) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
      },
      { passive: true }
    );
    lbStage.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          openWorkLightbox(dx < 0 ? activeIdx + 1 : activeIdx - 1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (e) => {
    if (!lb || !lb.open) return;
    if (e.key === "ArrowLeft") openWorkLightbox(activeIdx - 1);
    else if (e.key === "ArrowRight") openWorkLightbox(activeIdx + 1);
  });

  document.querySelectorAll("[data-work-id]").forEach((el) => {
    el.addEventListener("click", () => {
      const id = el.getAttribute("data-work-id");
      const item = byId.get(id);
      if (!item) return;
      openWorkLightbox(WORKS.indexOf(item), el);
    });
  });

  /* ------------------------------------------------------------------------
     3. GITHUB ENGINEERING DEDICATED FILTER & SEARCH
     ------------------------------------------------------------------------ */
  const ghGrid = document.getElementById("gh-grid");
  const ghCards = Array.from(document.querySelectorAll("#gh-grid .build-card"));
  const ghFilters = Array.from(document.querySelectorAll(".gh-filter-btn"));
  const ghSearch = document.getElementById("gh-search");
  const ghEmpty = document.getElementById("gh-empty");
  const ghReset = document.getElementById("gh-reset-btn");
  let activeGhTag = "all";

  function applyGhFilter() {
    const q = (ghSearch ? ghSearch.value : "").trim().toLowerCase();
    const isFiltered = activeGhTag !== "all" || q.length > 0;
    if (ghGrid) ghGrid.classList.toggle("is-filtered", isFiltered);

    let visible = 0;
    const shown = [];
    ghCards.forEach((card) => {
      const tags = (card.getAttribute("data-gh-tags") || "").toLowerCase();
      const kw = (card.getAttribute("data-keywords") || "").toLowerCase();
      const text = card.textContent.toLowerCase();
      const show = (activeGhTag === "all" || tags.includes(activeGhTag)) && (!q || kw.includes(q) || text.includes(q));
      card.hidden = !show;
      if (show) {
        visible++;
        shown.push(card);
      }
    });

    if (ghEmpty) ghEmpty.hidden = visible > 0;

    if (hasGSAP && !prefersReducedMotion && shown.length > 0) {
      app.gsap.fromTo(
        shown,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.32, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }
    if (hasGSAP) app.ScrollTrigger.refresh();
  }

  ghFilters.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGhTag = btn.getAttribute("data-gh-filter") || "all";
      ghFilters.forEach((b) => {
        const cur = b === btn;
        b.classList.toggle("is-active", cur);
        b.setAttribute("aria-selected", String(cur));
      });
      applyGhFilter();
    });
  });

  if (ghSearch) ghSearch.addEventListener("input", applyGhFilter);
  if (ghReset) {
    ghReset.addEventListener("click", () => {
      activeGhTag = "all";
      if (ghSearch) ghSearch.value = "";
      ghFilters.forEach((b) => {
        const isAll = b.getAttribute("data-gh-filter") === "all";
        b.classList.toggle("is-active", isAll);
        b.setAttribute("aria-selected", String(isAll));
      });
      applyGhFilter();
    });
  }

  /* ------------------------------------------------------------------------
     4. COMPETITIONS & HACKATHONS CATEGORY FILTER
     ------------------------------------------------------------------------ */
  const honorBtns = Array.from(document.querySelectorAll(".on-honor-filter-btn"));
  const honorRows = Array.from(document.querySelectorAll(".on-award-row"));

  honorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-honor-filter") || "all";
      honorBtns.forEach((b) => {
        const cur = b === btn;
        b.classList.toggle("is-active", cur);
        b.setAttribute("aria-selected", String(cur));
      });

      const shown = [];
      honorRows.forEach((row) => {
        const show = cat === "all" || row.getAttribute("data-honor-cat") === cat;
        row.hidden = !show;
        if (show) shown.push(row);
      });

      if (hasGSAP && !prefersReducedMotion && shown.length > 0) {
        app.gsap.fromTo(
          shown,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }
      if (hasGSAP) app.ScrollTrigger.refresh();
    });
  });

  /* ------------------------------------------------------------------------
     5. CROSS-SECTION 8-WORK MORPHING FLIPBOOK SPINE (HERO -> MANIFESTO)
     ------------------------------------------------------------------------ */
  const flipBtn = document.getElementById("on-flipbook-btn");
  const flipFrames = Array.from(document.querySelectorAll("#on-flipbook-stage .os-flipbook-frame"));
  const flipLabel = document.getElementById("on-flipbook-label");
  const flipCount = document.getElementById("on-flipbook-count");
  const flipWorkIds = ["skynusa", "tactica", "traceai", "sabah-bogor", "soundsense", "reservaseat", "sudepi", "porsche"];
  let activeFlipIdx = 0;

  function setFlipWork(idx) {
    const clamped = Math.max(0, Math.min(flipWorkIds.length - 1, idx));
    if (clamped === activeFlipIdx) return;
    activeFlipIdx = clamped;
    flipFrames.forEach((img, i) => img.classList.toggle("is-active", i === clamped));
    const item = byId.get(flipWorkIds[clamped]);
    if (item && flipLabel) flipLabel.textContent = item.shortTitle || item.title.split(":")[0].trim();
    if (flipCount) flipCount.textContent = `0${clamped + 1} / 0${flipWorkIds.length}`;
  }

  if (flipBtn) {
    flipBtn.addEventListener("click", () => {
      const item = byId.get(flipWorkIds[activeFlipIdx]);
      if (item) openWorkLightbox(WORKS.indexOf(item), flipBtn);
    });
  }

  /* ------------------------------------------------------------------------
     6. AWWWARDS GSAP + SCROLLTRIGGER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  if (!hasGSAP || prefersReducedMotion) return;

  app.inContext(() => {
    const gsap = app.gsap;
    const mm = gsap.matchMedia();
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    const bioSigPath = document.getElementById("on-bio-sig-path");
    const flipSigEl = document.getElementById("on-flipbook-sig");
    const flipSigPath = document.getElementById("on-flipbook-sig-path");
    const footerSigPath = document.getElementById("on-footer-sig-path");

    [bioSigPath, flipSigPath, footerSigPath].forEach((p) => {
      if (p && typeof p.getTotalLength === "function") {
        const len = Math.ceil(p.getTotalLength());
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      }
    });

    if (bioSigPath) {
      gsap.to(bioSigPath, {
        strokeDashoffset: 0,
        duration: 1.15,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#on-hero",
          start: "top 95%",
          end: "bottom 10%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // Masthead Editorial Shutter Rise (Loops up & down)
    gsap.from(".os-mast-serif, .os-mast-sans", {
      y: 44,
      opacity: 0,
      clipPath: "inset(0 0 100% 0)",
      duration: 0.85,
      stagger: 0.08,
      ease: "expo.out",
      clearProps: "transform,opacity,clipPath",
      scrollTrigger: {
        trigger: "#on-hero",
        start: "top 95%",
        end: "bottom 10%",
        toggleActions: "play reverse play reverse",
      },
    });

    gsap.from(".os-meta-strip, .os-bio-block, .on-chapter-jumps, .os-bio-sig-row", {
      y: 22,
      opacity: 0,
      duration: 0.68,
      stagger: 0.07,
      ease: "expo.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#on-hero",
        start: "top 95%",
        end: "bottom 10%",
        toggleActions: "play reverse play reverse",
      },
    });

    // Desktop Morphing Flipbook Spine (Exact Off-Screen Physics)
    mm.add("(min-width: 961px)", () => {
      const spine = document.getElementById("on-editorial-spine");
      const flipStage = document.getElementById("on-flipbook-stage");
      const flipHud = document.getElementById("on-flipbook-hud");

      if (spine && flipStage) {
        const getTravelY = () => {
          const landing = document.getElementById("on-spine-landing");
          if (!landing) return Math.max(580, spine.offsetHeight - flipStage.offsetHeight - 210);
          const spineRect = spine.getBoundingClientRect();
          const landRect = landing.getBoundingClientRect();
          const stageCenterY = flipStage.offsetTop + flipStage.offsetHeight / 2;
          const targetCenterY = landRect.top - spineRect.top + landRect.height * 0.42;
          return Math.max(400, targetCenterY - stageCenterY);
        };

        gsap.set(flipStage, { xPercent: 4, y: 0, scale: 1, transformOrigin: "center center" });

        const flipTl = gsap.timeline({
          scrollTrigger: {
            trigger: spine,
            start: "top top",
            end: "bottom 78%",
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(flipWorkIds.length - 1, Math.floor(self.progress * flipWorkIds.length));
              setFlipWork(idx);
            },
          },
        });

        flipTl
          .to(flipStage, { y: () => getTravelY() * 0.48, xPercent: -12, scale: 0.64, duration: 0.45, ease: "none" }, 0)
          .to(flipStage, { y: () => getTravelY(), xPercent: -50, scale: 0.28, duration: 0.43, ease: "power1.inOut" }, 0.45);

        if (flipHud) flipTl.to(flipHud, { opacity: 0, duration: 0.14, ease: "none" }, 0.46);
        if (flipSigEl && flipSigPath) {
          flipTl
            .to(flipSigEl, { opacity: 1, duration: 0.06, ease: "none" }, 0.78)
            .to(flipSigPath, { strokeDashoffset: 0, duration: 0.2, ease: "power1.inOut" }, 0.8);
        }
      }
    });

    // Mobile & Tablet (<= 960px): FULL CROSS-SECTION DOWNWARD FLIPBOOK MORPH!
    mm.add("(max-width: 960px)", () => {
      const spine = document.getElementById("on-editorial-spine");
      const flipStage = document.getElementById("on-flipbook-stage");
      const flipHud = document.getElementById("on-flipbook-hud");
      const placeholder = spine ? spine.querySelector(".os-hero-flip-placeholder") : null;

      if (spine && flipStage) {
        const getMobileMetrics = () => {
          const stageH = flipStage.offsetHeight || 360;
          if (placeholder) {
            placeholder.style.minHeight = `${Math.ceil(stageH)}px`;
          }
          const spineRect = spine.getBoundingClientRect();
          let startY = 460;
          if (placeholder) {
            startY = placeholder.getBoundingClientRect().top - spineRect.top;
          }
          const landing = document.getElementById("on-spine-landing");
          let endY = Math.max(startY + 460, spine.offsetHeight - stageH - 120);
          if (landing) {
            const landRect = landing.getBoundingClientRect();
            const targetCenterY = landRect.top - spineRect.top + landRect.height * 0.4;
            endY = Math.max(startY + 320, targetCenterY - stageH * 0.5);
          }
          return { startY, endY };
        };

        const initM = getMobileMetrics();
        gsap.set(flipStage, {
          xPercent: -50,
          y: initM.startY,
          scale: 1,
          transformOrigin: "center center",
        });

        const mobFlipTl = gsap.timeline({
          scrollTrigger: {
            trigger: spine,
            start: "top top",
            end: "bottom 78%",
            scrub: 0.85,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(flipWorkIds.length - 1, Math.floor(self.progress * flipWorkIds.length));
              setFlipWork(idx);
            },
          },
        });

        mobFlipTl
          .fromTo(
            flipStage,
            { xPercent: -50, y: () => getMobileMetrics().startY, scale: 1 },
            {
              xPercent: -50,
              y: () => {
                const m = getMobileMetrics();
                return m.startY + (m.endY - m.startY) * 0.48;
              },
              scale: 0.68,
              duration: 0.45,
              ease: "none",
            },
            0
          )
          .to(
            flipStage,
            {
              xPercent: -50,
              y: () => getMobileMetrics().endY,
              scale: 0.36,
              duration: 0.43,
              ease: "power1.inOut",
            },
            0.45
          );

        if (flipHud) {
          mobFlipTl.to(flipHud, { opacity: 0, duration: 0.14, ease: "none" }, 0.46);
        }

        if (flipSigEl && flipSigPath) {
          mobFlipTl
            .to(flipSigEl, { opacity: 1, duration: 0.06, ease: "none" }, 0.78)
            .to(flipSigPath, { strokeDashoffset: 0, duration: 0.2, ease: "power1.inOut" }, 0.8);
        }
      }

      return () => {
        if (placeholder) placeholder.style.minHeight = "";
      };
    });

    // Impact Manifesto Kinetic Lines (Loops up & down)
    gsap.from(".os-impact-line", {
      y: 40,
      opacity: 0,
      clipPath: "inset(0 0 100% 0)",
      duration: 0.78,
      stagger: 0.065,
      ease: "expo.out",
      clearProps: "transform,opacity,clipPath",
      scrollTrigger: {
        trigger: "#on-manifesto",
        start: "top 86%",
        end: "bottom 8%",
        toggleActions: "play reverse play reverse",
      },
    });

    // Section Eyebrow Laser Rule Draw + Display Title Rise (Loops up & down)
    document.querySelectorAll(".on-github-section .hall-header, .on-figma-header, .on-honors-section .hall-header").forEach((head) => {
      const rule = head.querySelector(".eyebrow-rule");
      const title = head.querySelector("h2");
      const lead = head.querySelector("p");

      if (rule) {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.65,
          ease: "expo.out",
          scrollTrigger: {
            trigger: head,
            start: "top 88%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }
      if (title) {
        gsap.from(title, {
          y: 34,
          opacity: 0,
          clipPath: "inset(0 0 100% 0)",
          duration: 0.8,
          ease: "expo.out",
          clearProps: "transform,opacity,clipPath",
          scrollTrigger: {
            trigger: head,
            start: "top 88%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }
      if (lead) {
        gsap.from(lead, {
          y: 20,
          opacity: 0,
          duration: 0.64,
          delay: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: head,
            start: "top 88%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }
    });

    // Part 01 GitHub Engineering Cards + Image Curtain Unscale (Loops up & down)
    document.querySelectorAll("#gh-grid .build-card").forEach((card, idx) => {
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
          scale: 1.1,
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

    // Part 02 Figma Editorial Case-Study Spreads + Image Aperture (Loops up & down)
    document.querySelectorAll(".on-figma-spread").forEach((spread) => {
      const visual = spread.querySelector(".on-figma-visual");
      const visualImg = spread.querySelector(".on-figma-visual img");
      const story = spread.querySelector(".on-figma-story");
      gsap.from([visual, story], {
        y: 34,
        opacity: 0,
        duration: 0.74,
        stagger: 0.09,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: spread,
          start: "top 88%",
          end: "bottom 6%",
          toggleActions: "play reverse play reverse",
        },
      });
      if (visualImg) {
        gsap.from(visualImg, {
          scale: 1.1,
          duration: 0.92,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: spread,
            start: "top 88%",
            end: "bottom 6%",
            toggleActions: "play reverse play reverse",
          },
        });
      }
    });

    // Part 03 Competitions Ledger Stagger + Reticle Lock-On Spin (Loops up & down)
    honorRows.forEach((row) => {
      gsap.from(row, {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: row,
          start: "top 90%",
          end: "bottom 6%",
          toggleActions: "play reverse play reverse",
        },
      });
    });

    const certReticle = document.querySelector(".on-cert-reticle");
    if (certReticle) {
      gsap.from(certReticle, {
        scale: 0,
        rotation: -90,
        opacity: 0,
        duration: 0.66,
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".on-certs-grid",
          start: "top 88%",
          end: "bottom 6%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    gsap.from(".on-cert-cell", {
      y: 22,
      opacity: 0,
      duration: 0.56,
      stagger: 0.06,
      ease: "expo.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: ".on-certs-grid",
        start: "top 88%",
        end: "bottom 6%",
        toggleActions: "play reverse play reverse",
      },
    });

    gsap.from(".on-volunteer-bar", {
      y: 22,
      opacity: 0,
      duration: 0.62,
      ease: "expo.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: ".on-volunteer-bar",
        start: "top 92%",
        end: "bottom 6%",
        toggleActions: "play reverse play reverse",
      },
    });

    // Part 04: 7-Card Fanned Showcase Deck Center-Out Burst (Loops up & down)
    const fanCards = gsap.utils.toArray(".os-fan-card");
    if (fanCards.length > 0) {
      gsap.from(fanCards, {
        y: 65,
        opacity: 0,
        scale: 0.88,
        duration: 0.76,
        stagger: { each: 0.06, from: "center" },
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#on-showcase-fan",
          start: "top 86%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // Part 05: Sculpted Footer Gold Signature Draw
    if (footerSigPath) {
      gsap.to(footerSigPath, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: "power2.inOut",
        scrollTrigger: { trigger: "#footer", start: "top 74%", toggleActions: "play none none reverse" },
      });
    }

    // Subtle Tactile Magnetic Hover on Key Controls
    if (isFinePointer) {
      document.querySelectorAll(".on-jump-chip, .on-honor-filter-btn, .on-award-link").forEach((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.24, ease: "power3.out" });
        const my = gsap.quickTo(el, "y", { duration: 0.24, ease: "power3.out" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          mx(dx * 4);
          my(dy * 4);
        });
        el.addEventListener("pointerleave", () => {
          mx(0);
          my(0);
        });
      });
    }
  });
})();
