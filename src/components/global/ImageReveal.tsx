"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ImageRevealProps {
  src: string;
  alt: string;
  caption?: string;
  aspectClass?: string;
  direction?: "up" | "left" | "center";
  className?: string;
}

/**
 * GSAP ScrollTrigger reversible clip-path reveal + continuous scroll-scrubbed
 * subtle parallax depth for authentic architectural & community photography.
 */
export function ImageReveal({
  src,
  alt,
  caption,
  aspectClass = "h-72 sm:h-80",
  direction = "up",
  className = "",
}: ImageRevealProps) {
  const wrapRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const startClip =
      direction === "left"
        ? "inset(0% 100% 0% 0% round 16px)"
        : direction === "center"
        ? "inset(16% 10% 16% 10% round 16px)"
        : "inset(20% 0% 0% 0% round 16px)";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrap,
        { clipPath: startClip, opacity: 0.45 },
        {
          clipPath: "inset(0% 0% 0% 0% round 16px)",
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrap,
            start: "top 86%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        img,
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1.02,
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [direction]);

  return (
    <figure
      ref={wrapRef}
      className={`overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-md ${className}`}
    >
      <div className={`overflow-hidden ${aspectClass}`}>
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover will-change-transform"
        />
      </div>
      {caption && (
        <figcaption className="border-t border-[var(--border-subtle)] px-5 py-3.5 text-xs text-[var(--text-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
