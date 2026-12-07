"use client";

import React, { useId, useState } from "react";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
}

export function ImageUploadField({
  label,
  value,
  onChange,
}: ImageUploadFieldProps) {
  const inputId = useId();
  const [uploading, setUploading] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setUploading(true);
    setErrMsg(null);
    try {
      const formData = new FormData();
      formData.append("file", selected);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setErrMsg(data.error || "Unggah gambar gagal.");
      } else if (data.url) {
        onChange(data.url);
      }
    } catch {
      setErrMsg("Koneksi gagal saat mengunggah file.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <label
        htmlFor={inputId}
        className="block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
      >
        {label}
      </label>

      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/... atau unggah file baru"
          className="flex-1 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-sm"
        />
        <label className="tap-target inline-flex cursor-pointer items-center justify-center rounded-[10px] border border-[var(--brand-interactive)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--brand-interactive)] hover:bg-[var(--bg-subtle)]">
          <span>{uploading ? "Mengunggah..." : "Unggah Gambar"}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/svg+xml"
            onChange={handleFileChange}
            disabled={uploading}
            className="visually-hidden"
          />
        </label>
      </div>

      {errMsg && <p className="text-xs text-[var(--error-fg)]">{errMsg}</p>}

      {value && !value.includes("youtube.com") && (
        <div className="flex items-center gap-3 pt-1">
          <img
            src={value}
            alt="Pratinjau media"
            className="h-14 w-20 rounded-[8px] border border-[var(--border-subtle)] object-cover"
          />
          <button
            type="button"
            onClick={() => onChange("")}
            className="text-xs font-medium text-[var(--error-fg)] underline"
          >
            Hapus Gambar
          </button>
        </div>
      )}
    </div>
  );
}
