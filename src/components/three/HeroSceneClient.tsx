"use client";

import dynamic from "next/dynamic";
import React from "react";

const MasjidArchitecturalScene = dynamic(
  () =>
    import("./MasjidArchitecturalScene").then(
      (mod) => mod.MasjidArchitecturalScene
    ),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Memuat adegan arsitektur 3D Masjid Al-Ishlah"
        className="flex h-[410px] sm:h-[490px] lg:h-[540px] w-full flex-col items-center justify-center rounded-[20px] border border-white/15 bg-[#053b2c] p-6 text-center text-white"
      >
        <div className="h-10 w-10 rotate-45 border-2 border-[#c8a96b] bg-[#065f46]/50" />
        <p className="mt-4 font-heading text-sm font-semibold text-[#ebd094]">
          Menyiapkan Rekonstruksi Arsitektur 3D Masjid Al-Ishlah...
        </p>
        <p className="mt-1 text-xs text-white/70">
          Komplek Soreang Indah Blok J1, Kabupaten Bandung
        </p>
      </div>
    ),
  }
);

export function HeroSceneClient() {
  return <MasjidArchitecturalScene />;
}
