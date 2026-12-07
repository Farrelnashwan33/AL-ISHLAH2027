"use client";

import Link from "next/link";
import React, { useState } from "react";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import {
  MinaretArchIcon,
  PerelekGrainIcon,
  QuranMushafIcon,
  ZisScaleIcon,
} from "@/components/icons/IslamicIcons";
import { ModalDialog } from "@/components/ui/ModalDialog";
import { TiltCard } from "@/components/ui/TiltCard";
import type { ProgramItem } from "@/lib/types";

const CATEGORY_META: Record<
  string,
  { code: string; label: string; subtitle: string }
> = {
  all: {
    code: "SEMUA",
    label: "Seluruh Pilar Program",
    subtitle: "ZIS, Sosial Keumatan, dan Pendidikan Al-Qur'an",
  },
  zis: {
    code: "PILAR A",
    label: "Bidang ZIS",
    subtitle: "Zakat, Infaq, Shodaqoh & Transparansi Dana Umat",
  },
  sosial: {
    code: "PILAR B",
    label: "Program Sosial Keumatan",
    subtitle: "Beras Perelek, Sembako Jemaah Sakit, Beras Bersubsidi & Layanan Umat",
  },
  pendidikan: {
    code: "PILAR C",
    label: "Program Pendidikan",
    subtitle: "KOBER/PAUD, DTA, Maghrib Mengaji & Tahsin Jamaah",
  },
};

function CategoryIcon({ category }: { category: string }) {
  if (category === "zis") return <ZisScaleIcon className="h-6 w-6" />;
  if (category === "sosial") return <PerelekGrainIcon className="h-6 w-6" />;
  if (category === "pendidikan") return <QuranMushafIcon className="h-6 w-6" />;
  return <MinaretArchIcon className="h-6 w-6" />;
}

export function ProgramExplorer({ programs }: { programs: ProgramItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const filtered =
    activeCategory === "all"
      ? programs
      : programs.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Kelompok program unggulan"
        className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-5"
      >
        {(["all", "zis", "sosial", "pendidikan"] as const).map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveCategory(cat)}
              className={`tap-target rounded-[10px] px-4 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "bg-[var(--bg-contrast)] text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--brand-interactive)]"
              }`}
            >
              {CATEGORY_META[cat].label}
            </button>
          );
        })}
      </div>

      {/* Empty State (R-27) */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center">
          <p className="font-heading text-lg font-semibold text-[var(--text-primary)]">
            Belum ada program pada kategori ini
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Pengurus DKM dapat menambahkan program baru melalui Dashboard Admin CMS.
          </p>
        </div>
      ) : (
        <ScrollReveal
          key={activeCategory}
          variant="stagger"
          className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          {filtered.map((prog, index) => {
            // Intentional visual hierarchy variation (R-14): lead card spans 7 cols on wide screens
            const isLead = index === 0 && filtered.length >= 3;
            const colSpan = isLead
              ? "lg:col-span-7"
              : index === 1 && filtered.length >= 3
              ? "lg:col-span-5"
              : "lg:col-span-4";

            return (
              <div key={prog.id} data-reveal-item className={colSpan}>
                <TiltCard className="h-full">
                <article className="flex h-full flex-col justify-between overflow-hidden rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm transition-shadow hover:shadow-md">
                  <div>
                    {/* Authentic Photo or Bespoke Architectural Geometric Header (Zero Stock Photos!) */}
                    {prog.cover_image ? (
                      <div className="relative h-52 w-full overflow-hidden bg-[#064e3b]">
                        <img
                          src={prog.cover_image}
                          alt={`Dokumentasi ${prog.title}`}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#091b15]/80 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-4 rounded-[6px] bg-[#065f46] px-2.5 py-1 text-xs font-semibold text-white">
                          {CATEGORY_META[prog.category]?.label || prog.category}
                        </span>
                      </div>
                    ) : (
                      <div className="roster-pattern-subtle relative flex h-44 flex-col justify-between border-b border-[var(--border-subtle)] bg-[#064e3b] p-5 text-white">
                        <div className="flex items-center justify-between">
                          <span className="rounded-[6px] bg-white/15 px-2.5 py-1 text-xs font-semibold text-[#ebd094]">
                            {CATEGORY_META[prog.category]?.label || prog.category}
                          </span>
                          <div className="text-[#34d399]">
                            <CategoryIcon category={prog.category} />
                          </div>
                        </div>
                        <p className="font-heading text-sm font-medium text-white/85">
                          Program Pemberdayaan Jamaah Soreang Indah
                        </p>
                      </div>
                    )}

                    <div className="p-6">
                      <h3 className="font-heading text-xl font-bold text-[var(--text-primary)]">
                        {prog.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {prog.summary}
                      </p>

                      {prog.subprograms.length > 0 && (
                        <ul className="mt-4 flex flex-wrap gap-1.5" role="list">
                          {prog.subprograms.slice(0, 4).map((sub) => (
                            <li
                              key={sub}
                              className="rounded-[6px] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
                            >
                              {sub}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-6 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProgram(prog)}
                      className="tap-target text-sm font-semibold text-[var(--brand-interactive)] hover:underline"
                    >
                      Buka Rincian Program
                    </button>
                    <Link
                      href="/donasi"
                      className="tap-target rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--brand-interactive)]"
                    >
                      Dukung Program
                    </Link>
                  </div>
                </article>
                </TiltCard>
              </div>
            );
          })}
        </ScrollReveal>
      )}

      {/* Program Detail Modal (<dialog>) */}
      <ModalDialog
        open={Boolean(selectedProgram)}
        onClose={() => setSelectedProgram(null)}
        titleId="program-modal-title"
      >
        {selectedProgram && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="text-xs font-semibold text-[var(--brand-interactive)]">
                  {CATEGORY_META[selectedProgram.category]?.label ||
                    selectedProgram.category}
                </span>
                <h1
                  id="program-modal-title"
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

            {selectedProgram.cover_image && (
              <img
                src={selectedProgram.cover_image}
                alt={`Dokumentasi kegiatan ${selectedProgram.title}`}
                className="mt-5 h-56 w-full rounded-[14px] object-cover"
              />
            )}

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              <p>{selectedProgram.description}</p>

              {selectedProgram.execution_info && (
                <div className="rounded-[12px] bg-[var(--bg-subtle)] p-4">
                  <strong className="block text-xs uppercase tracking-wider text-[var(--text-primary)]">
                    Informasi Pelaksanaan
                  </strong>
                  <p className="mt-1">{selectedProgram.execution_info}</p>
                </div>
              )}

              {selectedProgram.subprograms.length > 0 && (
                <div>
                  <strong className="block text-xs uppercase tracking-wider text-[var(--text-primary)]">
                    Cakupan Kegiatan
                  </strong>
                  <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2" role="list">
                    {selectedProgram.subprograms.map((item) => (
                      <li
                        key={item}
                        className="rounded-[8px] border border-[var(--border-subtle)] px-3 py-2 text-xs font-medium text-[var(--text-primary)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[var(--border-subtle)] pt-5">
              <button
                type="button"
                onClick={() => setSelectedProgram(null)}
                className="tap-target rounded-[10px] border border-[var(--border-strong)] px-4 py-2 text-sm font-medium text-[var(--text-secondary)]"
              >
                Tutup
              </button>
              <Link
                href="/donasi"
                onClick={() => setSelectedProgram(null)}
                className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-5 py-2 text-sm font-semibold text-[var(--brand-on-interactive)]"
              >
                Dukung Program Ini
              </Link>
            </div>
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
