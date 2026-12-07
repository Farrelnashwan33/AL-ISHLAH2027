import type { Metadata } from "next";
import React from "react";
import { AnimatedCard } from "@/components/global/AnimatedCard";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { SectionHeader } from "@/components/global/SectionHeader";
import { ProgramExplorer } from "@/components/program/ProgramExplorer";
import { Hero3D } from "@/components/three/Hero3D";
import { getPrograms } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Program Unggulan ZIS, Sosial & Pendidikan",
  description:
    "Program unggulan Masjid Al-Ishlah Soreang Indah: Bidang ZIS (Zakat, Infaq, Shodaqoh), Sosial Keumatan (Beras Perelek, Sembako Sakit, Beras Bersubsidi), dan Pendidikan (KOBER/PAUD, DTA, Maghrib Mengaji, Tahsin).",
};

export default async function ProgramPage() {
  const programs = await getPrograms();

  return (
    <div>
      <Hero3D
        variant="program"
        kicker="Pilar Khidmat Pendidikan, Sosial & ZIS"
        title="Program Unggulan Masjid Al-Ishlah"
        subtitle="Seluruh program dirancang untuk menjawab kebutuhan spiritual, pendidikan generasi Qur'ani, serta jaring pengaman sosial warga Soreang Indah secara berkelanjutan."
        actions={[
          { label: "Jelajahi Katalog Program", href: "#katalog-program", primary: true },
          { label: "Dukung Pendanaan Program", href: "/donasi" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {/* Ringkasan 3 Kelompok Utama */}
        <ScrollReveal variant="stagger" className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div data-reveal-item>
            <AnimatedCard className="h-full p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
                Kelompok A
              </span>
              <h2 className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)]">
                Bidang ZIS
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                <li>• Zakat Fitrah &amp; Zakat Penghasilan/Maal</li>
                <li>• Infaq Kemakmuran &amp; Operasional Ibadah</li>
                <li>• Shodaqoh &amp; Donatur Rutin</li>
                <li>• Transparansi Pengelolaan Dana Umat</li>
              </ul>
            </AnimatedCard>
          </div>

          <div data-reveal-item>
            <AnimatedCard className="h-full p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
                Kelompok B
              </span>
              <h2 className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)]">
                Program Sosial Keumatan
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                <li>• Gerakan Beras Perelek Warga</li>
                <li>• Santunan Sembako bagi Jemaah Sakit</li>
                <li>• Beras Bersubsidi &amp; Beras Gratis</li>
                <li>• Konsultasi Keluarga/Waris, Qurban &amp; KPJ</li>
              </ul>
            </AnimatedCard>
          </div>

          <div data-reveal-item>
            <AnimatedCard className="h-full p-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
                Kelompok C
              </span>
              <h2 className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)]">
                Program Pendidikan
              </h2>
              <ul className="mt-3 space-y-1.5 text-sm text-[var(--text-secondary)]">
                <li>• Pendidikan Anak Usia Dini (KOBER/PAUD)</li>
                <li>• Madrasah Diniyah Takmiliyah Awaliyah (DTA)</li>
                <li>• Maghrib Mengaji &amp; Metode Iqra</li>
                <li>• Tahsin Jamaah &amp; Halaqah Tahfidz Al-Qur&apos;an</li>
              </ul>
            </AnimatedCard>
          </div>
        </ScrollReveal>

        {/* Interactive Program Explorer */}
        <ScrollReveal variant="fade-up" className="space-y-6">
          <div id="katalog-program">
            <SectionHeader
              kicker="Katalog Interaktif"
              title="Jelajahi Rincian & Pelaksanaan Setiap Program"
              subtitle="Filter berdasarkan pilar bidang atau klik rincian untuk melihat jadwal pelaksanaan dan cakupan kegiatan."
            />
          </div>
          <ProgramExplorer programs={programs} />
        </ScrollReveal>

        <ScrollReveal variant="scale-blur">
          <GlobalCTA
            kicker="Partisipasi Jamaah"
            title="Ingin Mendaftarkan Putra-Putri atau Berpartisipasi dalam Program?"
            description="Hubungi Sekretariat Bidang terkait untuk pendaftaran KOBER/PAUD, DTA, Maghrib Mengaji, atau salurkan amanah donasi Anda."
            primaryLabel="Dukung Pendanaan Program"
            primaryHref="/donasi"
            secondaryLabel="Hubungi Pengurus DKM"
            secondaryHref="/kontak"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
