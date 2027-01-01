/* ==========================================================================
   MODULE 2: js/background.js
   Responsibilities:
   - Continuous Global Active Topographic Background from Hero through Footer
   - Automatic per-band contrast adaptation over Light (#F4F6FA) & Dark (#0A1428)
   - Smooth magnetic cursor wave reactivity (Zero decorative red dots!)
   ========================================================================== */

(function () {
  "use strict";

  const app = window.CyclopsApp || {
    prefersReducedMotion: Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ),
    state: { heroDarkProgress: 0, hGalleryDarkProgress: 0, hGalleryPhase2: 0 },
  };
  if (app.state && typeof app.state.hGalleryPhase2 !== "number") {
    app.state.hGalleryPhase2 = 0;
  }

  let underlay = document.getElementById("pinned-dark-underlay");
  if (!underlay && document.getElementById("hero")) {
    underlay = document.createElement("div");
    underlay.id = "pinned-dark-underlay";
    underlay.className = "pinned-dark-underlay";
    underlay.setAttribute("aria-hidden", "true");
    document.body.prepend(underlay);
  }

  let canvas = document.getElementById("active-bg-canvas");
  if (!canvas) {
    canvas = document.createElement("canvas");
    canvas.id = "active-bg-canvas";
    canvas.className = "global-active-bg";
    canvas.setAttribute("aria-hidden", "true");
    if (underlay && underlay.nextSibling) {
      document.body.insertBefore(canvas, underlay.nextSibling);
    } else {
      document.body.prepend(canvas);
    }
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let vw = 0;
  let vh = 0;
  let dpr = 1;

  const pointer = {
    x: 0.5,
    y: 0.4,
    tx: 0.5,
    ty: 0.4,
    active: false,
    energy: 0.25,
  };

  let themedBands = [];
  let bandsDirty = true;

  function collectThemedSections() {
    const nodes = document.querySelectorAll("[data-nav-tone]");
    const list = [];
    nodes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.height <= 0) return;
      list.push({
        id: el.id || "",
        tone: el.getAttribute("data-nav-tone") || "light",
        top: rect.top,
        bottom: rect.bottom,
      });
    });
    themedBands = list;
    bandsDirty = false;
  }

  function resizeCanvas() {
    vw = window.innerWidth || document.documentElement.clientWidth || 1280;
    vh = window.innerHeight || document.documentElement.clientHeight || 800;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    bandsDirty = true;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener(
    "load",
    () => {
      bandsDirty = true;
    },
    { passive: true }
  );
  if (app.ScrollTrigger && typeof app.ScrollTrigger.addEventListener === "function") {
    app.ScrollTrigger.addEventListener("refresh", () => {
      bandsDirty = true;
    });
  }
  window.addEventListener(
    "scroll",
    () => {
      bandsDirty = true;
      if (app.prefersReducedMotion && typeof app.setNavDark === "function") {
        collectThemedSections();
        app.setNavDark(getDarknessAtViewportY(36) >= 0.45);
      }
    },
    { passive: true }
  );

  const isTouchDevice = Boolean(
    window.matchMedia && window.matchMedia("(pointer: coarse)").matches
  );

  window.addEventListener(
    "pointermove",
    (e) => {
      if (!vw || !vh) return;
      pointer.tx = Math.max(0, Math.min(1, e.clientX / vw));
      pointer.ty = Math.max(0, Math.min(1, e.clientY / vh));
      pointer.active = true;
    },
    { passive: true }
  );

  window.addEventListener(
    "touchmove",
    (e) => {
      if (!vw || !vh || !e.touches || !e.touches[0]) return;
      pointer.tx = Math.max(0, Math.min(1, e.touches[0].clientX / vw));
      pointer.ty = Math.max(0, Math.min(1, e.touches[0].clientY / vh));
      pointer.active = true;
    },
    { passive: true }
  );

  window.addEventListener(
    "touchend",
    () => {
      pointer.active = false;
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  // Returns darkness factor [0 = Light #F4F6FA, 1 = Dark #0A1428] at viewport Y
  function getDarknessAtViewportY(y) {
    if (themedBands.length === 0) {
      return document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
    }

    for (let i = themedBands.length - 1; i >= 0; i--) {
      const b = themedBands[i];
      if (y >= b.top - 2 && y <= b.bottom + 2) {
        if (b.id === "hero") {
          return app.state ? app.state.heroDarkProgress || 0 : 0;
        }
        if (b.id === "horizontal-gallery") {
          return app.state ? app.state.hGalleryDarkProgress || 0 : 0;
        }
        return b.tone === "dark" ? 1 : 0;
      }
    }

    return document.documentElement.getAttribute("data-theme") === "dark" ? 1 : 0;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function renderFrame(now) {
    if (bandsDirty) {
      collectThemedSections();
    }

    const t = now * 0.00062;
    if (!pointer.active && isTouchDevice) {
      pointer.tx = 0.5 + Math.sin(t * 0.85) * 0.28;
      pointer.ty = 0.46 + Math.cos(t * 0.65) * 0.22;
    }
    pointer.x += (pointer.tx - pointer.x) * 0.08;
    pointer.y += (pointer.ty - pointer.y) * 0.08;
    const targetEnergy = pointer.active ? 1 : isTouchDevice ? 0.58 : 0.24;
    pointer.energy += (targetEnergy - pointer.energy) * 0.05;

    ctx.clearRect(0, 0, vw, vh);

    const px = pointer.x * vw;
    const py = pointer.y * vh;
    const warpRadius = Math.min(vw, vh) * 0.36;
    const cursorDarkness = getDarknessAtViewportY(py);

    // Single source of truth for Navbar light/dark contrast right at header midpoint (y = 36px)
    if (typeof app.setNavDark === "function") {
      app.setNavDark(getDarknessAtViewportY(36) >= 0.45);
    }

    if (underlay) {
      let pinDark = 0;
      let phase2 = 0;
      for (let i = 0; i < themedBands.length; i++) {
        const b = themedBands[i];
        if (b.bottom > 0 && b.top < vh) {
          if (b.id === "hero") {
            pinDark = Math.max(pinDark, app.state ? app.state.heroDarkProgress || 0 : 0);
          } else if (b.id === "horizontal-gallery") {
            const hDark = app.state ? app.state.hGalleryDarkProgress || 0 : 0;
            if (hDark > pinDark) {
              pinDark = hDark;
              phase2 = app.state ? app.state.hGalleryPhase2 || 0 : 0;
            }
          }
        }
      }
      underlay.style.opacity = pinDark.toFixed(3);
      if (phase2 > 0.005) {
        const ur = Math.round(lerp(10, 22, phase2));
        const ug = Math.round(lerp(20, 36, phase2));
        const ub = Math.round(lerp(40, 68, phase2));
        underlay.style.backgroundColor = `rgb(${ur}, ${ug}, ${ub})`;
      } else {
        underlay.style.backgroundColor = "#0A1428";
      }
    }

    // Subtle Interactive Visor Gold Aura Following Cursor (Clean, No Dots)
    if (pointer.energy > 0.06) {
      const auraAlpha = lerp(0.075, 0.095, cursorDarkness) * pointer.energy;
      const grad = ctx.createRadialGradient(px, py, 0, px, py, warpRadius * 1.15);
      grad.addColorStop(0, `rgba(250, 204, 21, ${auraAlpha.toFixed(3)})`);
      grad.addColorStop(1, "rgba(250, 204, 21, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, vw, vh);
    }

    // Continuous Organic Curved Topographic Contour Isolines Across Entire Viewport
    const lineCount = 12;
    const segments = 46;

    for (let i = 0; i < lineCount; i++) {
      const norm = i / (lineCount - 1);
      const baseY = vh * (-0.06 + norm * 1.12);
      const phase = i * 0.78;
      const darkFactor = getDarknessAtViewportY(Math.max(0, Math.min(vh, baseY)));

      ctx.beginPath();
      let closestDist = 9999;

      for (let s = 0; s <= segments; s++) {
        const u = s / segments;
        const x = u * vw;

        const w1 = Math.sin(u * 4.1 + t + phase) * (vh * 0.052);
        const w2 = Math.cos(u * 7.2 - t * 0.75 + i * 1.15) * (vh * 0.024);
        const slope = (u - 0.5) * (i % 2 === 0 ? 1 : -1) * (vh * 0.13);
        let y = baseY + w1 + w2 + slope;

        const dx = x - px;
        const dy = y - py;
        const dist = Math.hypot(dx, dy);
        if (dist < closestDist) closestDist = dist;

        if (dist < warpRadius) {
          const pull = Math.pow(1 - dist / warpRadius, 2) * pointer.energy;
          const angle = Math.atan2(dy, dx);
          y += Math.sin(angle) * pull * 32 + Math.sin(dist * 0.042 - t * 3.8) * pull * 6;
        }

        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Auto-adapt stroke RGB between Suit Blue (#0A1428) on Light & Visor Gold (#FACC15) on Dark
      const prox = Math.max(0, 1 - closestDist / (warpRadius * 0.85)) * pointer.energy;
      const r = Math.round(lerp(10, 250, darkFactor));
      const g = Math.round(lerp(20, 204, darkFactor));
      const b = Math.round(lerp(40, 21, darkFactor));
      const baseAlpha = lerp(0.08, 0.105, darkFactor);
      const boostAlpha = lerp(0.14, 0.17, darkFactor) * prox;

      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(baseAlpha + boostAlpha).toFixed(3)})`;
      ctx.lineWidth = 1.08 + prox * 0.5;
      ctx.stroke();
    }

    if (!app.prefersReducedMotion && !document.hidden) {
      window.requestAnimationFrame(renderFrame);
    }
  }

  window.requestAnimationFrame(renderFrame);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !app.prefersReducedMotion) {
      bandsDirty = true;
      window.requestAnimationFrame(renderFrame);
    }
  });
})();
