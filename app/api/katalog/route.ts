import { NextRequest, NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";
import { timingSafeEqual } from "crypto";
import { katalogImza } from "@/lib/katalogLink";

/** İmzalı katalog indirme bağlantısı: toptan formundan giden e-postadaki link buraya gelir. */
const DOSYA = {
  en: ["en-catalogue-2027.pdf", "OBRNHOMEN-Ramadan-Hajj-Collection-2027.pdf"],
  fr: ["fr-catalogue-2027.pdf", "OBRNHOMEN-Collection-Ramadan-Hajj-2027-FR.pdf"],
} as const;

export async function GET(req: NextRequest) {
  const d = req.nextUrl.searchParams.get("d");
  const dil = d === "fr" ? "fr" : d === "en" ? "en" : null;
  const t = req.nextUrl.searchParams.get("t") ?? "";
  if (!dil || !process.env.RESEND_API_KEY) return new NextResponse("Not found", { status: 404 });
  const dogru = Buffer.from(katalogImza(dil));
  const gelen = Buffer.from(t);
  if (gelen.length !== dogru.length || !timingSafeEqual(gelen, dogru)) return new NextResponse("Not found", { status: 404 });
  const [dosya, ad] = DOSYA[dil];
  try {
    const buf = await readFile(path.join(process.cwd(), "data", "katalog", dosya));
    return new NextResponse(new Uint8Array(buf), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${ad}"`,
        "Cache-Control": "private, max-age=3600",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    return new NextResponse("Catalogue temporarily unavailable", { status: 500 });
  }
}
