import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { executeSql } from "@/lib/db";

const confirmSchema = z.object({
  donor_name: z.string().trim().min(2, "Nama donatur minimal 2 karakter.").max(120),
  donor_phone: z.string().trim().min(8, "Nomor WhatsApp/telepon minimal 8 digit.").max(30),
  category: z.string().trim().min(2, "Pilih kategori donasi.").max(100),
  amount: z.coerce
    .number()
    .int()
    .min(1000, "Masukkan nominal transfer yang valid (minimal Rp 1.000).")
    .max(10_000_000_000),
  transfer_date: z.string().trim().min(8, "Tanggal transfer wajib diisi."),
  notes: z.string().trim().max(600).optional().default(""),
  proof_url: z.string().trim().max(500_000).optional().default(""),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = confirmSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Data konfirmasi belum lengkap." },
        { status: 400 }
      );
    }

    const d = parsed.data;
    await executeSql(
      `INSERT INTO donation_confirmations
       (donor_name, donor_phone, category, amount, transfer_date, notes, proof_url, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'menunggu')`,
      [
        d.donor_name,
        d.donor_phone,
        d.category,
        d.amount,
        d.transfer_date,
        d.notes,
        d.proof_url,
      ]
    );

    revalidatePath("/admin");
    return NextResponse.json({
      ok: true,
      message:
        "Jazakumullahu khairan. Konfirmasi donasi Anda telah tercatat dan akan diverifikasi oleh Bendahara DKM Masjid Al-Ishlah.",
    });
  } catch (err) {
    console.error("Confirm donation error:", err);
    return NextResponse.json(
      { error: "Gagal menyimpan konfirmasi donasi." },
      { status: 500 }
    );
  }
}
