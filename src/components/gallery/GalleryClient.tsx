"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import { ModalDialog } from "@/components/ui/ModalDialog";
import type { GalleryItem } from "@/lib/types";

const GALLERY_CATEGORIES = [
  "Semua",
  "Arsitektur Masjid",
  "Pendidikan Al-Quran",
  "Kajian & Dakwah",
  "Sosial Keumatan",
  "Rishlah Corps",
];

function isEmbedVideo(url: string): boolean {
  return url.includes("youtube.com/embed") || url.includes("player.vimeo.com");
}

export function GalleryClient({
  items,
  driveArchiveUrl,
}: {
  items: GalleryItem[];
  driveArchiveUrl: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCategory === "Semua"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Filter Bar + Cloud Archive Link */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-5 md:flex-row md:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Kategori dokumentasi">
          {GALLERY_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`tap-target rounded-[8px] px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--bg-contrast)] text-white"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--brand-interactive)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {driveArchiveUrl && (
          <a
            href={driveArchiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tap-target inline-flex items-center rounded-[10px] border border-[#c8a96b]/60 bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--brand-interactive)]"
          >
            Buka Arsip Cloud Google Drive Resmi
          </a>
        )}
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-2">
          <p className="font-heading text-lg font-bold text-[var(--text-primary)]">
            Belum ada dokumentasi pada kategori {selectedCategory}
          </p>
          <p className="text-sm text-[var(--text-muted)]">
            Kami hanya menampilkan foto dan video kegiatan nyata organisasi (tanpa foto stok). Pengurus dapat mengunggah dokumentasi baru melalui Dashboard Admin CMS.
          </p>
        </div>
      ) : (
        /* Masonry Columns Layout */
        <ScrollReveal
          key={selectedCategory}
          variant="stagger"
          className="columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3"
        >
          {filtered.map((item) => (
            <figure
              key={item.id}
              data-reveal-item
              className="group break-inside-avoid overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm transition-shadow hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setActiveItem(item)}
                className="block w-full text-left"
              >
                <div className="relative overflow-hidden bg-[#0e1714]">
                  {item.media_type === "video" && !item.thumbnail_url ? (
                    <div className="flex h-56 flex-col items-center justify-center bg-[#064e3b] p-6 text-center text-white">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-lg">
                        ▶
                      </span>
                      <span className="mt-3 text-xs font-semibold text-[#ebd094]">
                        Dokumentasi Video Kegiatan
                      </span>
                    </div>
                  ) : (
                    <img
                      src={item.thumbnail_url || item.media_url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}

                  {item.media_type === "video" && (
                    <span className="absolute right-3 top-3 rounded-[6px] bg-black/75 px-2.5 py-1 text-[11px] font-bold text-white">
                      VIDEO
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--brand-interactive)]">
                      {item.category}
                    </span>
                    {item.event_date && (
                      <span className="text-[var(--text-muted)]">{item.event_date}</span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  )}
                  <span className="mt-3 inline-block text-xs font-semibold text-[var(--brand-interactive)] underline underline-offset-4">
                    Perbesar Dokumentasi
                  </span>
                </div>
              </button>
            </figure>
          ))}
        </ScrollReveal>
      )}

      {/* Lightbox Modal (<dialog>) */}
      <ModalDialog
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        titleId="gallery-lightbox-title"
        maxWidthClass="max-w-4xl"
      >
        {activeItem && (
          <div className="p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <span className="text-xs font-semibold text-[var(--brand-interactive)]">
                  {activeItem.category}
                  {activeItem.event_date ? ` • ${activeItem.event_date}` : ""}
                </span>
                <h1
                  id="gallery-lightbox-title"
                  className="mt-1 font-heading text-xl font-bold text-[var(--text-primary)] sm:text-2xl"
                >
                  {activeItem.title}
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Tutup pratinjau galeri"
                className="tap-target inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-subtle)]"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-[14px] bg-black">
              {activeItem.media_type === "video" ? (
                isEmbedVideo(activeItem.media_url) ? (
                  <iframe
                    title={activeItem.title}
                    src={activeItem.media_url}
                    className="aspect-video w-full"
                    allowFullScreen
                  />
                ) : (
                  <video
                    controls
                    src={activeItem.media_url}
                    className="max-h-[70vh] w-full"
                  >
                    <track kind="captions" />
                  </video>
                )
              ) : (
                <img
                  src={activeItem.media_url}
                  alt={activeItem.title}
                  className="max-h-[70vh] w-full object-contain"
                />
              )}
            </div>

            {activeItem.description && (
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeItem.description}
              </p>
            )}
          </div>
        )}
      </ModalDialog>
    </div>
  );
}
