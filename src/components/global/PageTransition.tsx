"use client";

import { usePathname } from "next/navigation";
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * PageTransition orchestrates smooth emerald veil + fade/blur entrance on every route navigation,
 * refreshes GSAP ScrollTrigger geometry, and routes focus to the new page heading for accessibility.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const firstMountRef = useRef(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Refresh ScrollTrigger cleanly after route transition settles
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    if (firstMountRef.current) {
      firstMountRef.current = false;
      return () => clearTimeout(refreshTimer);
    }

    // Accessible focus routing after SPA route change (modern-web-guidance: same-document-transitions)
    const heading = document.querySelector<HTMLElement>("main h1[tabindex='-1']");
    if (heading) {
      heading.focus({ preventScroll: true });
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => clearTimeout(refreshTimer);
    }

    const ctx = gsap.context(() => {
      if (veilRef.current) {
        gsap.fromTo(
          veilRef.current,
          { opacity: 0.92, scaleY: 1, transformOrigin: "top center" },
          {
            opacity: 0,
            scaleY: 0,
            duration: 0.48,
            ease: "power3.inOut",
          }
        );
      }

      if (wrapperRef.current) {
        gsap.fromTo(
          wrapperRef.current,
          { opacity: 0.35, filter: "blur(6px)" },
          {
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.45,
            ease: "power2.out",
            clearProps: "filter,opacity",
          }
        );
      }
    });

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <>
      {/* Animated Emerald Veil Overlay (keeps fixed navbar on top at z-50, never flashes white) */}
      <div
        ref={veilRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 bg-[#064e3b] opacity-0"
      />
      <div ref={wrapperRef} className="relative z-10 min-h-[100svh] bg-transparent">
        {children}
      </div>
    </>
  );
}
