"use client";

import React, { useState } from "react";
import type {
  ContactMessage,
  DonationCampaign,
  DonationChannel,
  DonationConfirmation,
  RishlahApplication,
  TransparencyReport,
} from "@/lib/types";

interface Props {
  channels: DonationChannel[];
  campaigns: DonationCampaign[];
  reports: TransparencyReport[];
  confirmations: DonationConfirmation[];
  contacts: ContactMessage[];
  rishlahApps: RishlahApplication[];
  onNotify: (msg: string, isError?: boolean) => void;
  onRefresh: () => Promise<void>;
}

function formatIdr(val: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(val);
}

export function AdminFinanceInboxTab({
  channels,
  campaigns,
  reports,
  confirmations,
  contacts,
  rishlahApps,
  onNotify,
  onRefresh,
}: Props) {
  const [view, setView] = useState<
    "rekening" | "kampanye" | "laporan" | "konfirmasi" | "kotakmasuk" | "keamanan"
  >("rekening");
  const [busy, setBusy] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  // Bank Channel state
  const [bankName, setBankName] = useState("");
  const [accNum, setAccNum] = useState("");
  const [accHolder, setAccHolder] = useState("");
  const [accNote, setAccNote] = useState("");

  // Campaign Target Edit state
  const [editingCamp, setEditingCamp] = useState<DonationCampaign | null>(null);
  const [campHasTarget, setCampHasTarget] = useState(false);
  const [campTarget, setCampTarget] = useState(0);
  const [campCollected, setCampCollected] = useState(0);

  // Transparency Report state
  const [repPeriod, setRepPeriod] = useState("");
  const [repCat, setRepCat] = useState("Kas ZIS & Operasional");
  const [repInflow, setRepInflow] = useState(0);
  const [repOutflow, setRepOutflow] = useState(0);
  const [repSummary, setRepSummary] = useState("");

  // Password Change state
  const [currPass, setCurrPass] = useState("");
  const [newPass, setNewPass] = useState("");

  const addChannel = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "channel",
          bank_name: bankName,
          account_number: accNum,
          account_holder: accHolder,
          category_note: accNote,
          is_active: 1,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menambah rekening.", true);
      } else {
        onNotify("Rekening donasi resmi ditambahkan.");
        setBankName("");
        setAccNum("");
        setAccHolder("");
        setAccNote("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const updateCampaignProgress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCamp) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/donations", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "campaign",
          id: editingCamp.id,
          title: editingCamp.title,
          category: editingCamp.category,
          description: editingCamp.description,
          distribution_info: editingCamp.distribution_info,
          has_target: campHasTarget ? 1 : 0,
          target_amount: campTarget,
          collected_amount: campCollected,
          is_active: 1,
        }),
      });
      if (res.ok) {
        onNotify("Target & progres donasi berhasil diperbarui.");
        setEditingCamp(null);
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const addReport = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/donations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          entity: "report",
          period_label: repPeriod,
          category: repCat,
          inflow_amount: repInflow,
          outflow_amount: repOutflow,
          balance_amount: repInflow - repOutflow,
          summary: repSummary,
          published_at: today,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal menerbitkan laporan.", true);
      } else {
        onNotify("Laporan transparansi berhasil dipublikasikan.");
        setRepPeriod("");
        setRepInflow(0);
        setRepOutflow(0);
        setRepSummary("");
        await onRefresh();
      }
    } finally {
      setBusy(false);
    }
  };

  const setConfirmStatus = async (
    id: number,
    status: DonationConfirmation["status"]
  ) => {
    const res = await fetch("/api/admin/donations", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "confirmation", id, status }),
    });
    if (res.ok) {
      onNotify(`Status konfirmasi diubah menjadi ${status}.`);
      await onRefresh();
    }
  };

  const removeDonationEntity = async (entity: string, id: number) => {
    const res = await fetch(`/api/admin/donations?entity=${entity}&id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      onNotify("Data berhasil dihapus.");
      await onRefresh();
    }
  };

  const setRishlahStatus = async (
    id: number,
    status: RishlahApplication["status"]
  ) => {
    const res = await fetch("/api/admin/inbox", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      onNotify("Status pendaftar Rishlah diperbarui.");
      await onRefresh();
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/auth/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: currPass,
          newPassword: newPass,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        onNotify(json.error || "Gagal memperbarui kata sandi.", true);
      } else {
        onNotify(json.message);
        setCurrPass("");
        setNewPass("");
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
        {(
          [
            ["rekening", `Rekening Resmi (${channels.length})`],
            ["kampanye", `Target Program Donasi (${campaigns.length})`],
            ["laporan", `Laporan Transparansi (${reports.length})`],
            ["konfirmasi", `Konfirmasi Masuk (${confirmations.length})`],
            [
              "kotakmasuk",
              `Kotak Masuk & Pendaftar Rishlah (${contacts.length + rishlahApps.length})`,
            ],
            ["keamanan", "Ubah Sandi Admin"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setView(id)}
            className={`tap-target rounded-[8px] px-3.5 py-2 text-xs font-bold ${
              view === id
                ? "bg-[#065f46] text-white"
                : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* REKENING RESMI */}
      {view === "rekening" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={addChannel}
            className="lg:col-span-5 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              Tambah Rekening Resmi DKM
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nama Bank
              </label>
              <input
                type="text"
                required
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                placeholder="Contoh: Bank BJB / BSI"
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Nomor Rekening
              </label>
              <input
                type="text"
                required
                value={accNum}
                onChange={(e) => setAccNum(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Atas Nama Rekening
              </label>
              <input
                type="text"
                required
                value={accHolder}
                onChange={(e) => setAccHolder(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Catatan Peruntukan
              </label>
              <textarea
                rows={2}
                value={accNote}
                onChange={(e) => setAccNote(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
            >
              Simpan Rekening
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {channels.map((ch) => (
              <div
                key={ch.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <span className="text-xs font-bold text-[var(--brand-interactive)]">
                    {ch.bank_name}
                  </span>
                  <p className="font-heading text-base font-bold">
                    {ch.account_number}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    a.n. {ch.account_holder}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => removeDonationEntity("channel", ch.id)}
                  className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* KAMPANYE & TARGET DONASI */}
      {view === "kampanye" && (
        <div className="space-y-5">
          {editingCamp && (
            <form
              onSubmit={updateCampaignProgress}
              className="rounded-[16px] border border-[var(--brand-interactive)] bg-[var(--bg-surface)] p-6 space-y-4"
            >
              <h2 className="font-heading text-lg font-bold">
                Atur Target &amp; Capaian Nyata: {editingCamp.title}
              </h2>
              <label className="inline-flex items-center gap-2 text-sm font-semibold">
                <input
                  type="checkbox"
                  checked={campHasTarget}
                  onChange={(e) => setCampHasTarget(e.target.checked)}
                />
                <span>Tampilkan Bar Progres &amp; Target Nominal pada Publik</span>
              </label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                    Target Dana Resmi (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campTarget}
                    onChange={(e) => setCampTarget(Number(e.target.value))}
                    className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                    Nominal Terkumpul Terverifikasi (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={campCollected}
                    onChange={(e) => setCampCollected(Number(e.target.value))}
                    className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
                >
                  Simpan Progres
                </button>
                <button
                  type="button"
                  onClick={() => setEditingCamp(null)}
                  className="rounded-[10px] border border-[var(--border-strong)] px-3 py-2 text-xs font-semibold"
                >
                  Tutup
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {campaigns.map((c) => (
              <div
                key={c.id}
                className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-2"
              >
                <span className="text-xs font-bold text-[var(--brand-interactive)]">
                  {c.category}
                </span>
                <h3 className="font-heading text-base font-bold">{c.title}</h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  {c.has_target
                    ? `Terkumpul ${formatIdr(c.collected_amount)} dari target ${formatIdr(c.target_amount)}`
                    : "Tanpa batas target nominal (penerimaan terbuka sepanjang waktu)"}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setEditingCamp(c);
                    setCampHasTarget(c.has_target === 1);
                    setCampTarget(c.target_amount);
                    setCampCollected(c.collected_amount);
                  }}
                  className="mt-2 rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                >
                  Atur Target &amp; Capaian
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LAPORAN TRANSPARANSI */}
      {view === "laporan" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={addReport}
            className="lg:col-span-5 space-y-3.5 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
          >
            <h2 className="font-heading text-lg font-bold">
              Publikasikan Laporan Transparansi Kas
            </h2>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Label Periode
              </label>
              <input
                type="text"
                required
                value={repPeriod}
                onChange={(e) => setRepPeriod(e.target.value)}
                placeholder="Contoh: November 2026"
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Kategori Kas
              </label>
              <input
                type="text"
                required
                value={repCat}
                onChange={(e) => setRepCat(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Total Penerimaan (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={repInflow}
                  onChange={(e) => setRepInflow(Number(e.target.value))}
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                  Total Penyaluran (Rp)
                </label>
                <input
                  type="number"
                  min={0}
                  required
                  value={repOutflow}
                  onChange={(e) => setRepOutflow(Number(e.target.value))}
                  className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
                Ringkasan Penggunaan Dana
              </label>
              <textarea
                rows={3}
                value={repSummary}
                onChange={(e) => setRepSummary(e.target.value)}
                className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
            >
              Terbitkan Laporan Resmi
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {reports.length === 0 ? (
              <div className="rounded-[14px] border border-dashed border-[var(--border-strong)] p-6 text-xs text-[var(--text-muted)]">
                Belum ada laporan yang dipublikasikan.
              </div>
            ) : (
              reports.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <div>
                    <span className="text-xs font-bold text-[var(--brand-interactive)]">
                      {r.period_label} • {r.category}
                    </span>
                    <p className="text-sm font-bold">
                      Masuk: {formatIdr(r.inflow_amount)} | Keluar:{" "}
                      {formatIdr(r.outflow_amount)} | Saldo:{" "}
                      {formatIdr(r.balance_amount)}
                    </p>
                    {r.summary && (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        {r.summary}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeDonationEntity("report", r.id)}
                    className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                  >
                    Hapus
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* VERIFIKASI KONFIRMASI DONASI */}
      {view === "konfirmasi" && (
        <div className="space-y-3">
          {confirmations.length === 0 ? (
            <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
              Belum ada kiriman konfirmasi transfer donasi dari jamaah.
            </div>
          ) : (
            confirmations.map((cf) => (
              <div
                key={cf.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold uppercase text-[var(--brand-interactive)]">
                    {cf.category} • Status: {cf.status}
                  </span>
                  <h3 className="font-heading text-base font-bold">
                    {cf.donor_name} ({formatIdr(cf.amount)})
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    WA: {cf.donor_phone} • Tanggal Transfer: {cf.transfer_date}
                  </p>
                  {cf.notes && (
                    <p className="text-xs italic text-[var(--text-muted)]">
                      Catatan: &ldquo;{cf.notes}&rdquo;
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmStatus(cf.id, "terverifikasi")}
                    className="rounded-[8px] bg-[#065f46] px-3 py-1.5 text-xs font-bold text-white"
                  >
                    Verifikasi
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmStatus(cf.id, "ditolak")}
                    className="rounded-[8px] border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold"
                  >
                    Tolak
                  </button>
                  <button
                    type="button"
                    onClick={() => removeDonationEntity("confirmation", cf.id)}
                    className="rounded-[8px] border border-red-400/50 px-3 py-1.5 text-xs font-semibold text-[var(--error-fg)]"
                  >
                    Hapus
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* KOTAK MASUK & PENDAFTAR RISHLAH */}
      {view === "kotakmasuk" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <h2 className="font-heading text-lg font-bold">
              Pendaftar &amp; Kolaborasi Rishlah Corps ({rishlahApps.length})
            </h2>
            {rishlahApps.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Belum ada formulir Rishlah yang masuk.
              </p>
            ) : (
              rishlahApps.map((app) => (
                <div
                  key={app.id}
                  className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold uppercase text-[var(--brand-interactive)]">
                      {app.applicant_type} • {app.interest_area}
                    </span>
                    <span className="font-semibold">{app.status}</span>
                  </div>
                  <p className="font-heading text-sm font-bold">
                    {app.full_name} ({app.age_or_org})
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    WA: {app.phone}
                  </p>
                  {app.message && (
                    <p className="text-xs text-[var(--text-muted)]">
                      {app.message}
                    </p>
                  )}
                  <div className="flex gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setRishlahStatus(app.id, "dihubungi")}
                      className="rounded-[6px] border border-[var(--border-strong)] px-2.5 py-1 text-xs font-semibold"
                    >
                      Tandai Dihubungi
                    </button>
                    <button
                      type="button"
                      onClick={() => setRishlahStatus(app.id, "diterima")}
                      className="rounded-[6px] bg-[#065f46] px-2.5 py-1 text-xs font-semibold text-white"
                    >
                      Terima
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-lg font-bold">
              Pesan Sekretariat ({contacts.length})
            </h2>
            {contacts.length === 0 ? (
              <p className="text-xs text-[var(--text-muted)]">
                Belum ada pesan kontak yang masuk.
              </p>
            ) : (
              contacts.map((msg) => (
                <div
                  key={msg.id}
                  className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-1.5"
                >
                  <span className="text-xs font-bold text-[var(--brand-interactive)]">
                    {msg.subject}
                  </span>
                  <p className="font-heading text-sm font-bold">
                    {msg.name} ({msg.email})
                  </p>
                  {msg.phone && (
                    <p className="text-xs text-[var(--text-muted)]">
                      Telp/WA: {msg.phone}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* KEAMANAN SANDI ADMIN */}
      {view === "keamanan" && (
        <form
          onSubmit={changePassword}
          className="max-w-md space-y-4 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
        >
          <h2 className="font-heading text-lg font-bold">
            Perbarui Kata Sandi Admin CMS
          </h2>
          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Kata Sandi Saat Ini
            </label>
            <input
              type="password"
              required
              value={currPass}
              onChange={(e) => setCurrPass(e.target.value)}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-[var(--text-muted)]">
              Kata Sandi Baru (Minimal 8 Karakter)
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              className="mt-1 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-5 py-2 text-xs font-bold text-[var(--brand-on-interactive)]"
          >
            Simpan Kata Sandi Baru
          </button>
        </form>
      )}
    </div>
  );
}
