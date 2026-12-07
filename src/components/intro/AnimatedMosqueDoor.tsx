"use client";

import React from "react";

interface AnimatedMosqueDoorProps {
  stageRef: React.RefObject<HTMLDivElement | null>;
  portalFrameRef: React.RefObject<HTMLDivElement | null>;
  seamGlowRef: React.RefObject<HTMLDivElement | null>;
  interiorGlowRef: React.RefObject<HTMLDivElement | null>;
  leftDoorRef: React.RefObject<HTMLDivElement | null>;
  rightDoorRef: React.RefObject<HTMLDivElement | null>;
  floorSpillRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Etched architectural glass emblem inspired directly by the frosted Masjid Al-Ishlah
 * crest visible on the real glass entrance doors (`media_1796432285558_895f9dc6.jpg`).
 */
function EtchedMasjidGlassCrest() {
  return (
    <div className="mx-auto flex w-[76%] max-w-[116px] flex-col items-center rounded-[6px] border border-[#c8a96b]/35 bg-[#065f46]/22 px-2.5 py-2.5 shadow-[inset_0_0_18px_rgba(200,169,107,0.14)]">
      <svg
        aria-hidden="true"
        viewBox="0 0 96 68"
        fill="none"
        className="h-10 w-full text-[#f8faf5]/85 sm:h-12"
      >
        {/* Slender Central Minaret */}
        <line x1="48" y1="3" x2="48" y2="10" stroke="#c8a96b" strokeWidth="1.6" />
        <rect x="43" y="10" width="10" height="18" stroke="currentColor" strokeWidth="1.5" />
        {/* pitched modern roofline */}
        <path d="M14 31L48 22L82 31" stroke="currentColor" strokeWidth="1.5" />
        {/* Left & Right Granite Piers with Signature Diamond-Crowned Slits */}
        <rect x="12" y="31" width="16" height="29" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="20,35 24,39 20,43 16,39" stroke="#c8a96b" strokeWidth="1.3" />
        <line x1="20" y1="43" x2="20" y2="57" stroke="#c8a96b" strokeWidth="1.3" />

        <rect x="68" y="31" width="16" height="29" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="76,35 80,39 76,43 72,39" stroke="#c8a96b" strokeWidth="1.3" />
        <line x1="76" y1="43" x2="76" y2="57" stroke="#c8a96b" strokeWidth="1.3" />

        {/* Central Portal & Rub el Hizb 8-Pointed Star */}
        <rect x="38" y="30" width="20" height="30" stroke="currentColor" strokeWidth="1.5" />
        <rect
          x="44.5"
          y="35.5"
          width="7"
          height="7"
          stroke="#c8a96b"
          strokeWidth="1.2"
        />
        <rect
          x="44.5"
          y="35.5"
          width="7"
          height="7"
          transform="rotate(45 48 39)"
          stroke="#c8a96b"
          strokeWidth="1.2"
        />
        {/* Roster Mullions */}
        <line x1="32" y1="32" x2="32" y2="60" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        <line x1="64" y1="32" x2="64" y2="60" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        {/* Two-step granite base */}
        <line x1="6" y1="60" x2="90" y2="60" stroke="#c8a96b" strokeWidth="1.6" />
      </svg>
      <span className="mt-1 font-heading text-[8px] font-bold tracking-[0.18em] uppercase text-[#ebd094]/90 sm:text-[9px]">
        AL-ISHLAH
      </span>
    </div>
  );
}

/**
 * AnimatedMosqueDoor: Pure hardware-accelerated CSS 3D perspective reconstruction
 * of Masjid Al-Ishlah Soreang Indah's real modern glazed double doors, overhead
 * 4-bay clerestory transom, flush soffit light, flanking diamond-slit granite piers,
 * geometric GRC roster strips, and two-step dark slate threshold.
 * Runs smoothly on all mobile & desktop devices even if WebGL is unavailable.
 */
export function AnimatedMosqueDoor({
  stageRef,
  portalFrameRef,
  seamGlowRef,
  interiorGlowRef,
  leftDoorRef,
  rightDoorRef,
  floorSpillRef,
}: AnimatedMosqueDoorProps) {
  return (
    <div className="pointer-events-none relative z-10 flex h-full w-full items-center justify-center px-4">
      {/* 3D Camera Perspective Rig */}
      <div
        ref={stageRef}
        className="relative flex items-center justify-center will-change-transform"
        style={{
          perspective: "1500px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Main Architectural Portal Assembly */}
        <div
          ref={portalFrameRef}
          className="relative flex flex-col items-center opacity-0 will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Top Architectural Canopy Soffit + Flush Square LED Ceiling Light (from real photo) */}
          <div className="relative h-6 w-[328px] rounded-t-[4px] border-x border-t border-white/15 bg-gradient-to-b from-[#d8deda] via-[#8f9994] to-[#2a3330] shadow-[0_10px_28px_rgba(0,0,0,0.65)] sm:h-7 sm:w-[480px] md:w-[544px]">
            {/* Flush square ceiling light fixture */}
            <div className="mx-auto mt-1.5 h-2 w-12 rounded-[2px] bg-[#f8faf5] shadow-[0_4px_22px_rgba(248,250,245,0.85)] sm:w-16" />
          </div>

          {/* Middle Portal Body: Flanking Granite/Roster Piers + Central Glazed Door Frame */}
          <div
            className="relative flex items-stretch shadow-[0_28px_70px_rgba(0,0,0,0.75)]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* LEFT FLANKING PIER: Veined Grey Granite + Signature Diamond-Crowned Slit + Roster Filigree */}
            <div
              data-portal-ornament
              className="flex w-6 flex-col items-center justify-between border-y border-l border-white/12 bg-gradient-to-b from-[#464e4b] via-[#343b38] to-[#232927] py-4 opacity-0 sm:w-14 sm:py-5 md:w-16"
            >
              {/* Diamond-Crowned Vertical Dark Slit Motif */}
              <div className="flex flex-col items-center">
                <div className="h-3 w-3 rotate-45 border border-[#c8a96b]/65 bg-[#0d1311] shadow-[0_0_12px_rgba(200,169,107,0.3)] sm:h-4 sm:w-4" />
                <div className="h-32 w-1.5 bg-[#0d1311] border-x border-white/10 sm:h-40 sm:w-2" />
              </div>
              {/* Backlit GRC Geometric Star Accent */}
              <div className="h-3.5 w-3.5 rotate-45 border border-[#c8a96b]/55 bg-[#c8a96b]/15 sm:h-5 sm:w-5" />
            </div>

            {/* CENTRAL DARK ESPRESSO-CHARCOAL DOOR & TRANSOM PORTAL (matches real photo) */}
            <div
              className="relative flex w-[272px] flex-col border-[5px] border-[#151a18] bg-[#111916] sm:w-[368px] md:w-[412px]"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* 4-Bay Rectangular Glazed Clerestory Transom Above Doors */}
              <div className="grid h-11 grid-cols-4 gap-[4px] border-b-[5px] border-[#151a18] bg-[#151a18] p-[2px] sm:h-13">
                {[0, 1, 2, 3].map((bay) => (
                  <div
                    key={bay}
                    className="relative overflow-hidden border border-[#c8a96b]/20 bg-gradient-to-b from-[#0a2920] to-[#061813]"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(248,250,245,0.12)_0%,transparent_55%)]" />
                  </div>
                ))}
              </div>

              {/* DOORWAY APERTURE: Fixed Sidelights + Twin 3D Hinged Center Doors */}
              <div
                className="relative flex h-[310px] w-full items-stretch sm:h-[372px] md:h-[404px]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* INNER SANCTUARY BEYOND THE DOORS (Revealed brightly as doors swing open!) */}
                <div
                  ref={interiorGlowRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden opacity-25"
                  style={{
                    background:
                      "radial-gradient(ellipse 85% 75% at 50% 46%, #f8faf5 0%, #ebd094 28%, #059669 66%, #065f46 100%)",
                  }}
                >
                  {/* Subtle perspective sanctuary arch & prayer hall carpet lines */}
                  <div
                    className="absolute inset-x-6 top-5 bottom-0 rounded-t-[4px] border border-[#f8faf5]/45"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(248,250,245,0.65) 0%, rgba(200,169,107,0.35) 55%, rgba(6,95,70,0.55) 100%)",
                    }}
                  />
                  <div className="roster-pattern-subtle absolute inset-0 opacity-45" />
                </div>

                {/* Left Fixed Glazed Sidelight Panel */}
                <div className="relative z-10 hidden w-12 shrink-0 flex-col justify-between border-r-[5px] border-[#161b19] bg-[#0a221b]/88 p-2 sm:flex">
                  <div className="h-full w-full border border-[#c8a96b]/22 bg-[linear-gradient(135deg,rgba(248,250,245,0.1)_0%,transparent_60%)]" />
                </div>

                {/* TWIN HINGED DOUBLE DOORS CONTAINER */}
                <div
                  className="relative z-20 grid flex-1 grid-cols-2"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* LEFT HINGED DOOR LEAF (Hinged at left edge, swings inward/open in 3D perspective) */}
                  <div
                    ref={leftDoorRef}
                    className="relative flex h-full flex-col justify-between border-[5px] border-[#181d1a] bg-[#09211a]/92 p-2.5 shadow-[inset_0_0_24px_rgba(0,0,0,0.55)] will-change-transform sm:p-3"
                    style={{
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    {/* Gold Hairline Inner Architectural Frame */}
                    <div className="relative flex h-full w-full flex-col items-center justify-between border border-[#c8a96b]/38 bg-[linear-gradient(140deg,rgba(248,250,245,0.12)_0%,rgba(6,95,70,0.18)_46%,rgba(17,25,22,0.72)_100%)] py-5">
                      {/* Top Islamic Geometric Rub el Hizb Corner Rosette */}
                      <div className="h-3.5 w-3.5 rotate-45 border border-[#c8a96b]/60" />

                      {/* Authentic Frosted Masjid Al-Ishlah Glass Crest */}
                      <EtchedMasjidGlassCrest />

                      {/* Lower Geometric Glass Rail */}
                      <div className="w-3/4 border-t border-[#c8a96b]/30 pt-2 text-center">
                        <span className="block h-1.5 w-1.5 mx-auto rotate-45 bg-[#c8a96b]/60" />
                      </div>
                    </div>

                    {/* Vertical Brushed-Champagne Pull Handle on Right Meeting Stile (matches real photo) */}
                    <div className=" absolute right-2 top-1/2 flex -translate-y-1/2 flex-col items-center">
                      <div className="h-14 w-[5px] rounded-full bg-gradient-to-b from-[#f8faf5] via-[#c8a96b] to-[#8c7343] shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:h-16" />
                    </div>

                    {/* Physical 3D Door Stile Thickness Edge */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-[-6px] h-full w-[6px] bg-[#262d2a]"
                      style={{
                        transformOrigin: "left center",
                        transform: "rotateY(90deg)",
                      }}
                    />
                  </div>

                  {/* RIGHT HINGED DOOR LEAF (Hinged at right edge, swings inward/open in 3D perspective) */}
                  <div
                    ref={rightDoorRef}
                    className="relative flex h-full flex-col justify-between border-[5px] border-[#181d1a] bg-[#09211a]/92 p-2.5 shadow-[inset_0_0_24px_rgba(0,0,0,0.55)] will-change-transform sm:p-3"
                    style={{
                      transformOrigin: "right center",
                      transformStyle: "preserve-3d",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    {/* Gold Hairline Inner Architectural Frame */}
                    <div className="relative flex h-full w-full flex-col items-center justify-between border border-[#c8a96b]/38 bg-[linear-gradient(220deg,rgba(248,250,245,0.12)_0%,rgba(6,95,70,0.18)_46%,rgba(17,25,22,0.72)_100%)] py-5">
                      <div className="h-3.5 w-3.5 rotate-45 border border-[#c8a96b]/60" />

                      {/* Authentic Frosted Masjid Al-Ishlah Glass Crest */}
                      <EtchedMasjidGlassCrest />

                      <div className="w-3/4 border-t border-[#c8a96b]/30 pt-2 text-center">
                        <span className="block h-1.5 w-1.5 mx-auto rotate-45 bg-[#c8a96b]/60" />
                      </div>
                    </div>

                    {/* Vertical Brushed-Champagne Pull Handle on Left Meeting Stile (matches real photo) */}
                    <div className="absolute left-2 top-1/2 flex -translate-y-1/2 flex-col items-center">
                      <div className="h-14 w-[5px] rounded-full bg-gradient-to-b from-[#f8faf5] via-[#c8a96b] to-[#8c7343] shadow-[0_2px_10px_rgba(0,0,0,0.65)] sm:h-16" />
                    </div>

                    {/* Physical 3D Door Stile Thickness Edge */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-[-6px] h-full w-[6px] bg-[#262d2a]"
                      style={{
                        transformOrigin: "right center",
                        transform: "rotateY(-90deg)",
                      }}
                    />
                  </div>

                  {/* CENTRAL GOLDEN SEAM LIGHT (Ignites in Scene 1 before doors unlatch in Scene 3) */}
                  <div
                    ref={seamGlowRef}
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-30 w-[3px] -translate-x-1/2 opacity-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(200,169,107,0.2) 0%, #f8faf5 35%, #ebd094 65%, rgba(200,169,107,0.25) 100%)",
                      boxShadow:
                        "0 0 18px 4px rgba(200, 169, 107, 0.85), 0 0 38px 10px rgba(248, 250, 245, 0.45)",
                    }}
                  />
                </div>

                {/* Right Fixed Glazed Sidelight Panel */}
                <div className="relative z-10 hidden w-12 shrink-0 flex-col justify-between border-l-[5px] border-[#161b19] bg-[#0a221b]/88 p-2 sm:flex">
                  <div className="h-full w-full border border-[#c8a96b]/22 bg-[linear-gradient(225deg,rgba(248,250,245,0.1)_0%,transparent_60%)]" />
                </div>
              </div>
            </div>

            {/* RIGHT FLANKING PIER: Polished Dark-Grey Granite + Diamond-Crowned Slit (matches real photo) */}
            <div
              data-portal-ornament
              className="flex w-6 flex-col items-center justify-between border-y border-r border-white/12 bg-gradient-to-b from-[#2f3634] via-[#1f2523] to-[#141917] py-4 opacity-0 sm:w-14 sm:py-5 md:w-16"
            >
              <div className="flex flex-col items-center">
                <div className="h-3 w-3 rotate-45 border border-[#c8a96b]/65 bg-[#0b100e] shadow-[0_0_12px_rgba(200,169,107,0.3)] sm:h-4 sm:w-4" />
                <div className="h-32 w-1.5 bg-[#0b100e] border-x border-white/10 sm:h-40 sm:w-2" />
              </div>
              <div className="h-3.5 w-3.5 rotate-45 border border-[#c8a96b]/55 bg-[#c8a96b]/15 sm:h-5 sm:w-5" />
            </div>
          </div>

          {/* TWO-STEP DARK SLATE GRANITE THRESHOLD (from real photo `media_1796432285558_895f9dc6.jpg`) */}
          <div className="relative flex flex-col items-center">
            {/* Upper Threshold Step */}
            <div className="relative h-3.5 w-[328px] overflow-hidden border-x border-t border-white/18 bg-gradient-to-b from-[#3d4643] to-[#1d2421] sm:w-[500px] md:w-[568px]">
              <div
                ref={floorSpillRef}
                aria-hidden="true"
                className="mx-auto h-full w-3/4 opacity-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 0%, rgba(248,250,245,0.75) 0%, rgba(200,169,107,0.45) 55%, transparent 100%)",
                }}
              />
            </div>
            {/* Lower Threshold Step */}
            <div className="h-3.5 w-[346px] rounded-b-[4px] border border-white/12 bg-gradient-to-b from-[#2c3431] to-[#121816] shadow-[0_18px_40px_rgba(0,0,0,0.85)] sm:w-[528px] md:w-[600px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
