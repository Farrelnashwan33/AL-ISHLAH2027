import type { Metadata } from "next";
import React from "react";
import { DakwahMagazineClient } from "@/components/dakwah/DakwahMagazineClient";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { Hero3D } from "@/components/three/Hero3D";
import { getAnnouncements, getArticles, getKajianEvents } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pusat Dakwah, Kajian & Majalah Digital Islami",
  description:
    "Pusat informasi kegiatan keislaman Masjid Al-Ishlah Soreang Indah: jadwal kajian rutin, pengumuman masjid, kegiatan Ramadhan, pendidikan Al-Qur'an, dan artikel dakwah.",
};

export default async function DakwahPage() {
  const [articles, kajianEvents, announcements] = await Promise.all([
    getArticles(),
    getKajianEvents(true),
    getAnnouncements(true),
  ]);

  return (
    <div>
      <Hero3D
        variant="dakwah"
        kicker="Pusat Literasi & Syiar Islam"
        title="Dakwah & Kegiatan Keislaman"
        subtitle="Mimbar digital Masjid Al-Ishlah yang menghimpun artikel keilmuan, jadwal kajian rutin Majelis Ta'lim, pendidikan Al-Qur'an, rangkaian Gema Ramadhan, dan pengumuman jamaah."
        actions={[
          { label: "Lihat Jadwal Shalat & Kajian", href: "/jadwal", primary: true },
          { label: "Komunitas Pemuda Rishlah", href: "/rishlah" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        <DakwahMagazineClient
          articles={articles}
          kajianEvents={kajianEvents}
          announcements={announcements}
        />

        <ScrollReveal variant="scale-blur">
          <GlobalCTA
            kicker="Hadir & Makmurkan Majelis Ilmu"
            title="Ikuti Enam Jadwal Majelis Ta'lim Rutin di Ruang Utama Masjid"
            description="Terbuka bagi jamaah bapak-bapak, ibu-ibu, remaja, dan masyarakat umum di lingkungan Soreang Indah."
            primaryLabel="Buka Kalender & Waktu Shalat"
            primaryHref="/jadwal"
            secondaryLabel="Gabung Rishlah Corps"
            secondaryHref="/rishlah"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
