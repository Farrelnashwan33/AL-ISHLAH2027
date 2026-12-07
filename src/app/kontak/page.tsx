import type { Metadata } from "next";
import React from "react";
import { ContactFormClient } from "@/components/contact/ContactFormClient";
import { AnimatedCard } from "@/components/global/AnimatedCard";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { SectionHeader } from "@/components/global/SectionHeader";
import { MapPinArchIcon } from "@/components/icons/IslamicIcons";
import { Hero3D } from "@/components/three/Hero3D";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kontak Sekretariat & Lokasi Soreang Indah",
  description:
    "Hubungi DKM Masjid Al-Ishlah Soreang Indah: alamat Komplek Soreang Indah Blok J1 Kabupaten Bandung, nomor WhatsApp resmi DKM, Admin Masjid, dan Rishlah Corps.",
};

export default async function KontakPage() {
  const { contact } = await getSiteSettings();
  const waDkm = contact.phoneDkm.replace(/[^0-9]/g, "");

  return (
    <div>
      <Hero3D
        variant="kontak"
        kicker="Silaturahmi & Layanan Sekretariat"
        title="Kontak & Lokasi Masjid Al-Ishlah"
        subtitle="Kami terbuka melayani jamaah untuk informasi kegiatan ibadah, pendidikan Al-Qur'an, layanan sosial & KPJ, maupun kolaborasi kepemudaan."
        actions={[
          { label: "Kirim Pesan Sekretariat", href: "#formulir-kontak", primary: true },
          { label: "Buka Peta Lokasi", href: "#peta-lokasi" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Official Contact Cards */}
          <ScrollReveal variant="slide-left" className="lg:col-span-5 space-y-5">
            <AnimatedCard enableTilt={false} className="p-6 space-y-3">
              <div className="flex items-center gap-2 text-[var(--brand-interactive)]">
                <MapPinArchIcon className="h-5 w-5" />
                <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                  Alamat Resmi
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {contact.address}
              </p>
              <a
                href={contact.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-xs font-semibold text-[var(--brand-interactive)] underline underline-offset-4"
              >
                Buka Petunjuk Arah di Google Maps
              </a>
            </AnimatedCard>

            <AnimatedCard enableTilt={false} className="p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Telepon &amp; WhatsApp Resmi
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                  <span className="text-[var(--text-secondary)]">DKM Masjid</span>
                  <a
                    href={`https://wa.me/${waDkm}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--brand-interactive)] hover:underline"
                  >
                    {contact.phoneDkm}
                  </a>
                </div>
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
                  <span className="text-[var(--text-secondary)]">Admin Masjid</span>
                  <a
                    href={`tel:${contact.phoneAdmin.replace(/\s+/g, "")}`}
                    className="font-semibold text-[var(--text-primary)] hover:underline"
                  >
                    {contact.phoneAdmin}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[var(--text-secondary)]">Admin Rishlah Corps</span>
                  <a
                    href={`tel:${contact.phoneRishlah.replace(/\s+/g, "")}`}
                    className="font-semibold text-[var(--text-primary)] hover:underline"
                  >
                    {contact.phoneRishlah}
                  </a>
                </div>
              </div>
            </AnimatedCard>

            <AnimatedCard enableTilt={false} className="p-6 space-y-2.5 text-sm">
              <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">
                Surat Elektronik Resmi
              </h2>
              <p>
                <span className="block text-xs text-[var(--text-muted)]">Sekretariat DKM</span>
                <a
                  href={`mailto:${contact.emailDkm}`}
                  className="font-medium text-[var(--brand-interactive)] hover:underline"
                >
                  {contact.emailDkm}
                </a>
              </p>
              <p>
                <span className="block text-xs text-[var(--text-muted)]">Rishlah Corps</span>
                <a
                  href={`mailto:${contact.emailRishlah}`}
                  className="font-medium text-[var(--brand-interactive)] hover:underline"
                >
                  {contact.emailRishlah}
                </a>
              </p>
            </AnimatedCard>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal variant="slide-right" className="lg:col-span-7">
            <div id="formulir-kontak">
              <ContactFormClient />
            </div>
          </ScrollReveal>
        </div>

        {/* Accessible Map Embed */}
        <ScrollReveal variant="scale-blur" className="space-y-5">
          <div id="peta-lokasi">
            <SectionHeader
              kicker="Navigasi Soreang Indah"
              title="Peta Lokasi Komplek Soreang Indah Blok J1"
            />
          </div>
          <div className="overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm">
            <iframe
              title="Peta Lokasi Masjid Al-Ishlah Soreang Indah Kabupaten Bandung"
              src={contact.googleMapsEmbed}
              className="h-[380px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up">
          <GlobalCTA
            kicker="Kunjungi & Makmurkan Masjid"
            title="Cek Waktu Shalat Soreang & Agenda Kajian Hari Ini"
            description="Masjid Al-Ishlah terbuka 24 jam bagi jamaah untuk menunaikan shalat berjamaah dan menimba ilmu."
            primaryLabel="Lihat Jadwal Shalat & Kajian"
            primaryHref="/jadwal"
            secondaryLabel="Salurkan Infaq & ZIS"
            secondaryHref="/donasi"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
