"use client";

import React, { useEffect, useState } from "react";

interface EntranceLightingProps {
  emeraldVeilRef: React.RefObject<HTMLDivElement | null>;
  goldenRaysRef: React.RefObject<HTMLDivElement | null>;
  sanctuaryFlashRef: React.RefObject<HTMLDivElement | null>;
  particlesRef: React.RefObject<HTMLDivElement | null>;
  paused?: boolean;
}

interface ParticleSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

const DESKTOP_PARTICLES: ParticleSpec[] = Array.from({ length: 16 }, (_, i) => ({
  id: i,
  left: `${12 + ((i * 53) % 76)}%`,
  top: `${14 + ((i * 37) % 72)}%`,
  size: i % 3 === 0 ? 3.5 : 2.2,
  duration: 5.5 + (i % 5) * 1.1,
  delay: (i % 6) * 0.45,
  opacity: 0.25 + (i % 4) * 0.12,
}));

/**
 * EntranceLighting: Deep emerald sanctuary atmosphere, volumetric golden rays
 * streaming from behind the Mosque doors, subtle adaptive gold dust motes
 * (reduced count on mobile, paused when tab hidden), and threshold light bloom.
 */
export function EntranceLighting({
  emeraldVeilRef,
  goldenRaysRef,
  sanctuaryFlashRef,
  particlesRef,
  paused = false,
}: EntranceLightingProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const activeParticles = isMobile
    ? DESKTOP_PARTICLES.slice(0, 7)
    : DESKTOP_PARTICLES;

  return (
    <>
      {/* Base Deep Emerald Architectural Atmosphere (Scene 1 fade-in from #111916 charcoal-black) */}
      <div
        ref={emeraldVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 68% at 50% 48%, rgba(6, 95, 70, 0.62) 0%, rgba(5, 46, 35, 0.88) 54%, #08120f 100%)",
        }}
      />

      {/* Subtle Architectural Geometric Filigree Vignette */}
      <div
        aria-hidden="true"
        className="roster-pattern-subtle pointer-events-none absolute inset-0 opacity-30"
      />

      {/* Volumetric Warm Golden Rays Streaming from Behind the Portal */}
      <div
        ref={goldenRaysRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse 42% 58% at 50% 50%, rgba(248, 250, 245, 0.42) 0%, rgba(200, 169, 107, 0.34) 32%, rgba(5, 150, 105, 0.14) 62%, transparent 80%)",
        }}
      />

      {/* Subtle Floating Golden Dust Motes (GPU-only transform/opacity, reduced on mobile) */}
      <div
        ref={particlesRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden opacity-0"
      >
        {activeParticles.map((p) => (
          <span
            key={p.id}
            className="entrance-mote absolute rounded-full bg-[#ebd094]"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              animationPlayState: paused ? "paused" : "running",
              boxShadow: "0 0 8px rgba(200, 169, 107, 0.55)",
            }}
          />
        ))}
      </div>

      {/* Scene 4 Threshold Sanctuary Radiance Veil (fills screen smoothly as camera enters) */}
      <div
        ref={sanctuaryFlashRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-30 opacity-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(248, 250, 245, 0.94) 0%, rgba(235, 208, 148, 0.68) 38%, rgba(6, 95, 70, 0.42) 78%, rgba(17, 25, 22, 0.2) 100%)",
        }}
      />
    </>
  );
}
