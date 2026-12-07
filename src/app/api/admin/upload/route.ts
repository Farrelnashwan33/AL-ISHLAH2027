import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { slugify } from "@/lib/cms";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/svg+xml": "svg",
};

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

function bytesToBase64(bytes: Uint8Array): string {
  let binary = "";
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Pilih file gambar terlebih dahulu." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_TYPES[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Format gambar harus JPG, PNG, WebP, atau SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "Ukuran file maksimal 4 MB." },
        { status: 400 }
      );
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const baseName = slugify(file.name.replace(/\.[^.]+$/, "")) || "media";
    const fileName = `${Date.now()}-${baseName}.${ext}`;

    // Try local disk write in Node development; fall back to Web-standard data URL on Cloudflare Workers / serverless
    if (typeof process !== "undefined" && process.versions?.node) {
      try {
        const dynamicImport = new Function("s", "return import(s)") as (
          s: string
        ) => Promise<Record<string, unknown>>;
        const fsMod = await dynamicImport("node:fs/promises");
        const pathMod = await dynamicImport("node:path");
        const fs = (fsMod.default || fsMod) as {
          mkdir: (p: string, opts?: { recursive?: boolean }) => Promise<void>;
          writeFile: (p: string, data: Uint8Array) => Promise<void>;
        };
        const path = (pathMod.default || pathMod) as {
          join: (...parts: string[]) => string;
        };

        const uploadsDir = path.join(process.cwd(), "public", "uploads");
        await fs.mkdir(uploadsDir, { recursive: true });
        await fs.writeFile(path.join(uploadsDir, fileName), bytes);
        return NextResponse.json({
          ok: true,
          url: `/uploads/${fileName}`,
        });
      } catch {
        // Read-only / Workers environment falls through to data URL below
      }
    }

    const dataUrl = `data:${file.type};base64,${bytesToBase64(bytes)}`;
    return NextResponse.json({
      ok: true,
      url: dataUrl,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal mengunggah gambar." },
      { status: 500 }
    );
  }
}
