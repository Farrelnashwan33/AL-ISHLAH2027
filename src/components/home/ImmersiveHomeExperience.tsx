"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DiamondSlitMotif,
  RishlahCrestIcon,
  RubElHizbIcon,
} from "@/components/icons/IslamicIcons";
import { useEntranceIntro } from "@/components/intro/IntroController";
import { PrayerTimesWidget } from "@/components/prayer/PrayerTimesWidget";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { FloatingHudControls } from "./FloatingHudControls";
import type {
  AnnouncementItem,
  ArticleItem,
  DonationChannel,
  GalleryItem,
  KajianEvent,
  ProgramItem,
  SiteContactSettings,
  SiteProfileSettings,
  SiteRishlahSettings,
} from "@/lib/types";

const FullscreenMasjidCanvas = dynamic(
  () =>
    import("@/components/three/FullscreenMasjidCanvas").then(
      (mod) => mod.FullscreenMasjidCanvas
    ),
  {
    ssr: false,
    loading: () => (
      <div
        role="status"
        aria-label="Memuat lingkungan 3D Masjid Al-Ishlah Soreang Indah"
        className="fixed inset-0 z-0 flex flex-col items-center justify-center bg-[#09271e] text-white"
      >
        <div className="h-10 w-10 rotate-45 border-2 border-[#c8a96b]" />
        <p className="mt-4 font-heading text-sm font-semibold text-[#ebd094]">
          Memuat Lingkungan Arsitektur 3D Masjid Al-Ishlah...
        </p>
      </div>
    ),
  }
);

interface ImmersiveHomeExperienceProps {
  profile: SiteProfileSettings;
  contact: SiteContactSettings;
  rishlah: SiteRishlahSettings;
  programs: ProgramItem[];
  articles: ArticleItem[];
  kajianEvents: KajianEvent[];
  announcements: AnnouncementItem[];
  galleryItems: GalleryItem[];
  primaryBank: DonationChannel | null;
}

const PROGRAM_CATEGORY_LABELS: Record<string, string> = {
  zis: "Bidang ZIS",
  sosial: "Sosial Keumatan",
  pendidikan: "Program Pendidikan",
  layanan: "Layanan Umat",
};

