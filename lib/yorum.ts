import { createHmac, timingSafeEqual } from "crypto";

/**
 * Doğrulanmış yorum bağlantısı: sipariş no + ürün için HMAC imzası (PAYTR_MERCHANT_KEY'den türer,
 * yeni env gerekmez). Bağlantıyı sadece sipariş sahibine giden e-posta taşır → yorum yazan gerçek alıcıdır.
 */
export function yorumImza(orderId: string, slug: string): string {
  const key = process.env.PAYTR_MERCHANT_KEY || "";
  if (!key) return "";
  return createHmac("sha256", key).update(`yorum|${orderId}|${slug}`).digest("hex").slice(0, 32);
}

export function yorumImzaGecerli(orderId: string, slug: string, t: string): boolean {
  const beklenen = yorumImza(orderId, slug);
  if (!beklenen || t.length !== beklenen.length) return false;
  try {
    return timingSafeEqual(Buffer.from(beklenen), Buffer.from(t));
  } catch {
    return false;
  }
}

export function yorumLinki(site: string, orderId: string, slug: string): string {
  const q = new URLSearchParams({ o: orderId, s: slug, t: yorumImza(orderId, slug) });
  return `${site}/yorum?${q.toString()}`;
}
