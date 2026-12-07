"use client";

import React, { useState } from "react";
import { ImageUploadField } from "./ImageUploadField";
import type {
  OrganizationMember,
  SiteContactSettings,
  SiteProfileSettings,
  SiteRishlahSettings,
} from "@/lib/types";

interface Props {
  initialProfile: SiteProfileSettings;
  initialContact: SiteContactSettings;
  initialRishlah: SiteRishlahSettings;
  initialMembers: OrganizationMember[];
  onNotify: (msg: string, isError?: boolean) => void;
  onRefresh: () => Promise<void>;
}

export function AdminProfileOrgTab({
  initialProfile,
  initialContact,
  initialRishlah,
  initialMembers,
  onNotify,
  onRefresh,
}: Props) {
  const [subTab, setSubTab] = useState<"profil" | "struktur" | "kontak" | "rishlah">("profil");
  const [profile, setProfile] = useState<SiteProfileSettings>(initialProfile);
  const [missionsText, setMissionsText] = useState(initialProfile.missions.join("\n"));
  const [contact, setContact] = useState<SiteContactSettings>(initialContact);
  const [rishlah, setRishlah] = useState<SiteRishlahSettings>(initialRishlah);
  const [rishlahMissionsText, setRishlahMissionsText] = useState(
    initialRishlah.missions.join("\n")
  );
  const [saving, setSaving] = useState(false);

  // Organization member form state
  const [editingMember, setEditingMember] = useState<OrganizationMember | null>(null);
  const [roleTitle, setRoleTitle] = useState("");
  const [division, setDivision] = useState("");
  const [personName, setPersonName] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [sortOrder, setSortOrder] = useState(1);

  const saveSetting = async (key: "profile" | "contact" | "rishlah", value: unknown) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menyimpan pengaturan.", true);
      } else {
        onNotify("Pengaturan berhasil diperbarui.");
        await onRefresh();
      }
    } catch {
      onNotify("Koneksi gagal saat menyimpan.", true);
    } finally {
      setSaving(false);
    }
  };

  const resetMemberForm = () => {
    setEditingMember(null);
    setRoleTitle("");
    setDivision("");
    setPersonName("");
    setPhotoUrl("");
    setSortOrder(initialMembers.length + 1);
  };

  const startEditMember = (m: OrganizationMember) => {
    setEditingMember(m);
    setRoleTitle(m.role_title);
    setDivision(m.division);
    setPersonName(m.person_name);
    setPhotoUrl(m.photo_url);
    setSortOrder(m.sort_order);
  };

  const submitMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/organization", {
        method: editingMember ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingMember?.id,
          role_title: roleTitle,
          division,
          person_name: personName,
          photo_url: photoUrl,
          sort_order: sortOrder,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menyimpan pengurus.", true);
      } else {
        onNotify(
          editingMember
            ? "Data pengurus diperbarui."
            : "Jabatan baru ditambahkan ke struktur DKM."
        );
        resetMemberForm();
        await onRefresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const deleteMember = async (id: number) => {
    const res = await fetch(`/api/admin/organization?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onNotify("Jabatan struktur DKM dihapus.");
      await onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
        {(
          [
            ["profil", "Profil, Sejarah & Visi-Misi"],
            ["struktur", "Struktur Organisasi DKM"],
            ["kontak", "Informasi Kontak & Lokasi"],
            ["rishlah", "Konten Rishlah Corps"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSubTab(id)}
            className={`tap-target rounded-[8px] px-3.5 py-2 text-xs font-bold ${
              subTab === id
                ? "bg-[#065f46] text-white"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {subTab === "profil" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const updated: SiteProfileSettings = {
              ...profile,
              missions: missionsText
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean),
            };
            setProfile(updated);
            saveSetting("profile", updated);
          }}
          className="space-y-4 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <h2 className="font-heading text-lg font-bold">
            Profil Masjid, Sejarah, Visi &amp; Misi
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nama Resmi Organisasi
              </label>
              <input
                type="text"
                required
                value={profile.orgName}
                onChange={(e) => setProfile({ ...profile, orgName: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Identitas Singkat / Tagline
              </label>
              <input
                type="text"
                required
                value={profile.tagline}
                onChange={(e) => setProfile({ ...profile, tagline: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Headline Hero Beranda
              </label>
              <input
                type="text"
                required
                value={profile.heroHeadline}
                onChange={(e) =>
                  setProfile({ ...profile, heroHeadline: e.target.value })
                }
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Subheadline Hero Beranda
              </label>
              <input
                type="text"
                required
                value={profile.heroSubheadline}
                onChange={(e) =>
                  setProfile({ ...profile, heroSubheadline: e.target.value })
                }
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Ringkasan Identitas &amp; Peran Masjid
            </label>
            <textarea
              rows={3}
              required
              value={profile.identitySummary}
              onChange={(e) =>
                setProfile({ ...profile, identitySummary: e.target.value })
              }
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Sejarah Resmi Masjid Al-Ishlah (Ditampilkan di Halaman Profil)
            </label>
            <textarea
              rows={5}
              value={profile.historyText}
              onChange={(e) =>
                setProfile({ ...profile, historyText: e.target.value })
              }
              placeholder="Tuliskan kronologi sejarah pembangunan dan perkembangan Masjid Al-Ishlah Soreang Indah..."
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Visi Masjid Al-Ishlah
            </label>
            <input
              type="text"
              required
              value={profile.vision}
              onChange={(e) => setProfile({ ...profile, vision: e.target.value })}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Daftar Misi (Satu baris per poin misi)
            </label>
            <textarea
              rows={4}
              required
              value={missionsText}
              onChange={(e) => setMissionsText(e.target.value)}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-5 py-2.5 text-sm font-bold text-[var(--brand-on-interactive)]"
          >
            {saving ? "Menyimpan..." : "Simpan Profil & Visi-Misi"}
          </button>
        </form>
      )}

      {subTab === "struktur" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={submitMember}
            className="lg:col-span-5 space-y-4 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              {editingMember ? "Perbarui Pengurus DKM" : "Tambah Jabatan DKM"}
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nama Jabatan
              </label>
              <input
                type="text"
                required
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="Contoh: Ketua DKM"
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Bidang Kepengurusan
              </label>
              <input
                type="text"
                required
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                placeholder="Contoh: Bidang ZIS"
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nama Pejabat / Pengurus
              </label>
              <input
                type="text"
                value={personName}
                onChange={(e) => setPersonName(e.target.value)}
                placeholder="Kosongkan jika belum ditetapkan"
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <ImageUploadField
              label="Foto Pengurus (Opsional)"
              value={photoUrl}
              onChange={setPhotoUrl}
            />
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Urutan Tampil
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="mt-1 w-28 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
              >
                {editingMember ? "Simpan Perubahan" : "Tambah ke Struktur"}
              </button>
              {editingMember && (
                <button
                  type="button"
                  onClick={resetMemberForm}
                  className="tap-target rounded-[10px] border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold"
                >
                  Batal
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {initialMembers.map((m) => (
              <div
                key={m.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <span className="text-xs font-semibold text-[var(--brand-interactive)]">
                    #{m.sort_order} • {m.division}
                  </span>
                  <p className="font-heading text-sm font-bold">{m.role_title}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {m.person_name || "(Nama belum diisi)"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => startEditMember(m)}
                    className="rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                  >
                    Isi / Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteMember(m.id)}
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

      {subTab === "kontak" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveSetting("contact", contact);
          }}
          className="space-y-4 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <h2 className="font-heading text-lg font-bold">
            Informasi Kontak Resmi, Instagram &amp; Koordinat Lokasi
          </h2>
          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Alamat Lengkap Masjid
            </label>
            <input
              type="text"
              required
              value={contact.address}
              onChange={(e) => setContact({ ...contact, address: e.target.value })}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Kontak DKM
              </label>
              <input
                type="text"
                value={contact.phoneDkm}
                onChange={(e) => setContact({ ...contact, phoneDkm: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Kontak Admin Masjid
              </label>
              <input
                type="text"
                value={contact.phoneAdmin}
                onChange={(e) => setContact({ ...contact, phoneAdmin: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Kontak Admin Rishlah
              </label>
              <input
                type="text"
                value={contact.phoneRishlah}
                onChange={(e) =>
                  setContact({ ...contact, phoneRishlah: e.target.value })
                }
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Email DKM
              </label>
              <input
                type="email"
                value={contact.emailDkm}
                onChange={(e) => setContact({ ...contact, emailDkm: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                URL Instagram Resmi Masjid
              </label>
              <input
                type="url"
                value={contact.instagramMasjid}
                onChange={(e) =>
                  setContact({ ...contact, instagramMasjid: e.target.value })
                }
                placeholder="https://instagram.com/..."
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-5 py-2.5 text-sm font-bold text-[var(--brand-on-interactive)]"
          >
            {saving ? "Menyimpan..." : "Simpan Informasi Kontak"}
          </button>
        </form>
      )}

      {subTab === "rishlah" && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const updated: SiteRishlahSettings = {
              ...rishlah,
              missions: rishlahMissionsText
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean),
            };
            setRishlah(updated);
            saveSetting("rishlah", updated);
          }}
          className="space-y-4 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <h2 className="font-heading text-lg font-bold">
            Identitas &amp; Program Rishlah Corps
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nama Komunitas
              </label>
              <input
                type="text"
                value={rishlah.name}
                onChange={(e) => setRishlah({ ...rishlah, name: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Konsep / Semboyan
              </label>
              <input
                type="text"
                value={rishlah.motto}
                onChange={(e) => setRishlah({ ...rishlah, motto: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Rentang Usia Rekrutmen
              </label>
              <input
                type="text"
                value={rishlah.ageRange}
                onChange={(e) => setRishlah({ ...rishlah, ageRange: e.target.value })}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Deskripsi Pengantar Rishlah Corps
            </label>
            <textarea
              rows={2}
              value={rishlah.intro}
              onChange={(e) => setRishlah({ ...rishlah, intro: e.target.value })}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Visi Rishlah Corps
            </label>
            <textarea
              rows={2}
              value={rishlah.vision}
              onChange={(e) => setRishlah({ ...rishlah, vision: e.target.value })}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Misi Rishlah Corps (Satu baris per misi)
            </label>
            <textarea
              rows={4}
              value={rishlahMissionsText}
              onChange={(e) => setRishlahMissionsText(e.target.value)}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>

          <label className="inline-flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              checked={rishlah.recruitmentOpen}
              onChange={(e) =>
                setRishlah({ ...rishlah, recruitmentOpen: e.target.checked })
              }
            />
            <span>Buka Pendaftaran Anggota Baru di Halaman Rishlah</span>
          </label>

          <div>
            <button
              type="submit"
              disabled={saving}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-5 py-2.5 text-sm font-bold text-[var(--brand-on-interactive)]"
            >
              {saving ? "Menyimpan..." : "Simpan Konten Rishlah Corps"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
