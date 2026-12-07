import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getKajianEvents } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const kajianSchema = z.object({
  id: z.coerce.number().int().optional(),
  title: z.string().trim().min(3, "Judul kegiatan/kajian wajib diisi.").max(160),
  speaker: z.string().trim().min(2, "Nama pemateri/penyelenggara wajib diisi.").max(120),
  category: z.enum([
    "Kajian Rutin",
    "Ramadhan",
    "Hari Besar Islam",
    "Pendidikan Al-Quran",
    "Sosial",
  ]),
  schedule_day: z.string().trim().min(2, "Hari pelaksanaan wajib diisi.").max(100),
  schedule_time: z.string().trim().min(2, "Waktu pelaksanaan wajib diisi.").max(100),
  event_date: z.string().trim().default(""),
  location: z.string().trim().min(2, "Lokasi wajib diisi.").max(140),
  description: z.string().trim().default(""),
  is_active: z.coerce.number().int().default(1),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getKajianEvents(false));
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = kajianSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data jadwal tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `INSERT INTO events_kajian (title, speaker, category, schedule_day, schedule_time, event_date, location, description, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.title,
        d.speaker,
        d.category,
        d.schedule_day,
        d.schedule_time,
        d.event_date,
        d.location,
        d.description,
        d.is_active ? 1 : 0,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menambah jadwal kajian." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = kajianSchema.safeParse(await request.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: parsed.error?.issues[0]?.message || "ID atau data jadwal tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `UPDATE events_kajian
       SET title = ?, speaker = ?, category = ?, schedule_day = ?, schedule_time = ?, event_date = ?, location = ?, description = ?, is_active = ?
       WHERE id = ?`,
      [
        d.title,
        d.speaker,
        d.category,
        d.schedule_day,
        d.schedule_time,
        d.event_date,
        d.location,
        d.description,
        d.is_active ? 1 : 0,
        d.id!,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui jadwal." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const id = Number(new URL(request.url).searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }
  await executeSql("DELETE FROM events_kajian WHERE id = ?", [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
