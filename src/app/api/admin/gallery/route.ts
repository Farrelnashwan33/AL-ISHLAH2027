import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getGalleryItems } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const gallerySchema = z.object({
  id: z.coerce.number().int().optional(),
  title: z.string().trim().min(3, "Judul dokumentasi wajib diisi.").max(180),
  category: z.enum([
    "Arsitektur Masjid",
    "Pendidikan Al-Quran",
    "Kajian & Dakwah",
    "Sosial Keumatan",
    "Rishlah Corps",
  ]),
  media_type: z.enum(["image", "video"]),
  media_url: z.string().trim().min(2, "URL atau file media wajib diisi.").max(500_000),
  thumbnail_url: z.string().trim().max(500_000).default(""),
  description: z.string().trim().default(""),
  event_date: z.string().trim().default(""),
  is_featured: z.coerce.number().int().default(1),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getGalleryItems());
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = gallerySchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data galeri tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `INSERT INTO gallery_items (title, category, media_type, media_url, thumbnail_url, description, event_date, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.title,
        d.category,
        d.media_type,
        d.media_url,
        d.thumbnail_url || (d.media_type === "image" ? d.media_url : ""),
        d.description,
        d.event_date,
        d.is_featured ? 1 : 0,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menambah item galeri." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = gallerySchema.safeParse(await request.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: parsed.error?.issues[0]?.message || "ID atau data galeri tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `UPDATE gallery_items
       SET title = ?, category = ?, media_type = ?, media_url = ?, thumbnail_url = ?, description = ?, event_date = ?, is_featured = ?
       WHERE id = ?`,
      [
        d.title,
        d.category,
        d.media_type,
        d.media_url,
        d.thumbnail_url || (d.media_type === "image" ? d.media_url : ""),
        d.description,
        d.event_date,
        d.is_featured ? 1 : 0,
        d.id!,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui galeri." }, { status: 500 });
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
  await executeSql("DELETE FROM gallery_items WHERE id = ?", [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
