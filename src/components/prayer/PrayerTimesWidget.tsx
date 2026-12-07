"use client";

import React, { useCallback, useEffect, useState } from "react";
import type { PrayerTimesResponse } from "@/app/api/prayer-times/route";
import { PrayerClockIcon } from "@/components/icons/IslamicIcons";

interface PrayerTimesWidgetProps {
  compact?: boolean;
}

const PRAYER_ORDER: (keyof PrayerTimesResponse["timings"])[] = [
  "Imsak",
  "Subuh",
  "Terbit",
  "Dzuhur",
  "Ashar",
  "Maghrib",
  "Isya",
];

function computeNextPrayer(timings: PrayerTimesResponse["timings"]) {
  const nowJakarta = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
  );
  const nowMinutes = nowJakarta.getHours() * 60 + nowJakarta.getMinutes();

  const fardhu: (keyof PrayerTimesResponse["timings"])[] = [
    "Subuh",
    "Dzuhur",
    "Ashar",
    "Maghrib",
    "Isya",
  ];

  for (const name of fardhu) {
    const [h, m] = (timings[name] || "00:00").split(":").map(Number);
    const total = h * 60 + m;
    if (total > nowMinutes) {
      const diff = total - nowMinutes;
      const hrs = Math.floor(diff / 60);
      const mins = diff % 60;
      return {
        name,
        time: timings[name],
        countdown: hrs > 0 ? `${hrs} jam ${mins} menit lagi` : `${mins} menit lagi`,
      };
    }
  }

  return {
    name: "Subuh" as const,
    time: timings.Subuh,
    countdown: "Menjelang Subuh esok hari",
  };
}

export function PrayerTimesWidget({ compact = false }: PrayerTimesWidgetProps) {
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [data, setData] = useState<PrayerTimesResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [wibClock, setWibClock] = useState<string>("");

  const fetchTimings = useCallback(async (dateVal?: string) => {
    setLoading(true);
    setError(null);
    try {
      const qs = dateVal ? `?date=${encodeURIComponent(dateVal)}` : "";
      const res = await fetch(`/api/prayer-times${qs}`);
      if (!res.ok) throw new Error("Gagal mengambil jadwal shalat.");
      const json: PrayerTimesResponse = await res.json();
      setData(json);
    } catch {
      setError("Tidak dapat memuat jadwal waktu shalat saat ini.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTimings(selectedDate || undefined);
  }, [fetchTimings, selectedDate]);

  useEffect(() => {
    const updateClock = () => {
      setWibClock(
        new Intl.DateTimeFormat("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Jakarta",
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  if (compact) {
    if (loading) {
      return (
        <div className="rounded-[14px] border border-white/15 bg-white/[0.06] px-4 py-3 text-xs text-white/80">
          Memuat waktu shalat wilayah Soreang, Kabupaten Bandung...
        </div>
      );
    }
    if (error || !data) {
      return (
        <div className="flex items-center justify-between gap-3 rounded-[14px] border border-white/15 bg-white/[0.06] px-4 py-3 text-xs text-white/85">
          <span>{error || "Jadwal shalat belum tersedia."}</span>
          <button
            type="button"
            onClick={() => fetchTimings()}
            className="underline font-semibold text-[#34d399]"
          >
            Muat Ulang
          </button>
        </div>
      );
    }

    const next = computeNextPrayer(data.timings);
    return (
      <div className="rounded-[14px] border border-white/15 bg-[#042d21]/65 p-4 text-white">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#ebd094]">
            <PrayerClockIcon className="h-4 w-4 text-[#10b981]" />
            Waktu Shalat Soreang ({wibClock || "WIB"})
          </span>
          <span className="text-white/80">
            Berikutnya: <strong className="text-[#34d399]">{next.name} {next.time}</strong> ({next.countdown})
          </span>
        </div>
        <div className="mt-3 grid grid-cols-5 gap-2 text-center">
          {(["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"] as const).map((p) => {
            const isNext = next.name === p;
            return (
              <div
                key={p}
                className={`rounded-[8px] px-2 py-1.5 text-xs ${
                  isNext
                    ? "bg-[#10b981] text-[#05291e] font-bold"
                    : "bg-white/[0.05] text-white/90"
                }`}
              >
                <div className="text-[11px] opacity-85">{p}</div>
                <div className="mt-0.5 font-heading text-sm font-bold">
                  {data.timings[p]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[20px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 shadow-sm">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[var(--brand-interactive)]">
            Standar Kementerian Agama RI
          </span>
          <h2 className="mt-1 font-heading text-2xl font-bold text-[var(--text-primary)]">
            Waktu Shalat Komplek Soreang Indah
          </h2>
          {data && (
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {data.gregorianDate}
              {data.hijriDate ? ` • ${data.hijriDate}` : ""}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {wibClock && (
            <div className="rounded-[10px] bg-[var(--bg-subtle)] px-3.5 py-2 text-sm font-semibold text-[var(--text-primary)]">
              Pukul {wibClock} WIB
            </div>
          )}
          <div>
            <label htmlFor="prayer-date-picker" className="block text-xs font-medium text-[var(--text-muted)] mb-1">
              Pilih Tanggal
            </label>
            <input
              id="prayer-date-picker"
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="tap-target rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[var(--text-muted)]" role="status">
          Memuat perhitungan jadwal shalat wilayah Soreang...
        </div>
      ) : error || !data ? (
        <div className="py-10 text-center space-y-3" role="alert">
          <p className="text-sm text-[var(--error-fg)]">
            {error || "Jadwal waktu shalat tidak dapat dimuat."}
          </p>
          <button
            type="button"
            onClick={() => fetchTimings(selectedDate || undefined)}
            className="tap-target rounded-[10px] bg-[var(--brand-interactive)] px-4 py-2 text-sm font-semibold text-[var(--brand-on-interactive)]"
          >
            Coba Muat Ulang
          </button>
        </div>
      ) : (
        <>
          {(() => {
            const next = computeNextPrayer(data.timings);
            return (
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-white/15 bg-[#064e3b]/78 px-5 py-4 text-white">
                <div>
                  <p className="text-xs text-[#ebd094]">Waktu Ibadah Berikutnya</p>
                  <p className="font-heading text-xl font-bold">
                    Shalat {next.name} • {next.time} WIB
                  </p>
                </div>
                <span className="rounded-[8px] bg-white/15 px-3.5 py-1.5 text-xs font-semibold">
                  {next.countdown}
                </span>
              </div>
            );
          })()}

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {PRAYER_ORDER.map((key) => {
              const next = computeNextPrayer(data.timings);
              const active = next.name === key;
              return (
                <div
                  key={key}
                  className={`rounded-[14px] border p-4 text-center transition-colors ${
                    active
                      ? "border-[#059669] bg-[#059669]/10"
                      : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                  }`}
                >
                  <span className="block text-xs font-semibold text-[var(--text-muted)]">
                    {key}
                  </span>
                  <span className="mt-1.5 block font-heading text-2xl font-bold text-[var(--text-primary)]">
                    {data.timings[key]}
                  </span>
                  <span className="mt-0.5 block text-[11px] text-[var(--text-muted)]">
                    WIB
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-4 text-xs text-[var(--text-muted)]">
            Lokasi referensi koordinat masjid: {data.coordinates.latitude}, {data.coordinates.longitude} ({data.method}).
          </p>
        </>
      )}
    </div>
  );
}
