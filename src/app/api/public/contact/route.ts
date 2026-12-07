import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { executeSql } from "@/lib/db";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Nama lengkap minimal 2 karakter.").max(120),
  email: z.string().trim().email("Masukkan alamat email yang valid.").max(160),
  phone: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(2, "Pilih topik pesan.").max(120),
  message: z.string().trim().min(10, "Isi pesan minimal 10 karakter.").max(2000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Input tidak valid." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    await executeSql(
      `INSERT INTO contact_messages (name, email, phone, subject, message)
       VALUES (?, ?, ?, ?, ?)`,
      [d.name, d.email, d.phone, d.subject, d.message]
    );

    revalidatePath("/admin");
    return NextResponse.json({
      ok: true,
      message:
        "Terima kasih. Pesan Anda telah diterima oleh Sekretariat DKM Masjid Al-Ishlah.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim pesan. Silakan coba kembali." },
      { status: 500 }
    );
  }
}
