"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  FullscreenMasjidCanvas,
  STORY_CAMERA_KEYFRAMES,
} from "./FullscreenMasjidCanvas";

/**
 * Standalone interactive 3D Masjid Al-Ishlah explorer used on the /galeri page.
 * Shares the exact same high-detail PBR architectural reconstruction, OrbitControls,
 * wheel/pinch zoom, camera angle presets, Pause/Resume, and Reset Camera.
 */
export function MasjidArchitecturalScene() {
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [offscreenPaused, setOffscreenPaused] = useState(false);
  const [forceNight, setForceNight] = useState<boolean | null>(false);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }

    const el = stageRef.current;
    if (!el) return;

    const onContentVis = (e: Event) => {
      const skipped = (e as Event & { skipped?: boolean }).skipped;
      if (typeof skipped === "boolean") {
        setOffscreenPaused(skipped);
      }
    };
    el.addEventListener("contentvisibilityautostatechange", onContentVis);

    let obs: IntersectionObserver | null = null;
    if (!("contentVisibility" in document.documentElement.style)) {
      obs = new IntersectionObserver(
        (entries) => {
          setOffscreenPaused(!entries[0]?.isIntersecting);
        },
        { rootMargin: "200px" }
      );
      obs.observe(el);
    }

    return () => {
      el.removeEventListener("contentvisibilityautostatechange", onContentVis);
      obs?.disconnect();
    };
  }, []);

  const selectPreset = (idx: number) => {
    setActiveIndex(idx);
    scrollProgressRef.current = idx / (STORY_CAMERA_KEYFRAMES.length - 1);
    setResetSignal((n) => n + 1);
  };

  return (
    <div
      ref={stageRef}
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto none auto 560px" }}
      className="relative h-[500px] sm:h-[620px] w-full overflow-hidden rounded-[20px] bg-[#071f18] shadow-2xl"
    >
      <FullscreenMasjidCanvas
        scrollProgressRef={scrollProgressRef}
        paused={paused || offscreenPaused}
        freeZoom={true}
        forceNight={forceNight}
        resetSignal={resetSignal}
        className="absolute inset-0 h-full w-full"
      />

      {/* Top Interactive Controls */}
      <div className="pointer-events-none absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
        <div className="rounded-[10px] bg-[#071a14]/75 px-3.5 py-1.5 text-xs font-medium text-white/90">
          Seret untuk memutar 360° • Gulir roda mouse / cubit untuk zoom
        </div>

        <div className="pointer-events-auto flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="tap-target rounded-[10px] border border-white/20 bg-[#071a14]/80 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0d2e24]"
          >
            {paused ? "Putar Gerak 3D" : "Jeda Gerak 3D"}
          </button>
          <button
            type="button"
            onClick={() => setResetSignal((n) => n + 1)}
            className="tap-target rounded-[10px] border border-white/20 bg-[#071a14]/80 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0d2e24]"
          >
            Reset Kamera
          </button>
          <button
            type="button"
            onClick={() => setForceNight((n) => !n)}
            aria-pressed={Boolean(forceNight)}
            className="tap-target rounded-[10px] border border-[#c8a96b]/50 bg-[#071a14]/80 px-3 py-1.5 text-xs font-semibold text-[#ebd094] hover:bg-[#0d2e24]"
          >
            {forceNight ? "Pencahayaan: Maghrib" : "Pencahayaan: Siang"}
          </button>
        </div>
      </div>

      {/* Bottom Architectural Angle Presets */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
        <div
          role="group"
          aria-label="Sudut pandang arsitektur Masjid Al-Ishlah"
          className="pointer-events-auto flex flex-wrap justify-center gap-1.5 rounded-[12px] border border-white/15 bg-[#071a14]/80 p-1.5"
        >
          {[
            [0, "Fasad Utama"],
            [1, "Detail Roster & Granit"],
            [2, "Menara"],
            [4, "Portal Masuk"],
            [5, "Sisi Belakang"],
          ].map(([idx, label]) => (
            <button
              key={String(idx)}
              type="button"
              onClick={() => selectPreset(Number(idx))}
              aria-pressed={activeIndex === Number(idx)}
              className={`tap-target rounded-[8px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeIndex === Number(idx)
                  ? "bg-[#10b981] text-[#05291e]"
                  : "text-white/85 hover:bg-white/10"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
