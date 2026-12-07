"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export type RevealVariant =
  | "fade-up"
  | "fade-down"
  | "slide-left"
  | "slide-right"
  | "stagger"
  | "scale-blur"
  | "clip-up";

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  className?: string;
  staggerSelector?: string;
  delay?: number;
}

/**
 * Global GSAP ScrollTrigger reveal component supporting distinct reversible scroll
 * animations across all pages (`toggleActions: "play none none reverse"`),
 * matching the cinematic scroll responsiveness of the homepage.
 */
export function ScrollReveal({
  children,
  variant = "fade-up",
  className = "",
  staggerSelector = "[data-reveal-item]",
  delay = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items =
        variant === "stagger"
          ? Array.from(el.querySelectorAll(staggerSelector))
          : [];
      const targets = items.length > 0 ? items : [el];

      const fromVars: gsap.TweenVars = { opacity: 0 };
      const toVars: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        duration: 0.78,
        delay,
        stagger: items.length > 0 ? 0.1 : 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      };

      if (variant === "fade-up" || variant === "stagger") {
        fromVars.y = 36;
      } else if (variant === "fade-down") {
        fromVars.y = -28;
      } else if (variant === "slide-left") {
        fromVars.x = -38;
      } else if (variant === "slide-right") {
        fromVars.x = 38;
      } else if (variant === "scale-blur") {
        fromVars.y = 24;
        fromVars.scale = 0.96;
        fromVars.filter = "blur(6px)";
        toVars.filter = "blur(0px)";
        toVars.onComplete = () => {
          gsap.set(targets, { clearProps: "filter,transform" });
        };
      } else if (variant === "clip-up") {
        fromVars.clipPath = "inset(18% 0% 18% 0% round 16px)";
        fromVars.y = 24;
        toVars.clipPath = "inset(0% 0% 0% 0% round 16px)";
        toVars.onComplete = () => {
          gsap.set(targets, { clearProps: "clipPath,transform" });
        };
      }

      gsap.fromTo(targets, fromVars, toVars);
    }, ref);

    return () => {
      ctx.revert();
    };
  }, [variant, staggerSelector, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
