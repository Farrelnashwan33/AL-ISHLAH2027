"use client";

import Link from "next/link";
import React, { useMemo, useState } from "react";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import type { AnnouncementItem, ArticleItem, KajianEvent } from "@/lib/types";

const ARTICLE_CATEGORIES = [
  "Semua",
  "Kajian",
  "Pendidikan",
  "Sosial",
  "Ramadhan",
  "Hari Besar Islam",
  "Materi Dakwah",
];

interface DakwahMagazineClientProps {
  articles: ArticleItem[];
  kajianEvents: KajianEvent[];
  announcements: AnnouncementItem[];
}

export function DakwahMagazineClient({
  articles,
  kajianEvents,
  announcements,
}: DakwahMagazineClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const filteredArticles = useMemo(() => {
    return articles.filter((art) => {
      const matchCat =
        selectedCategory === "Semua" || art.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.excerpt.toLowerCase().includes(q) ||
        art.author.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [articles, searchQuery, selectedCategory]);

  return (
    <div className="space-y-16">
      {/* Search & Editorial Filter Controls */}
      <ScrollReveal variant="scale-blur">
      <div className="rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          <div className="md:col-span-5">
            <label
              htmlFor="dakwah-search"
              className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
            >
              Cari Artikel atau Materi Dakwah
            </label>
            <input
              id="dakwah-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ketik topik kajian, Ramadhan, tahsin..."
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>

          <div className="md:col-span-7">
            <span className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1.5">
              Filter Kategori Rubrik
            </span>
            <div className="flex flex-wrap gap-1.5">
              {ARTICLE_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(cat)}
                    className={`tap-target rounded-[8px] px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[var(--bg-contrast)] text-white"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--brand-interactive)]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Editorial Articles Grid */}
      <section aria-labelledby="rubrik-artikel-heading">
        <div className="flex items-center justify-between border-b border-white/18 pb-4">
          <h2
            id="rubrik-artikel-heading"
            className="story-text-shadow font-heading text-2xl font-bold text-white"
          >
            Rubrik Artikel, Warta &amp; Materi Dakwah
          </h2>
          <span className="story-text-shadow text-xs font-medium text-white/85">
            Menampilkan {filteredArticles.length} tulisan
          </span>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="mt-8 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-10 text-center space-y-3">
            <p className="font-heading text-lg font-bold text-[var(--text-primary)]">
              Tidak ditemukan artikel yang sesuai pencarian
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              Coba ubah kata kunci atau kembalikan filter ke seluruh rubrik.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("Semua");
              }}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-semibold text-[var(--brand-on-interactive)]"
            >
              Tampilkan Semua Artikel
            </button>
          </div>
        ) : (
          <ScrollReveal
            key={`${selectedCategory}-${filteredArticles.length}`}
            variant="stagger"
            className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2"
          >
            {filteredArticles.map((art) => (
              <article
                key={art.id}
                data-reveal-item
                className="flex flex-col justify-between overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-sm"
              >
                <div>
                  {art.cover_image ? (
                    <img
                      src={art.cover_image}
                      alt={art.title}
                      loading="lazy"
                      className="h-56 w-full object-cover"
                    />
                  ) : (
                    <div className="roster-pattern-subtle flex h-40 items-end bg-[#065f46] p-5 text-white">
                      <span className="font-serif-islamic text-lg text-[#ebd094]">
                        Mimbar Literasi Masjid Al-Ishlah
                      </span>
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                      <span className="rounded-[6px] bg-[#065f46] px-2.5 py-0.5 font-semibold text-white">
                        {art.category}
                      </span>
                      <span>{art.published_at}</span>
                      <span>• {art.author}</span>
                    </div>
                    <h3 className="mt-3 font-heading text-xl font-bold leading-snug text-[var(--text-primary)]">
                      <Link href={`/dakwah/${art.slug}`} className="hover:underline">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {art.excerpt}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[var(--border-subtle)] px-6 py-4">
                  <Link
                    href={`/dakwah/${art.slug}`}
                    aria-label={`Baca selengkapnya: ${art.title}`}
                    className="text-sm font-semibold text-[var(--brand-interactive)] hover:underline"
                  >
                    Baca Naskah Lengkap
                  </Link>
                </div>
              </article>
            ))}
          </ScrollReveal>
        )}
      </section>

      {/* Jadwal Kajian Rutin & Gema Ramadhan + Pendidikan Al-Qur'an */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <ScrollReveal
          variant="slide-left"
          className="lg:col-span-7 rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8"
        >
          <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
            Jadwal Kajian Rutin Majelis Ta&apos;lim Al-Ishlah
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Terbuka untuk jamaah dan masyarakat umum sesuai jadwal mingguan di ruang utama masjid.
          </p>
          <div className="mt-5 space-y-3.5">
            {kajianEvents.map((ev) => (
              <div
                key={ev.id}
                className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[var(--brand-interactive)]">
                    {ev.category}
                  </span>
                  <span className="text-xs font-semibold text-[var(--accent-gold-text)]">
                    {ev.schedule_day} • {ev.schedule_time}
                  </span>
                </div>
                <h3 className="mt-1 font-heading text-base font-bold text-[var(--text-primary)]">
                  {ev.title}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  Pemateri / Penyelenggara: {ev.speaker} ({ev.location})
                </p>
                {ev.description && (
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {ev.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slide-right" className="lg:col-span-5 space-y-6">
          {/* Gema Ramadhan & Hari Besar Islam */}
          <div className="rounded-[20px] border border-white/16 bg-[#063d2d]/68 p-6 text-white sm:p-7">
            <span className="text-xs font-bold uppercase tracking-wider text-[#ebd094]">
              Agenda Tahunan &amp; Syiar
            </span>
            <h2 className="mt-1 font-heading text-xl font-bold">
              Gema Ramadhan &amp; Hari Besar Islam
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/85">
              Delapan rangkaian ibadah terpadu Ramadhan dan syiar PHBI di Masjid Al-Ishlah Soreang Indah:
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-xs font-medium text-white/95" role="list">
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Shalat Tarawih</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Tadarus Al-Qur&apos;an</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Berbagi Takjil</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Pesantren Kilat</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Program Imam Muda</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">I&apos;tikaf 10 Malam</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Kajian Subuh</li>
              <li className="rounded-[8px] bg-white/10 px-3 py-2">Shalat Idul Fitri &amp; Adha</li>
            </ul>
          </div>

          {/* Pengumuman Masjid */}
          <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="font-heading text-xl font-bold text-[var(--text-primary)]">
              Pengumuman Resmi DKM
            </h2>
            {announcements.length === 0 ? (
              <p className="mt-3 text-xs text-[var(--text-muted)]">
                Belum ada pengumuman terbaru saat ini.
              </p>
            ) : (
              <ul className="mt-4 space-y-3" role="list">
                {announcements.map((a) => (
                  <li
                    key={a.id}
                    className="rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                  >
                    <span className="text-[11px] font-bold uppercase text-[var(--accent-gold-text)]">
                      {a.priority} • {a.published_at}
                    </span>
                    <h3 className="mt-1 font-heading text-sm font-bold text-[var(--text-primary)]">
                      {a.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {a.content}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
