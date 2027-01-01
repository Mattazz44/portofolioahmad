/* ==========================================================================
   MODULE: js/off-screen.js
   Responsibilities:
   - Cycling Line-Art Hobby Icons (Camera <-> Rally Wheel <-> Cyclops Visor <-> Compass)
   - Cross-Section 9-Frame Scroll Morphing Flipbook Spine (Hero -> Marquee -> Manifesto)
   - Pinned 100dvh Horizontal Museum Track (Personal Archives, Desktop >= 961px)
   - Filterable 9-Frame Contact Sheet + Accessible Darkroom Lightbox (<dialog>)
   - 7-Card Fanned Arc Reveal + Sculpted Footer Handwritten Signature Draw
   ========================================================================== */

(function () {
  "use strict";

  const app = window.CyclopsApp;
  const hasGSAP = Boolean(app && app.hasGSAP);
  const prefersReducedMotion = Boolean(app && app.prefersReducedMotion);

  const FRAMES = [
    {
      slot: "06",
      src: "./photography/rallyhyundai.jpeg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Hyundai Rally Spec",
      title: "Hyundai Rally Spec, FIA APRC",
      location: "Sumatera Utara, Indonesia",
      exif: "35mm · Fast Shutter · FIA APRC Sumut",
      story:
        "Trackside shot of a Hyundai rally car cutting through the gravel special stage at the FIA Asia-Pacific Rally Championship (APRC) in North Sumatra.",
    },
    {
      slot: "09",
      src: "./photography/rallyyaris.jpeg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Toyota Yaris Rally",
      title: "Toyota Yaris Rally, FIA APRC",
      location: "Sumatera Utara, Indonesia",
      exif: "35mm · High Speed · FIA APRC Sumut",
      story:
        "Toyota Yaris rally car pushing through thick gravel dust on a special stage during FIA APRC Sumatera Utara.",
    },
    {
      slot: "08",
      src: "./photography/rallysubaru.jpeg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Subaru Rally Legacy",
      title: "Subaru Rally Legacy, FIA APRC",
      location: "Sumatera Utara, Indonesia",
      exif: "35mm · Dirt Stage · FIA APRC Sumut",
      story:
        "Subaru rally car speeding across rough dirt terrain during the FIA Asia-Pacific Rally Championship in North Sumatra.",
    },
    {
      slot: "07",
      src: "./photography/rallyskoda.jpeg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Škoda Rally Stage",
      title: "Škoda Rally Stage, FIA APRC",
      location: "Sumatera Utara, Indonesia",
      exif: "35mm · Action Panning · FIA APRC Sumut",
      story:
        "Panning shot of a Škoda rally car kicking up heavy red dust through a tight corner at FIA APRC North Sumatra.",
    },
    {
      slot: "04",
      src: "./photography/viewdanau.jpeg",
      category: "nature",
      categoryLabel: "Nature & Landscape",
      shortTitle: "Lakefront & Misty Peaks",
      title: "Lakefront & Misty Peaks",
      location: "Danau Toba, North Sumatra",
      exif: "35mm · Daylight · Lakeside View",
      story:
        "Quiet view along the Lake Toba concrete embankment looking out toward calm water and mist-covered mountain ridges.",
    },
    {
      slot: "05",
      src: "./photography/tanoponggol.jpeg",
      category: "nature",
      categoryLabel: "Nature & Landscape",
      shortTitle: "Tano Ponggol Canal",
      title: "Tano Ponggol Canal Curve",
      location: "Tano Ponggol, Samosir, North Sumatra",
      exif: "35mm · Daylight · Elevated View",
      story:
        "High view over the curving Tano Ponggol canal in Samosir, following the red-and-white walkway out to Lake Toba.",
    },
    {
      slot: "03",
      src: "./photography/sabana.jpeg",
      category: "nature",
      categoryLabel: "Nature & Landscape",
      shortTitle: "Highlands of Lake Toba",
      title: "Highlands of Lake Toba",
      location: "Danau Toba, North Sumatra",
      exif: "35mm · Daylight · Highland Savanna",
      story:
        "Green savanna hills around Lake Toba framed through pine branches under bright midday clouds.",
    },
    {
      slot: "02",
      src: "./photography/citylightmedan.jpeg",
      category: "street",
      categoryLabel: "Street",
      shortTitle: "City Lights of Medan",
      title: "City Lights of Medan",
      location: "Lapangan Merdeka, Medan",
      exif: "35mm · Night Shot · Lapangan Merdeka",
      story:
        "Medan’s old Post Office lit up warmly at night right in front of the newer office towers around Lapangan Merdeka.",
    },
    {
      slot: "01",
      src: "./photography/kuil.jpeg",
      category: "street",
      categoryLabel: "Street",
      shortTitle: "Vihara Setia Budi",
      title: "Vihara Setia Budi",
      location: "Medan, North Sumatra",
      exif: "35mm · Daylight · Low Angle",
      story:
        "Looking up at the stacked red and gold tiers of Vihara Setia Budi in Medan, framed by tree leaves in the foreground.",
    },
    {
      slot: "10",
      src: "./photography/rallygryaris.jpg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Toyota GR Yaris AP4",
      title: "Toyota GR Yaris AP4 (Gazoo Racing Indonesia)",
      location: "Tobasari Tea Plantation, North Sumatra",
      exif: "35mm · Fast Shutter · FIA APRC Sumut Rally",
      story:
        "Toyota Gazoo Racing Indonesia GR Yaris charging head-on down a Tobasari gravel trench lined with tea bushes and trailing a cloud of dust.",
    },
    {
      slot: "11",
      src: "./photography/rallyhawkeye.jpg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Subaru WRX Hawkeye",
      title: "Subaru Impreza WRX STI Hawkeye",
      location: "Sidamanik / Tobasari, North Sumatra",
      exif: "35mm · Action Freeze · FIA APRC Sumut Rally",
      story:
        "Red, white, and blue Subaru Impreza WRX STI Hawkeye tearing through the green Sidamanik tea plantation while spectators watch from the ridge above.",
    },
    {
      slot: "12",
      src: "./photography/rallypeugeot208.jpg",
      category: "motorsport",
      categoryLabel: "Motorsport",
      shortTitle: "Peugeot 208 Rally4",
      title: "Peugeot 208 Rally4 (PH Sport / Cusco)",
      location: "Tobasari Stage, North Sumatra",
      exif: "35mm · Trackside · FIA APRC Sumut Rally",
      story:
        "Gold, white, and black Peugeot 208 Rally4 (PH Sport / Cusco / Dewa United) coming straight down the narrow tea-plantation gravel lane.",
    },
    {
      slot: "13",
      src: "./photography/rumahbolon.webp",
      category: "street",
      categoryLabel: "Heritage & Architecture",
      shortTitle: "Rumah Bolon Samosir",
      title: "Rumah Bolon, Batak Toba Roofs",
      location: "Samosir Island, North Sumatra",
      exif: "35mm · 4:5 Portrait · Highland Mist",
      story:
        "Traditional Batak Toba Rumah Bolon curved roofs rising into misty highland skies, with a white rooster perched on the stone ledge below.",
    },
    {
      slot: "14",
      src: "./photography/ferrytoba.webp",
      category: "nature",
      categoryLabel: "Nature & Landscape",
      shortTitle: "Lake Toba Ferry",
      title: "Lake Toba Caldera Ferry",
      location: "Danau Toba, North Sumatra",
      exif: "35mm · Telephoto · Daylight",
      story:
        "A single white ferry crossing the blue water of Lake Toba right beneath a steep green caldera wall.",
    },
    {
      slot: "15",
      src: "./photography/bukitholbung.webp",
      category: "nature",
      categoryLabel: "Nature & Landscape",
      shortTitle: "Bukit Holbung",
      title: "Bukit Holbung Ridge & Clouds",
      location: "Bukit Holbung, Samosir, North Sumatra",
      exif: "35mm · Daylight · Highland Panorama",
      story:
        "Rolling green hills at Bukit Holbung with a single tree on the ridge and big afternoon cumulus clouds overhead.",
    },
    {
      slot: "16",
      src: "./photography/medan-centrepoint.webp",
      category: "street",
      categoryLabel: "Street",
      shortTitle: "Centre Point Medan",
      title: "Centre Point & Rail Viaduct at Night",
      location: "Stasiun Medan, North Sumatra",
      exif: "35mm · Night Shot · Street",
      story:
        "Night view around Stasiun Medan and Centre Point, with a bright streetlamp beside the elevated rail track and people walking underneath.",
    },
    {
      slot: "17",
      src: "./photography/medan-bankindonesia.webp",
      category: "street",
      categoryLabel: "Heritage & Street",
      shortTitle: "Bank Indonesia (1907)",
      title: "Bank Indonesia (1907) & Night Stall",
      location: "Lapangan Merdeka / Kesawan, Medan",
      exif: "35mm · Night Shot · Mixed Light",
      story:
        "The warm-lit 1907 Dutch-colonial Bank Indonesia facade rising behind a quiet late-night street stall along Kesawan.",
    },
    {
      slot: "18",
      src: "./photography/medan-cityhall.webp",
      category: "street",
      categoryLabel: "Heritage & Architecture",
      shortTitle: "Grand City Hall",
      title: "Grand City Hall Columns at Night",
      location: "Kesawan, Medan",
      exif: "35mm · Low-Angle Night · Architecture",
      story:
        "Looking up at the tall limestone columns of Grand City Hall Medan lit in warm gold against the dark night sky.",
    },
    {
      slot: "19",
      src: "./photography/medan-masjidraya.webp",
      category: "street",
      categoryLabel: "Heritage & Architecture",
      shortTitle: "Masjid Raya Al-Mashun",
      title: "Masjid Raya Al-Mashun (1906)",
      location: "Medan, North Sumatra",
      exif: "35mm · Afternoon Sun · Architecture",
      story:
        "Late afternoon sun hitting Medan’s 1906 Grand Mosque, showing off the ivory walls, green ceramic tilework, dark domes, and visitors walking up the steps.",
    },
  ];

  const bySlot = new Map(FRAMES.map((f) => [f.slot, f]));

  /* ------------------------------------------------------------------------
     1. CYCLING LINE-ART HOBBY ICONS (INSPIRED BY LANDO'S RIVE HOBBY ICON)
     ------------------------------------------------------------------------ */
  const cyclers = Array.from(document.querySelectorAll(".os-hobby-cycler"));
  if (cyclers.length > 0 && !prefersReducedMotion) {
    let iconIdx = 0;
    window.setInterval(() => {
      iconIdx = (iconIdx + 1) % 4;
      cyclers.forEach((c) => {
        c.querySelectorAll(".os-hobby-icon").forEach((svg, idx) => {
          svg.classList.toggle("is-active", idx === iconIdx);
        });
      });
    }, 1850);
  }

  /* ------------------------------------------------------------------------
     2. ACCESSIBLE DARKROOM LIGHTBOX (<dialog>)
     ------------------------------------------------------------------------ */
  const lb = document.getElementById("os-lightbox");
  const lbSlot = document.getElementById("os-lb-slot");
  const lbStage = document.getElementById("os-lb-stage");
  const lbImg = document.getElementById("os-lb-img");
  const lbCat = document.getElementById("os-lb-cat");
  const lbTitle = document.getElementById("os-lb-title");
  const lbLoc = document.getElementById("os-lb-loc");
  const lbExif = document.getElementById("os-lb-exif");
  const lbStory = document.getElementById("os-lb-story");
  const lbCounter = document.getElementById("os-lb-counter");
  const lbClose = document.getElementById("os-lb-close");
  const lbPrev = document.getElementById("os-lb-prev");
  const lbNext = document.getElementById("os-lb-next");
  const lbStagePrev = document.getElementById("os-lb-stage-prev");
  const lbStageNext = document.getElementById("os-lb-stage-next");

  let activeList = FRAMES.slice();
  let activeIdx = 0;
  let lastTrigger = null;

  function openLightbox(list, index, trigger) {
    if (!lb || !list.length) return;
    activeList = list;
    activeIdx = (index + list.length) % list.length;
    const item = activeList[activeIdx];
    if (trigger) lastTrigger = trigger;

    if (lbSlot) lbSlot.textContent = `FRAME #${item.slot} (${activeIdx + 1} OF ${activeList.length})`;
    if (lbCounter) {
      lbCounter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(activeList.length).padStart(2, "0")}`;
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
    if (lbCat) lbCat.textContent = item.categoryLabel;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbLoc) lbLoc.textContent = item.location;
    if (lbExif) lbExif.textContent = item.exif;
    if (lbStory) lbStory.textContent = item.story;

    if (!lb.open) {
      lb.showModal();
      if (app && app.lenis) app.lenis.stop();
    }
  }

  function closeLightbox() {
    if (!lb || !lb.open) return;
    lb.close();
  }

  if (lb) {
    lb.addEventListener("close", () => {
      if (app && app.lenis) app.lenis.start();
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    });
    lb.addEventListener("click", (e) => {
      if (e.target === lb) closeLightbox();
    });
  }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => openLightbox(activeList, activeIdx - 1));
  if (lbNext) lbNext.addEventListener("click", () => openLightbox(activeList, activeIdx + 1));
  if (lbStagePrev) lbStagePrev.addEventListener("click", () => openLightbox(activeList, activeIdx - 1));
  if (lbStageNext) lbStageNext.addEventListener("click", () => openLightbox(activeList, activeIdx + 1));

  // Touch swipe left / right directly on the photo stage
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
          openLightbox(activeList, dx < 0 ? activeIdx + 1 : activeIdx - 1);
        }
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (e) => {
    if (!lb || !lb.open) return;
    if (e.key === "ArrowLeft") openLightbox(activeList, activeIdx - 1);
    else if (e.key === "ArrowRight") openLightbox(activeList, activeIdx + 1);
  });

  // Wire all [data-frame-slot] elements (Museum Prints + 7-Card Fan)
  document.querySelectorAll("[data-frame-slot]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slot = btn.getAttribute("data-frame-slot");
      const target = bySlot.get(slot);
      if (!target) return;
      const idx = FRAMES.indexOf(target);
      openLightbox(FRAMES, idx >= 0 ? idx : 0, btn);
    });
  });

  /* ------------------------------------------------------------------------
     3. FILTERABLE MINI CONTACT SHEET INSIDE CHAPTER 04
     ------------------------------------------------------------------------ */
  const miniGrid = document.getElementById("os-mini-grid");
  const miniCount = document.getElementById("os-mini-count");
  const miniBtns = Array.from(document.querySelectorAll(".os-mini-filter-btn"));
  let currentCat = "all";

  function renderMiniGrid(syncUrl) {
    if (!miniGrid) return;
    const list =
      currentCat === "all" ? FRAMES.slice() : FRAMES.filter((f) => f.category === currentCat);

    miniGrid.innerHTML = "";
    list.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "os-mini-cell";
      btn.setAttribute("aria-label", `Inspect ${item.title}`);
      btn.innerHTML =
        `<img src="${item.src}" alt="${item.title}" width="320" height="240" loading="lazy" />` +
        `<span class="os-mini-num">#${item.slot}</span>`;
      btn.addEventListener("click", () => openLightbox(list, idx, btn));
      miniGrid.appendChild(btn);
    });

    if (miniCount) miniCount.textContent = `${list.length} / ${FRAMES.length} FRAMES`;

    if (syncUrl && window.history && window.history.replaceState) {
      try {
        const u = new URL(window.location.href);
        if (currentCat === "all") u.searchParams.delete("category");
        else u.searchParams.set("category", currentCat);
        window.history.replaceState({}, "", u.toString());
      } catch (e) {}
    }
  }

  try {
    const initCat = new URLSearchParams(window.location.search).get("category");
    if (initCat === "motorsport" || initCat === "nature" || initCat === "street") {
      currentCat = initCat;
      miniBtns.forEach((b) => {
        const active = b.getAttribute("data-cat") === currentCat;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }
  } catch (e) {}

  miniBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCat = btn.getAttribute("data-cat") || "all";
      miniBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderMiniGrid(true);
    });
  });

  renderMiniGrid(false);

  /* ------------------------------------------------------------------------
     4. FLIPBOOK CLICK HANDLER (OPENS CURRENTLY DISPLAYED FLIPBOOK FRAME!)
     ------------------------------------------------------------------------ */
  const flipbookBtn = document.getElementById("os-flipbook-btn");
  const flipbookFrames = Array.from(document.querySelectorAll(".os-flipbook-frame"));
  const flipbookHudLabel = document.getElementById("os-flipbook-label");
  const flipbookHudCount = document.getElementById("os-flipbook-count");
  let activeFlipIdx = 0;

  function setFlipFrame(index) {
    const clamped = Math.max(0, Math.min(FRAMES.length - 1, index));
    if (clamped === activeFlipIdx) return;
    activeFlipIdx = clamped;
    flipbookFrames.forEach((img, idx) => {
      img.classList.toggle("is-active", idx === clamped);
    });
    const item = FRAMES[clamped];
    if (item && flipbookHudLabel) {
      flipbookHudLabel.textContent = item.shortTitle || item.title;
    }
    if (flipbookHudCount) {
      flipbookHudCount.textContent = `${String(clamped + 1).padStart(2, "0")} / ${String(FRAMES.length).padStart(2, "0")}`;
    }
  }

  if (flipbookBtn) {
    flipbookBtn.addEventListener("click", () => {
      openLightbox(FRAMES, activeFlipIdx, flipbookBtn);
    });
  }

  /* ------------------------------------------------------------------------
     5. GSAP + SCROLLTRIGGER CHOREOGRAPHY
     ------------------------------------------------------------------------ */
  if (!hasGSAP || prefersReducedMotion) return;

  app.inContext(() => {
    const gsap = app.gsap;
    const mm = gsap.matchMedia();

    // A. Prepare SVG Signature Strokes
    const bioSigPath = document.getElementById("os-bio-sig-path");
    const flipSigEl = document.getElementById("os-flipbook-sig");
    const flipSigPath = document.getElementById("os-flipbook-sig-path");
    const footerSigPath = document.getElementById("os-footer-sig-path");

    [bioSigPath, flipSigPath, footerSigPath].forEach((p) => {
      if (p && typeof p.getTotalLength === "function") {
        const len = Math.ceil(p.getTotalLength());
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      }
    });

    // Initial Bio Signature Draw & Hero Entrance (Loops cleanly on scroll back to top)
    if (bioSigPath) {
      gsap.to(bioSigPath, {
        strokeDashoffset: 0,
        duration: 1.15,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#os-hero",
          start: "top 95%",
          end: "bottom 10%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // Masthead Editorial Shutter Rise & Bio Entrance (Loops up & down)
    gsap.from(".os-mast-serif, .os-mast-sans", {
      y: 44,
      opacity: 0,
      clipPath: "inset(0 0 100% 0)",
      duration: 0.85,
      stagger: 0.08,
      ease: "expo.out",
      clearProps: "transform,opacity,clipPath",
      scrollTrigger: {
        trigger: "#os-hero",
        start: "top 95%",
        end: "bottom 10%",
        toggleActions: "play reverse play reverse",
      },
    });

    gsap.from(".os-meta-strip, .os-bio-block, .os-bio-sig-row", {
      y: 22,
      opacity: 0,
      duration: 0.68,
      stagger: 0.08,
      ease: "expo.out",
      clearProps: "transform,opacity",
      scrollTrigger: {
        trigger: "#os-hero",
        start: "top 95%",
        end: "bottom 10%",
        toggleActions: "play reverse play reverse",
      },
    });

    // B. DESKTOP (>= 961px): CROSS-SECTION 9-FRAME MORPHING FLIPBOOK SPINE
    //    AND PINNED 100dvh HORIZONTAL "PERSONAL ARCHIVES" MUSEUM TRACK
    mm.add("(min-width: 961px)", () => {
      const spine = document.getElementById("os-editorial-spine");
      const flipStage = document.getElementById("os-flipbook-stage");
      const flipHud = document.getElementById("os-flipbook-hud");

      if (spine && flipStage) {
        const getTravelY = () => {
          const landing = document.getElementById("os-spine-landing");
          if (!landing) {
            const spineH = spine.offsetHeight || 2000;
            const stageH = flipStage.offsetHeight || 520;
            return Math.max(580, spineH - stageH - 210);
          }
          const spineRect = spine.getBoundingClientRect();
          const landRect = landing.getBoundingClientRect();
          const stageCenterY = flipStage.offsetTop + flipStage.offsetHeight / 2;
          const targetCenterY = (landRect.top - spineRect.top) + landRect.height * 0.42;
          return Math.max(400, targetCenterY - stageCenterY);
        };

        // Start right-aligned overlapping "SCREEN" (left: 50% + small x offset)
        gsap.set(flipStage, {
          xPercent: 4,
          y: 0,
          scale: 1,
          transformOrigin: "center center",
        });

        const flipTl = gsap.timeline({
          scrollTrigger: {
            trigger: spine,
            start: "top top",
            end: "bottom 78%",
            scrub: 0.9,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(FRAMES.length - 1, Math.floor(self.progress * FRAMES.length));
              setFlipFrame(idx);
            },
          },
        });

        // 0% -> 42%: Glide down past higher-z Marquee, start shrinking & shifting toward center
        flipTl.to(
          flipStage,
          {
            y: () => getTravelY() * 0.48,
            xPercent: -12,
            scale: 0.64,
            duration: 0.45,
            ease: "none",
          },
          0
        );

        // 42% -> 84%: Glide to exact horizontal center over Manifesto & shrink into compact punctuation square
        flipTl.to(
          flipStage,
          {
            y: () => getTravelY(),
            xPercent: -50,
            scale: 0.28,
            duration: 0.43,
            ease: "power1.inOut",
          },
          0.45
        );

        if (flipHud) {
          flipTl.to(flipHud, { opacity: 0, duration: 0.14, ease: "none" }, 0.46);
        }

        // 80% -> 100%: Draw Handwritten Signature Across Compact Centered Square!
        if (flipSigEl && flipSigPath) {
          flipTl
            .to(flipSigEl, { opacity: 1, duration: 0.06, ease: "none" }, 0.78)
            .to(flipSigPath, { strokeDashoffset: 0, duration: 0.2, ease: "power1.inOut" }, 0.8);
        }
      }
    });

    // B2. MOBILE & TABLET (<= 960px): FULL CROSS-SECTION DOWNWARD FLIPBOOK MORPH!
    mm.add("(max-width: 960px)", () => {
      const spine = document.getElementById("os-editorial-spine");
      const flipStage = document.getElementById("os-flipbook-stage");
      const flipHud = document.getElementById("os-flipbook-hud");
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
          const landing = document.getElementById("os-spine-landing");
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
              const idx = Math.min(FRAMES.length - 1, Math.floor(self.progress * FRAMES.length));
              setFlipFrame(idx);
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

    // B3. ALL DEVICES (DESKTOP, TABLET & MOBILE): PINNED 100dvh HORIZONTAL "PERSONAL ARCHIVES" TRACK
    const hPin = document.getElementById("os-horizontal-pin");
    const hTrack = document.getElementById("os-horizontal-track");
    const hFill = document.getElementById("os-h-hud-fill");
    const hLabel = document.getElementById("os-h-hud-label");

    if (hPin && hTrack) {
      const getOverflowPx = () => Math.max(0, hTrack.scrollWidth - hPin.clientWidth);
      const getOverflowPct = () => {
        const ov = getOverflowPx();
        return hTrack.scrollWidth > 0 ? -(ov / hTrack.scrollWidth) * 100 : 0;
      };
      const getScrollDist = () => {
        const ov = getOverflowPx();
        const factor = window.innerWidth <= 767 ? 0.72 : 1;
        return Math.max(1200, Math.round(ov * factor));
      };

      const chapterLabels = [
        "PERSONAL ARCHIVES · INTRO",
        "01. FIA APRC RALLY",
        "02. LAKE TOBA HIGHLANDS",
        "03. MEDAN AFTER HOURS",
        "04. TOBASARI TEA STAGES",
        "05. SAMOSIR HORIZONS",
        "06. PHOTO INDEX (19)",
      ];

      const hTl = gsap.timeline({
        scrollTrigger: {
          trigger: hPin,
          start: "top top",
          end: () => `+=${getScrollDist()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (hLabel) {
              const idx = Math.min(
                chapterLabels.length - 1,
                Math.floor(self.progress * chapterLabels.length)
              );
              hLabel.textContent = chapterLabels[idx];
            }
          },
        },
      });

      hTl.to(hTrack, { xPercent: getOverflowPct, duration: 1, ease: "none" }, 0);
      if (hFill) {
        hTl.fromTo(hFill, { scaleX: 0 }, { scaleX: 1, duration: 1, ease: "none" }, 0);
      }
    }

    // C. Impact Manifesto Staggered Shutter Line Reveal (Loops up & down)
    const impactLines = gsap.utils.toArray(".os-impact-line");
    if (impactLines.length > 0) {
      gsap.from(impactLines, {
        y: 40,
        opacity: 0,
        clipPath: "inset(0 0 100% 0)",
        duration: 0.78,
        stagger: 0.065,
        ease: "expo.out",
        clearProps: "transform,opacity,clipPath",
        scrollTrigger: {
          trigger: "#os-manifesto",
          start: "top 86%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // D. 7-Card Symmetrical Fanned Arc Deck Spread Reveal (Loops up & down)
    const fanCards = gsap.utils.toArray(".os-fan-card");
    if (fanCards.length > 0) {
      gsap.from(fanCards, {
        y: 65,
        opacity: 0,
        scale: 0.88,
        duration: 0.78,
        stagger: { each: 0.06, from: "center" },
        ease: "expo.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: "#os-socials",
          start: "top 86%",
          end: "bottom 8%",
          toggleActions: "play reverse play reverse",
        },
      });
    }

    // E. Sculpted Footer Signature Draw
    if (footerSigPath) {
      gsap.to(footerSigPath, {
        strokeDashoffset: 0,
        duration: 1.25,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#footer",
          start: "top 74%",
          toggleActions: "play none none reverse",
        },
      });
    }

    // F. Tactile Subtle Magnetic Pull on Contact Sheet Filters & Lightbox Nav
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll(".os-mini-filter-btn, .os-lb-btn").forEach((el) => {
        const mx = gsap.quickTo(el, "x", { duration: 0.24, ease: "power3.out" });
        const my = gsap.quickTo(el, "y", { duration: 0.24, ease: "power3.out" });
        el.addEventListener("pointermove", (e) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
          const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
          mx(dx * 3.5);
          my(dy * 3.5);
        });
        el.addEventListener("pointerleave", () => {
          mx(0);
          my(0);
        });
      });
    }
  });
})();