export function ImmersiveHomeExperience({
  profile,
  contact,
  rishlah,
  programs,
  articles,
  kajianEvents,
  announcements,
  galleryItems,
  primaryBank,
}: ImmersiveHomeExperienceProps) {
  const storyRootRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const { introActive } = useEntranceIntro();
  const prevIntroRef = useRef(introActive);

  const [activeScene, setActiveScene] = useState(0);
  const [paused, setPaused] = useState(false);
  const [freeZoom, setFreeZoom] = useState(false);
  const [forceNight, setForceNight] = useState<boolean | null>(null);
  const [resetSignal, setResetSignal] = useState(0);
  const [copiedBank, setCopiedBank] = useState(false);

  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const [selectedGallery, setSelectedGallery] = useState<GalleryItem | null>(null);

  useEffect(() => {
    const mqReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mqReduced.matches) {
      setPaused(true);
    }

    const isMobile = window.innerWidth < 768;
    let lastSceneIdx = 0;

    gsap.registerPlugin(ScrollTrigger);
    gsap.config({ force3D: true });
    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      // Master ScrollTrigger driving 3D camera dolly, orbit, and lighting across all 7 scenes
      ScrollTrigger.create({
        trigger: storyRootRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.45,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const idx = Math.min(6, Math.round(self.progress * 6));
          if (idx !== lastSceneIdx) {
            lastSceneIdx = idx;
            setActiveScene(idx);
          }
        },
      });

      if (mqReduced.matches) return;

      // Scene 1 Opening Reveal
      gsap.from("[data-hero-stagger]", {
        opacity: 0,
        y: 24,
        ...(isMobile ? {} : { filter: "blur(6px)" }),
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "filter,transform",
      });

      // Scene 2 Architecture: Fade & slide-in (skip CSS blur filter on mobile for 60fps scroll)
      gsap.from("[data-scene2-reveal]", {
        opacity: 0,
        x: isMobile ? 20 : 34,
        ...(isMobile ? {} : { filter: "blur(8px)" }),
        duration: 0.78,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "filter,transform",
        scrollTrigger: {
          trigger: "#scene-architecture",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      // Scene 3 Vision: Monumental upward typographic stagger
      gsap.from("[data-scene3-reveal]", {
        opacity: 0,
        y: 36,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#scene-vision",
          start: "top 68%",
          toggleActions: "play none none reverse",
        },
      });

      // Scene 4 Programs: Sequential card cascade
      gsap.from("[data-scene4-card]", {
        opacity: 0,
        y: 40,
        scale: 0.96,
        duration: 0.72,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: "#scene-programs",
          start: "top 68%",
          toggleActions: "play none none reverse",
        },
      });

      // Scene 5 Community (Rishlah Corps): Clip-path photo on desktop, pure GPU fade/slide on mobile
      gsap.from("[data-scene5-clip]", {
        ...(isMobile
          ? { y: 22 }
          : { clipPath: "inset(0% 100% 0% 0% round 16px)" }),
        opacity: isMobile ? 0 : 0.4,
        duration: isMobile ? 0.68 : 1.0,
        ease: "power3.inOut",
        clearProps: "clipPath,transform",
        scrollTrigger: {
          trigger: "#scene-community",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      // Scene 6 Gallery: Clip-path reveal on desktop, GPU transform on mobile
      gsap.from("[data-scene6-photo]", {
        ...(isMobile ? {} : { clipPath: "inset(22% 0% 22% 0% round 14px)" }),
        opacity: 0,
        y: 22,
        duration: isMobile ? 0.65 : 0.85,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "clipPath,transform",
        scrollTrigger: {
          trigger: "#scene-gallery",
          start: "top 72%",
          toggleActions: "play none none reverse",
        },
      });

      // Scene 7 Donation: Calm twilight elevation reveal
      gsap.from("[data-scene7-reveal]", {
        opacity: 0,
        y: 24,
        ...(isMobile ? {} : { filter: "blur(6px)" }),
        duration: isMobile ? 0.68 : 0.9,
        stagger: 0.1,
        ease: "power3.out",
        clearProps: "filter,transform",
        scrollTrigger: {
          trigger: "#scene-donation",
          start: "top 74%",
          toggleActions: "play none none reverse",
        },
      });
    }, storyRootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  // Smooth homepage hero arrival settle-in right when the Grand Entrance doors finish opening (#6)
  useEffect(() => {
    if (prevIntroRef.current && !introActive) {
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const ctx = gsap.context(() => {
          gsap.fromTo(
            "[data-hero-stagger]",
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform",
            }
          );
        }, storyRootRef);
        prevIntroRef.current = introActive;
        return () => ctx.revert();
      }
    }
    prevIntroRef.current = introActive;
    return undefined;
  }, [introActive]);

  const jumpToScene = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleCopyAccount = async () => {
    if (!primaryBank) return;
    try {
      await navigator.clipboard.writeText(primaryBank.account_number);
      setCopiedBank(true);
      setTimeout(() => setCopiedBank(false), 2400);
    } catch {
      // Clipboard fallback
    }
  };

  const cycleLighting = () => {
    setForceNight((prev) => (prev === null ? false : prev === false ? true : null));
  };

  // Pick 3 signature pillar programs (ZIS, Sosial, Pendidikan) for Scene 4
  const pillarPrograms = [
    programs.find((p) => p.category === "zis"),
    programs.find((p) => p.category === "sosial"),
    programs.find((p) => p.category === "pendidikan"),
  ].filter((x): x is ProgramItem => Boolean(x));

  return (
    <div ref={storyRootRef} className="relative w-full text-white">
      {/* ====================================================================
          FIXED FULLSCREEN 100vw x 100vh 3D ARCHITECTURAL ENVIRONMENT
          Zero container, zero card, zero border. Interactive OrbitControls!
         ==================================================================== */}
      <FullscreenMasjidCanvas
        scrollProgressRef={scrollProgressRef}
        paused={paused}
        freeZoom={freeZoom}
        forceNight={forceNight}
        resetSignal={resetSignal}
      />

      {/* Subtle directional vignette at screen edges only (center 3D mosque stays crystal clear) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,transparent_44%,rgba(4,16,12,0.52)_100%)]"
      />

      {/* Floating 3D Controls & 7-Scene Chapter Progress Indicator */}
      <FloatingHudControls
        activeScene={activeScene}
        paused={paused}
        freeZoom={freeZoom}
        forceNight={forceNight}
        onTogglePause={() => setPaused((p) => !p)}
        onResetCamera={() => setResetSignal((n) => n + 1)}
        onToggleZoom={() => setFreeZoom((z) => !z)}
        onCycleLighting={cycleLighting}
        onJumpScene={jumpToScene}
      />

      {/* ====================================================================
          7-SCENE FULLSCREEN CINEMATIC SCROLL STORYTELLING TRACK
          Outer layer uses pointer-events-none so dragging anywhere orbits 3D!
         ==================================================================== */}
      <div className="pointer-events-none relative z-10">
        {/* ------------------------------------------------------------------
            SCENE 1: HERO (100vh Fullscreen Architectural Reveal)
           ------------------------------------------------------------------ */}
        <section
          id="scene-hero"
          className="relative flex min-h-[100svh] flex-col justify-end px-4 pb-20 pt-28 sm:px-8 lg:px-14"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            {/* Corner Editorial Headline Overlay (leaves center 3D building unobstructed) */}
            <div className="pointer-events-auto max-w-2xl space-y-4">
              <div
                data-hero-stagger
                className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[#ebd094] story-text-shadow"
              >
                <RubElHizbIcon className="h-4 w-4 text-[#c8a96b]" />
                <span>01 • {profile.orgName}</span>
              </div>

              <h1
                data-hero-stagger
                tabIndex={-1}
                className="font-heading text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.15rem] story-text-shadow"
              >
                {profile.heroHeadline}
              </h1>

              <p
                data-hero-stagger
                className="max-w-xl text-sm leading-relaxed text-white/92 sm:text-base story-text-shadow"
              >
                {profile.heroSubheadline}
              </p>

              <div data-hero-stagger className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => jumpToScene("scene-architecture")}
                  className="tap-target inline-flex min-h-[46px] items-center rounded-[10px] bg-[#10b981] px-6 py-2.5 text-sm font-bold text-[#05291e] shadow-lg transition-colors hover:bg-[#34d399]"
                >
                  Jelajahi Al-Ishlah
                </button>
                <Link
                  href="/donasi"
                  className="tap-target inline-flex min-h-[46px] items-center rounded-[10px] border border-[#c8a96b]/80 bg-[#061c15]/75 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0b3326]"
                >
                  Dukung Gerakan Kebaikan
                </Link>
              </div>
            </div>

            {/* Bottom-Right Live Soreang Prayer Strip */}
            <div data-hero-stagger className="pointer-events-auto w-full max-w-md lg:w-[410px]">
              <PrayerTimesWidget compact />
              <p className="mt-2.5 text-right text-[11px] font-medium tracking-wide text-white/75 story-text-shadow">
                Gulir ke bawah untuk memulai perjalanan 3D arsitektur &amp; dakwah ↓
              </p>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 2: EXPLORE ARCHITECTURE & PROFIL MASJID
            Camera dollies close to grey granite & white GRC geometric roster
           ------------------------------------------------------------------ */}
        <section
          id="scene-architecture"
          className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-8 lg:px-14"
        >
          <div className="mx-auto flex w-full max-w-7xl justify-end">
            <div className="pointer-events-auto max-w-lg rounded-[20px] border border-white/14 bg-[#061a14]/65 p-7 shadow-2xl sm:p-9">
              <div data-scene2-reveal className="flex items-center gap-3">
                <DiamondSlitMotif className="h-9 w-4 text-[#10b981]" />
                <div>
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#ebd094]">
                    02 • Eksplorasi Arsitektur &amp; Profil
                  </span>
                  <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">
                    Geometri Modern Berakar pada Nilai Ibadah
                  </h2>
                </div>
              </div>

              <p
                data-scene2-reveal
                className="mt-4 text-sm leading-relaxed text-white/88"
              >
                {profile.identitySummary}
              </p>

              <p
                data-scene2-reveal
                className="mt-3 text-xs leading-relaxed text-white/75"
              >
                Rekonstruksi 3D ini mempertahankan fasad asli Blok J1 Soreang Indah: batu granit abu-abu berurat, celah vertikal bermahkota belah ketupat pada pilar sudut, panel kerawang roster putih Islami, menara ramping, dan tanaman hijau yang teduh.
              </p>

              <div data-scene2-reveal className="mt-5 flex items-center gap-4 border-t border-white/12 pt-5">
                <img
                  src="/images/masjid-eksterior.jpg"
                  alt="Foto referensi asli bangunan Masjid Al-Ishlah Soreang Indah"
                  loading="lazy"
                  className="story-clip-media h-16 w-24 shrink-0 rounded-[10px] border border-white/20 object-cover"
                />
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#ebd094]">
                    Komplek Soreang Indah Blok J1
                  </p>
                  <Link
                    href="/profil"
                    className="inline-flex text-xs font-bold text-[#34d399] underline underline-offset-4 hover:text-white"
                  >
                    Buka Profil Lengkap &amp; Struktur DKM
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 3: OUR VISION (Monumental Editorial Typography Over Minaret Sky)
           ------------------------------------------------------------------ */}
        <section
          id="scene-vision"
          className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-8 lg:px-14"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div className="pointer-events-auto max-w-2xl space-y-6">
              <span
                data-scene3-reveal
                className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#ebd094] story-text-shadow"
              >
                03 • Visi &amp; Arah Perjuangan Umat
              </span>

              <blockquote
                data-scene3-reveal
                className="font-serif-islamic text-3xl font-bold leading-tight text-white sm:text-5xl story-text-shadow"
              >
                &ldquo;{profile.vision}&rdquo;
              </blockquote>

              <ol className="space-y-3 pt-2">
                {profile.missions.map((misi, idx) => (
                  <li
                    key={idx}
                    data-scene3-reveal
                    className="flex items-start gap-3.5 rounded-[12px] border border-white/14 bg-[#061a14]/62 px-5 py-3.5"
                  >
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[#10b981] text-xs font-extrabold text-[#05291e]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-medium leading-relaxed text-white/92">
                      {misi}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 4: OUR PROGRAMS (Elevated 3D Overview + Staggered Overlay Cards)
           ------------------------------------------------------------------ */}
        <section
          id="scene-programs"
          className="relative flex min-h-[100svh] flex-col justify-end px-4 py-24 sm:px-8 lg:px-14"
        >
          <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="pointer-events-auto flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#34d399] story-text-shadow">
                  04 • Tiga Pilar Program Unggulan
                </span>
                <h2 className="mt-1 font-heading text-3xl font-extrabold text-white sm:text-4xl story-text-shadow">
                  ZIS, Sosial Keumatan &amp; Pendidikan Al-Qur&apos;an
                </h2>
              </div>
              <Link
                href="/program"
                className="tap-target self-start rounded-[10px] border border-white/25 bg-[#061a14]/80 px-4 py-2 text-xs font-bold text-white hover:border-[#10b981]"
              >
                Lihat Seluruh Program ({programs.length})
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {pillarPrograms.map((prog, idx) => (
                <article
                  key={prog.id}
                  data-scene4-card
                  className="pointer-events-auto flex flex-col justify-between rounded-[16px] border border-white/14 bg-[#071c15]/68 p-6 shadow-xl transition-colors hover:border-[#10b981]/70"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold uppercase tracking-wider text-[#ebd094]">
                        {PROGRAM_CATEGORY_LABELS[prog.category] || prog.category}
                      </span>
                      <span className="text-white/50">0{idx + 1}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-white">
                      {prog.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-white/80">
                      {prog.summary}
                    </p>
                    {prog.subprograms.length > 0 && (
                      <ul className="mt-3 flex flex-wrap gap-1.5" role="list">
                        {prog.subprograms.slice(0, 3).map((sub) => (
                          <li
                            key={sub}
                            className="rounded-[6px] bg-white/10 px-2 py-0.5 text-[11px] font-medium text-white/90"
                          >
                            {sub}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(prog)}
                      className="tap-target text-xs font-bold text-[#34d399] hover:underline"
                    >
                      Buka Rincian Program
                    </button>
                    <Link
                      href="/donasi"
                      className="text-xs font-semibold text-[#ebd094] hover:underline"
                    >
                      Dukung
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 5: OUR COMMUNITY (Rishlah Corps + Authentic Documentation)
           ------------------------------------------------------------------ */}
        <section
          id="scene-community"
          className="relative flex min-h-[100svh] items-center px-4 py-24 sm:px-8 lg:px-14"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="pointer-events-auto lg:col-span-6 rounded-[20px] border border-[#10b981]/35 bg-[#081b15]/68 p-7 shadow-2xl sm:p-9 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-[8px] border border-[#10b981]/45 bg-[#065f46]/50 px-3 py-1 text-xs font-bold text-[#34d399]">
                <RishlahCrestIcon className="h-4 w-4" />
                <span>05 • KOMUNITAS REMAJA MASJID AL-ISHLAH</span>
              </div>

              <div>
                <h2 className="font-heading text-3xl font-extrabold text-white sm:text-4xl">
                  {rishlah.name}
                </h2>
                <p className="mt-1 font-serif-islamic text-xl italic text-[#ebd094]">
                  &ldquo;{rishlah.motto}&rdquo;
                </p>
              </div>

              <p className="text-sm leading-relaxed text-white/85">
                {rishlah.intro}
              </p>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {rishlah.programs.slice(0, 4).map((rp) => (
                  <div
                    key={rp.id}
                    className="rounded-[10px] border border-white/12 bg-white/[0.04] p-3"
                  >
                    <strong className="block font-heading text-white">
                      {rp.title}
                    </strong>
                    <span className="mt-0.5 block text-[11px] text-[#34d399]">
                      {rp.category}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/rishlah"
                  className="tap-target inline-flex min-h-[44px] items-center rounded-[10px] bg-[#10b981] px-5 py-2.5 text-xs font-bold text-[#05291e] hover:bg-[#34d399]"
                >
                  Gabung Rishlah Corps ({rishlah.ageRange})
                </Link>
                <Link
                  href="/dakwah"
                  className="tap-target inline-flex min-h-[44px] items-center rounded-[10px] border border-white/25 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                >
                  Agenda Kajian &amp; Dakwah ({kajianEvents.length})
                </Link>
              </div>
            </div>

            {/* Authentic Activity Photo Reveal with Clip-Path */}
            <div className="pointer-events-auto lg:col-span-5 lg:col-start-8">
              <figure
                data-scene5-clip
                className="overflow-hidden rounded-[18px] border border-white/20 bg-[#071a14]/85 shadow-2xl"
              >
                <img
                  src="/images/dokumentasi-tahfidz.jpg"
                  alt="Dokumentasi asli halaqah Al-Qur'an dan pembinaan generasi muda di ruang utama Masjid Al-Ishlah"
                  loading="lazy"
                  className="h-64 w-full object-cover sm:h-72"
                />
                <figcaption className="p-4 text-xs text-white/85">
                  Pembinaan generasi Qur&apos;ani dan aktivitas kepemudaan di ruang utama Masjid Al-Ishlah Soreang Indah.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 6: GALLERY & DAKWAH (Clip-Path Image Reveal + Lightbox)
           ------------------------------------------------------------------ */}
        <section
          id="scene-gallery"
          className="relative flex min-h-[100svh] flex-col justify-center px-4 py-24 sm:px-8 lg:px-14"
        >
          <div className="mx-auto w-full max-w-7xl space-y-6">
            <div className="pointer-events-auto flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.16em] text-[#ebd094] story-text-shadow">
                  06 • Galeri Dokumentasi &amp; Warta Dakwah
                </span>
                <h2 className="mt-1 font-heading text-3xl font-extrabold text-white sm:text-4xl story-text-shadow">
                  Rekam Jejak Nyata Jamaah Al-Ishlah
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/galeri"
                  className="tap-target rounded-[10px] border border-white/25 bg-[#061a14]/80 px-4 py-2 text-xs font-bold text-white hover:border-[#10b981]"
                >
                  Buka Galeri Penuh
                </Link>
                <Link
                  href="/jadwal"
                  className="tap-target rounded-[10px] border border-[#c8a96b]/55 bg-[#061a14]/80 px-4 py-2 text-xs font-bold text-[#ebd094] hover:bg-[#0d2d22]"
                >
                  Jadwal Shalat &amp; Kajian
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {galleryItems.slice(0, 3).map((item) => (
                <figure
                  key={item.id}
                  data-scene6-photo
                  className="pointer-events-auto group overflow-hidden rounded-[16px] border border-white/16 bg-[#071c15]/68 shadow-xl"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedGallery(item)}
                    className="block w-full text-left"
                  >
                    <div className="h-52 overflow-hidden">
                      <img
                        src={item.thumbnail_url || item.media_url}
                        alt={item.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="p-4">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#34d399]">
                        {item.category}
                      </span>
                      <p className="mt-1 font-heading text-sm font-bold text-white">
                        {item.title}
                      </p>
                      <span className="mt-2 inline-block text-xs font-semibold text-[#ebd094] underline underline-offset-4">
                        Perbesar Dokumentasi
                      </span>
                    </figcaption>
                  </button>
                </figure>
              ))}
            </div>

            {/* Compact Latest Articles & Announcements Ticker */}
            {(articles.length > 0 || announcements.length > 0) && (
              <div className="pointer-events-auto grid grid-cols-1 gap-4 pt-2 lg:grid-cols-12">
                {articles[0] && (
                  <div className="lg:col-span-7 flex flex-col justify-between gap-3 rounded-[14px] border border-white/14 bg-[#071c15]/68 p-5 sm:flex-row sm:items-center">
                    <div>
                      <span className="text-[11px] font-bold uppercase text-[#34d399]">
                        Artikel Terbaru • {articles[0].category}
                      </span>
                      <h3 className="mt-1 font-heading text-base font-bold text-white">
                        {articles[0].title}
                      </h3>
                    </div>
                    <Link
                      href={`/dakwah/${articles[0].slug}`}
                      className="tap-target shrink-0 rounded-[8px] border border-white/25 px-3.5 py-2 text-xs font-bold text-white hover:border-[#10b981]"
                    >
                      Baca Artikel
                    </Link>
                  </div>
                )}
                {announcements[0] && (
                  <div className="lg:col-span-5 rounded-[14px] border border-[#c8a96b]/40 bg-[#071c15]/68 p-5">
                    <span className="text-[11px] font-bold uppercase text-[#ebd094]">
                      Pengumuman DKM • {announcements[0].published_at}
                    </span>
                    <p className="mt-1 font-heading text-sm font-bold text-white">
                      {announcements[0].title}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ------------------------------------------------------------------
            SCENE 7: DONATION & TRANSPARENCY (Golden-Hour Maghrib Twilight)
           ------------------------------------------------------------------ */}
        <section
          id="scene-donation"
          className="relative flex min-h-[100svh] items-center px-4 pb-28 pt-24 sm:px-8 lg:px-14"
        >
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="pointer-events-auto lg:col-span-6 space-y-5">
              <span
                data-scene7-reveal
                className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-[#ebd094] story-text-shadow"
              >
                07 • Dukungan Kebaikan &amp; Transparansi
              </span>
              <h2
                data-scene7-reveal
                className="font-heading text-3xl font-extrabold leading-tight text-white sm:text-5xl story-text-shadow"
              >
                Wujudkan Kemakmuran Ibadah, Pendidikan &amp; Solidaritas Umat
              </h2>
              <p
                data-scene7-reveal
                className="max-w-xl text-sm leading-relaxed text-white/90 story-text-shadow"
              >
                Setiap amanah zakat, infaq, shodaqoh, Beras Perelek, dan dukungan fasilitas masjid dicatat secara terbuka melalui kanal resmi DKM Masjid Al-Ishlah Soreang Indah.
              </p>

              <div data-scene7-reveal className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/donasi"
                  className="tap-target inline-flex min-h-[46px] items-center rounded-[10px] bg-[#10b981] px-6 py-2.5 text-sm font-bold text-[#05291e] hover:bg-[#34d399]"
                >
                  Halaman Donasi &amp; Laporan Kas
                </Link>
                <Link
                  href="/kontak"
                  className="tap-target inline-flex min-h-[46px] items-center rounded-[10px] border border-white/25 bg-[#061a14]/75 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Hubungi DKM ({contact.phoneDkm})
                </Link>
              </div>
            </div>

            <div
              data-scene7-reveal
              className="pointer-events-auto lg:col-span-5 lg:col-start-8 rounded-[20px] border border-[#c8a96b]/45 bg-[#071b15]/70 p-7 shadow-2xl space-y-4"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#ebd094]">
                Rekening Kanal Donasi Resmi
              </span>
              {primaryBank ? (
                <>
                  <p className="font-heading text-2xl font-extrabold tracking-wider text-white sm:text-3xl">
                    {primaryBank.bank_name} • {primaryBank.account_number}
                  </p>
                  <p className="text-sm font-medium text-white/90">
                    Atas Nama: {primaryBank.account_holder}
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="tap-target rounded-[8px] bg-[#c8a96b] px-4 py-2 text-xs font-bold text-[#151a18] hover:bg-[#dec289]"
                    >
                      {copiedBank ? "✓ Nomor Tersalin" : "Salin Nomor Rekening"}
                    </button>
                    <Link
                      href="/donasi#konfirmasi-donasi"
                      className="tap-target rounded-[8px] border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                    >
                      Konfirmasi Transfer
                    </Link>
                  </div>
                </>
              ) : (
                <p className="text-xs text-white/80">
                  Data rekening resmi dikelola langsung melalui Dashboard Admin DKM.
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Program Detail Modal (<dialog>) */}
      <ModalDialog
        open={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        titleId="home-program-modal-title"
      >
        {selectedProgram && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="text-xs font-bold uppercase text-[var(--brand-interactive)]">
                  {PROGRAM_CATEGORY_LABELS[selectedProgram.category] ||
                    selectedProgram.category}
                </span>
                <h1
                  id="home-program-modal-title"
                  className="mt-1 font-heading text-2xl font-bold text-[var(--text-primary)]"
                >
                  {selectedProgram.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                aria-label="Tutup rincian program"
                className="tap-target inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-subtle)]"
              >
                ✕
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedProgram.description}
            </p>

            {selectedProgram.execution_info && (
              <div className="mt-4 rounded-[12px] bg-[var(--bg-subtle)] p-4 text-xs text-[var(--text-secondary)]">
                <strong className="block text-[var(--text-primary)]">
                  Informasi Pelaksanaan
                </strong>
                <span className="mt-1 block">{selectedProgram.execution_info}</span>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3 border-t border-[var(--border-subtle)] pt-4">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="tap-target rounded-[10px] border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold"
              >
                Tutup
              </button>
              <Link
                href="/donasi"
                onClick={() => setSelectedProgram(null)}
                className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-5 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
              >
                Dukung Program Ini
              </Link>
            </div>
          </div>
        )}
      </ModalDialog>

      {/* Gallery Lightbox Modal (<dialog>) */}
      <ModalDialog
        open={Boolean(selectedGallery)}
        onClose={() => setSelectedGallery(null)}
        titleId="home-gallery-modal-title"
        maxWidthClass="max-w-4xl"
      >
        {selectedGallery && (
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="text-xs font-bold text-[var(--brand-interactive)]">
                  {selectedGallery.category}
                </span>
                <h1
                  id="home-gallery-modal-title"
                  className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)]"
                >
                  {selectedGallery.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setSelectedGallery(null)}
                aria-label="Tutup lightbox galeri"
                className="tap-target inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-subtle)]"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-[14px] bg-black">
              <img
                src={selectedGallery.media_url}
                alt={selectedGallery.title}
                className="max-h-[70vh] w-full object-contain"
              />
            </div>

            {selectedGallery.description && (
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {selectedGallery.description}
              </p>
            )}
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
