import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getAnnouncements } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const announcementSchema = z.object({
  id: z.coerce.number().int().optional(),
  title: z.string().trim().min(3, "Judul pengumuman wajib diisi.").max(180),
  content: z.string().trim().min(10, "Isi pengumuman minimal 10 karakter."),
  priority: z.enum(["penting", "informasi", "agenda"]),
  published_at: z.string().trim().min(8),
  is_active: z.coerce.number().int().default(1),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getAnnouncements(false));
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = announcementSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pengumuman tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `INSERT INTO announcements (title, content, priority, published_at, is_active)
       VALUES (?, ?, ?, ?, ?)`,
      [d.title, d.content, d.priority, d.published_at, d.is_active ? 1 : 0]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menambah pengumuman." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = announcementSchema.safeParse(await request.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: parsed.error?.issues[0]?.message || "ID atau pengumuman tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `UPDATE announcements
       SET title = ?, content = ?, priority = ?, published_at = ?, is_active = ?
       WHERE id = ?`,
      [d.title, d.content, d.priority, d.published_at, d.is_active ? 1 : 0, d.id!]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui pengumuman." }, { status: 500 });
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
  await executeSql("DELETE FROM announcements WHERE id = ?", [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
