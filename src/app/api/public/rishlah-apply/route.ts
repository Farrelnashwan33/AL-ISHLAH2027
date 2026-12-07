import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { executeSql } from "@/lib/db";

const applySchema = z.object({
  applicant_type: z.enum(["anggota", "kolaborasi"]),
  full_name: z.string().trim().min(2, "Nama lengkap minimal 2 karakter.").max(120),
  age_or_org: z
    .string()
    .trim()
    .min(1, "Usia atau nama instansi/komunitas wajib diisi.")
    .max(120),
  phone: z.string().trim().min(8, "Nomor WhatsApp minimal 8 digit.").max(30),
  email: z.string().trim().max(160).optional().default(""),
  interest_area: z.string().trim().min(2, "Pilih bidang minat atau bentuk kolaborasi.").max(120),
  message: z.string().trim().max(1500).optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = applySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Formulir belum lengkap." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    await executeSql(
      `INSERT INTO rishlah_applications
       (applicant_type, full_name, age_or_org, phone, email, interest_area, message, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'baru')`,
      [
        d.applicant_type,
        d.full_name,
        d.age_or_org,
        d.phone,
        d.email,
        d.interest_area,
        d.message,
      ]
    );

    revalidatePath("/admin");
    return NextResponse.json({
      ok: true,
      message:
        d.applicant_type === "anggota"
          ? "Alhamdulillah, pendaftaran anggota Rishlah Corps telah diterima. Tim Rishlah akan menghubungi Anda melalui WhatsApp."
          : "Pengajuan kolaborasi komunitas berhasil dikirim ke pengurus Rishlah Corps.",
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengirim formulir Rishlah Corps." },
      { status: 500 }
    );
  }
}
