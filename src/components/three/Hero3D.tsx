"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RubElHizbIcon } from "@/components/icons/IslamicIcons";
import { useEntranceIntro } from "@/components/intro/IntroController";
import type { ThreeSceneVariant } from "./ThreeScene";

const ThreeSceneLazy = dynamic(
  () => import("./ThreeScene").then((mod) => mod.ThreeScene),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-gradient-to-br from-[#073628] via-[#06221a] to-[#04140f]"
      />
    ),
  }
);

interface HeroAction {
  label: string;
  href: string;
  primary?: boolean;
}

interface Hero3DProps {
  variant: ThreeSceneVariant;
  kicker: string;
  title: string;
  subtitle: string;
  motto?: string;
  actions?: HeroAction[];
  compact?: boolean;
}

/**
 * Hero3D mounts a continuous FULLSCREEN fixed 3D environment (`100vw x 100dvh`)
 * driven by GSAP ScrollTrigger across the entire page height, plus hero entrance
 * & scroll-parallax animations and floating transparent 3D HUD controls.
 */
export function Hero3D({
  variant,
  kicker,
  title,
  subtitle,
  motto,
  actions,
  compact = false,
}: Hero3DProps) {
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  const [paused, setPaused] = useState(false);
  const [freeZoom, setFreeZoom] = useState(false);
  const [forceNight, setForceNight] = useState<boolean | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [footerVisible, setFooterVisible] = useState(false);
  const scrollPctRef = useRef<HTMLSpanElement>(null);
  const { replayIntro } = useEntranceIntro();

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setPaused(true);
    }

    const isMobile = window.innerWidth < 768;
    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ force3D: true });
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      // Master page-wide ScrollTrigger driving 3D camera dolly, orbit, and atmosphere (0 -> 1)
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          if (scrollPctRef.current) {
            scrollPctRef.current.textContent = `${Math.round(self.progress * 100)}%`;
          }
        },
      });

      if (mqReduced.matches) return;

      // Staggered hero entrance (GPU-composited only on mobile for 60fps scroll)
      gsap.from("[data-hero-item]", {
        opacity: 0,
        y: 24,
        ...(isMobile ? {} : { filter: "blur(6px)" }),
        duration: 0.78,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "filter,transform",
      });

      // Scroll-scrubbed upward parallax & gentle depth fade as user scrolls down from hero
      if (heroContentRef.current && heroSectionRef.current) {
        gsap.to(heroContentRef.current, {
          y: -48,
          opacity: 0.22,
          ease: "none",
          scrollTrigger: {
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }
    }, heroSectionRef);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [variant]);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const obs = new IntersectionObserver(
      (entries) => {
        setFooterVisible(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.08 }
    );
    obs.observe(footer);
    return () => obs.disconnect();
  }, []);

  const cycleLighting = () => {
    setForceNight((prev) => (prev === null ? false : prev === false ? true : null));
  };

  const lightLabel =
    forceNight === null
      ? "Cahaya: Otomatis"
      : forceNight
      ? "Cahaya: Maghrib"
      : "Cahaya: Siang";

  return (
    <>
      {/* Continuous Fullscreen 3D Background Behind the Entire Page & Footer */}
      <ThreeSceneLazy
        variant={variant}
        paused={paused}
        interactive={true}
        freeZoom={freeZoom}
        forceNight={forceNight}
        resetSignal={resetSignal}
        scrollProgressRef={scrollProgressRef}
        className="fixed inset-0 z-0 h-[100dvh] w-[100vw]"
      />

      {/* Subtle Edge Vignette for Readability Without Blocking Center 3D */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,rgba(4,18,14,0.18)_0%,rgba(4,16,12,0.56)_100%)]"
      />

      {/* Bottom Floating Transparent 3D Controls (Unified with Beranda, auto-fades at Footer) */}
      <div
        className={`pointer-events-none fixed inset-x-4 bottom-4 z-30 flex items-end justify-between gap-2 transition-opacity duration-300 sm:inset-x-8 sm:bottom-5 ${
          footerVisible ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div
          role="region"
          aria-label="Kontrol kamera dan animasi 3D"
          className={`flex flex-wrap items-center gap-1.5 rounded-[14px] border border-white/14 bg-[#06231a]/48 p-1.5 text-xs text-white ${
            footerVisible ? "pointer-events-none" : "pointer-events-auto"
          }`}
        >
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="tap-target rounded-[9px] px-2.5 py-1.5 font-semibold text-white/95 transition-colors hover:bg-white/12"
          >
            {paused ? "Putar Gerak 3D" : "Jeda Gerak 3D"}
          </button>

          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            className="tap-target rounded-[9px] border border-white/15 px-2.5 py-1.5 font-semibold text-white/90 transition-colors hover:bg-white/12"
          >
            Reset Kamera
          </button>

          <button
            type="button"
            onClick={() => setFreeZoom((z) => !z)}
            aria-pressed={freeZoom}
            className={`tap-target rounded-[9px] px-2.5 py-1.5 font-semibold transition-colors ${
              freeZoom
                ? "border border-[#34d399]/50 bg-[#10b981]/30 text-white"
                : "border border-white/15 text-white/90 hover:bg-white/12"
            }`}
          >
            {freeZoom ? "Zoom Roda: Aktif" : "Zoom Roda: Mati"}
          </button>

          <button
            type="button"
            onClick={cycleLighting}
            className="tap-target hidden sm:inline-flex rounded-[9px] border border-[#c8a96b]/40 px-2.5 py-1.5 font-semibold text-[#ebd094] transition-colors hover:bg-white/10"
          >
            {lightLabel}
          </button>

          <button
            type="button"
            onClick={replayIntro}
            className="tap-target rounded-[9px] border border-white/15 px-2.5 py-1.5 font-semibold text-white/90 transition-colors hover:border-[#c8a96b]/60 hover:text-[#ebd094]"
          >
            Sambutan Pintu
          </button>
        </div>

        <div className="hidden md:block rounded-[10px] border border-white/12 bg-[#06231a]/42 px-3 py-1.5 text-[11px] font-medium text-white/85">
          Seret layar untuk memutar 360° • Jelajah 3D <span ref={scrollPctRef}>0%</span>
        </div>
      </div>

      {/* Transparent Hero Section (No solid background, no bottom border box) */}
      <section
        ref={heroSectionRef}
        data-hero-3d
        className={`relative z-10 text-white ${
          compact
            ? "min-h-[44svh] pt-32 pb-8"
            : "min-h-[58svh] sm:min-h-[64svh] pt-36 pb-12"
        } flex flex-col justify-end`}
      >
        <div
          ref={heroContentRef}
          className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 will-change-transform"
        >
          <div className="pointer-events-auto max-w-2xl space-y-4">
            <div
              data-hero-item
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#ebd094] story-text-shadow"
            >
              <RubElHizbIcon className="h-4 w-4 text-[#c8a96b]" />
              <span>{kicker}</span>
            </div>

            <h1
              data-hero-item
              tabIndex={-1}
              className="font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem] story-text-shadow"
            >
              {title}
            </h1>

            {motto && (
              <p
                data-hero-item
                className="font-serif-islamic text-2xl italic text-[#ebd094] story-text-shadow"
              >
                &ldquo;{motto}&rdquo;
              </p>
            )}

            <p
              data-hero-item
              className="max-w-xl text-sm leading-relaxed text-white/92 sm:text-base story-text-shadow"
            >
              {subtitle}
            </p>

            {actions && actions.length > 0 && (
              <div data-hero-item className="flex flex-wrap gap-3 pt-2">
                {actions.map((act) =>
                  act.href.startsWith("#") ? (
                    <a
                      key={act.label}
                      href={act.href}
                      className={`tap-target inline-flex min-h-[44px] items-center rounded-[11px] px-5 py-2.5 text-sm font-bold transition-colors ${
                        act.primary
                          ? "border border-[#6ee7b7]/50 bg-[#10b981]/85 text-[#04241b] hover:bg-[#34d399]"
                          : "border border-white/25 bg-white/[0.08] text-white hover:bg-white/16"
                      }`}
                    >
                      {act.label}
                    </a>
                  ) : (
                    <Link
                      key={act.label}
                      href={act.href}
                      className={`tap-target inline-flex min-h-[44px] items-center rounded-[11px] px-5 py-2.5 text-sm font-bold transition-colors ${
                        act.primary
                          ? "border border-[#6ee7b7]/50 bg-[#10b981]/85 text-[#04241b] hover:bg-[#34d399]"
                          : "border border-white/25 bg-white/[0.08] text-white hover:bg-white/16"
                      }`}
                    >
                      {act.label}
                    </Link>
                  )
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
