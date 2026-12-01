import { NextRequest, NextResponse } from "next/server";
import { isAdmin } from "@/lib/adminAuth";
import { yorumLinki } from "@/lib/yorum";
import { sendReviewRequest } from "@/lib/orderEmail";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.obrnhomen.com";

/** Admin: seçili teslim edilmiş siparişin müşterisine yorum isteği e-postası gönderir (tek tek, admin tetikler). */
export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) return NextResponse.json({ error: "Yetkisiz" }, { status: 401 });
  const b = await req.json().catch(() => ({}));
  const orders: { orderId: string; email: string; name: string; items: { slug?: string; name: string }[] }[] = Array.isArray(b.orders) ? b.orders : [];
  const sonuc: Record<string, boolean> = {};
  for (const o of orders.slice(0, 50)) {
    const urunler = (o.items ?? [])
      .filter((i) => i.slug)
      .slice(0, 5)
      .map((i) => ({ name: String(i.name).slice(0, 120), link: yorumLinki(SITE, String(o.orderId), String(i.slug)) }));
    sonuc[o.orderId] = await sendReviewRequest({ email: String(o.email ?? ""), name: String(o.name ?? ""), orderId: String(o.orderId), urunler });
  }
  return NextResponse.json({ sonuc });
}
