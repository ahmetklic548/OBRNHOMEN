import { NextRequest, NextResponse } from "next/server";
import { sinirAsildi, COK_ISTEK } from "@/lib/rateLimit";
import { yorumImzaGecerli } from "@/lib/yorum";
import { getProductBySlug } from "@/lib/products";
import { sendStoreNotice } from "@/lib/orderEmail";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Doğrulanmış alıcı yorumu: bağlantıdaki imza geçerliyse yorum mağaza sahibine e-postayla düşer (onay → data/reviews.json). */
export async function POST(req: NextRequest) {
  if (sinirAsildi(req, "yorum", 5, 60 * 60_000)) return NextResponse.json(COK_ISTEK, { status: 429 });
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Geçersiz istek" }, { status: 400 }); }
  const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const o = str(b.o, 60), s = str(b.s, 200), t = str(b.t, 64);
  const name = str(b.name, 60), text = str(b.text, 1000);
  const rating = Math.round(Number(b.rating));
  if (!yorumImzaGecerli(o, s, t)) return NextResponse.json({ error: "Bu bağlantı geçerli değil." }, { status: 403 });
  const p = getProductBySlug(s);
  if (!p || !name || text.length < 5 || !(rating >= 1 && rating <= 5)) {
    return NextResponse.json({ error: "Lütfen puan, adınız ve yorumunuzu doldurun." }, { status: 400 });
  }
  const kayit = JSON.stringify({ slug: s, name, rating, text, date: new Date().toISOString().slice(0, 10), source: "site" }, null, 2);
  await sendStoreNotice(
    `⭐ Yeni yorum (${rating}/5) — ${p.name}`,
    `<p><b>${esc(p.name)}</b> · sipariş ${esc(o)} (doğrulanmış alıcı)</p>
     <p><b>${esc(name)}</b> — ${"★".repeat(rating)}${"☆".repeat(5 - rating)}</p>
     <p>${esc(text)}</p>
     <p style="color:#888;font-size:13px">Yayınlamak için Claude'a "bu yorumu ekle" de. Kayıt:</p>
     <pre style="background:#f5f5f5;padding:10px;font-size:12px">${esc(kayit)}</pre>`
  );
  return NextResponse.json({ ok: true });
}
