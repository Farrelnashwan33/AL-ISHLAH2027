import Link from "next/link";
import React from "react";
import { DiamondSlitMotif } from "@/components/icons/IslamicIcons";

export default function NotFoundPage() {
  return (
    <div className="relative z-10 mx-auto flex min-h-[72svh] max-w-2xl flex-col items-center justify-center px-4 pb-20 pt-28 text-center text-white">
      <DiamondSlitMotif className="h-12 w-6 text-[#34d399]" />
      <h1 className="story-text-shadow mt-4 font-heading text-3xl font-extrabold text-white">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-white/85">
        Tautan yang Anda tuju tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda Masjid Al-Ishlah Soreang Indah.
      </p>
      <Link
        href="/"
        className="tap-target mt-6 inline-flex min-h-[44px] items-center rounded-[10px] bg-[#10b981] px-5 py-2.5 text-sm font-bold text-[#04241b] hover:bg-[#34d399]"
      >
        Kembali ke Beranda Utama
      </Link>
    </div>
  );
}
