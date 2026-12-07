"use client";

import React, { useState } from "react";

export function RishlahForms({ recruitmentOpen }: { recruitmentOpen: boolean }) {
  const [mode, setMode] = useState<"anggota" | "kolaborasi">("anggota");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
      const res = await fetch("/api/public/rishlah-apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          applicant_type: mode,
          full_name: String(fd.get("full_name") || ""),
          age_or_org: String(fd.get("age_or_org") || ""),
          phone: String(fd.get("phone") || ""),
          email: String(fd.get("email") || ""),
          interest_area: String(fd.get("interest_area") || ""),
          message: String(fd.get("message") || ""),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json.error || "Gagal mengirim formulir.",
        });
      } else {
        setFeedback({ type: "success", text: json.message });
        form.reset();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Terjadi gangguan jaringan saat mengirim formulir.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="kolaborasi-komunitas"
      className="rounded-[20px] border border-[#10b981]/32 bg-[#061f17]/72 p-6 text-white sm:p-8"
    >
      <div
        role="tablist"
        aria-label="Jenis pendaftaran Rishlah Corps"
        className="flex flex-wrap gap-2 border-b border-white/10 pb-5"
      >
        <button
          role="tab"
          type="button"
          aria-selected={mode === "anggota"}
          onClick={() => {
            setMode("anggota");
            setFeedback(null);
          }}
          className={`tap-target rounded-[10px] px-4 py-2.5 text-sm font-bold transition-colors ${
            mode === "anggota"
              ? "bg-[#10b981] text-[#05291e]"
              : "border border-white/15 text-white/80 hover:bg-white/10"
          }`}
        >
          Rekrutmen Anggota Muda
        </button>
        <button
          role="tab"
          type="button"
          aria-selected={mode === "kolaborasi"}
          onClick={() => {
            setMode("kolaborasi");
            setFeedback(null);
          }}
          className={`tap-target rounded-[10px] px-4 py-2.5 text-sm font-bold transition-colors ${
            mode === "kolaborasi"
              ? "bg-[#c8a96b] text-[#171c1a]"
              : "border border-white/15 text-white/80 hover:bg-white/10"
          }`}
        >
          Ajukan Kolaborasi Komunitas
        </button>
      </div>

      {mode === "anggota" && !recruitmentOpen ? (
        <div className="mt-6 rounded-[14px] border border-white/15 bg-white/[0.04] p-6 text-sm text-white/85">
          Gelombang rekrutmen anggota baru sedang ditutup sementara oleh pengurus Rishlah Corps. Anda tetap dapat mengajukan kolaborasi kegiatan melalui tab Kolaborasi Komunitas.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="rishlah-name" className="block text-sm font-semibold text-white">
                {mode === "anggota" ? "Nama Lengkap Calon Anggota" : "Nama Penanggung Jawab"}
              </label>
              <span id="rishlah-name-hint" className="block text-xs text-white/60 mb-1">
                Minimal 2 karakter sesuai identitas
              </span>
              <input
                id="rishlah-name"
                name="full_name"
                type="text"
                required
                minLength={2}
                autoComplete="name"
                aria-describedby="rishlah-name-hint"
                data-error="rishlah-name-err"
                className="w-full rounded-[10px] border border-white/20 bg-[#04140f]/75 px-3.5 py-2.5 text-sm text-white"
              />
              <div id="rishlah-name-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Masukkan nama lengkap minimal 2 karakter.
              </div>
            </div>

            <div>
              <label htmlFor="rishlah-age-org" className="block text-sm font-semibold text-white">
                {mode === "anggota" ? "Usia & Sekolah / Kampus" : "Nama Komunitas / Instansi"}
              </label>
              <span id="rishlah-org-hint" className="block text-xs text-white/60 mb-1">
                {mode === "anggota"
                  ? "Contoh: 17 Tahun, SMAN 1 Soreang"
                  : "Contoh: ROHIS / Komunitas Pemuda Bandung"}
              </span>
              <input
                id="rishlah-age-org"
                name="age_or_org"
                type="text"
                required
                aria-describedby="rishlah-org-hint"
                data-error="rishlah-org-err"
                className="w-full rounded-[10px] border border-white/20 bg-[#04140f]/75 px-3.5 py-2.5 text-sm text-white"
              />
              <div id="rishlah-org-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Kolom ini wajib diisi.
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="rishlah-phone" className="block text-sm font-semibold text-white">
                Nomor WhatsApp Aktif
              </label>
              <span id="rishlah-phone-hint" className="block text-xs text-white/60 mb-1">
                Contoh: 081224079173
              </span>
              <input
                id="rishlah-phone"
                name="phone"
                type="tel"
                required
                minLength={8}
                autoComplete="tel"
                aria-describedby="rishlah-phone-hint"
                data-error="rishlah-phone-err"
                className="w-full rounded-[10px] border border-white/20 bg-[#04140f]/75 px-3.5 py-2.5 text-sm text-white"
              />
              <div id="rishlah-phone-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Masukkan nomor WhatsApp aktif minimal 8 digit.
              </div>
            </div>

            <div>
              <label htmlFor="rishlah-interest" className="block text-sm font-semibold text-white">
                {mode === "anggota" ? "Bidang Minat Kontribusi" : "Bentuk Kolaborasi"}
              </label>
              <span className="block text-xs text-white/60 mb-1">
                Pilih satu bidang utama
              </span>
              <select
                id="rishlah-interest"
                name="interest_area"
                required
                data-error="rishlah-int-err"
                defaultValue=""
                className="w-full rounded-[10px] border border-white/20 bg-[#04140f]/75 px-3.5 py-2.5 text-sm text-white"
              >
                <option value="" disabled>
                  Pilih bidang...
                </option>
                {mode === "anggota" ? (
                  <>
                    <option value="Media Kreatif & Desain Dakwah">
                      Media Kreatif &amp; Desain Dakwah
                    </option>
                    <option value="Event & Rishlah Youth Day">
                      Event &amp; Rishlah Youth Day
                    </option>
                    <option value="Sosial & Go Green Lingkungan">
                      Sosial &amp; Go Green Lingkungan
                    </option>
                    <option value="Kajian Sirah & Imam Muda">
                      Kajian Sirah &amp; Imam Muda
                    </option>
                  </>
                ) : (
                  <>
                    <option value="Kajian Pemuda Gabungan">
                      Kajian Pemuda Gabungan
                    </option>
                    <option value="Aksi Sosial & Lingkungan">
                      Aksi Sosial &amp; Lingkungan
                    </option>
                    <option value="Pelatihan Skill & Kreativitas">
                      Pelatihan Skill &amp; Kreativitas
                    </option>
                    <option value="Program Ramadhan Bersama">
                      Program Ramadhan Bersama
                    </option>
                  </>
                )}
              </select>
              <div id="rishlah-int-err" className="field-error-msg">
                <span role="img" aria-label="Error">!</span> Silakan pilih salah satu bidang.
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="rishlah-msg" className="block text-sm font-semibold text-white">
              {mode === "anggota"
                ? "Motivasi Bergabung (Opsional)"
                : "Rincian Gagasan Kolaborasi"}
            </label>
            <textarea
              id="rishlah-msg"
              name="message"
              rows={3}
              className="mt-1.5 w-full rounded-[10px] border border-white/20 bg-[#04140f]/75 px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          {feedback && (
            <div
              role={feedback.type === "error" ? "alert" : "status"}
              className={`rounded-[10px] p-4 text-sm font-medium ${
                feedback.type === "success"
                  ? "bg-[#065f46] text-white border border-[#10b981]"
                  : "bg-[#3b1818] text-[#fca5a5] border border-red-400/40"
              }`}
            >
              {feedback.text}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="tap-target inline-flex min-h-[46px] items-center justify-center rounded-[10px] bg-[#10b981] px-6 py-3 text-sm font-bold text-[#05291e] transition-colors hover:bg-[#34d399] disabled:opacity-60"
          >
            {submitting
              ? "Mengirim Formulir..."
              : mode === "anggota"
              ? "Kirim Pendaftaran Anggota Rishlah"
              : "Kirim Proposal Kolaborasi"}
          </button>
        </form>
      )}
    </div>
  );
}
