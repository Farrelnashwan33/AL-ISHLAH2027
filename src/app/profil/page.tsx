import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import { AnimatedCard } from "@/components/global/AnimatedCard";
import { GlobalCTA } from "@/components/global/GlobalCTA";
import { ImageReveal } from "@/components/global/ImageReveal";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { SectionHeader } from "@/components/global/SectionHeader";
import { Hero3D } from "@/components/three/Hero3D";
import { getOrganizationMembers, getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profil & Struktur Organisasi DKM",
  description:
    "Profil resmi Masjid Al-Ishlah Soreang Indah: sejarah, identitas arsitektural, visi dan misi, nilai-nilai organisasi, serta struktur kepengurusan DKM.",
};

export default async function ProfilPage() {
  const [{ profile, contact }, members] = await Promise.all([
    getSiteSettings(),
    getOrganizationMembers(),
  ]);

  return (
    <div>
      <Hero3D
        variant="profil"
        kicker="Profil Institusi & Identitas Arsitektur"
        title={profile.orgName}
        subtitle={profile.identitySummary}
        actions={[
          { label: "Jelajahi Struktur DKM", href: "#struktur-dkm", primary: true },
          { label: "Lihat Program Unggulan", href: "/program" },
        ]}
      />

      <div className="relative z-10 mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
        {/* Identitas Arsitektur & Sejarah Masjid */}
        <section className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ImageReveal
              src="/images/masjid-eksterior.jpg"
              alt="Bangunan asli Masjid Al-Ishlah Soreang Indah dengan fasad batu granit abu-abu dan dinding roster geometris"
              caption={`Lokasi: ${contact.address}`}
              aspectClass="h-80 sm:h-96"
              direction="left"
            />
          </div>

          <ScrollReveal variant="slide-right" className="lg:col-span-7 space-y-6">
            <SectionHeader
              kicker="Sejarah & Karakter"
              title="Sejarah & Identitas Arsitektural Masjid"
            />

            {profile.historyText && profile.historyText.trim().length > 0 ? (
              <div className="rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4 whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)]">
                {profile.historyText}
              </div>
            ) : (
              <div className="rounded-[16px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-6">
                <p className="font-heading text-base font-bold text-[var(--text-primary)]">
                  Arsip Sejarah Resmi Menunggu Pengisian DKM
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Demi menjaga keakuratan fakta sejarah berdirinya Masjid Al-Ishlah Soreang Indah, narasi sejarah dan kronologi pembangunan tidak dikarang otomatis dan disiapkan khusus untuk diisi langsung oleh pengurus melalui Dashboard Admin CMS.
                </p>
                <Link
                  href="/admin"
                  className="mt-4 inline-flex text-xs font-semibold text-[var(--brand-interactive)] underline underline-offset-4"
                >
                  Kelola Narasi Sejarah di Dashboard Admin
                </Link>
              </div>
            )}

            <AnimatedCard enableTilt={false} className="p-6 space-y-2">
              <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                Karakter Arsitektur Modern Al-Ishlah
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Bangunan Masjid Al-Ishlah menampilkan arsitektur Islam kontemporer yang bersih tanpa kubah konvensional: didominasi bidang granit abu-abu berurat dan putih, panel roster geometris Islami yang mengalirkan cahaya alami, aksen celah vertikal gelap bermahkota belah ketupat pada fasad sudut, menara vertikal ramping, serta deretan tanaman hijau yang asri.
              </p>
            </AnimatedCard>
          </ScrollReveal>
        </section>

        {/* Visi & Misi Resmi */}
        <ScrollReveal variant="scale-blur">
          <section className="rounded-[20px] border border-[#c8a96b]/45 bg-[var(--bg-surface)] p-8 shadow-sm sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5 border-b border-[var(--border-subtle)] pb-6 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-text)]">
                  Visi Organisasi
                </span>
                <h2 className="mt-2 font-serif-islamic text-2xl font-bold leading-snug text-[var(--text-primary)] sm:text-3xl">
                  &ldquo;{profile.vision}&rdquo;
                </h2>
              </div>

              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
                  Misi Organisasi
                </span>
                <ol className="mt-3 space-y-3.5">
                  {profile.missions.map((m, idx) => (
                    <li key={idx} className="flex items-start gap-3.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#065f46] text-xs font-bold text-white">
                        {idx + 1}
                      </span>
                      <span className="pt-0.5 text-sm font-medium text-[var(--text-primary)]">
                        {m}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Nilai-Nilai Organisasi & Peran Masjid */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <ScrollReveal variant="stagger" className="space-y-5">
            <SectionHeader kicker="Prinsip Khidmat" title="Nilai-Nilai Utama Pengelolaan" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {profile.values.map((val) => (
                <div key={val.title} data-reveal-item>
                  <AnimatedCard className="h-full p-5">
                    <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {val.description}
                    </p>
                  </AnimatedCard>
                </div>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal variant="stagger" className="space-y-5">
            <SectionHeader
              kicker="Dampak Kemasyarakatan"
              title="Peran Masjid bagi Warga Soreang Indah"
            />
            <div className="space-y-3.5">
              {profile.communityRoles.map((role) => (
                <div key={role.title} data-reveal-item>
                  <AnimatedCard enableTilt={false} className="p-5">
                    <h3 className="font-heading text-base font-bold text-[var(--brand-interactive)]">
                      {role.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {role.description}
                    </p>
                  </AnimatedCard>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </section>

        {/* Struktur Organisasi DKM & Bidang Kepengurusan */}
        <section id="struktur-dkm" className="space-y-8">
          <SectionHeader
            kicker="Tata Kelola Dewan Kemakmuran Masjid"
            title="Struktur Organisasi DKM & Bidang Kepengurusan"
            actionLabel="Perbarui Pengurus via CMS"
            actionHref="/admin"
          />

          <ScrollReveal
            variant="stagger"
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {members.map((m) => {
              const hasName = Boolean(m.person_name && m.person_name.trim());
              const initials = hasName
                ? m.person_name
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase() || "")
                    .join("")
                : "DKM";
              return (
                <div key={m.id} data-reveal-item>
                  <AnimatedCard className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center gap-3">
                        {m.photo_url ? (
                          <img
                            src={m.photo_url}
                            alt={hasName ? m.person_name : m.role_title}
                            className="h-12 w-12 rounded-full border border-[var(--border-subtle)] object-cover"
                          />
                        ) : (
                          <div
                            aria-hidden="true"
                            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#065f46] text-xs font-bold text-white"
                          >
                            {initials}
                          </div>
                        )}
                        <div>
                          <span className="block text-[11px] font-semibold text-[var(--brand-interactive)]">
                            {m.division}
                          </span>
                          <h3 className="font-heading text-base font-bold text-[var(--text-primary)]">
                            {m.role_title}
                          </h3>
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[var(--border-subtle)] pt-3">
                        {hasName ? (
                          <p className="text-sm font-semibold text-[var(--text-primary)]">
                            {m.person_name}
                          </p>
                        ) : (
                          <p className="text-xs italic text-[var(--text-muted)]">
                            Nama pejabat belum diisi (dikelola melalui CMS Admin)
                          </p>
                        )}
                      </div>
                    </div>
                  </AnimatedCard>
                </div>
              );
            })}
          </ScrollReveal>
        </section>

        <ScrollReveal variant="fade-up">
          <GlobalCTA
            kicker="Kolaborasi Kemakmuran Masjid"
            title="Kenali Program Pemberdayaan & Dukung Gerakan Kebaikan Al-Ishlah"
            description="Dari pengelolaan ZIS yang amanah, lumbung pangan Beras Perelek, hingga pembinaan Al-Qur'an bagi anak dan remaja Soreang Indah."
            primaryLabel="Jelajahi Program Unggulan"
            primaryHref="/program"
            secondaryLabel="Salurkan Infaq & ZIS"
            secondaryHref="/donasi"
          />
        </ScrollReveal>
      </div>
    </div>
  );
}
