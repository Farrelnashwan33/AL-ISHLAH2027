import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  hashPassword,
} from "@/lib/auth";
import { queryOne } from "@/lib/db";

const loginSchema = z.object({
  username: z.string().trim().min(1, "Username wajib diisi."),
  password: z.string().min(1, "Password wajib diisi."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid." },
        { status: 400 }
      );
    }

    const { username, password } = parsed.data;
    const user = await queryOne<{
      id: number;
      username: string;
      password_hash: string;
    }>("SELECT id, username, password_hash FROM admin_users WHERE username = ?", [
      username,
    ]);

    if (!user) {
      return NextResponse.json(
        { error: "Username atau password tidak sesuai." },
        { status: 401 }
      );
    }

    const inputHash = await hashPassword(password);
    if (inputHash !== user.password_hash) {
      return NextResponse.json(
        { error: "Username atau password tidak sesuai." },
        { status: 401 }
      );
    }

    const token = await createAdminToken(user.username);
    const response = NextResponse.json({
      ok: true,
      username: user.username,
    });
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Terjadi kendala pada server autentikasi." },
      { status: 500 }
    );
  }
}
