import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getPrograms, slugify } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const programSchema = z.object({
  id: z.coerce.number().int().optional(),
  title: z.string().trim().min(3, "Judul program minimal 3 karakter.").max(160),
  category: z.enum(["zis", "sosial", "pendidikan", "layanan"]),
  summary: z.string().trim().min(10, "Ringkasan minimal 10 karakter.").max(400),
  description: z.string().trim().min(10, "Deskripsi lengkap minimal 10 karakter."),
  execution_info: z.string().trim().default(""),
  cover_image: z.string().trim().max(500_000).default(""),
  subprograms: z.array(z.string().trim()).default([]),
  is_featured: z.coerce.number().int().default(1),
  sort_order: z.coerce.number().int().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getPrograms());
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = programSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data program tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    const slug = `${slugify(d.title)}-${Date.now().toString(36).slice(-4)}`;
    await executeSql(
      `INSERT INTO programs (slug, title, category, summary, description, execution_info, cover_image, subprograms_json, is_featured, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        d.title,
        d.category,
        d.summary,
        d.description,
        d.execution_info,
        d.cover_image,
        JSON.stringify(d.subprograms.filter(Boolean)),
        d.is_featured ? 1 : 0,
        d.sort_order,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menambah program." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = programSchema.safeParse(await request.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: parsed.error?.issues[0]?.message || "ID atau data program tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `UPDATE programs
       SET title = ?, category = ?, summary = ?, description = ?, execution_info = ?, cover_image = ?, subprograms_json = ?, is_featured = ?, sort_order = ?
       WHERE id = ?`,
      [
        d.title,
        d.category,
        d.summary,
        d.description,
        d.execution_info,
        d.cover_image,
        JSON.stringify(d.subprograms.filter(Boolean)),
        d.is_featured ? 1 : 0,
        d.sort_order,
        d.id!,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui program." }, { status: 500 });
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
  await executeSql("DELETE FROM programs WHERE id = ?", [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
