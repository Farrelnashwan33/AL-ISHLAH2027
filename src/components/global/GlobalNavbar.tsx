"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { useGlobalTheme } from "./GlobalThemeProvider";
import { ScrollProgress } from "./ScrollProgress";

const NAV_ITEMS = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/program", label: "Program" },
  { href: "/dakwah", label: "Dakwah" },
  { href: "/rishlah", label: "Rishlah Corps" },
  { href: "/galeri", label: "Galeri" },
  { href: "/jadwal", label: "Jadwal" },
  { href: "/donasi", label: "Donasi" },
];

/**
 * GlobalNavbar: Pure transparent floating glass navbar across ALL routes.
 * Never uses a solid dark or white block; the 3D scene always shines through behind it.
 */
export function GlobalNavbar() {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useGlobalTheme();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const drawerRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = drawerRef.current;
    if (!dialog) return;
    if (drawerOpen && !dialog.open) {
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 w-full px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
      <a
        href="#main-content"
        className="skip-link visually-hidden pointer-events-auto"
      >
        Lewati ke konten utama
      </a>

      <div
        className={`pointer-events-auto relative mx-auto max-w-7xl rounded-[18px] px-4 transition-all duration-300 ease-out sm:px-5 ${
          scrolled ? "floating-nav-scrolled py-2.5" : "floating-nav-top py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Official Masjid Al-Ishlah Brand Mark */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-3 rounded-[12px] py-0.5 pr-2 transition-opacity duration-200 hover:opacity-90"
          >
            <img
              src="/images/logo-alishlah.jpg"
              alt="Logo Resmi Masjid Al-Ishlah Soreang Indah"
              width={42}
              height={42}
              className="h-10 w-10 rounded-full border border-[#c8a96b]/65 object-cover shadow-sm sm:h-11 sm:w-11"
            />
            <div className="leading-tight">
              <span className="block font-heading text-sm font-bold tracking-tight text-white [text-shadow:0_1px_10px_rgba(3,16,12,0.6)] sm:text-base">
                Masjid Al-Ishlah
              </span>
              <span className="block text-[11px] font-medium text-[#ebd094] sm:text-xs">
                Soreang Indah
              </span>
            </div>
          </Link>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Utama" className="hidden xl:block">
            <ul className="flex items-center gap-1" role="list">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`relative inline-flex min-h-[38px] items-center rounded-[11px] px-3 py-1.5 text-sm font-medium transition-all duration-300 ${
                        isActive
                          ? "border border-[#34d399]/50 bg-[#10b981]/24 font-bold text-white shadow-[0_0_18px_rgba(16,185,129,0.26)]"
                          : "border border-transparent text-white/90 [text-shadow:0_1px_8px_rgba(3,16,12,0.5)] hover:border-white/18 hover:bg-white/10 hover:text-white hover:shadow-[0_0_14px_rgba(16,185,129,0.18)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right Actions: Glass Theme Toggle + Translucent Emerald CTA + Glass Hamburger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark
                  ? "Beralih ke tampilan terang"
                  : "Beralih ke tampilan malam"
              }
              className="tap-target inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/18 bg-white/[0.08] text-white transition-all duration-300 hover:border-[#34d399]/60 hover:bg-white/16"
            >
              {isDark ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
                  <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.7" />
                  <path
                    d="M12 2.5V5M12 19V21.5M4.5 12H2M22 12H19.5M6.3 6.3L4.6 4.6M19.4 19.4L17.7 17.7M17.7 6.3L19.4 4.6M4.6 19.4L6.3 17.7"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5">
                  <path
                    d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>

            <Link
              href="/donasi"
              className="hidden sm:inline-flex min-h-[40px] items-center rounded-[11px] border border-[#6ee7b7]/45 bg-[#10b981]/82 px-4 py-2 text-xs font-bold text-[#04241b] shadow-[0_4px_18px_rgba(16,185,129,0.24)] transition-all duration-300 hover:bg-[#34d399] sm:text-sm"
            >
              Salurkan Infaq &amp; ZIS
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="tap-target inline-flex h-10 w-10 items-center justify-center rounded-[11px] border border-white/20 bg-white/10 text-white transition-all duration-300 hover:bg-white/18 xl:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                {drawerOpen ? (
                  <path
                    d="M6 6L18 18M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7H20M4 12H20M4 17H14"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        <ScrollProgress />
      </div>

      {/* Floating Transparent Glass Mobile Dropdown Dialog */}
      <dialog
        ref={drawerRef}
        id="mobile-nav-drawer"
        aria-label="Menu navigasi mobile"
        onClose={() => setDrawerOpen(false)}
        onClick={(e) => {
          if (e.target === drawerRef.current) setDrawerOpen(false);
        }}
        className="mobile-glass-dropdown pointer-events-auto mx-auto mt-[5.25rem] mb-auto max-h-[calc(100svh-6.5rem)] w-[calc(100%-1.5rem)] max-w-lg overflow-y-auto rounded-[20px] p-5 text-white"
      >
        <div className="flex flex-col justify-between gap-5">
          <div className="flex items-center justify-between border-b border-white/14 pb-3.5">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/logo-alishlah.jpg"
                alt="Logo Masjid Al-Ishlah"
                width={36}
                height={36}
                className="h-9 w-9 rounded-full border border-[#c8a96b]/65 object-cover"
              />
              <div className="leading-tight">
                <span className="block font-heading text-sm font-bold text-white">
                  Masjid Al-Ishlah
                </span>
                <span className="block text-[11px] text-[#ebd094]">
                  Soreang Indah
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Tutup menu navigasi"
              className="tap-target inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/20 bg-white/10 text-white hover:bg-white/18"
            >
              ✕
            </button>
          </div>

          <nav aria-label="Mobile">
            <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2" role="list">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setDrawerOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`tap-target flex min-h-[46px] items-center rounded-[12px] border px-4 py-2.5 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "border-[#34d399]/55 bg-[#10b981]/28 font-bold text-white shadow-[0_0_16px_rgba(16,185,129,0.24)]"
                          : "border-white/10 bg-white/[0.05] text-white/92 hover:border-white/22 hover:bg-white/12"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="grid grid-cols-1 gap-2.5 border-t border-white/14 pt-4 sm:grid-cols-2">
            <Link
              href="/donasi"
              onClick={() => setDrawerOpen(false)}
              className="tap-target flex min-h-[46px] items-center justify-center rounded-[12px] border border-[#6ee7b7]/50 bg-[#10b981]/88 px-4 py-2.5 text-center text-sm font-bold text-[#04241b] hover:bg-[#34d399]"
            >
              Salurkan Infaq &amp; ZIS
            </Link>
            <Link
              href="/kontak"
              onClick={() => setDrawerOpen(false)}
              className="tap-target flex min-h-[46px] items-center justify-center rounded-[12px] border border-white/20 bg-white/[0.08] px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-white/15"
            >
              Hubungi Sekretariat DKM
            </Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
