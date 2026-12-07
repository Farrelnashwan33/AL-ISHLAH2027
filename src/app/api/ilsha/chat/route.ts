import { NextResponse } from "next/server";
import { z } from "zod";
import {
  evaluateIlshaGuardrails,
  ILSHA_GREETING_REPLY,
  sanitizeIlshaOutput,
} from "@/lib/ilsha/guardrails";
import { generateIlshaResponse } from "@/lib/ilsha/knowledgeEngine";

const IlshaRequestSchema = z.object({
  message: z.string().trim().min(1, "Pertanyaan tidak boleh kosong.").max(1200),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(2000),
      })
    )
    .max(12)
    .optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = IlshaRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            "Format pesan tidak valid. Silakan kirim pertanyaan singkat dalam Bahasa Indonesia.",
        },
        { status: 400 }
      );
    }

    const { message, history = [] } = parsed.data;
    const guard = evaluateIlshaGuardrails(message);

    if (!guard.allowed) {
      return NextResponse.json({
        reply: sanitizeIlshaOutput(guard.refusalReply || ""),
        category: "refusal",
        sources: ["Strict Topic Guard ILSHA"],
        mode: "verified-knowledge",
      });
    }

    if (guard.isGreetingOnly) {
      return NextResponse.json({
        reply: ILSHA_GREETING_REPLY,
        category: "dakwah",
        sources: ["ILSHA Masjid Al-Ishlah"],
        mode: "verified-knowledge",
      });
    }

    const response = await generateIlshaResponse(message, history);
    return NextResponse.json({
      ...response,
      reply: sanitizeIlshaOutput(response.reply),
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Maaf, layanan ILSHA sedang mengalami kendala sesaat. Silakan coba kembali.",
      },
      { status: 500 }
    );
  }
}
