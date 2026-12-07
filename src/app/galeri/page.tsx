import type { Metadata } from "next";
import React from "react";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { SectionHeader } from "@/components/global/SectionHeader";
import { Hero3D } from "@/components/three/Hero3D";
import { HeroSceneClient } from "@/components/three/HeroSceneClient";
import { getGalleryItems, getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Galeri 3D Arsitektur & Dokumentasi Kegiatan",
  description:
    "Galeri interaktif 3D arsitektur Masjid Al-Ishlah Soreang Indah serta dokumentasi asli pendidikan Al-Qur'an, kajian jamaah, dan kegiatan sosial.",
};

export default async function GaleriPage() {
  const [items, { contact }] = await Promise.all([
    getGalleryItems(),
    getSiteSettings(),
  ]);

  return (
    <div>
      <Hero3D
        variant="galeri"
        kicker="Arsip Visual & Arsitektur 3D"
        title="Galeri 3D & Dokumentasi Masjid Al-Ishlah"
        subtitle="Menampilkan studio eksplorasi 3D bangunan asli Masjid Al-Ishlah 360 derajat serta dokumentasi otentik kegiatan ibadah, pendidikan Al-Qur'an, dan pengabdian masyarakat."
        actions={[
          { label: "Studio Interaktif 360°", href: "#studio-3d", primary: true },
          { label: "Dokumentasi Foto & Video", href: "#dokumentasi-asli" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {/* Interactive 360-degree 3D Studio Stage */}
        <ScrollReveal variant="scale-blur" className="space-y-5">
          <div id="studio-3d">
            <SectionHeader
              kicker="Model Arsitektur Interaktif"
              title="Eksplorasi 360° Bangunan Masjid Al-Ishlah"
              subtitle="Seret untuk memutar model 3D, gunakan roda mouse/sentuh untuk memperbesar detail granit & roster, serta ganti sudut kamera dan pencahayaan Siang/Maghrib."
            />
          </div>
          <HeroSceneClient />
        </ScrollReveal>

        {/* Masonry Photo & Video Documentation */}
        <ScrollReveal variant="fade-up" className="space-y-6">
          <div id="dokumentasi-asli">
            <SectionHeader
              kicker="Rekam Jejak Nyata"
              title="Dokumentasi Kegiatan Jamaah & Organisasi"
              subtitle="Klik pada kartu dokumentasi untuk membuka tampilan penuh (lightbox) beserta keterangan kegiatan."
            />
          </div>
          <GalleryClient items={items} driveArchiveUrl={contact.driveArchiveUrl} />
        </ScrollReveal>

        <ScrollReveal variant="scale-blur">
          <GlobalCTA
            kicker="Bagian dari Gerakan Kebaikan"
            title="Dukung Program Pendidikan, Sosial & Pemeliharaan Masjid"
            description="Setiap kontribusi Anda turut memakmurkan kegiatan ibadah dan pendidikan yang terdokumentasi di Masjid Al-Ishlah."
            primaryLabel="Salurkan Infaq & ZIS"
            primaryHref="/donasi"
            secondaryLabel="Jelajahi Program Unggulan"
            secondaryHref="/program"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
