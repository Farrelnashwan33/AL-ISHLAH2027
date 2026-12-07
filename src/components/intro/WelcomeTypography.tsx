"use client";

import React from "react";
import { RubElHizbIcon } from "@/components/icons/IslamicIcons";

interface WelcomeTypographyProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  ready: boolean;
}

/**
 * WelcomeTypography: Displays the sacred Arabic calligraphy ("أَهْلًا وَسَهْلًا")
 * and exact institutional welcome copy ("AHLAN WA SAHLAN",
 * "Selamat Datang di Masjid Al-Ishlah", "Pusat Dakwah dan Pendidikan")
 * with high-contrast warm white (#F8FAF5) and soft gold (#C8A96B).
 */
export function WelcomeTypography({
  containerRef,
  ready,
}: WelcomeTypographyProps) {
  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-x-0 z-20 mx-auto flex max-w-2xl flex-col items-center justify-center px-5 text-center"
    >
      {/* Subtle Architectural Readability Veil Behind Text */}
      <div className="rounded-[20px] border border-[#c8a96b]/28 bg-[#0b1814]/76 px-6 py-6 shadow-[0_20px_50px_rgba(0,0,0,0.55)] sm:px-10 sm:py-8">
        {/* Arabic Calligraphy Greeting */}
        <div
          data-welcome-line
          className="flex items-center justify-center gap-3 opacity-0"
        >
          <span className="h-[1px] w-7 bg-gradient-to-r from-transparent to-[#c8a96b]/80 sm:w-10" />
          <p
            lang="ar"
            dir="rtl"
            className="font-serif-islamic text-2xl leading-relaxed text-[#ebd094] sm:text-3xl"
          >
            أَهْلًا وَسَهْلًا
          </p>
          <span className="h-[1px] w-7 bg-gradient-to-l from-transparent to-[#c8a96b]/80 sm:w-10" />
        </div>

        {/* Exact Required Headline: AHLAN WA SAHLAN */}
        <h2
          data-welcome-line
          className="mt-2 font-heading text-2xl font-extrabold tracking-[0.18em] text-[#f8faf5] opacity-0 sm:text-4xl md:text-[2.6rem]"
        >
          AHLAN WA SAHLAN
        </h2>

        {/* Exact Subtitle 1: Selamat Datang di Masjid Al-Ishlah */}
        <p
          data-welcome-line
          className="mt-3 font-heading text-base font-semibold text-[#f8faf5]/95 opacity-0 sm:text-xl"
        >
          Selamat Datang di Masjid Al-Ishlah
        </p>

        {/* Exact Subtitle 2: Pusat Dakwah dan Pendidikan */}
        <div
          data-welcome-line
          className="mt-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-[#c8a96b] opacity-0 sm:text-sm"
        >
          <RubElHizbIcon className="h-3.5 w-3.5 text-[#10b981]" />
          <span>Pusat Dakwah dan Pendidikan</span>
          <RubElHizbIcon className="h-3.5 w-3.5 text-[#10b981]" />
        </div>

        {/* Subtle Smart-Readiness Status Indicator (Never fake-stalls) */}
        <div data-welcome-line className="mt-4 opacity-0">
          <span className="inline-block text-[11px] font-medium tracking-wide text-[#f8faf5]/70">
            {ready
              ? "Membuka Pintu Ruang Arsitektur Masjid Al-Ishlah..."
              : "Menyiapkan Lingkungan Masjid Al-Ishlah..."}
          </span>
        </div>
      </div>
    </div>
  );
}
