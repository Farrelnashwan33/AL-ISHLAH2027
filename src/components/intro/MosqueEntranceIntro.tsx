"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { AnimatedMosqueDoor } from "./AnimatedMosqueDoor";
import { EntranceLighting } from "./EntranceLighting";
import { WelcomeTypography } from "./WelcomeTypography";

interface MosqueEntranceIntroProps {
  criticalReady: boolean;
  onComplete: () => void;
}

/**
 * MosqueEntranceIntro: Fullscreen 100vw x 100vh 4-scene cinematic Islamic welcome
 * & 3D door opening experience ("ENTER THE WORLD OF MASJID AL-ISHLAH"):
 *   Scene 1: The Arrival (darkness -> deep emerald -> portal silhouette -> golden seam)
 *   Scene 2: The Welcome ("أَهْلًا وَسَهْلًا", "AHLAN WA SAHLAN", "Selamat Datang di Masjid Al-Ishlah", "Pusat Dakwah dan Pendidikan")
 *   Scene 3: The Doors Open (3D perspective inward door swing + warm volumetric sanctuary light + forward camera push)
 *   Scene 4: Enter The Mosque (camera passes through open doors -> radiant sanctuary cross-dissolve into live 3D homepage)
 */
export function MosqueEntranceIntro({
  criticalReady,
  onComplete,
}: MosqueEntranceIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const emeraldVeilRef = useRef<HTMLDivElement>(null);
  const goldenRaysRef = useRef<HTMLDivElement>(null);
  const sanctuaryFlashRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const portalFrameRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const interiorGlowRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const floorSpillRef = useRef<HTMLDivElement>(null);
  const welcomeContainerRef = useRef<HTMLDivElement>(null);

  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const completedRef = useRef(false);
  const criticalReadyRef = useRef(criticalReady);
  const [tabPaused, setTabPaused] = useState(false);

  useEffect(() => {
    criticalReadyRef.current = criticalReady;
  }, [criticalReady]);

  const finishSafely = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    timelineRef.current?.kill();
    onComplete();
  }, [onComplete]);

  const handleSkip = useCallback(() => {
    if (completedRef.current) return;
    timelineRef.current?.kill();
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishSafely();
      return;
    }
    gsap.to(root, {
      opacity: 0,
      duration: 0.28,
      ease: "power2.out",
      onComplete: finishSafely,
    });
  }, [finishSafely]);

  // Allow Escape key to skip intro immediately (#9 Accessibility & User Control)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleSkip();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleSkip]);

  // Pause timeline & CSS particles when browser tab is hidden (#7 Mobile-First Performance)
  useEffect(() => {
    const onVisChange = () => {
      const hidden = document.visibilityState === "hidden";
      setTabPaused(hidden);
      if (hidden) {
        timelineRef.current?.pause();
      } else {
        timelineRef.current?.resume();
      }
    };
    document.addEventListener("visibilitychange", onVisChange);
    return () => document.removeEventListener("visibilitychange", onVisChange);
  }, []);

  // Master 4-Scene GSAP Choreography (~4.0s total when critical assets are ready)
  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      finishSafely();
      return;
    }

    // Hard watchdog fail-safe so a user is never permanently stuck (#9)
    const watchdog = window.setTimeout(() => {
      finishSafely();
    }, 7200);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    try {
      const ctx = gsap.context(() => {
        if (reducedMotion) {
          const tlReduced = gsap.timeline({ onComplete: finishSafely });
          timelineRef.current = tlReduced;
          tlReduced
            .set(
              [
                emeraldVeilRef.current,
                portalFrameRef.current,
                seamGlowRef.current,
                "[data-portal-ornament]",
              ],
              { opacity: 1 }
            )
            .to("[data-welcome-line]", {
              opacity: 1,
              duration: 0.35,
              stagger: 0.06,
              ease: "power1.out",
            })
            .to({}, { duration: 1.25 })
            .to(root, {
              opacity: 0,
              duration: 0.4,
              ease: "power1.out",
            });
          return;
        }

        const tl = gsap.timeline({ onComplete: finishSafely });
        timelineRef.current = tl;

        // ------------------------------------------------------------------
        // SCENE 1: THE ARRIVAL (0.0s -> 0.95s)
        // Darkness -> Deep emerald atmosphere -> Portal silhouette -> Golden seam
        // ------------------------------------------------------------------
        tl.fromTo(
          emeraldVeilRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.85, ease: "power2.out" },
          0
        )
          .fromTo(
            portalFrameRef.current,
            { opacity: 0, scale: 0.94, y: 14 },
            { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: "power3.out" },
            0.12
          )
          .fromTo(
            "[data-portal-ornament]",
            { opacity: 0 },
            { opacity: 1, duration: 0.68, stagger: 0.08, ease: "power2.out" },
            0.32
          )
          .fromTo(
            seamGlowRef.current,
            { opacity: 0, scaleY: 0.35 },
            { opacity: 1, scaleY: 1, duration: 0.65, ease: "power2.out" },
            0.38
          )
          .fromTo(
            goldenRaysRef.current,
            { opacity: 0, scale: 0.88 },
            { opacity: 0.55, scale: 1, duration: 0.75, ease: "power2.out" },
            0.42
          )
          .fromTo(
            particlesRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.7, ease: "power1.out" },
            0.45
          );

        // ------------------------------------------------------------------
        // SCENE 2: THE WELCOME (0.85s -> 2.30s)
        // Sacred Arabic greeting + AHLAN WA SAHLAN + Masjid Al-Ishlah identity
        // ------------------------------------------------------------------
        tl.fromTo(
          "[data-welcome-line]",
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            stagger: 0.1,
            ease: "power3.out",
          },
          0.85
        );

        // Smart readiness gate before opening doors: waits briefly ONLY if critical
        // assets are not yet ready, capped at 550ms so slow connections never hang (#4)
        tl.call(
          () => {
            if (!criticalReadyRef.current && timelineRef.current) {
              timelineRef.current.pause();
              let waited = 0;
              const check = window.setInterval(() => {
                waited += 90;
                if (criticalReadyRef.current || waited >= 550) {
                  window.clearInterval(check);
                  timelineRef.current?.resume();
                }
              }, 90);
            }
          },
          [],
          2.25
        );

        // ------------------------------------------------------------------
        // SCENE 3: THE DOORS OPEN (2.30s -> 3.45s)
        // 3D perspective inward door swing + golden sanctuary light bloom + camera push
        // ------------------------------------------------------------------
        tl.to(
          welcomeContainerRef.current,
          {
            opacity: 0,
            y: -20,
            scale: 1.04,
            duration: 0.45,
            ease: "power2.inOut",
          },
          2.3
        )
          .to(
            seamGlowRef.current,
            {
              scaleX: 5,
              opacity: 0,
              duration: 0.36,
              ease: "power2.out",
            },
            2.38
          )
          .to(
            leftDoorRef.current,
            {
              rotateY: -84,
              duration: 1.15,
              ease: "power2.inOut",
            },
            2.4
          )
          .to(
            rightDoorRef.current,
            {
              rotateY: 84,
              duration: 1.15,
              ease: "power2.inOut",
            },
            2.4
          )
          .to(
            interiorGlowRef.current,
            {
              opacity: 1,
              duration: 0.85,
              ease: "power2.out",
            },
            2.42
          )
          .to(
            goldenRaysRef.current,
            {
              opacity: 1,
              scale: 1.32,
              duration: 1.0,
              ease: "power2.out",
            },
            2.42
          )
          .to(
            floorSpillRef.current,
            {
              opacity: 1,
              scaleX: 1.25,
              duration: 0.85,
              ease: "power2.out",
            },
            2.48
          )
          .to(
            stageRef.current,
            {
              scale: 1.32,
              duration: 1.05,
              ease: "power2.in",
            },
            2.45
          );

        // ------------------------------------------------------------------
        // SCENE 4: ENTER THE MOSQUE (3.35s -> 4.10s)
        // Camera glides through open doorway + sanctuary radiance dissolves into live 3D
        // ------------------------------------------------------------------
        tl.to(
          stageRef.current,
          {
            scale: 2.25,
            duration: 0.68,
            ease: "power2.in",
          },
          3.42
        )
          .to(
            sanctuaryFlashRef.current,
            {
              opacity: 0.92,
              duration: 0.34,
              ease: "power2.in",
            },
            3.42
          )
          .to(
            root,
            {
              opacity: 0,
              duration: 0.46,
              ease: "power2.out",
            },
            3.66
          );
      }, rootRef);

      return () => {
        window.clearTimeout(watchdog);
        ctx.revert();
      };
    } catch {
      window.clearTimeout(watchdog);
      finishSafely();
      return undefined;
    }
  }, [finishSafely]);

  return (
    <div
      ref={rootRef}
      role="region"
      aria-label="Sambutan Pembuka Masjid Al-Ishlah Soreang Indah"
      className="fixed inset-0 z-[90] flex h-[100dvh] w-[100vw] items-center justify-center overflow-hidden bg-[#111916] select-none"
    >
      {/* Atmosphere, Volumetric Golden Rays & Subtle Particles */}
      <EntranceLighting
        emeraldVeilRef={emeraldVeilRef}
        goldenRaysRef={goldenRaysRef}
        sanctuaryFlashRef={sanctuaryFlashRef}
        particlesRef={particlesRef}
        paused={tabPaused}
      />

      {/* Center 3D Architectural Mosque Portal & Hinged Double Doors */}
      <AnimatedMosqueDoor
        stageRef={stageRef}
        portalFrameRef={portalFrameRef}
        seamGlowRef={seamGlowRef}
        interiorGlowRef={interiorGlowRef}
        leftDoorRef={leftDoorRef}
        rightDoorRef={rightDoorRef}
        floorSpillRef={floorSpillRef}
      />

      {/* Scene 2 Welcome Typography */}
      <WelcomeTypography
        containerRef={welcomeContainerRef}
        ready={criticalReady}
      />

      {/* Accessible Skip Intro Control ("LEWATI INTRO →") */}
      <div className="pointer-events-auto fixed right-4 bottom-5 z-40 sm:right-8 sm:bottom-7">
        <button
          type="button"
          onClick={handleSkip}
          aria-label="Lewati animasi sambutan dan langsung masuk ke halaman utama"
          className="tap-target inline-flex min-h-[44px] items-center gap-1.5 rounded-[10px] border border-[#c8a96b]/45 bg-[#09211a]/82 px-4 py-2 text-xs font-bold tracking-[0.12em] uppercase text-[#f8faf5] shadow-lg transition-colors hover:border-[#ebd094] hover:bg-[#065f46]/85"
        >
          LEWATI INTRO →
        </button>
      </div>
    </div>
  );
}
