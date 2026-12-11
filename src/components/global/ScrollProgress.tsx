"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Subtle hairline scroll progress bar integrated inside the bottom edge
 * of the floating glass navbar. Updates via native CSS scroll-timeline or rAF
 * DOM transform (zero React re-renders during scroll).
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);
  const [useCssNative, setUseCssNative] = useState(true);

  useEffect(() => {
    const supportsNative =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: scroll()) and (animation-range: 0% 100%)");
    if (supportsNative) {
      setUseCssNative(true);
      return;
    }

    setUseCssNative(false);
    let rafId = 0;

    const updateBar = () => {
      rafId = 0;
      const bar = barRef.current;
      if (!bar) return;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateBar);
      }
    };

    updateBar();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-transparent"
    >
      <div
        ref={barRef}
        className={
          useCssNative
            ? "scroll-progress-bar h-full w-full bg-gradient-to-r from-[#10b981]/80 via-[#34d399] to-[#c8a96b]/85"
            : "h-full w-full origin-left bg-gradient-to-r from-[#10b981]/80 via-[#34d399] to-[#c8a96b]/85 will-change-transform"
        }
        style={useCssNative ? undefined : { transform: "scaleX(0)" }}
      />
    </div>
  );
}
