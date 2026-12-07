"use client";

import React, { useState } from "react";
import { ImageUploadField } from "./ImageUploadField";
import type {
  AnnouncementItem,
  ArticleItem,
  GalleryItem,
  KajianEvent,
  ProgramItem,
} from "@/lib/types";

interface Props {
  programs: ProgramItem[];
  articles: ArticleItem[];
  kajianEvents: KajianEvent[];
  announcements: AnnouncementItem[];
  galleryItems: GalleryItem[];
  onNotify: (msg: string, isError?: boolean) => void;
  onRefresh: () => Promise<void>;
}

export function AdminContentTab({
  programs,
  articles,
  kajianEvents,
  announcements,
  galleryItems,
  onNotify,
  onRefresh,
}: Props) {
  const [section, setSection] = useState<
    "program" | "artikel" | "kajian" | "pengumuman" | "galeri"
  >("program");
  const [busy, setBusy] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  // Program state
  const [progEditId, setProgEditId] = useState<number | null>(null);
  const [progTitle, setProgTitle] = useState("");
  const [progCat, setProgCat] = useState<ProgramItem["category"]>("zis");
  const [progSummary, setProgSummary] = useState("");
  const [progDesc, setProgDesc] = useState("");
  const [progExec, setProgExec] = useState("");
  const [progImage, setProgImage] = useState("");
  const [progSubs, setProgSubs] = useState("");

  // Article state
  const [artEditId, setArtEditId] = useState<number | null>(null);
  const [artTitle, setArtTitle] = useState("");
  const [artCat, setArtCat] = useState<ArticleItem["category"]>("Kajian");
  const [artExcerpt, setArtExcerpt] = useState("");
  const [artContent, setArtContent] = useState("");
  const [artAuthor, setArtAuthor] = useState("DKM Masjid Al-Ishlah");
  const [artImage, setArtImage] = useState("");
  const [artDate, setArtDate] = useState(today);

  // Kajian state
  const [kajEditId, setKajEditId] = useState<number | null>(null);
  const [kajTitle, setKajTitle] = useState("");
  const [kajSpeaker, setKajSpeaker] = useState("");
  const [kajCat, setKajCat] = useState<KajianEvent["category"]>("Kajian Rutin");
  const [kajDay, setKajDay] = useState("");
  const [kajTime, setKajTime] = useState("");
  const [kajLoc, setKajLoc] = useState("Ruang Utama Masjid Al-Ishlah");
  const [kajDesc, setKajDesc] = useState("");

  // Announcement state
  const [annTitle, setAnnTitle] = useState("");
  const [annContent, setAnnContent] = useState("");
  const [annPriority, setAnnPriority] = useState<AnnouncementItem["priority"]>("informasi");

  // Gallery state
  const [galTitle, setGalTitle] = useState("");
  const [galCat, setGalCat] = useState<GalleryItem["category"]>("Kajian & Dakwah");
  const [galType, setGalType] = useState<"image" | "video">("image");
  const [galUrl, setGalUrl] = useState("");
  const [galDesc, setGalDesc] = useState("");
  const [galDate, setGalDate] = useState(today);

  const submitProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/programs", {
        method: progEditId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: progEditId || undefined,
          title: progTitle,
          category: progCat,
          summary: progSummary,
          description: progDesc,
          execution_info: progExec,
          cover_image: progImage,
          subprograms: progSubs
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean),
          is_featured: 1,
          sort_order: programs.length + 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menyimpan program.", true);
      } else {
        onNotify(progEditId ? "Program diperbarui." : "Program baru ditambahkan.");
        setProgEditId(null);
        setProgTitle("");
        setProgSummary("");
        setProgDesc("");
        setProgExec("");
        setProgImage("");
        setProgSubs("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const submitArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/articles", {
        method: artEditId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: artEditId || undefined,
          title: artTitle,
          category: artCat,
          excerpt: artExcerpt,
          content: artContent,
          author: artAuthor,
          cover_image: artImage,
          published_at: artDate,
          is_featured: 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menyimpan artikel.", true);
      } else {
        onNotify(artEditId ? "Artikel diperbarui." : "Artikel diterbitkan.");
        setArtEditId(null);
        setArtTitle("");
        setArtExcerpt("");
        setArtContent("");
        setArtImage("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const submitKajian = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/kajian", {
        method: kajEditId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: kajEditId || undefined,
          title: kajTitle,
          speaker: kajSpeaker,
          category: kajCat,
          schedule_day: kajDay,
          schedule_time: kajTime,
          location: kajLoc,
          description: kajDesc,
          is_active: 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menyimpan jadwal.", true);
      } else {
        onNotify(kajEditId ? "Jadwal diperbarui." : "Jadwal kajian ditambahkan.");
        setKajEditId(null);
        setKajTitle("");
        setKajSpeaker("");
        setKajDay("");
        setKajTime("");
        setKajDesc("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const submitAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: annTitle,
          content: annContent,
          priority: annPriority,
          published_at: today,
          is_active: 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menambah pengumuman.", true);
      } else {
        onNotify("Pengumuman diterbitkan.");
        setAnnTitle("");
        setAnnContent("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const submitGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: galTitle,
          category: galCat,
          media_type: galType,
          media_url: galUrl,
          thumbnail_url: galType === "image" ? galUrl : "",
          description: galDesc,
          event_date: galDate,
          is_featured: 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menyimpan media galeri.", true);
      } else {
        onNotify("Dokumentasi galeri ditambahkan.");
        setGalTitle("");
        setGalUrl("");
        setGalDesc("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const removeItem = async (endpoint: string, id: number, label: string) => {
    const res = await fetch(`${endpoint}?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      onNotify(`${label} berhasil dihapus.`);
      await onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
        {(
          [
            ["program", `Program Unggulan (${programs.length})`],
            ["artikel", `Artikel & Berita (${articles.length})`],
            ["kajian", `Jadwal Kajian (${kajianEvents.length})`],
            ["pengumuman", `Pengumuman (${announcements.length})`],
            ["galeri", `Galeri Foto & Video (${galleryItems.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSection(id)}
            className={`tap-target rounded-[8px] px-3.5 py-2 text-xs font-bold ${
              section === id
                ? "bg-[#065f46] text-white"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* 1. PROGRAM UNGGULAN */}
      {section === "program" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={submitProgram}
            className="lg:col-span-5 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              {progEditId ? "Edit Program Unggulan" : "Tambah Program Baru"}
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Judul Program
              </label>
              <input
                type="text"
                required
                value={progTitle}
                onChange={(e) => setProgTitle(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Kelompok Bidang
              </label>
              <select
                value={progCat}
                onChange={(e) =>
                  setProgCat(e.target.value as ProgramItem["category"])
                }
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              >
                <option value="zis">Bidang ZIS</option>
                <option value="sosial">Program Sosial Keumatan</option>
                <option value="pendidikan">Program Pendidikan</option>
                <option value="layanan">Layanan Umat</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Ringkasan Singkat
              </label>
              <textarea
                rows={2}
                required
                value={progSummary}
                onChange={(e) => setProgSummary(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Deskripsi Lengkap
              </label>
              <textarea
                rows={4}
                required
                value={progDesc}
                onChange={(e) => setProgDesc(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Informasi Pelaksanaan
              </label>
              <input
                type="text"
                value={progExec}
                onChange={(e) => setProgExec(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <ImageUploadField
              label="Gambar Sampul Program"
              value={progImage}
              onChange={setProgImage}
            />
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Rincian Sub-Program (Satu per baris)
              </label>
              <textarea
                rows={3}
                value={progSubs}
                onChange={(e) => setProgSubs(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={busy}
                className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
              >
                {progEditId ? "Simpan Perubahan" : "Tambah Program"}
              </button>
              {progEditId && (
                <button
                  type="button"
                  onClick={() => {
                    setProgEditId(null);
                    setProgTitle("");
                    setProgSummary("");
                    setProgDesc("");
                  }}
                  className="rounded-[10px] border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {programs.map((p) => (
              <div
                key={p.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="max-w-lg">
                  <span className="text-xs font-bold uppercase text-[var(--brand-interactive)]">
                    {p.category}
                  </span>
                  <h3 className="font-heading text-sm font-bold">{p.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {p.summary}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setProgEditId(p.id);
                      setProgTitle(p.title);
                      setProgCat(p.category);
                      setProgSummary(p.summary);
                      setProgDesc(p.description);
                      setProgExec(p.execution_info);
                      setProgImage(p.cover_image);
                      setProgSubs(p.subprograms.join("\n"));
                    }}
                    className="rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem("/api/admin/programs", p.id, "Program")}
                    className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. ARTIKEL & MATERI DAKWAH */}
      {section === "artikel" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={submitArticle}
            className="lg:col-span-6 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              {artEditId ? "Edit Artikel Dakwah" : "Tulis Artikel / Berita Baru"}
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Judul Artikel
              </label>
              <input
                type="text"
                required
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Kategori
                </label>
                <select
                  value={artCat}
                  onChange={(e) =>
                    setArtCat(e.target.value as ArticleItem["category"])
                  }
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                >
                  <option value="Kajian">Kajian</option>
                  <option value="Pendidikan">Pendidikan</option>
                  <option value="Sosial">Sosial</option>
                  <option value="Ramadhan">Ramadhan</option>
                  <option value="Hari Besar Islam">Hari Besar Islam</option>
                  <option value="Materi Dakwah">Materi Dakwah</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Tanggal Terbit
                </label>
                <input
                  type="date"
                  required
                  value={artDate}
                  onChange={(e) => setArtDate(e.target.value)}
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Penulis / Bidang DKM
              </label>
              <input
                type="text"
                required
                value={artAuthor}
                onChange={(e) => setArtAuthor(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Ringkasan (Excerpt)
              </label>
              <textarea
                rows={2}
                required
                value={artExcerpt}
                onChange={(e) => setArtExcerpt(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Isi Artikel Lengkap
              </label>
              <textarea
                rows={6}
                required
                value={artContent}
                onChange={(e) => setArtContent(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <ImageUploadField
              label="Gambar Sampul Artikel"
              value={artImage}
              onChange={setArtImage}
            />
            <div className="flex gap-2">
              <button
                type="submit"
                disabled={busy}
                className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
              >
                {artEditId ? "Simpan Artikel" : "Terbitkan Artikel"}
              </button>
              {artEditId && (
                <button
                  type="button"
                  onClick={() => {
                    setArtEditId(null);
                    setArtTitle("");
                    setArtExcerpt("");
                    setArtContent("");
                  }}
                  className="rounded-[10px] border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-6 space-y-3">
            {articles.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="max-w-md">
                  <span className="text-xs font-semibold text-[var(--brand-interactive)]">
                    {a.category} • {a.published_at}
                  </span>
                  <h3 className="font-heading text-sm font-bold">{a.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {a.excerpt}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setArtEditId(a.id);
                      setArtTitle(a.title);
                      setArtCat(a.category);
                      setArtExcerpt(a.excerpt);
                      setArtContent(a.content);
                      setArtAuthor(a.author);
                      setArtImage(a.cover_image);
                      setArtDate(a.published_at);
                    }}
                    className="rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem("/api/admin/articles", a.id, "Artikel")}
                    className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. JADWAL KAJIAN */}
      {section === "kajian" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={submitKajian}
            className="lg:col-span-5 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              {kajEditId ? "Edit Jadwal Kajian" : "Tambah Jadwal Kajian"}
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nama Kajian / Kegiatan
              </label>
              <input
                type="text"
                required
                value={kajTitle}
                onChange={(e) => setKajTitle(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Pemateri / Pembimbing
              </label>
              <input
                type="text"
                required
                value={kajSpeaker}
                onChange={(e) => setKajSpeaker(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Kategori Kegiatan
              </label>
              <select
                value={kajCat}
                onChange={(e) =>
                  setKajCat(e.target.value as KajianEvent["category"])
                }
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              >
                <option value="Kajian Rutin">Kajian Rutin</option>
                <option value="Pendidikan Al-Quran">Pendidikan Al-Quran</option>
                <option value="Ramadhan">Ramadhan</option>
                <option value="Hari Besar Islam">Hari Besar Islam</option>
                <option value="Sosial">Sosial</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Hari Pelaksanaan
                </label>
                <input
                  type="text"
                  required
                  value={kajDay}
                  onChange={(e) => setKajDay(e.target.value)}
                  placeholder="Setiap Malam Ahad"
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Waktu
                </label>
                <input
                  type="text"
                  required
                  value={kajTime}
                  onChange={(e) => setKajTime(e.target.value)}
                  placeholder="Ba'da Maghrib"
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Lokasi
              </label>
              <input
                type="text"
                required
                value={kajLoc}
                onChange={(e) => setKajLoc(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Keterangan
              </label>
              <textarea
                rows={2}
                value={kajDesc}
                onChange={(e) => setKajDesc(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
            >
              {kajEditId ? "Perbarui Jadwal" : "Simpan Jadwal"}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {kajianEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <span className="text-xs font-bold text-[var(--brand-interactive)]">
                    {ev.schedule_day} • {ev.schedule_time}
                  </span>
                  <h3 className="font-heading text-sm font-bold">{ev.title}</h3>
                  <p className="text-xs text-[var(--text-muted)]">{ev.speaker}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setKajEditId(ev.id);
                      setKajTitle(ev.title);
                      setKajSpeaker(ev.speaker);
                      setKajCat(ev.category);
                      setKajDay(ev.schedule_day);
                      setKajTime(ev.schedule_time);
                      setKajLoc(ev.location);
                      setKajDesc(ev.description);
                    }}
                    className="rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem("/api/admin/kajian", ev.id, "Jadwal")}
                    className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. PENGUMUMAN MASJID */}
      {section === "pengumuman" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={submitAnnouncement}
            className="lg:col-span-5 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              Tambah Pengumuman Baru
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Judul Pengumuman
              </label>
              <input
                type="text"
                required
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Tingkat Prioritas
              </label>
              <select
                value={annPriority}
                onChange={(e) =>
                  setAnnPriority(e.target.value as AnnouncementItem["priority"])
                }
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              >
                <option value="penting">Penting</option>
                <option value="informasi">Informasi</option>
                <option value="agenda">Agenda</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Isi Pengumuman
              </label>
              <textarea
                rows={4}
                required
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
            >
              Terbitkan Pengumuman
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {announcements.map((a) => (
              <div
                key={a.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="max-w-lg">
                  <span className="text-xs font-bold uppercase text-[var(--accent-gold-text)]">
                    {a.priority} • {a.published_at}
                  </span>
                  <h3 className="font-heading text-sm font-bold">{a.title}</h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {a.content}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    removeItem("/api/admin/announcements", a.id, "Pengumuman")
                  }
                  className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. GALERI FOTO & VIDEO */}
      {section === "galeri" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={submitGallery}
            className="lg:col-span-5 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              Unggah Dokumentasi Foto / Video Asli
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Judul Dokumentasi
              </label>
              <input
                type="text"
                required
                value={galTitle}
                onChange={(e) => setGalTitle(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Kategori
                </label>
                <select
                  value={galCat}
                  onChange={(e) =>
                    setGalCat(e.target.value as GalleryItem["category"])
                  }
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                >
                  <option value="Arsitektur Masjid">Arsitektur Masjid</option>
                  <option value="Pendidikan Al-Quran">Pendidikan Al-Quran</option>
                  <option value="Kajian & Dakwah">Kajian &amp; Dakwah</option>
                  <option value="Sosial Keumatan">Sosial Keumatan</option>
                  <option value="Rishlah Corps">Rishlah Corps</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Tipe Media
                </label>
                <select
                  value={galType}
                  onChange={(e) =>
                    setGalType(e.target.value as "image" | "video")
                  }
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                >
                  <option value="image">Foto Kegiatan</option>
                  <option value="video">Video Dokumentasi</option>
                </select>
              </div>
            </div>

            {galType === "image" ? (
              <ImageUploadField
                label="File Foto Dokumentasi"
                value={galUrl}
                onChange={setGalUrl}
              />
            ) : (
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  URL Embed / File Video
                </label>
                <input
                  type="url"
                  required
                  value={galUrl}
                  onChange={(e) => setGalUrl(e.target.value)}
                  placeholder="https://www.youtube.com/embed/..."
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Tanggal Kegiatan
              </label>
              <input
                type="date"
                value={galDate}
                onChange={(e) => setGalDate(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Keterangan Kegiatan
              </label>
              <textarea
                rows={3}
                value={galDesc}
                onChange={(e) => setGalDesc(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
            >
              Simpan ke Galeri
            </button>
          </form>

          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {galleryItems.map((g) => (
              <div
                key={g.id}
                className="overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
              >
                {g.media_type === "image" && (
                  <img
                    src={g.thumbnail_url || g.media_url}
                    alt={g.title}
                    className="h-36 w-full object-cover"
                  />
                )}
                <div className="p-4">
                  <span className="text-[11px] font-bold text-[var(--brand-interactive)]">
                    {g.category} ({g.media_type})
                  </span>
                  <h3 className="font-heading text-sm font-bold">{g.title}</h3>
                  <button
                    type="button"
                    onClick={() => removeItem("/api/admin/gallery", g.id, "Galeri")}
                    className="mt-3 text-xs font-semibold text-[var(--error-fg)] underline"
                  >
                    Hapus Item
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
