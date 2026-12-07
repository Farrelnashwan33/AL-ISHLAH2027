import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getInboxData } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const rishlahStatusSchema = z.object({
  id: z.coerce.number().int(),
  status: z.enum(["baru", "dihubungi", "diterima"]),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getInboxData());
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const parsed = rishlahStatusSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Status tidak valid." }, { status: 400 });
  }
  await executeSql(
    "UPDATE rishlah_applications SET status = ? WHERE id = ?",
    [parsed.data.status, parsed.data.id]
  );
  revalidatePath("/admin");
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type");
  const id = Number(searchParams.get("id"));
  if (!id || (type !== "contact" && type !== "rishlah")) {
    return NextResponse.json({ error: "Parameter tidak valid." }, { status: 400 });
  }
  const table = type === "contact" ? "contact_messages" : "rishlah_applications";
  await executeSql(`DELETE FROM ${table} WHERE id = ?`, [id]);
  revalidatePath("/admin");
  return NextResponse.json({ ok: true });
}
