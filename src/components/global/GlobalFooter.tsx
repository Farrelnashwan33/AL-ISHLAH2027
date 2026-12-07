"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { DiamondSlitMotif, MapPinArchIcon } from "@/components/icons/IslamicIcons";
import { useEntranceIntro } from "@/components/intro/IntroController";
import { ScrollReveal } from "./ScrollReveal";
import type { SiteContactSettings, SiteProfileSettings } from "@/lib/types";

interface GlobalFooterProps {
  profile: SiteProfileSettings;
  contact: SiteContactSettings;
}

/**
 * GlobalFooter: Pure transparent architectural footer floating directly over
 * the fullscreen 3D environment on ALL public pages (no solid dark/green background block).
 */
export function GlobalFooter({ profile, contact }: GlobalFooterProps) {
  const pathname = usePathname();
  const { replayIntro } = useEntranceIntro();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const year = new Date().getFullYear();
  const waNumber = contact.phoneDkm.replace(/[^0-9]/g, "");

  return (
    <footer className="relative z-20 border-t border-white/14 bg-gradient-to-t from-[#04140f]/62 via-[#061c15]/32 to-transparent text-white">
      <ScrollReveal variant="fade-up" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Subtle Transparent Quote & Quick Action Row */}
        <div className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-white/12 pb-10 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <DiamondSlitMotif className="mt-1 h-10 w-5 shrink-0 text-[#c8a96b]" />
            <div>
              <p
                className="font-serif-islamic text-xl text-[#ebd094] story-text-shadow"
                lang="ar"
                dir="rtl"
              >
                {profile.arabicQuote}
              </p>
              <p className="mt-1 text-sm text-white/90 story-text-shadow">
                &ldquo;{profile.quoteTranslation}&rdquo; ({profile.quoteSource})
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/donasi"
              className="tap-target inline-flex min-h-[44px] items-center rounded-[11px] border border-[#6ee7b7]/50 bg-[#10b981]/85 px-5 py-2.5 text-sm font-bold text-[#04241b] transition-colors hover:bg-[#34d399]"
            >
              Salurkan Infaq &amp; ZIS
            </Link>
            <Link
              href="/kontak"
              className="tap-target inline-flex min-h-[44px] items-center rounded-[11px] border border-white/25 bg-white/[0.06] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
            >
              Kunjungi Sekretariat
            </Link>
          </div>
        </div>

        {/* Main Transparent Footer Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Identity & Soreang Address (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/logo-alishlah.jpg"
                alt="Logo Resmi Masjid Al-Ishlah Soreang Indah"
                width={54}
                height={54}
                className="h-13 w-13 rounded-full border border-[#c8a96b]/65 object-cover"
              />
              <div>
                <h2 className="font-heading text-xl font-bold text-white story-text-shadow">
                  {profile.orgName}
                </h2>
                <p className="text-xs font-medium text-[#ebd094]">
                  {profile.tagline}
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/88 story-text-shadow">
              {profile.identitySummary}
            </p>

            <div className="rounded-[14px] border border-white/14 bg-[#051812]/45 p-4 space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5 text-white/95">
                <MapPinArchIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#34d399]" />
                <span>{contact.address}</span>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 pl-7 text-xs text-white/85">
                <a
                  href={`https://wa.me/${waNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[#34d399]/70 underline-offset-4 hover:text-white"
                >
                  Kontak DKM: {contact.phoneDkm}
                </a>
                <a
                  href={`mailto:${contact.emailDkm}`}
                  className="underline decoration-[#34d399]/70 underline-offset-4 hover:text-white"
                >
                  {contact.emailDkm}
                </a>
              </div>
            </div>
          </div>

          {/* Navigasi, Program Unggulan & Kanal Resmi (7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <nav aria-label="Footer Navigasi">
              <h3 className="font-heading text-sm font-semibold text-[#ebd094]">
                Navigasi Website
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/88 story-text-shadow" role="list">
                <li>
                  <Link href="/" className="hover:text-[#34d399]">
                    Beranda 3D
                  </Link>
                </li>
                <li>
                  <Link href="/profil" className="hover:text-[#34d399]">
                    Profil &amp; Struktur DKM
                  </Link>
                </li>
                <li>
                  <Link href="/dakwah" className="hover:text-[#34d399]">
                    Dakwah &amp; Artikel
                  </Link>
                </li>
                <li>
                  <Link href="/galeri" className="hover:text-[#34d399]">
                    Galeri 3D &amp; Dokumentasi
                  </Link>
                </li>
                <li>
                  <Link href="/jadwal" className="hover:text-[#34d399]">
                    Jadwal Shalat &amp; Kajian
                  </Link>
                </li>
                <li>
                  <Link href="/kontak" className="hover:text-[#34d399]">
                    Kontak &amp; Peta Lokasi
                  </Link>
                </li>
              </ul>
            </nav>

            <nav aria-label="Footer Program Unggulan">
              <h3 className="font-heading text-sm font-semibold text-[#ebd094]">
                Program Unggulan
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/88 story-text-shadow" role="list">
                <li>
                  <Link href="/program" className="hover:text-[#34d399]">
                    Bidang ZIS (Zakat, Infaq, Shodaqoh)
                  </Link>
                </li>
                <li>
                  <Link href="/program" className="hover:text-[#34d399]">
                    Beras Perelek &amp; Sosial Keumatan
                  </Link>
                </li>
                <li>
                  <Link href="/program" className="hover:text-[#34d399]">
                    KOBER/PAUD, DTA &amp; Tahsin
                  </Link>
                </li>
                <li>
                  <Link href="/rishlah" className="hover:text-[#34d399]">
                    Rishlah Corps (Remaja Masjid)
                  </Link>
                </li>
                <li>
                  <Link href="/donasi" className="hover:text-[#34d399]">
                    Donasi &amp; Laporan Transparansi
                  </Link>
                </li>
                <li>
                  <Link href="/admin" className="text-white/70 hover:text-white">
                    Dashboard Admin CMS
                  </Link>
                </li>
              </ul>
            </nav>

            <div>
              <h3 className="font-heading text-sm font-semibold text-[#ebd094]">
                Kontak &amp; Media Sosial
              </h3>
              <div className="mt-4 space-y-3 text-sm text-white/88 story-text-shadow">
                <p>
                  <span className="block text-xs text-white/65">Admin Masjid</span>
                  <a
                    href={`tel:${contact.phoneAdmin.replace(/\s+/g, "")}`}
                    className="hover:text-white"
                  >
                    {contact.phoneAdmin}
                  </a>
                </p>
                <p>
                  <span className="block text-xs text-white/65">Admin Rishlah Corps</span>
                  <a
                    href={`tel:${contact.phoneRishlah.replace(/\s+/g, "")}`}
                    className="hover:text-white"
                  >
                    {contact.phoneRishlah}
                  </a>
                </p>
                <div>
                  <span className="block text-xs text-white/65">Instagram Organisasi</span>
                  {contact.instagramMasjid ? (
                    <a
                      href={contact.instagramMasjid}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#34d399] underline underline-offset-4 hover:text-white"
                    >
                      Instagram Resmi Al-Ishlah
                    </a>
                  ) : (
                    <span className="text-xs text-white/70">
                      Tautan Instagram dikelola via Dashboard Admin
                    </span>
                  )}
                </div>
                {contact.driveArchiveUrl && (
                  <p>
                    <a
                      href={contact.driveArchiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-[#ebd094] underline underline-offset-4 hover:text-white"
                    >
                      Arsip Cloud Dokumentasi
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/75 sm:flex-row sm:items-center">
          <p>&copy; {year} {profile.orgName}. Seluruh hak cipta dilindungi.</p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={replayIntro}
              className="tap-target rounded-[8px] border border-[#c8a96b]/40 bg-[#06231a]/55 px-3 py-1.5 font-semibold text-[#ebd094] transition-colors hover:border-[#ebd094] hover:text-white"
            >
              Putar Ulang Sambutan Pintu
            </button>
            <p>{contact.operationalHours}</p>
          </div>
        </div>
      </ScrollReveal>
    </footer>
  );
}
