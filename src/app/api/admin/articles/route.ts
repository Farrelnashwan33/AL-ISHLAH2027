import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getArticles, slugify } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const articleSchema = z.object({
  id: z.coerce.number().int().optional(),
  title: z.string().trim().min(5, "Judul artikel minimal 5 karakter.").max(200),
  category: z.enum([
    "Kajian",
    "Pendidikan",
    "Sosial",
    "Ramadhan",
    "Hari Besar Islam",
    "Materi Dakwah",
  ]),
  excerpt: z.string().trim().min(10, "Ringkasan minimal 10 karakter.").max(500),
  content: z.string().trim().min(20, "Isi artikel minimal 20 karakter."),
  author: z.string().trim().min(2, "Nama penulis/bidang wajib diisi.").max(120),
  cover_image: z.string().trim().max(500_000).default(""),
  published_at: z.string().trim().min(8),
  is_featured: z.coerce.number().int().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getArticles());
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = articleSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data artikel tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    const slug = `${slugify(d.title)}-${Date.now().toString(36).slice(-4)}`;
    await executeSql(
      `INSERT INTO articles (slug, title, category, excerpt, content, author, cover_image, published_at, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        slug,
        d.title,
        d.category,
        d.excerpt,
        d.content,
        d.author,
        d.cover_image,
        d.published_at,
        d.is_featured ? 1 : 0,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true, slug });
  } catch {
    return NextResponse.json({ error: "Gagal menerbitkan artikel." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = articleSchema.safeParse(await request.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: parsed.error?.issues[0]?.message || "ID atau data artikel tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `UPDATE articles
       SET title = ?, category = ?, excerpt = ?, content = ?, author = ?, cover_image = ?, published_at = ?, is_featured = ?
       WHERE id = ?`,
      [
        d.title,
        d.category,
        d.excerpt,
        d.content,
        d.author,
        d.cover_image,
        d.published_at,
        d.is_featured ? 1 : 0,
        d.id!,
      ]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui artikel." }, { status: 500 });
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
  await executeSql("DELETE FROM articles WHERE id = ?", [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
