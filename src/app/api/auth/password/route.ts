import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession, hashPassword } from "@/lib/auth";
import { executeSql, queryOne } from "@/lib/db";

const passwordSchema = z.object({
  currentPassword: z.string().min(1, "Password saat ini wajib diisi."),
  newPassword: z
    .string()
    .min(8, "Password baru minimal 8 karakter.")
    .max(100, "Password terlalu panjang."),
});

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = passwordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid." },
        { status: 400 }
      );
    }

    const user = await queryOne<{ password_hash: string }>(
      "SELECT password_hash FROM admin_users WHERE username = ?",
      [session.username]
    );
    if (!user) {
      return NextResponse.json(
        { error: "Akun admin tidak ditemukan." },
        { status: 404 }
      );
    }

    const currentHash = await hashPassword(parsed.data.currentPassword);
    if (currentHash !== user.password_hash) {
      return NextResponse.json(
        { error: "Password saat ini salah." },
        { status: 400 }
      );
    }

    const newHash = await hashPassword(parsed.data.newPassword);
    await executeSql(
      "UPDATE admin_users SET password_hash = ? WHERE username = ?",
      [newHash, session.username]
    );

    return NextResponse.json({
      ok: true,
      message: "Password admin berhasil diperbarui.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memperbarui password." },
      { status: 500 }
    );
  }
}
