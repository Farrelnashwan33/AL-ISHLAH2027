"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { AdminContentTab } from "./AdminContentTab";
import { AdminFinanceInboxTab } from "./AdminFinanceInboxTab";
import { AdminProfileOrgTab } from "./AdminProfileOrgTab";
import type {
  AnnouncementItem,
  ArticleItem,
  ContactMessage,
  DonationCampaign,
  DonationChannel,
  DonationConfirmation,
  GalleryItem,
  KajianEvent,
  OrganizationMember,
  ProgramItem,
  RishlahApplication,
  SiteContactSettings,
  SiteProfileSettings,
  SiteRishlahSettings,
  TransparencyReport,
} from "@/lib/types";

interface AdminShellProps {
  username: string;
  profile: SiteProfileSettings;
  contact: SiteContactSettings;
  rishlah: SiteRishlahSettings;
  members: OrganizationMember[];
  programs: ProgramItem[];
  articles: ArticleItem[];
  kajianEvents: KajianEvent[];
  announcements: AnnouncementItem[];
  galleryItems: GalleryItem[];
  channels: DonationChannel[];
  campaigns: DonationCampaign[];
  reports: TransparencyReport[];
  confirmations: DonationConfirmation[];
  contacts: ContactMessage[];
  rishlahApps: RishlahApplication[];
}

export function AdminShell(props: AdminShellProps) {
  const router = useRouter();
  const [mainTab, setMainTab] = useState<"institusi" | "konten" | "keuangan">(
    "institusi"
  );
  const [toast, setToast] = useState<{ text: string; isError: boolean } | null>(
    null
  );

  const notify = (text: string, isError = false) => {
    setToast({ text, isError });
    setTimeout(() => setToast(null), 4000);
  };

  const refreshData = async () => {
    router.refresh();
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.refresh();
  };

  return (
    <div className="min-h-[100svh] bg-[var(--bg-modal-solid)] text-[var(--text-primary)]">
      {/* Top Admin Header */}
      <div className="border-b border-[var(--border-subtle)] bg-[#065f46] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-alishlah.jpg"
              alt="Logo Masjid Al-Ishlah"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full border border-[#c8a96b]/60 object-cover"
            />
            <div>
              <h1 className="font-heading text-lg font-bold">
                Dashboard Admin CMS Masjid Al-Ishlah
              </h1>
              <p className="text-xs text-[#ebd094]">
                Masuk sebagai: <strong>{props.username}</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="tap-target inline-flex items-center rounded-[8px] border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10"
            >
              Lihat Website Publik
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="tap-target inline-flex items-center rounded-[8px] bg-[#10b981] px-3.5 py-2 text-xs font-bold text-[#05291e] hover:bg-[#34d399]"
            >
              Keluar Sesi
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        {/* Live Notification Banner */}
        {toast && (
          <div
            role={toast.isError ? "alert" : "status"}
            className={`rounded-[12px] px-4 py-3 text-sm font-semibold ${
              toast.isError
                ? "border border-red-400/50 bg-[var(--error-bg)] text-[var(--error-fg)]"
                : "bg-[#065f46] text-white"
            }`}
          >
            {toast.text}
          </div>
        )}

        {/* Overview Summary Strip (Real Database Counts Only) */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {[
            ["Program Aktif", props.programs.length],
            ["Artikel Dakwah", props.articles.length],
            ["Jadwal Kajian", props.kajianEvents.length],
            ["Galeri Media", props.galleryItems.length],
            ["Konfirmasi Donasi", props.confirmations.length],
            ["Pesan & Rishlah", props.contacts.length + props.rishlahApps.length],
          ].map(([label, count]) => (
            <div
              key={String(label)}
              className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
            >
              <span className="block text-xs text-[var(--text-muted)]">
                {label}
              </span>
              <span className="mt-1 block font-heading text-2xl font-bold text-[var(--text-primary)]">
                {count}
              </span>
            </div>
          ))}
        </div>

        {/* Main CMS Domain Switcher */}
        <div
          role="tablist"
          aria-label="Modul CMS Admin"
          className="flex flex-wrap gap-2 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2"
        >
          {(
            [
              [
                "institusi",
                "1. Profil Masjid, Struktur DKM, Kontak & Rishlah Corps",
              ],
              [
                "konten",
                "2. Program, Artikel, Jadwal Kajian, Pengumuman & Galeri",
              ],
              [
                "keuangan",
                "3. Rekening Donasi, Laporan Transparansi & Kotak Masuk",
              ],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={mainTab === id}
              onClick={() => setMainTab(id)}
              className={`tap-target flex-1 rounded-[10px] px-4 py-2.5 text-xs font-bold sm:text-sm transition-colors ${
                mainTab === id
                  ? "bg-[#065f46] text-white"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Active CMS Module */}
        {mainTab === "institusi" && (
          <AdminProfileOrgTab
            initialProfile={props.profile}
            initialContact={props.contact}
            initialRishlah={props.rishlah}
            initialMembers={props.members}
            onNotify={notify}
            onRefresh={refreshData}
          />
        )}

        {mainTab === "konten" && (
          <AdminContentTab
            programs={props.programs}
            articles={props.articles}
            kajianEvents={props.kajianEvents}
            announcements={props.announcements}
            galleryItems={props.galleryItems}
            onNotify={notify}
            onRefresh={refreshData}
          />
        )}

        {mainTab === "keuangan" && (
          <AdminFinanceInboxTab
            channels={props.channels}
            campaigns={props.campaigns}
            reports={props.reports}
            confirmations={props.confirmations}
            contacts={props.contacts}
            rishlahApps={props.rishlahApps}
            onNotify={notify}
            onRefresh={refreshData}
          />
        )}
      </div>
    </div>
  );
}
