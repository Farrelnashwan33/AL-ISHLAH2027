"use client";

import React, { useEffect, useState } from "react";

/**
 * Subtle hairline scroll progress bar integrated inside the bottom edge
 * of the floating glass navbar.
 */
export function ScrollProgress() {
  const [fallbackScale, setFallbackScale] = useState(0);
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
    const onScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setFallbackScale(0);
        return;
      }
      setFallbackScale(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-transparent"
    >
      <div
        className={
          useCssNative
            ? "scroll-progress-bar h-full w-full bg-gradient-to-r from-[#10b981]/80 via-[#34d399] to-[#c8a96b]/85"
            : "h-full w-full origin-left bg-gradient-to-r from-[#10b981]/80 via-[#34d399] to-[#c8a96b]/85"
        }
        style={
          useCssNative
            ? undefined
            : { transform: `scaleX(${fallbackScale})` }
        }
      />
    </div>
  );
}
