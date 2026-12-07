import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getOrganizationMembers } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const memberSchema = z.object({
  id: z.coerce.number().int().optional(),
  role_title: z.string().trim().min(2, "Nama jabatan wajib diisi.").max(120),
  division: z.string().trim().min(2, "Nama bidang wajib diisi.").max(120),
  person_name: z.string().trim().max(120).default(""),
  photo_url: z.string().trim().max(500_000).default(""),
  sort_order: z.coerce.number().int().default(0),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const members = await getOrganizationMembers();
  return NextResponse.json(members);
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = memberSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data pengurus tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `INSERT INTO organization_members (role_title, division, person_name, photo_url, sort_order)
       VALUES (?, ?, ?, ?, ?)`,
      [d.role_title, d.division, d.person_name, d.photo_url, d.sort_order]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menambah struktur pengurus." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const parsed = memberSchema.safeParse(await request.json());
    if (!parsed.success || !parsed.data.id) {
      return NextResponse.json(
        { error: "ID atau data pengurus tidak valid." },
        { status: 400 }
      );
    }
    const d = parsed.data;
    await executeSql(
      `UPDATE organization_members
       SET role_title = ?, division = ?, person_name = ?, photo_url = ?, sort_order = ?
       WHERE id = ?`,
      [d.role_title, d.division, d.person_name, d.photo_url, d.sort_order, d.id!]
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui pengurus." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = Number(searchParams.get("id"));
  if (!id) {
    return NextResponse.json({ error: "ID tidak valid." }, { status: 400 });
  }
  await executeSql("DELETE FROM organization_members WHERE id = ?", [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
