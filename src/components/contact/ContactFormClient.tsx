"use client";

import React, { useState } from "react";

export function ContactFormClient() {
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
      const res = await fetch("/api/public/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(fd.get("name") || ""),
          email: String(fd.get("email") || ""),
          phone: String(fd.get("phone") || ""),
          subject: String(fd.get("subject") || ""),
          message: String(fd.get("message") || ""),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: json.error || "Gagal mengirim pesan.",
        });
      } else {
        setFeedback({ type: "success", text: json.message });
        form.reset();
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Terjadi gangguan jaringan. Silakan coba kembali.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-5"
    >
      <h2 className="font-heading text-2xl font-bold text-[var(--text-primary)]">
        Kirim Pesan ke Sekretariat DKM
      </h2>
      <p className="text-sm text-[var(--text-secondary)]">
        Sampaikan pertanyaan mengenai program ZIS, pendaftaran KOBER/PAUD &amp; DTA, konsultasi sosial, atau agenda masjid.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-semibold text-[var(--text-primary)]">
            Nama Lengkap
          </label>
          <span id="contact-name-hint" className="block text-xs text-[var(--text-muted)] mb-1">
            Minimal 2 karakter
          </span>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            minLength={2}
            autoComplete="name"
            aria-describedby="contact-name-hint"
            data-error="contact-name-err"
            className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
          />
          <div id="contact-name-err" className="field-error-msg">
            <span role="img" aria-label="Error">!</span> Masukkan nama lengkap Anda.
          </div>
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-sm font-semibold text-[var(--text-primary)]">
            Alamat Email
          </label>
          <span id="contact-email-hint" className="block text-xs text-[var(--text-muted)] mb-1">
            Format: nama@email.com
          </span>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-describedby="contact-email-hint"
            data-error="contact-email-err"
            className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
          />
          <div id="contact-email-err" className="field-error-msg">
            <span role="img" aria-label="Error">!</span> Masukkan alamat email yang valid.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-semibold text-[var(--text-primary)]">
            Nomor WhatsApp (Opsional)
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
          />
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-sm font-semibold text-[var(--text-primary)]">
            Subjek Pesan
          </label>
          <select
            id="contact-subject"
            name="subject"
            required
            defaultValue=""
            data-error="contact-subj-err"
            className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
          >
            <option value="" disabled>
              Pilih subjek...
            </option>
            <option value="Program & Kegiatan">Program &amp; Kegiatan</option>
            <option value="ZIS & Donasi">ZIS &amp; Donasi</option>
            <option value="Pendidikan (PAUD/DTA/Tahsin)">
              Pendidikan (PAUD/DTA/Tahsin)
            </option>
            <option value="Layanan Sosial / KPJ">Layanan Sosial / KPJ</option>
            <option value="Pertanyaan Umum">Pertanyaan Umum</option>
          </select>
          <div id="contact-subj-err" className="field-error-msg">
            <span role="img" aria-label="Error">!</span> Pilih subjek pesan terlebih dahulu.
          </div>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-semibold text-[var(--text-primary)]">
          Isi Pesan
        </label>
        <span id="contact-msg-hint" className="block text-xs text-[var(--text-muted)] mb-1">
          Minimal 10 karakter
        </span>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          minLength={10}
          aria-describedby="contact-msg-hint"
          data-error="contact-msg-err"
          className="w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm"
        />
        <div id="contact-msg-err" className="field-error-msg">
          <span role="img" aria-label="Error">!</span> Tuliskan isi pesan minimal 10 karakter.
        </div>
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
        {submitting ? "Mengirim Pesan..." : "Kirim Pesan ke Sekretariat"}
      </button>
    </form>
  );
}
