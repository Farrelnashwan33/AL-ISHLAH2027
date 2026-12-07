import type { Metadata } from "next";
import React from "react";
import { AnimatedCard } from "@/components/global/AnimatedCard";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ImageReveal } from "@/components/global/ImageReveal";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { SectionHeader } from "@/components/global/SectionHeader";
import { RishlahForms } from "@/components/rishlah/RishlahForms";
import { Hero3D } from "@/components/three/Hero3D";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Rishlah Corps | Komunitas Remaja Masjid Al-Ishlah",
  description:
    "Rishlah Corps (Remaja Islam Masjid Al-Ishlah Soreang Indah) - Growing Together, Serving with Purpose. Wadah kepemudaan, kreativitas, aksi sosial, dan pembinaan generasi muda.",
};

export default async function RishlahPage() {
  const { rishlah, contact } = await getSiteSettings();

  const skillTracks = [
    {
      title: "Kepemimpinan & Manajemen Acara",
      detail:
        "Merancang dan mengeksekusi Rishlah Youth Day, Pesantren Kilat, serta kepanitiaan hari besar Islam secara terorganisasi.",
    },
    {
      title: "Media Kreatif & Dakwah Visual",
      detail:
        "Pengembangan kemampuan fotografi dokumentasi, desain publikasi kajian, penulisan kreatif, dan pengelolaan kanal komunikasi pemuda.",
    },
    {
      title: "Kaderisasi Imam Muda & Public Speaking",
      detail:
        "Pembinaan bacaan Al-Qur'an, kultum remaja, diskusi Sirah Nabawiyah, serta keberanian berbicara di depan publik.",
    },
    {
      title: "Ekologi & Kepedulian Sosial",
      detail:
        "Aksi lapangan Go Green penghijauan kawasan masjid, bakti kebersihan lingkungan, serta distribusi takjil dan bantuan sosial.",
    },
  ];

  return (
    <div className="relative z-10 text-white">
      <Hero3D
        variant="rishlah"
        kicker="Youth Movement of Masjid Al-Ishlah"
        title={rishlah.name}
        motto={rishlah.motto}
        subtitle={rishlah.intro}
        actions={[
          {
            label: `Daftar Anggota (${rishlah.ageRange})`,
            href: "#kolaborasi-komunitas",
            primary: true,
          },
          { label: "Program Kepemudaan", href: "#program-rishlah" },
        ]}
      />

      <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {/* Dokumentasi Asli & Visi-Misi */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ImageReveal
              src="/images/dokumentasi-tahfidz.jpg"
              alt="Pembinaan generasi muda dan halaqah Al-Qur'an di Masjid Al-Ishlah"
              caption="Ruang tumbuh generasi muda Masjid Al-Ishlah Soreang Indah dalam ilmu, ukhuwah, dan pengabdian."
              aspectClass="h-72 sm:h-80"
              direction="left"
              className="!border-white/15 !bg-[#061f17]/65"
            />
          </div>

          <ScrollReveal variant="slide-right" className="lg:col-span-7 space-y-6">
            <div className="rounded-[20px] border border-white/14 bg-[#061f17]/68 p-7 space-y-5">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#ebd094]">
                  Visi Rishlah Corps
                </span>
                <h2 className="mt-2 font-heading text-xl font-bold leading-relaxed text-white sm:text-2xl">
                  &ldquo;{rishlah.vision}&rdquo;
                </h2>
              </div>

              <div className="border-t border-white/10 pt-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#34d399]">
                  Empat Misi Pergerakan
                </span>
                <ol className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {rishlah.missions.map((m, idx) => (
                    <li
                      key={idx}
                      className="rounded-[12px] border border-white/12 bg-[#041510]/58 p-4 text-sm text-white/92"
                    >
                      <span className="block font-heading text-xs font-bold text-[#34d399]">
                        MISI 0{idx + 1}
                      </span>
                      <span className="mt-1 block">{m}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Program Kepemudaan & Sosial */}
        <section id="program-rishlah" className="space-y-8">
          <SectionHeader
            kicker="Aksi & Inovasi Nyata"
            title="Program Unggulan Kepemudaan"
            subtitle="Kegiatan rutin yang menghidupkan peran remaja dalam dakwah kreatif, kepedulian lingkungan, dan solidaritas sosial."
            dark
          />

          <ScrollReveal variant="stagger" className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rishlah.programs.map((prog, idx) => (
              <div key={prog.id} data-reveal-item>
                <AnimatedCard darkSurface className="h-full p-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-[6px] bg-[#065f46] px-2.5 py-1 font-semibold text-[#ebd094]">
                      {prog.category}
                    </span>
                    <span className="text-white/60">0{idx + 1}</span>
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-white">
                    {prog.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {prog.description}
                  </p>
                  <p className="mt-4 border-t border-white/10 pt-3 text-xs font-medium text-[#34d399]">
                    Jadwal Pelaksanaan: {prog.schedule}
                  </p>
                </AnimatedCard>
              </div>
            ))}
          </ScrollReveal>
        </section>

        {/* Pengembangan Skill & Kreativitas */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Kapasitas Generasi Muda"
            title="Ruang Pengembangan Skill & Kreativitas"
            subtitle="Setiap anggota didorong mengasah potensi diri melalui praktik nyata di lingkungan masjid dan masyarakat."
            dark
          />
          <ScrollReveal
            variant="stagger"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {skillTracks.map((track) => (
              <div key={track.title} data-reveal-item>
                <AnimatedCard darkSurface className="h-full p-5">
                  <h3 className="font-heading text-base font-bold text-[#ebd094]">
                    {track.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-white/78">
                    {track.detail}
                  </p>
                </AnimatedCard>
              </div>
            ))}
          </ScrollReveal>
        </section>

        {/* Formulir Rekrutmen & Kolaborasi */}
        <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <ScrollReveal variant="slide-left" className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#ebd094]">
              Mari Bertumbuh Bersama
            </span>
            <h2 className="font-heading text-3xl font-bold text-white">
              Rekrutmen Anggota &amp; Kolaborasi Komunitas
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              Pendaftaran anggota terbuka bagi remaja muslim berusia{" "}
              <strong className="text-[#34d399]">{rishlah.ageRange}</strong>{" "}
              yang bersemangat belajar, berkarya, dan berkontribusi untuk umat.
            </p>
            <p className="text-sm leading-relaxed text-white/75">
              {rishlah.collaborationNote}
            </p>
            <div className="rounded-[14px] border border-white/14 bg-[#061f17]/65 p-4 text-xs text-white/88 space-y-1.5">
              <p>
                <strong>Narahubung Rishlah:</strong> {contact.phoneRishlah}
              </p>
              <p>
                <strong>Email Resmi:</strong> {contact.emailRishlah}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scale-blur" className="lg:col-span-7">
            <RishlahForms recruitmentOpen={rishlah.recruitmentOpen} />
          </ScrollReveal>
        </section>

        <ScrollReveal variant="fade-up">
          <GlobalCTA
            kicker="Jelajahi Aktivitas Lainnya"
            title="Lihat Dokumentasi Kegiatan & Agenda Dakwah Masjid Al-Ishlah"
            description="Saksikan momen nyata kegiatan jamaah di galeri dokumentasi atau ikuti jadwal kajian pekanan bersama Majelis Ta'lim."
            primaryLabel="Buka Galeri Dokumentasi"
            primaryHref="/galeri"
            secondaryLabel="Jadwal Kajian & Shalat"
            secondaryHref="/jadwal"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
