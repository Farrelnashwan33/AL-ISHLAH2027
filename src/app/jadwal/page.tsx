import type { Metadata } from "next";
import React from "react";
import { AnimatedCard } from "@/components/global/AnimatedCard";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { SectionHeader } from "@/components/global/SectionHeader";
import { PrayerTimesWidget } from "@/components/prayer/PrayerTimesWidget";
import { Hero3D } from "@/components/three/Hero3D";
import { getAnnouncements, getKajianEvents } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Jadwal Shalat Soreang, Kajian & Pengumuman",
  description:
    "Jadwal waktu shalat akurat wilayah Soreang Kabupaten Bandung (Kemenag RI), jadwal kajian rutin Majelis Ta'lim Al-Ishlah, pengumuman terbaru, dan kalender kegiatan Islami.",
};

export default async function JadwalPage() {
  const [kajianEvents, announcements] = await Promise.all([
    getKajianEvents(true),
    getAnnouncements(true),
  ]);

  const islamicCalendarHighlights = [
    {
      period: "Bulan Ramadhan",
      title: "Gema Ramadhan Masjid Al-Ishlah",
      detail:
        "Shalat Tarawih, Tadarus Al-Qur'an, Berbagi Takjil, Pesantren Kilat, Program Imam Muda, Kajian Subuh, dan I'tikaf 10 Malam Terakhir.",
    },
    {
      period: "1 Syawal",
      title: "Penyaluran Zakat Fitrah & Shalat Idul Fitri",
      detail:
        "Layanan posko penerimaan dan distribusi Zakat Fitrah kepada mustahiq serta pelaksanaan Shalat Idul Fitri berjamaah.",
    },
    {
      period: "10 Dzulhijjah",
      title: "Shalat Idul Adha & Pengelolaan Tabungan Qurban",
      detail:
        "Pelaksanaan Shalat Idul Adha serta penyembelihan dan pendistribusian hewan qurban jamaah secara higienis dan merata.",
    },
    {
      period: "Tahun Baru Hijriah & Maulid",
      title: "Syiar Hari Besar Islam & Rishlah Youth Day",
      detail:
        "Tabligh akbar, kajian Sirah Nabawiyah, dan kegiatan pembinaan generasi muda bersama Rishlah Corps.",
    },
  ];

  return (
    <div>
      <Hero3D
        variant="jadwal"
        kicker="Pusat Waktu Ibadah & Agenda Soreang"
        title="Jadwal Shalat, Kajian & Informasi Masjid"
        subtitle="Panduan waktu shalat harian sesuai koordinat Komplek Soreang Indah, Kabupaten Bandung (Standar Kementerian Agama RI), dilengkapi jadwal kajian pekanan dan pengumuman resmi DKM."
        actions={[
          { label: "Jadwal Kajian Pekanan", href: "#jadwal-kajian-heading", primary: true },
          { label: "Baca Artikel Dakwah", href: "/dakwah" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-16 px-4 py-16 sm:px-6 lg:px-8">
        {/* Live Prayer Times Widget */}
        <ScrollReveal variant="scale-blur">
          <PrayerTimesWidget />
        </ScrollReveal>

        {/* Tabel Jadwal Kajian & Kegiatan Rutin */}
        <ScrollReveal variant="slide-left" className="space-y-6">
          <div id="jadwal-kajian-heading">
            <SectionHeader
              kicker="Majelis Ta'lim Al-Ishlah"
              title="Jadwal Kajian & Kegiatan Rutin Pekanan"
              subtitle="Seluruh jadwal dikelola oleh Bidang Dakwah & Pendidikan DKM Masjid Al-Ishlah."
            />
          </div>

          <div className="overflow-x-auto rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="visually-hidden">
                Tabel jadwal kajian rutin dan kegiatan pekanan Masjid Al-Ishlah Soreang Indah
              </caption>
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-secondary)]">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Nama Kegiatan / Majelis
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Kategori
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Hari &amp; Waktu
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Pemateri / Pembimbing
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Tempat
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {kajianEvents.map((ev) => (
                  <tr key={ev.id}>
                    <th
                      scope="row"
                      className="px-5 py-4 font-heading font-bold text-[var(--text-primary)]"
                    >
                      {ev.title}
                      {ev.description && (
                        <span className="mt-1 block font-sans text-xs font-normal text-[var(--text-muted)]">
                          {ev.description}
                        </span>
                      )}
                    </th>
                    <td className="px-5 py-4 text-xs font-semibold text-[var(--brand-interactive)]">
                      {ev.category}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-primary)]">
                      <span className="font-semibold">{ev.schedule_day}</span>
                      <span className="block text-xs text-[var(--text-muted)]">
                        {ev.schedule_time}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-[var(--text-secondary)]">
                      {ev.speaker}
                    </td>
                    <td className="px-5 py-4 text-xs text-[var(--text-secondary)]">
                      {ev.location}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>

        {/* Pengumuman Terbaru & Siklus Kalender Kegiatan Islami */}
        <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <ScrollReveal variant="stagger" className="lg:col-span-6 space-y-5">
            <SectionHeader kicker="Warta DKM" title="Pengumuman Terbaru Masjid" />
            {announcements.length === 0 ? (
              <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--text-muted)]">
                Belum ada pengumuman aktif saat ini.
              </div>
            ) : (
              <div className="space-y-4">
                {announcements.map((ann) => (
                  <div key={ann.id} data-reveal-item>
                    <AnimatedCard enableTilt={false} className="p-5">
                      <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-text)]">
                        {ann.priority} • {ann.published_at}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-[var(--text-primary)]">
                        {ann.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {ann.content}
                      </p>
                    </AnimatedCard>
                  </div>
                ))}
              </div>
            )}
          </ScrollReveal>

          <ScrollReveal variant="stagger" className="lg:col-span-6 space-y-5">
            <SectionHeader kicker="Agenda Tahunan" title="Siklus Kalender Kegiatan Islami" />
            <div className="space-y-4">
              {islamicCalendarHighlights.map((cal) => (
                <div key={cal.title} data-reveal-item>
                  <AnimatedCard enableTilt={false} className="p-5">
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
                      {cal.period}
                    </span>
                    <h3 className="mt-1 font-heading text-lg font-bold text-[var(--text-primary)]">
                      {cal.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {cal.detail}
                    </p>
                  </AnimatedCard>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        <ScrollReveal variant="fade-up">
          <GlobalCTA
            kicker="Makmurkan Masjid Bersama"
            title="Dukung Kegiatan Majelis Ta'lim & Operasional Ibadah 24 Jam"
            description="Salurkan infaq operasional masjid atau hubungi Sekretariat DKM untuk informasi pendaftaran kegiatan."
            primaryLabel="Salurkan Infaq & ZIS"
            primaryHref="/donasi"
            secondaryLabel="Hubungi Sekretariat"
            secondaryHref="/kontak"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
