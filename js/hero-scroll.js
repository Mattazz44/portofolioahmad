/* ==========================================================================
   MODULE 3: js/hero-scroll.js
   Responsibilities:
   - Cyclops Organic SVG <mask> Cursor Masking (gsap.quickTo) + Tap to Lock
   - 3D Interactive Cyclops Visor Telemetry Drawer Trigger
   - Pinned Hero Scroll Choreography (pin: true, scrub: 1, end: "+=2000"):
     1) Shrinks transparent portrait stage to compact card without blocking active bg
     2) Reveals self-running 2-line giant marquee behind the card
     3) Positions "AF + MESSAGE FROM AHMAD" cleanly ABOVE the card
     4) Draws enlarged bold Visor Gold (#FACC15) authentic SVG signature across card
   ========================================================================== */

(function () {
  "use strict";

  const app = window.CyclopsApp;
  if (!app || !app.hasGSAP) return;

  app.inContext(() => {
    const gsap = app.gsap;
    const prefersReducedMotion = app.prefersReducedMotion;

    const heroSection = document.getElementById("hero");
    if (!heroSection) return;

    // Prepare Authentic Multi-Stroke SVG Signature Paths in Hero
    const heroSigStrokes = gsap.utils.toArray(".hero-sig-stroke");
    heroSigStrokes.forEach((path) => {
      if (typeof path.getTotalLength !== "function") return;
      const len = Math.ceil(path.getTotalLength());
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = prefersReducedMotion ? "0" : String(len);
      path.dataset.pathLen = String(len);
    });

    /* ----------------------------------------------------------------------
       1. 3D INTERACTIVE CYCLOPS VISOR TELEMETRY WIDGET (BOTTOM-LEFT)
       ---------------------------------------------------------------------- */
    const visor3dTrigger = document.getElementById("visor-3d-trigger");
    const visor3dTilt = document.getElementById("visor-3d-tilt");
    const visorCtaCaption = document.getElementById("visor-cta-caption");
    const telemetryInfoDrawer = document.getElementById("telemetry-info-drawer");
    let infoDrawerOpen = false;

    if (visor3dTrigger && visor3dTilt) {
      gsap.set(visor3dTilt, { transformPerspective: 480 });

      if (!prefersReducedMotion) {
        gsap.to(visor3dTilt, {
          y: -3,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      const rotXTo = gsap.quickTo(visor3dTilt, "rotationX", { duration: 0.25, ease: "power3.out" });
      const rotYTo = gsap.quickTo(visor3dTilt, "rotationY", { duration: 0.25, ease: "power3.out" });

      visor3dTrigger.addEventListener("pointermove", (e) => {
        if (prefersReducedMotion) return;
        const r = visor3dTrigger.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        rotYTo(nx * 28);
        rotXTo(-ny * 24);
      });

      visor3dTrigger.addEventListener("pointerleave", () => {
        rotXTo(0);
        rotYTo(0);
      });

      visor3dTrigger.addEventListener("click", () => {
        infoDrawerOpen = !infoDrawerOpen;
        visor3dTrigger.setAttribute("aria-expanded", String(infoDrawerOpen));
        if (visorCtaCaption) {
          visorCtaCaption.textContent = infoDrawerOpen ? "HIDE INFO" : "CLICK FOR INFO";
        }

        if (!prefersReducedMotion) {
          gsap.fromTo(
            visor3dTilt,
            { scale: 0.92 },
            { scale: 1, duration: 0.32, ease: "back.out(2)" }
          );
        }

        if (telemetryInfoDrawer) {
          if (infoDrawerOpen) {
            telemetryInfoDrawer.hidden = false;
            if (!prefersReducedMotion) {
              gsap.fromTo(
                telemetryInfoDrawer,
                { height: 0, opacity: 0, y: -6 },
                { height: "auto", opacity: 1, y: 0, duration: 0.38, ease: "expo.out" }
              );
            }
          } else if (!prefersReducedMotion) {
            gsap.to(telemetryInfoDrawer, {
              height: 0,
              opacity: 0,
              duration: 0.26,
              ease: "power2.inOut",
              onComplete: () => {
                if (!infoDrawerOpen) telemetryInfoDrawer.hidden = true;
              },
            });
          } else {
            telemetryInfoDrawer.hidden = true;
          }
        }
      });
    }

    /* ----------------------------------------------------------------------
       2. CYCLOPS ORGANIC LIQUID SVG <mask> MORPH + LOCK TOGGLE (ALL DEVICES)
       ---------------------------------------------------------------------- */
    const heroCard = document.getElementById("hero-portrait-card");
    const heroSvg = document.getElementById("hero-mask-svg");
    const blobMain = document.getElementById("mask-blob-main");
    const blobTrail1 = document.getElementById("mask-blob-trail-1");
    const blobTrail2 = document.getElementById("mask-blob-trail-2");
    const liquid1 = document.getElementById("mask-liquid-1");
    const liquid2 = document.getElementById("mask-liquid-2");
    const liquid3 = document.getElementById("mask-liquid-3");
    const visorBand = document.getElementById("mask-visor-band");
    const liquidTurb = document.getElementById("liquid-turbulence");
    const liquidDisplace = document.getElementById("liquid-displace");
    const opticLockBtn = document.getElementById("optic-lock-btn");
    const opticLockLabel = document.getElementById("optic-lock-label");
    const opticLockShackle = document.getElementById("optic-lock-shackle");

    let visorLocked = false;
    let pointerInside = false;
    let liquidPhase = 0;
    let liquidTl = null;
    const allBlobs = [blobMain, blobTrail1, blobTrail2, liquid1, liquid2, liquid3].filter(Boolean);

    if (heroCard && heroSvg && blobMain && blobTrail1 && blobTrail2 && visorBand) {
      gsap.set(visorBand, { attr: { cx: 432, cy: 381, rx: 0, ry: 0 } });

      const posMain = { x: 432, y: 381 };
      const posT1 = { x: 432, y: 381 };
      const posT2 = { x: 432, y: 381 };
      const sat1 = { x: 372, y: 410 };
      const sat2 = { x: 492, y: 395 };
      const sat3 = { x: 432, y: 450 };

      const xMain = gsap.quickTo(posMain, "x", {
        duration: 0.18,
        ease: "power3.out",
        onUpdate: () => blobMain.setAttribute("cx", posMain.x.toFixed(1)),
      });
      const yMain = gsap.quickTo(posMain, "y", {
        duration: 0.18,
        ease: "power3.out",
        onUpdate: () => blobMain.setAttribute("cy", posMain.y.toFixed(1)),
      });
      const xTrail1 = gsap.quickTo(posT1, "x", {
        duration: 0.34,
        ease: "power3.out",
        onUpdate: () => blobTrail1.setAttribute("cx", posT1.x.toFixed(1)),
      });
      const yTrail1 = gsap.quickTo(posT1, "y", {
        duration: 0.34,
        ease: "power3.out",
        onUpdate: () => blobTrail1.setAttribute("cy", posT1.y.toFixed(1)),
      });
      const xTrail2 = gsap.quickTo(posT2, "x", {
        duration: 0.52,
        ease: "power3.out",
        onUpdate: () => blobTrail2.setAttribute("cx", posT2.x.toFixed(1)),
      });
      const yTrail2 = gsap.quickTo(posT2, "y", {
        duration: 0.52,
        ease: "power3.out",
        onUpdate: () => blobTrail2.setAttribute("cy", posT2.y.toFixed(1)),
      });
      const xSat1 = liquid1
        ? gsap.quickTo(sat1, "x", {
            duration: 0.42,
            ease: "power2.out",
            onUpdate: () => liquid1.setAttribute("cx", sat1.x.toFixed(1)),
          })
        : null;
      const ySat1 = liquid1
        ? gsap.quickTo(sat1, "y", {
            duration: 0.42,
            ease: "power2.out",
            onUpdate: () => liquid1.setAttribute("cy", sat1.y.toFixed(1)),
          })
        : null;
      const xSat2 = liquid2
        ? gsap.quickTo(sat2, "x", {
            duration: 0.48,
            ease: "power2.out",
            onUpdate: () => liquid2.setAttribute("cx", sat2.x.toFixed(1)),
          })
        : null;
      const ySat2 = liquid2
        ? gsap.quickTo(sat2, "y", {
            duration: 0.48,
            ease: "power2.out",
            onUpdate: () => liquid2.setAttribute("cy", sat2.y.toFixed(1)),
          })
        : null;
      const xSat3 = liquid3
        ? gsap.quickTo(sat3, "x", {
            duration: 0.58,
            ease: "power2.out",
            onUpdate: () => liquid3.setAttribute("cx", sat3.x.toFixed(1)),
          })
        : null;
      const ySat3 = liquid3
        ? gsap.quickTo(sat3, "y", {
            duration: 0.58,
            ease: "power2.out",
            onUpdate: () => liquid3.setAttribute("cy", sat3.y.toFixed(1)),
          })
        : null;

      // Subtle living liquid turbulence ripple while cursor/touch is actively morphing
      const liquidTicker = () => {
        if (!pointerInside || visorLocked || prefersReducedMotion || !liquidTurb) return;
        liquidPhase += 0.035;
        const fx = (0.012 + Math.sin(liquidPhase) * 0.0028).toFixed(4);
        const fy = (0.016 + Math.cos(liquidPhase * 0.8) * 0.0032).toFixed(4);
        liquidTurb.setAttribute("baseFrequency", `${fx} ${fy}`);
      };
      gsap.ticker.add(liquidTicker);

      function mapClientToSvg(clientX, clientY) {
        if (heroSvg.createSVGPoint && heroSvg.getScreenCTM) {
          const ctm = heroSvg.getScreenCTM();
          if (ctm) {
            const pt = heroSvg.createSVGPoint();
            pt.x = clientX;
            pt.y = clientY;
            const svgPt = pt.matrixTransform(ctm.inverse());
            return { x: svgPt.x, y: svgPt.y };
          }
        }
        const rect = heroSvg.getBoundingClientRect();
        return {
          x: 96 + ((clientX - rect.left) / Math.max(1, rect.width)) * 640,
          y: 195 + ((clientY - rect.top) / Math.max(1, rect.height)) * 795,
        };
      }

      function moveLiquidTo(pt) {
        xMain(pt.x);
        yMain(pt.y);
        xTrail1(pt.x);
        yTrail1(pt.y);
        xTrail2(pt.x);
        yTrail2(pt.y);
        const swirl = liquidPhase * 1.3;
        if (xSat1 && ySat1) {
          xSat1(pt.x + Math.cos(swirl) * 68);
          ySat1(pt.y + Math.sin(swirl) * 52);
        }
        if (xSat2 && ySat2) {
          xSat2(pt.x + Math.cos(swirl + 2.2) * 74);
          ySat2(pt.y + Math.sin(swirl + 2.2) * 56);
        }
        if (xSat3 && ySat3) {
          xSat3(pt.x + Math.cos(swirl + 4.3) * 58);
          ySat3(pt.y + Math.sin(swirl + 4.3) * 64);
        }
      }

      heroCard.addEventListener("pointerenter", (e) => {
        if (visorLocked || e.pointerType === "touch") return;
        pointerInside = true;
        if (liquidDisplace) gsap.set(liquidDisplace, { attr: { scale: 52 } });
        const pt = mapClientToSvg(e.clientX, e.clientY);
        posMain.x = posT1.x = posT2.x = sat1.x = sat2.x = sat3.x = pt.x;
        posMain.y = posT1.y = posT2.y = sat1.y = sat2.y = sat3.y = pt.y;
        gsap.set(allBlobs, { attr: { cx: pt.x, cy: pt.y } });
        gsap.to(blobMain, { attr: { r: 145 }, duration: 0.34, ease: "power3.out" });
        gsap.to(blobTrail1, { attr: { r: 112 }, duration: 0.42, ease: "power3.out" });
        gsap.to(blobTrail2, { attr: { r: 82 }, duration: 0.5, ease: "power3.out" });
        if (liquid1) gsap.to(liquid1, { attr: { r: 64 }, duration: 0.44, ease: "power3.out" });
        if (liquid2) gsap.to(liquid2, { attr: { r: 58 }, duration: 0.48, ease: "power3.out" });
        if (liquid3) gsap.to(liquid3, { attr: { r: 50 }, duration: 0.54, ease: "power3.out" });
      });

      heroCard.addEventListener("pointermove", (e) => {
        if (visorLocked || e.pointerType === "touch") return;
        pointerInside = true;
        const pt = mapClientToSvg(e.clientX, e.clientY);
        moveLiquidTo(pt);
      });

      heroCard.addEventListener("pointerleave", (e) => {
        if (visorLocked || e.pointerType === "touch") return;
        pointerInside = false;
        gsap.to(allBlobs, {
          attr: { r: 0 },
          duration: 0.38,
          ease: "power2.inOut",
        });
      });

      function toggleVisorLock(forceState, originPt) {
        visorLocked = typeof forceState === "boolean" ? forceState : !visorLocked;
        if (opticLockBtn) opticLockBtn.setAttribute("aria-pressed", String(visorLocked));
        if (opticLockLabel) {
          opticLockLabel.textContent = visorLocked ? "Liquid Morph Locked" : "Lock Liquid Morph";
        }
        if (opticLockShackle) {
          opticLockShackle.setAttribute(
            "d",
            visorLocked ? "M8 11V7.5a4 4 0 0 1 8 0V11" : "M8 11V7.5a4 4 0 0 1 7.4-2"
          );
        }

        if (liquidTl) liquidTl.kill();
        gsap.killTweensOf([...allBlobs, visorBand, liquidDisplace].filter(Boolean));

        const ox = originPt ? originPt.x : 432;
        const oy = originPt ? originPt.y : 381;

        if (prefersReducedMotion) {
          if (liquidDisplace) liquidDisplace.setAttribute("scale", "0");
          gsap.set(blobMain, { attr: { cx: 432, cy: 560, r: visorLocked ? 1280 : 0 } });
          gsap.set([blobTrail1, blobTrail2, liquid1, liquid2, liquid3].filter(Boolean), { attr: { r: 0 } });
          gsap.set(visorBand, { attr: { rx: 0, ry: 0 } });
          return;
        }

        const turbState = { fx: 0.016, fy: 0.022 };

        if (visorLocked) {
          pointerInside = false;
          gsap.set(visorBand, { attr: { cx: ox, cy: oy, rx: 10, ry: 10 } });
          gsap.set(blobMain, { attr: { cx: ox, cy: oy } });
          if (liquid1) gsap.set(liquid1, { attr: { cx: ox - 165, cy: oy + 120, r: 0 } });
          if (liquid2) gsap.set(liquid2, { attr: { cx: ox + 170, cy: oy + 95, r: 0 } });
          if (liquid3) gsap.set(liquid3, { attr: { cx: ox, cy: oy + 320, r: 0 } });
          gsap.set(blobTrail1, { attr: { cx: ox - 110, cy: oy - 65, r: 0 } });
          gsap.set(blobTrail2, { attr: { cx: ox + 115, cy: oy + 260, r: 0 } });

          liquidTl = gsap.timeline();

          if (liquidDisplace) {
            liquidTl
              .set(liquidDisplace, { attr: { scale: 86 } }, 0)
              .to(liquidDisplace, { attr: { scale: 36 }, duration: 0.55, ease: "power2.out" }, 0.25)
              .to(liquidDisplace, { attr: { scale: 0 }, duration: 0.3, ease: "power2.out" }, 0.72);
          }

          if (liquidTurb) {
            liquidTl.to(
              turbState,
              {
                fx: 0.007,
                fy: 0.01,
                duration: 0.85,
                ease: "power2.out",
                onUpdate: () =>
                  liquidTurb.setAttribute(
                    "baseFrequency",
                    `${turbState.fx.toFixed(4)} ${turbState.fy.toFixed(4)}`
                  ),
              },
              0
            );
          }

          // Organic staggered liquid wave flooding outward from the ruby visor
          liquidTl
            .to(visorBand, { attr: { rx: 240, ry: 85 }, duration: 0.36, ease: "power2.out" }, 0)
            .to(blobMain, { attr: { cx: 432, cy: 520, r: 1260 }, duration: 0.92, ease: "expo.out" }, 0.04)
            .to(blobTrail1, { attr: { r: 440 }, duration: 0.62, ease: "power3.out" }, 0.08)
            .to(blobTrail2, { attr: { r: 520 }, duration: 0.68, ease: "power3.out" }, 0.14);

          if (liquid1) liquidTl.to(liquid1, { attr: { r: 560 }, duration: 0.7, ease: "power3.out" }, 0.09);
          if (liquid2) liquidTl.to(liquid2, { attr: { r: 540 }, duration: 0.7, ease: "power3.out" }, 0.12);
          if (liquid3) liquidTl.to(liquid3, { attr: { r: 680 }, duration: 0.76, ease: "power3.out" }, 0.16);
        } else {
          // Organic liquid contraction pulling back in ripples toward the visor
          turbState.fx = 0.009;
          turbState.fy = 0.013;

          liquidTl = gsap.timeline();

          if (liquidDisplace) {
            liquidTl
              .set(liquidDisplace, { attr: { scale: 78 } }, 0)
              .to(liquidDisplace, { attr: { scale: 52 }, duration: 0.68, ease: "power2.inOut" }, 0.1);
          }

          if (liquidTurb) {
            liquidTl.to(
              turbState,
              {
                fx: 0.017,
                fy: 0.022,
                duration: 0.68,
                ease: "power2.inOut",
                onUpdate: () =>
                  liquidTurb.setAttribute(
                    "baseFrequency",
                    `${turbState.fx.toFixed(4)} ${turbState.fy.toFixed(4)}`
                  ),
              },
              0
            );
          }

          liquidTl
            .to(blobMain, { attr: { cx: 432, cy: 381, r: 0 }, duration: 0.64, ease: "power3.inOut" }, 0)
            .to([blobTrail1, blobTrail2], { attr: { r: 0 }, duration: 0.52, stagger: 0.04, ease: "power3.in" }, 0.04)
            .to([liquid1, liquid2, liquid3].filter(Boolean), {
              attr: { r: 0 },
              duration: 0.48,
              stagger: 0.04,
              ease: "power3.in",
            }, 0)
            .to(visorBand, { attr: { rx: 0, ry: 0 }, duration: 0.42, ease: "power2.in" }, 0.14);
        }
      }

      if (opticLockBtn) {
        opticLockBtn.addEventListener("click", () => toggleVisorLock());
      }

      // Tap portrait on mobile/tablet to trigger liquid morph lock right from the tap coordinates
      heroCard.addEventListener("click", (e) => {
        if (window.matchMedia("(pointer: coarse)").matches) {
          const pt = mapClientToSvg(e.clientX, e.clientY);
          toggleVisorLock(!visorLocked, pt);
        }
      });
    }

    if (prefersReducedMotion) return;

    /* ----------------------------------------------------------------------
       3. PINNED HERO SCROLL CHOREOGRAPHY (pin: true, scrub: 1, end: "+=2000")
          - Transparent morph container lets active background shine through
          - Shrinks to compact portrait card (34% desktop / 54% mobile)
          - "AF + MESSAGE FROM AHMAD" sits cleanly ABOVE the card box
          - Self-running 2-line giant marquee flows behind card
          - Enlarged bold Gold (#FACC15) SVG signature draws over card
       ---------------------------------------------------------------------- */
    const heroWindow = document.getElementById("hero-window");
    const heroHud = document.getElementById("hero-hud");
    const heroPinEyebrow = document.getElementById("hero-pin-eyebrow");
    const heroMarqueeStage = document.getElementById("hero-marquee-stage");
    const marqueeRow1 = document.getElementById("hero-marquee-row-1");
    const marqueeRow2 = document.getElementById("hero-marquee-row-2");

    if (heroWindow) {
      const mm = gsap.matchMedia();

      const buildHeroTimeline = (mode) => {
        const isMobile = mode === "mobile";
        const isTablet = mode === "tablet";
        const scrollEnd = isMobile ? "+=1250" : isTablet ? "+=1550" : "+=1750";

        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroSection,
            start: "top top",
            end: scrollEnd,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const darkMix = Math.min(1, self.progress / 0.32);
              app.state.heroDarkProgress = darkMix;
            },
          },
        });

        // 0% - 34%: Shrink Transparent Portrait Stage into Translucent Tactical Navy Card
        if (isMobile || isTablet) {
          const getCardW = () =>
            isMobile
              ? Math.min(Math.round(window.innerWidth * 0.72), 272)
              : Math.min(Math.round(window.innerWidth * 0.52), 400);
          const getCardH = () =>
            isMobile
              ? Math.min(Math.round(window.innerHeight * 0.42), 340)
              : Math.min(Math.round(window.innerHeight * 0.42), 360);

          heroTl.to(
            heroWindow,
            {
              width: getCardW,
              height: getCardH,
              backgroundColor: "rgba(17, 30, 56, 0.72)",
              borderColor: "rgba(250, 204, 21, 0.32)",
              borderRadius: "24px",
              duration: 0.34,
              ease: "power2.inOut",
            },
            0
          );

          // Frame Head, Face & Shoulders Dead-Center Inside Compact Mobile/Tablet Card
          if (heroCard) {
            heroTl.to(
              heroCard,
              {
                height: "100%",
                scale: isMobile ? 1.16 : 1.24,
                yPercent: isMobile ? 4 : 6,
                transformOrigin: "50% 32%",
                duration: 0.34,
                ease: "power2.inOut",
              },
              0
            );
          }
        } else {
          heroTl.to(
            heroWindow,
            {
              scale: 0.35,
              backgroundColor: "rgba(17, 30, 56, 0.72)",
              borderColor: "rgba(250, 204, 21, 0.32)",
              borderRadius: "24px",
              duration: 0.34,
              ease: "power2.inOut",
            },
            0
          );

          // Zoom closely onto Head/Face dead-center inside compact desktop card
          if (heroCard) {
            heroTl.to(
              heroCard,
              {
                scale: 2.02,
                yPercent: 16,
                transformOrigin: "50% 24%",
                duration: 0.34,
                ease: "power2.inOut",
              },
              0
            );
          }
        }

        if (heroHud) {
          heroTl.to(heroHud, { opacity: 0, y: 16, duration: 0.18, ease: "none" }, 0);
        }

        // Position & Reveal "AF + MESSAGE FROM AHMAD" cleanly ABOVE the compact card box
        if (heroPinEyebrow) {
          heroTl.fromTo(
            heroPinEyebrow,
            { xPercent: -50, opacity: 0, y: 10 },
            { xPercent: -50, opacity: 1, y: 0, duration: 0.16, ease: "power2.out" },
            0.26
          );
        }

        // 20% - 96%: Reveal Self-Running Infinite Marquee Behind Compact Card
        if (heroMarqueeStage && marqueeRow1 && marqueeRow2) {
          heroTl
            .fromTo(heroMarqueeStage, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: "none" }, 0.2)
            .fromTo(marqueeRow1, { xPercent: 4 }, { xPercent: -6, duration: 0.8, ease: "none" }, 0.2)
            .fromTo(marqueeRow2, { xPercent: -4 }, { xPercent: 6, duration: 0.8, ease: "none" }, 0.2);
        }

        // 30% - 82%: Draw Enlarged Bold Gold (#FACC15) Authentic 4-Stroke SVG Signature Over Card
        if (heroSigStrokes.length > 0) {
          heroSigStrokes.forEach((strokePath, idx) => {
            const startAt = 0.3 + idx * 0.115;
            heroTl.to(
              strokePath,
              { strokeDashoffset: 0, duration: 0.13, ease: "power1.inOut" },
              startAt
            );
          });
        }

        // Hold buffer (0.82 -> 1.00) so full large signature & self-running marquee shine before unpin
        heroTl.to({}, { duration: 0.18 }, 0.82);
      };

      mm.add("(max-width: 767px)", () => buildHeroTimeline("mobile"));
      mm.add("(min-width: 768px) and (max-width: 1024px)", () => buildHeroTimeline("tablet"));
      mm.add("(min-width: 1025px)", () => buildHeroTimeline("desktop"));
    }
  });
})();
