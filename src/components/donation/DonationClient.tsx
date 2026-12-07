"use client";

import React, { useState } from "react";
import { ScrollReveal } from "@/components/global/ScrollReveal";
import type {
  DonationCampaign,
  DonationChannel,
  TransparencyReport,
} from "@/lib/types";

function formatRupiah(num: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(num);
}

export function DonationClient({
  channels,
  campaigns,
  reports,
}: {
  channels: DonationChannel[];
  campaigns: DonationCampaign[];
  reports: TransparencyReport[];
}) {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [masked, setMasked] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(
    campaigns[0]?.category || "Bidang ZIS"
  );
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleCopy = async (id: number, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard fallback
    }
  };

  const handleConfirmSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setSubmitting(true);
    setFeedback(null);
    const fd = new FormData(form);

    try {
      const res = await fetch("/api/public/confirm-donation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          donor_name: String(fd.get("donor_name") || ""),
          donor_phone: String(fd.get("donor_phone") || ""),
          category: String(fd.get("category") || ""),
          amount: Number(fd.get("amount") || 0),
          transfer_date: String(fd.get("transfer_date") || ""),
          notes: String(fd.get("notes") || ""),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json.error || "Gagal menyimpan konfirmasi donasi.",
        });
      } else {
        setFeedback({ type: "success", text: json.message });
        form.reset();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Terjadi kendala jaringan saat mengirim konfirmasi.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const todayIso = new Date().toISOString().slice(0, 10);

  return (
    <div className="space-y-16">
      {/* 1. Rekening Resmi DKM */}
      <ScrollReveal variant="scale-blur">
      <section aria-labelledby="rekening-resmi-heading">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/18 pb-4">
          <div>
            <h2
              id="rekening-resmi-heading"
              className="story-text-shadow font-heading text-2xl font-bold text-white"
            >
              Informasi Rekening Resmi Masjid Al-Ishlah
            </h2>
            <p className="story-text-shadow mt-1 text-sm text-white/88">
              Seluruh rekening dikelola oleh pengurus resmi yang ditunjuk DKM Masjid Al-Ishlah Soreang Indah.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMasked((m) => !m)}
            aria-pressed={masked}
            className="tap-target rounded-[10px] border border-white/25 bg-[#06281e]/68 px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#06281e]/85"
          >
            {masked ? "Tampilkan Nomor Lengkap" : "Samarkan Tampilan"}
          </button>
        </div>

        {channels.length === 0 ? (
          <div className="mt-6 rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
            Data rekening resmi sedang diperbarui oleh Bendahara DKM melalui Dashboard Admin.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {channels.map((ch) => {
              const displayNumber = masked
                ? `${ch.account_number.slice(0, 4)}••••••••${ch.account_number.slice(-3)}`
                : ch.account_number;
              return (
                <div
                  key={ch.id}
                  className="rounded-[18px] border border-white/18 bg-[#063d2d]/68 p-6 text-white shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-[6px] bg-white/15 px-3 py-1 text-xs font-bold text-[#ebd094]">
                      {ch.bank_name}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(ch.id, ch.account_number)}
                      className="tap-target rounded-[8px] bg-[#10b981] px-3.5 py-1.5 text-xs font-bold text-[#05291e] transition-colors hover:bg-[#34d399]"
                    >
                      {copiedId === ch.id
                        ? "✓ Nomor Tersalin"
                        : "Salin Nomor Rekening"}
                    </button>
                  </div>

                  <p className="mt-5 font-heading text-2xl font-extrabold tracking-wider sm:text-3xl">
                    {displayNumber}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white/90">
                    Atas Nama: {ch.account_holder}
                  </p>
                  {ch.category_note && (
                    <p className="mt-3 border-t border-white/15 pt-3 text-xs leading-relaxed text-white/80">
                      {ch.category_note}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
      </ScrollReveal>

      {/* 2. Jenis Donasi & Program yang Membutuhkan Dukungan */}
      <ScrollReveal variant="stagger">
      <section aria-labelledby="program-dukungan-heading">
        <h2
          id="program-dukungan-heading"
          className="story-text-shadow font-heading text-2xl font-bold text-white"
        >
          Program yang Membutuhkan Dukungan &amp; Alur Penyaluran
        </h2>
        <p className="story-text-shadow mt-1 text-sm text-white/88">
          Pilih peruntukan zakat, infaq, shodaqoh, atau wakaf sesuai bidang kemaslahatan umat. Target nominal hanya ditampilkan apabila telah ditetapkan resmi oleh Bendahara DKM.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {campaigns.map((camp) => {
            const showProgress =
              camp.has_target === 1 && camp.target_amount > 0;
            const pct = showProgress
              ? Math.min(
                  100,
                  Math.round((camp.collected_amount / camp.target_amount) * 100)
                )
              : 0;

            return (
              <article
                key={camp.id}
                data-reveal-item
                className="flex flex-col justify-between rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
                    {camp.category}
                  </span>
                  <h3 className="mt-1.5 font-heading text-xl font-bold text-[var(--text-primary)]">
                    {camp.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {camp.description}
                  </p>

                  {camp.distribution_info && (
                    <div className="mt-4 rounded-[10px] bg-[var(--bg-subtle)] p-3.5 text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">
                        Penyaluran:{" "}
                      </strong>
                      {camp.distribution_info}
                    </div>
                  )}

                  {showProgress && (
                    <div className="mt-5 space-y-2">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-[var(--brand-interactive)]">
                          Terkumpul: {formatRupiah(camp.collected_amount)}
                        </span>
                        <span className="text-[var(--text-muted)]">
                          Target: {formatRupiah(camp.target_amount)} ({pct}%)
                        </span>
                      </div>
                      <progress
                        value={pct}
                        max={100}
                        aria-label={`Progres donasi ${camp.title}`}
                        className="h-2.5 w-full overflow-hidden rounded-full"
                      />
                    </div>
                  )}
                </div>

                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <a
                    href="#konfirmasi-donasi"
                    onClick={() => setSelectedCategory(camp.category)}
                    className="tap-target inline-flex items-center text-sm font-semibold text-[var(--brand-interactive)] hover:underline"
                  >
                    Pilih &amp; Konfirmasi untuk {camp.category}
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      </ScrollReveal>

      {/* 3. Laporan Transparansi Penggunaan Dana */}
      <ScrollReveal variant="slide-left">
      <section aria-labelledby="laporan-transparansi-heading">
        <h2
          id="laporan-transparansi-heading"
          className="story-text-shadow font-heading text-2xl font-bold text-white"
        >
          Laporan Transparansi Penggunaan Dana Umat
        </h2>
        <p className="story-text-shadow mt-1 text-sm text-white/88">
          Rekapitulasi penerimaan dan penyaluran dana yang dipublikasikan secara resmi oleh Bendahara DKM Masjid Al-Ishlah.
        </p>

        {reports.length === 0 ? (
          <div className="mt-6 rounded-[18px] border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center">
            <p className="font-heading text-base font-bold text-[var(--text-primary)]">
              Belum Ada Laporan Periode yang Dipublikasikan
            </p>
            <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--text-muted)]">
              Sesuai prinsip amanah dan anti-manipulasi data, website ini tidak menampilkan angka laporan fiktif. Laporan kas &amp; penyaluran ZIS akan langsung tampil pada tabel ini segera setelah diinput oleh Bendahara DKM melalui Dashboard Admin.
            </p>
          </div>
        ) : (
          <div className="mt-6 overflow-x-auto rounded-[16px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-sm">
              <caption className="visually-hidden">
                Tabel laporan transparansi penerimaan dan penyaluran dana Masjid Al-Ishlah
              </caption>
              <thead className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-xs uppercase text-[var(--text-secondary)]">
                <tr>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Periode
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Bidang / Kas
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Penerimaan
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Penyaluran
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Saldo Akhir
                  </th>
                  <th scope="col" className="px-5 py-3.5 font-bold">
                    Keterangan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {reports.map((rep) => (
                  <tr key={rep.id}>
                    <th scope="row" className="px-5 py-4 font-semibold text-[var(--text-primary)]">
                      {rep.period_label}
                    </th>
                    <td className="px-5 py-4 text-[var(--text-secondary)]">
                      {rep.category}
                    </td>
                    <td className="px-5 py-4 font-medium text-[var(--brand-interactive)]">
                      {formatRupiah(rep.inflow_amount)}
                    </td>
                    <td className="px-5 py-4 text-[var(--text-primary)]">
                      {formatRupiah(rep.outflow_amount)}
                    </td>
                    <td className="px-5 py-4 font-bold text-[var(--text-primary)]">
                      {formatRupiah(rep.balance_amount)}
                    </td>
                    <td className="px-5 py-4 text-xs text-[var(--text-secondary)]">
                      {rep.summary || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      </ScrollReveal>

      {/* 4. Formulir Konfirmasi Donasi */}
      <ScrollReveal variant="fade-up">
      <section
        id="konfirmasi-donasi"
        aria-labelledby="konfirmasi-heading"
        className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10"
      >
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--brand-interactive)]">
            Pencatatan Amanah
          </span>
          <h2
            id="konfirmasi-heading"
            className="mt-1 font-heading text-2xl font-bold text-[var(--text-primary)]"
          >
            Formulir Konfirmasi Transfer Donasi
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
            Setelah melakukan transfer ke rekening resmi DKM, silakan isi konfirmasi berikut agar dana tercatat sesuai peruntukan program yang Anda pilih.
          </p>
        </div>

        <form onSubmit={handleConfirmSubmit} className="mt-6 max-w-3xl space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="donor_name" className="block text-sm font-semibold text-[var(--text-primary)]">
                Nama Donatur (atau Hamba Allah)
              </label>
              <span id="donor-name-hint" className="block text-xs text-[var(--text-muted)] mb-1">
                Minimal 2 karakter
              </span>
              <input
                id="donor_name"
                name="donor_name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                aria-describedby="donor-name-hint"
                data-error="donor-name-err"
                className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
              />
              <div id="donor-name-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Masukkan nama donatur minimal 2 karakter.
              </div>
            </div>

            <div>
              <label htmlFor="donor_phone" className="block text-sm font-semibold text-[var(--text-primary)]">
                Nomor WhatsApp Konfirmasi
              </label>
              <span id="donor-phone-hint" className="block text-xs text-[var(--text-muted)] mb-1">
                Contoh: 082385387709
              </span>
              <input
                id="donor_phone"
                name="donor_phone"
                type="tel"
                required
                minLength={8}
                autoComplete="tel"
                aria-describedby="donor-phone-hint"
                data-error="donor-phone-err"
                className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
              />
              <div id="donor-phone-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Masukkan nomor WhatsApp minimal 8 digit.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="donation_category" className="block text-sm font-semibold text-[var(--text-primary)]">
                Kategori Peruntukan
              </label>
              <select
                id="donation_category"
                name="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                required
                className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
              >
                <option value="Bidang ZIS">01. Bidang ZIS (Zakat/Infaq/Shodaqoh)</option>
                <option value="Sosial Keumatan">02. Sosial Keumatan &amp; Beras Perelek</option>
                <option value="Program Pendidikan">03. Program Pendidikan (PAUD/DTA/Tahsin)</option>
                <option value="Pembangunan & Gedung">04. Pembangunan &amp; Pemeliharaan</option>
                <option value="Kegiatan Ramadhan">05. Kegiatan Gema Ramadhan</option>
                <option value="Majelis Ta'lim">06. Majelis Ta&apos;lim</option>
                <option value="Tabungan Qurban / KPJ">07. Tabungan Qurban / KPJ</option>
              </select>
            </div>

            <div>
              <label htmlFor="donation_amount" className="block text-sm font-semibold text-[var(--text-primary)]">
                Nominal Transfer (Rp)
              </label>
              <input
                id="donation_amount"
                name="amount"
                type="number"
                min={1000}
                step={1000}
                required
                data-error="donation-amount-err"
                className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
              />
              <div id="donation-amount-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Masukkan nominal minimal Rp 1.000.
              </div>
            </div>

            <div>
              <label htmlFor="transfer_date" className="block text-sm font-semibold text-[var(--text-primary)]">
                Tanggal Transfer
              </label>
              <input
                id="transfer_date"
                name="transfer_date"
                type="date"
                defaultValue={todayIso}
                required
                data-error="transfer-date-err"
                className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
              />
              <div id="transfer-date-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Pilih tanggal transfer.
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="donation_notes" className="block text-sm font-semibold text-[var(--text-primary)]">
              Catatan / Doa Khusus (Opsional)
            </label>
            <textarea
              id="donation_notes"
              name="notes"
              rows={3}
              className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
            />
          </div>

          {feedback && (
            <div
              role={feedback.type === "error" ? "alert" : "status"}
              className={`rounded-[10px] p-4 text-sm font-medium ${
                feedback.type === "success"
                  ? "bg-[#065f46] text-white"
                  : "bg-[var(--error-bg)] text-[var(--error-fg)] border border-red-400/40"
              }`}
            >
              {feedback.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="tap-target inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[var(--brand-interactive)] px-6 py-3 text-sm font-bold text-[var(--brand-on-interactive)] hover:bg-[var(--brand-interactive-hover)] disabled:opacity-60"
          >
            {submitting ? "Menyimpan Konfirmasi..." : "Kirim Konfirmasi Donasi"}
          </button>
        </form>
      </section>
      </ScrollReveal>
    </div>
  );
}
