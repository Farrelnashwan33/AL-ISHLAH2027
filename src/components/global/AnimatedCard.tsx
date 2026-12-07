"use client";

import React, { useRef } from "react";

interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  enableTilt?: boolean;
  darkSurface?: boolean;
}

/**
 * Translucent glass card floating over the fullscreen 3D environment across all pages.
 */
export function AnimatedCard({
  children,
  className = "",
  enableTilt = true,
  darkSurface = false,
}: AnimatedCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTilt || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(950px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) translateY(-3px)`;
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform =
      "perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  const surfaceClasses = darkSurface
    ? "border-white/14 bg-[#061f17]/68 text-white hover:border-[#34d399]/60"
    : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--brand-interactive)]";

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`rounded-[16px] border ${surfaceClasses} transition-all duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
