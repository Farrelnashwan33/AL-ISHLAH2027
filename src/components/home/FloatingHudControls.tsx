"use client";

import React, { useEffect, useState } from "react";
import { useEntranceIntro } from "@/components/intro/IntroController";
import { STORY_CAMERA_KEYFRAMES } from "@/components/three/FullscreenMasjidCanvas";

interface FloatingHudControlsProps {
  activeScene: number;
  paused: boolean;
  freeZoom: boolean;
  forceNight: boolean | null;
  onTogglePause: () => void;
  onResetCamera: () => void;
  onToggleZoom: () => void;
  onCycleLighting: () => void;
  onJumpScene: (sceneId: string) => void;
}

export function FloatingHudControls({
  activeScene,
  paused,
  freeZoom,
  forceNight,
  onTogglePause,
  onResetCamera,
  onToggleZoom,
  onCycleLighting,
  onJumpScene,
}: FloatingHudControlsProps) {
  const [footerVisible, setFooterVisible] = useState(false);
  const { replayIntro } = useEntranceIntro();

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

  const lightLabel =
    forceNight === null
      ? "Cahaya: Otomatis"
      : forceNight
      ? "Cahaya: Maghrib"
      : "Cahaya: Siang";

  return (
    <>
      {/* Bottom Floating 3D Controls (auto-fades when footer enters view so it never overlaps footer) */}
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
            onClick={onTogglePause}
            className="tap-target rounded-[9px] px-2.5 py-1.5 font-semibold text-white/95 transition-colors hover:bg-white/12"
          >
            {paused ? "Putar Gerak 3D" : "Jeda Gerak 3D"}
          </button>

          <button
            type="button"
            onClick={onResetCamera}
            className="tap-target rounded-[9px] border border-white/15 px-2.5 py-1.5 font-semibold text-white/90 transition-colors hover:bg-white/12"
          >
            Reset Kamera
          </button>

          <button
            type="button"
            onClick={onToggleZoom}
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
            onClick={onCycleLighting}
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
          Seret layar untuk memutar 360° • Adegan 0{activeScene + 1}/07
        </div>
      </div>

      {/* Right-Edge Vertical 7-Scene Chapter Progress Rail */}
      <nav
        aria-label="Navigasi adegan 3D"
        className={`pointer-events-none fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-2 transition-opacity duration-300 lg:flex ${
          footerVisible ? "opacity-0" : "opacity-100"
        }`}
      >
        {STORY_CAMERA_KEYFRAMES.map((kf, idx) => {
          const isCurrent = activeScene === idx;
          return (
            <button
              key={kf.id}
              type="button"
              onClick={() => onJumpScene(kf.id)}
              aria-current={isCurrent ? "step" : undefined}
              className={`group flex items-center justify-end gap-2.5 py-1 text-right ${
                footerVisible ? "pointer-events-none" : "pointer-events-auto"
              }`}
            >
              <span
                className={`rounded-[6px] px-2 py-0.5 text-[11px] font-semibold transition-all ${
                  isCurrent
                    ? "bg-[#06231a]/65 text-[#ebd094] opacity-100"
                    : "bg-[#06231a]/50 text-white/80 opacity-0 group-hover:opacity-100"
                }`}
              >
                {kf.label}
              </span>
              <span
                aria-hidden="true"
                className={`block rounded-full transition-all ${
                  isCurrent
                    ? "h-3 w-3 bg-[#10b981] ring-4 ring-[#10b981]/30"
                    : "h-2 w-2 bg-white/45 group-hover:bg-white"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
