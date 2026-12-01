import data from "@/data/reviews.json";

/** Gerçek, doğrulanmış yorumlar. Kaynak: Trendyol mağaza yorumları (aynı ürün) ve siteden gelen onaylı yorumlar.
 *  Yeni yorum eklemek: data/reviews.json'a kayıt ekle → deploy. Uydurma yorum EKLEME. */
export interface Review {
  /** Ürün slug'ı */
  slug: string;
  name: string;
  rating: number;
  text: string;
  /** ISO tarih (YYYY-MM-DD) */
  date: string;
  source: "trendyol" | "site";
}

const all = data as Review[];

export function getReviews(slug: string): Review[] {
  return all.filter((r) => r.slug === slug).sort((a, b) => b.date.localeCompare(a.date));
}

export function reviewSummary(list: Review[]) {
  if (!list.length) return null;
  const avg = list.reduce((s, r) => s + r.rating, 0) / list.length;
  return { avg: Math.round(avg * 10) / 10, count: list.length };
}
