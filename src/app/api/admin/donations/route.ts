import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { getAdminSession } from "@/lib/auth";
import { getDonationData } from "@/lib/cms";
import { executeSql } from "@/lib/db";

const channelSchema = z.object({
  entity: z.literal("channel"),
  id: z.coerce.number().int().optional(),
  bank_name: z.string().trim().min(2, "Nama bank wajib diisi.").max(80),
  account_number: z.string().trim().min(4, "Nomor rekening wajib diisi.").max(60),
  account_holder: z.string().trim().min(2, "Nama pemilik rekening wajib diisi.").max(120),
  category_note: z.string().trim().default(""),
  qris_image_url: z.string().trim().max(500_000).default(""),
  is_active: z.coerce.number().int().default(1),
});

const campaignSchema = z.object({
  entity: z.literal("campaign"),
  id: z.coerce.number().int().optional(),
  title: z.string().trim().min(3, "Judul program donasi wajib diisi.").max(160),
  category: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10, "Deskripsi minimal 10 karakter."),
  distribution_info: z.string().trim().default(""),
  has_target: z.coerce.number().int().default(0),
  target_amount: z.coerce.number().int().min(0).default(0),
  collected_amount: z.coerce.number().int().min(0).default(0),
  is_active: z.coerce.number().int().default(1),
});

const reportSchema = z.object({
  entity: z.literal("report"),
  id: z.coerce.number().int().optional(),
  period_label: z.string().trim().min(3, "Label periode laporan wajib diisi.").max(120),
  category: z.string().trim().min(2).max(80),
  inflow_amount: z.coerce.number().int().min(0),
  outflow_amount: z.coerce.number().int().min(0),
  balance_amount: z.coerce.number().int(),
  summary: z.string().trim().default(""),
  document_url: z.string().trim().max(500_000).default(""),
  published_at: z.string().trim().min(8),
});

const confirmStatusSchema = z.object({
  entity: z.literal("confirmation"),
  id: z.coerce.number().int(),
  status: z.enum(["menunggu", "terverifikasi", "ditolak"]),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  return NextResponse.json(await getDonationData(false));
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const body = await request.json();
    if (body.entity === "channel") {
      const p = channelSchema.safeParse(body);
      if (!p.success) {
        return NextResponse.json({ error: p.error.issues[0]?.message }, { status: 400 });
      }
      const d = p.data;
      await executeSql(
        `INSERT INTO donation_channels (bank_name, account_number, account_holder, category_note, qris_image_url, is_active)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [d.bank_name, d.account_number, d.account_holder, d.category_note, d.qris_image_url, d.is_active ? 1 : 0]
      );
    } else if (body.entity === "campaign") {
      const p = campaignSchema.safeParse(body);
      if (!p.success) {
        return NextResponse.json({ error: p.error.issues[0]?.message }, { status: 400 });
      }
      const d = p.data;
      await executeSql(
        `INSERT INTO donation_campaigns (title, category, description, distribution_info, has_target, target_amount, collected_amount, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          d.title,
          d.category,
          d.description,
          d.distribution_info,
          d.has_target ? 1 : 0,
          d.target_amount,
          d.collected_amount,
          d.is_active ? 1 : 0,
        ]
      );
    } else if (body.entity === "report") {
      const p = reportSchema.safeParse(body);
      if (!p.success) {
        return NextResponse.json({ error: p.error.issues[0]?.message }, { status: 400 });
      }
      const d = p.data;
      await executeSql(
        `INSERT INTO transparency_reports (period_label, category, inflow_amount, outflow_amount, balance_amount, summary, document_url, published_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          d.period_label,
          d.category,
          d.inflow_amount,
          d.outflow_amount,
          d.balance_amount,
          d.summary,
          d.document_url,
          d.published_at,
        ]
      );
    } else {
      return NextResponse.json({ error: "Entitas tidak dikenali." }, { status: 400 });
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan data donasi." }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  try {
    const body = await request.json();
    if (body.entity === "channel") {
      const p = channelSchema.safeParse(body);
      if (!p.success || !p.data.id) {
        return NextResponse.json({ error: "Data rekening tidak valid." }, { status: 400 });
      }
      const d = p.data;
      await executeSql(
        `UPDATE donation_channels
         SET bank_name = ?, account_number = ?, account_holder = ?, category_note = ?, qris_image_url = ?, is_active = ?
         WHERE id = ?`,
        [d.bank_name, d.account_number, d.account_holder, d.category_note, d.qris_image_url, d.is_active ? 1 : 0, d.id!]
      );
    } else if (body.entity === "campaign") {
      const p = campaignSchema.safeParse(body);
      if (!p.success || !p.data.id) {
        return NextResponse.json({ error: "Data program donasi tidak valid." }, { status: 400 });
      }
      const d = p.data;
      await executeSql(
        `UPDATE donation_campaigns
         SET title = ?, category = ?, description = ?, distribution_info = ?, has_target = ?, target_amount = ?, collected_amount = ?, is_active = ?
         WHERE id = ?`,
        [
          d.title,
          d.category,
          d.description,
          d.distribution_info,
          d.has_target ? 1 : 0,
          d.target_amount,
          d.collected_amount,
          d.is_active ? 1 : 0,
          d.id!,
        ]
      );
    } else if (body.entity === "report") {
      const p = reportSchema.safeParse(body);
      if (!p.success || !p.data.id) {
        return NextResponse.json({ error: "Data laporan tidak valid." }, { status: 400 });
      }
      const d = p.data;
      await executeSql(
        `UPDATE transparency_reports
         SET period_label = ?, category = ?, inflow_amount = ?, outflow_amount = ?, balance_amount = ?, summary = ?, document_url = ?, published_at = ?
         WHERE id = ?`,
        [
          d.period_label,
          d.category,
          d.inflow_amount,
          d.outflow_amount,
          d.balance_amount,
          d.summary,
          d.document_url,
          d.published_at,
          d.id!,
        ]
      );
    } else if (body.entity === "confirmation") {
      const p = confirmStatusSchema.safeParse(body);
      if (!p.success) {
        return NextResponse.json({ error: "Status konfirmasi tidak valid." }, { status: 400 });
      }
      await executeSql(
        "UPDATE donation_confirmations SET status = ? WHERE id = ?",
        [p.data.status, p.data.id]
      );
    } else {
      return NextResponse.json({ error: "Entitas tidak dikenali." }, { status: 400 });
    }
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Gagal memperbarui data donasi." }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const entity = searchParams.get("entity");
  const id = Number(searchParams.get("id"));
  if (!id || !entity) {
    return NextResponse.json({ error: "Parameter tidak valid." }, { status: 400 });
  }

  const tableMap: Record<string, string> = {
    channel: "donation_channels",
    campaign: "donation_campaigns",
    report: "transparency_reports",
    confirmation: "donation_confirmations",
  };
  const table = tableMap[entity];
  if (!table) {
    return NextResponse.json({ error: "Entitas tidak valid." }, { status: 400 });
  }

  await executeSql(`DELETE FROM ${table} WHERE id = ?`, [id]);
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
