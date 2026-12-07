import type { Metadata } from "next";
import React from "react";
import { DonationClient } from "@/components/donation/DonationClient";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { Hero3D } from "@/components/three/Hero3D";
import { getDonationData } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Donasi, ZIS & Laporan Transparansi",
  description:
    "Kanal donasi resmi Masjid Al-Ishlah Soreang Indah: informasi rekening Bank BJB DKM, program ZIS, Beras Perelek, pendidikan Al-Qur'an, laporan transparansi, dan konfirmasi donasi.",
};

export default async function DonasiPage() {
  const { channels, campaigns, reports } = await getDonationData(true);

  return (
    <div>
      <Hero3D
        variant="donasi"
        kicker="Amanah & Transparansi Dana Umat"
        title="Donasi & Pemberdayaan Umat"
        subtitle="Salurkan zakat, infaq, shodaqoh, dan dukungan Beras Perelek melalui rekening resmi Masjid Al-Ishlah Soreang Indah yang dikelola terbuka dan dapat dipertanggungjawabkan."
        actions={[
          { label: "Konfirmasi Transfer Donasi", href: "#konfirmasi-donasi", primary: true },
          { label: "Laporan Transparansi Kas", href: "#laporan-transparansi-heading" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        <DonationClient
          channels={channels}
          campaigns={campaigns}
          reports={reports}
        />

        <ScrollReveal variant="scale-blur">
          <GlobalCTA
            kicker="Konsultasi ZIS & Layanan Umat"
            title="Memerlukan Konsultasi Zakat Maal, Waris, atau Tabungan Qurban?"
            description="Pengurus Bidang ZIS dan Sosial Keumatan Masjid Al-Ishlah siap membantu perhitungan serta penyaluran amanah Anda."
            primaryLabel="Hubungi Bendahara & DKM"
            primaryHref="/kontak"
            secondaryLabel="Lihat Rincian Program"
            secondaryHref="/program"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
