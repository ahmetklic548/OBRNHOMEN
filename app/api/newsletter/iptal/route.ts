import { NextRequest } from "next/server";
import { timingSafeEqual } from "crypto";
import { bultenImza } from "@/lib/bultenIptal";

export const dynamic = "force-dynamic";

const sayfa = (baslik: string, metin: string, status = 200) =>
  new Response(
    `<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${baslik}</title></head>` +
      `<body style="font-family:Georgia,serif;background:#1D1D1F;color:#fff;display:flex;min-height:100vh;align-items:center;justify-content:center;margin:0;padding:24px">` +
      `<div style="max-width:480px;text-align:center"><p style="font-size:11px;letter-spacing:.4em;color:#c9a84c">OBRNHOMEN</p><h1 style="font-weight:300">${baslik}</h1><p style="color:#86868B;line-height:1.7">${metin}</p>` +
      `<a href="https://www.obrnhomen.com" style="color:#c9a84c">Siteye dön</a></div></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8" } }
  );

export async function GET(req: NextRequest) {
  const email = (req.nextUrl.searchParams.get("e") || "").trim().toLowerCase();
  const t = req.nextUrl.searchParams.get("t") || "";
  const beklenen = bultenImza(email);
  const gecerli = !!email && t.length === beklenen.length && timingSafeEqual(Buffer.from(t), Buffer.from(beklenen));
  if (!gecerli) return sayfa("Geçersiz bağlantı", "Bu iptal bağlantısı geçerli değil. Aboneliğinizi iptal etmek için bize WhatsApp veya e-posta ile yazabilirsiniz.", 400);

  const apiKey = process.env.RESEND_API_KEY;
  const audience = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || !audience) return sayfa("Bir sorun oluştu", "Şu an işlem yapılamadı. Lütfen bize WhatsApp veya e-posta ile yazın, aboneliğinizi hemen iptal edelim.", 500);

  const res = await fetch(`https://api.resend.com/audiences/${audience}/contacts/${encodeURIComponent(email)}`, {
    method: "PATCH",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ unsubscribed: true }),
  });
  // Kayıt bulunamadıysa (404) da abone değildir → başarılı say
  if (!res.ok && res.status !== 404) return sayfa("Bir sorun oluştu", "Şu an işlem yapılamadı. Lütfen bize WhatsApp veya e-posta ile yazın, aboneliğinizi hemen iptal edelim.", 500);
  return sayfa("Aboneliğiniz iptal edildi", "Artık bülten e-postası göndermeyeceğiz. Fikrinizi değiştirirseniz sitemizden tekrar abone olabilirsiniz.");
}
