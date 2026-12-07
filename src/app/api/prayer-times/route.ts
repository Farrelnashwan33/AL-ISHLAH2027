import { NextResponse } from "next/server";
import { getSiteSettings } from "@/lib/cms";

export interface PrayerTimesResponse {
  location: string;
  coordinates: { latitude: number; longitude: number };
  method: string;
  gregorianDate: string;
  hijriDate: string;
  timings: {
    Imsak: string;
    Subuh: string;
    Terbit: string;
    Dzuhur: string;
    Ashar: string;
    Maghrib: string;
    Isya: string;
  };
  source: "aladhan-kemenag" | "kemenag-soreang-reference";
}

function cleanTime(val: string): string {
  return (val || "").replace(/\s*\([^)]*\)/g, "").trim().slice(0, 5);
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateParam = searchParams.get("date");

  const { contact } = await getSiteSettings();
  const lat = contact.latitude || -7.028179;
  const lng = contact.longitude || 107.537261;

  // Format DD-MM-YYYY in Asia/Jakarta
  const nowJakarta = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })
  );
  let dd = String(nowJakarta.getDate()).padStart(2, "0");
  let mm = String(nowJakarta.getMonth() + 1).padStart(2, "0");
  let yyyy = String(nowJakarta.getFullYear());

  if (dateParam && /^\d{4}-\d{2}-\d{2}$/.test(dateParam)) {
    const [y, m, d] = dateParam.split("-");
    yyyy = y;
    mm = m;
    dd = d;
  }

  try {
    const apiUrl = `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=${lat}&longitude=${lng}&method=20`;
    const res = await fetch(apiUrl, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });

    if (!res.ok) {
      throw new Error(`Aladhan status ${res.status}`);
    }

    const json = await res.json();
    const data = json?.data;
    if (!data?.timings) {
      throw new Error("Invalid timings payload");
    }

    const hijri = data.date?.hijri;
    const hijriDate = hijri
      ? `${hijri.day} ${hijri.month?.en || ""} ${hijri.year} H`
      : "";

    const gregorianFormatted = new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(new Date(`${yyyy}-${mm}-${dd}T12:00:00+07:00`));

    const payload: PrayerTimesResponse = {
      location: "Soreang, Kabupaten Bandung (WIB)",
      coordinates: { latitude: lat, longitude: lng },
      method: "Kementerian Agama Republik Indonesia (Method 20)",
      gregorianDate: gregorianFormatted,
      hijriDate,
      timings: {
        Imsak: cleanTime(data.timings.Imsak),
        Subuh: cleanTime(data.timings.Fajr),
        Terbit: cleanTime(data.timings.Sunrise),
        Dzuhur: cleanTime(data.timings.Dhuhr),
        Ashar: cleanTime(data.timings.Asr),
        Maghrib: cleanTime(data.timings.Maghrib),
        Isya: cleanTime(data.timings.Isha),
      },
      source: "aladhan-kemenag",
    };

    return NextResponse.json(payload);
  } catch {
    // Graceful reference fallback for Soreang (-7.028, 107.537) when external API is unreachable
    const targetDate = new Date(`${yyyy}-${mm}-${dd}T12:00:00+07:00`);
    const gregorianFormatted = new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Jakarta",
    }).format(targetDate);

    let hijriDate = "";
    try {
      hijriDate = new Intl.DateTimeFormat("id-ID-u-ca-islamic", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(targetDate);
    } catch {
      hijriDate = "";
    }

    const fallbackPayload: PrayerTimesResponse = {
      location: "Soreang, Kabupaten Bandung (WIB)",
      coordinates: { latitude: lat, longitude: lng },
      method: "Standar Kementerian Agama RI (Cadangan Lokal Soreang)",
      gregorianDate: gregorianFormatted,
      hijriDate,
      timings: {
        Imsak: "04:01",
        Subuh: "04:11",
        Terbit: "05:31",
        Dzuhur: "11:48",
        Ashar: "15:13",
        Maghrib: "18:01",
        Isya: "19:15",
      },
      source: "kemenag-soreang-reference",
    };

    return NextResponse.json(fallbackPayload);
  }
}
