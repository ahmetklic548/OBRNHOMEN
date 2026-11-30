// SEO yardımcıları: Google'da görünen başlık ve açıklamayı temiz, kısa ve anahtar kelimeli üretir.
// Başlık şablonu layout.tsx'te "%s | OBRNHOMEN" — burada marka adı EKLENMEZ.
import { FREE_SHIPPING_OVER } from "@/lib/pricing";

const TITLE_MAX = 58; // " | OBRNHOMEN" eklenince ~70 karakter; Google ~60'ta keser, ana kelime başta kalsın

function cutAtWord(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const i = cut.lastIndexOf(" ");
  let out = i > max * 0.6 ? cut.slice(0, i) : cut;
  // yarım kalan bağlaç/sembolle bitmesin ("… Kitabı ve", "… Kuran +")
  for (let k = 0; k < 3; k++) out = out.replace(/[\s,;:–+&(-]+$/, "").replace(/\s+(ve|ile|veya|için|ya da|\+|&)$/i, "");
  return out;
}

/** Trendyol'dan gelen madde işaretli, "…" ile kesilmiş metni düz cümleye çevirir. */
export function cleanText(raw: string): string {
  return (raw || "")
    .replace(/…|\.\.\./g, "")
    .replace(/(^|[;\n])\s*[-•*]\s*/g, "$1 ")
    .replace(/\s*;\s*/g, ". ")
    .replace(/\s+-\s+/g, ". ")
    .replace(/\s+/g, " ")
    .replace(/\.\s*\./g, ".")
    .trim()
    .replace(/^[.\s]+/, "");
}

const SLUG_COLORS = ["acik-vizon","acik-pembe","bebe-mavi","bebe-pembe","beyaz","siyah","gold","gumus","bordo","fusya","pembe","mavi","lacivert","yesil","kirmizi","mor","gri","kahverengi","krem","ekru","turkuaz","turuncu","sari","haki","bej","antrasit","vizon","taba","murdum","altin","lila","somon"];
const TR_FIX: Record<string, string> = { gumus: "Gümüş", yesil: "Yeşil", kirmizi: "Kırmızı", murdum: "Mürdüm", fusya: "Fuşya", sari: "Sarı", altin: "Altın", "acik-vizon": "Açık Vizon", "acik-pembe": "Açık Pembe", "bebe-mavi": "Bebe Mavi", "bebe-pembe": "Bebe Pembe", gold: "Gold" };

/** Renk alanı boşsa slug sonundaki renk adını çıkarır (ör. ...-meali-beyaz → Beyaz). */
function slugColor(slug?: string): string {
  if (!slug) return "";
  const base = slug.replace(/-[0-9]+$/, "");
  for (const c of SLUG_COLORS) {
    if (base.endsWith("-" + c)) {
      return TR_FIX[c] || c.charAt(0).toUpperCase() + c.slice(1);
    }
  }
  return "";
}

/** Varyant ayırt edici: renk/ölçü (adda zaten geçiyorsa tekrar etmez). */
function variantLabel(p: { slug?: string; color?: string | null; size?: string | null }, shown: string): string {
  const name = shown.toLowerCase();
  const color = p.color && p.color !== "null" ? p.color : slugColor(p.slug);
  return [color, p.size]
    .map((v) => (v || "").toString().trim())
    .filter((v) => v && !/^(null|normal boy|cep boyu)$/i.test(v) && !name.includes(v.toLowerCase()))
    .join(" ");
}

export function productSeoTitle(p: { name: string; category: string; slug?: string; color?: string | null; size?: string | null }): string {
  // "Ad | ek bilgi | ek bilgi" biçimindeki ilan adlarında ilk parça asıl ürün adıdır
  const main = p.name.split(" | ")[0].replace(/\s+/g, " ").trim();
  let short = cutAtWord(main, TITLE_MAX);
  if (short.length < 34 && !short.toLowerCase().includes(p.category.toLowerCase().split(" ")[0])) {
    short = cutAtWord(`${short} – ${p.category}`, TITLE_MAX);
  }
  // Renk varyantları aynı başlığa düşüp "kopya" sayılmasın
  const v = variantLabel(p, short);
  if (v) short = `${cutAtWord(short, Math.max(30, TITLE_MAX + 8 - 3 - v.length))} – ${v}`;
  return short;
}

export function productSeoDescription(p: { name: string; slug?: string; metaDescription?: string; inStock?: boolean; color?: string | null; size?: string | null }): string {
  let raw = cleanText(p.metaDescription || "");
  // ".." / "1" gibi bozuk açıklamalarda ürün adına düş
  if (raw.replace(/[^\p{L}\p{N}]/gu, "").length < 20) raw = p.name.split(" | ")[0];
  const v = variantLabel(p, raw);
  const prefix = v ? `${v} seçeneği. ` : "";
  const body = cutAtWord(raw, Math.max(60, 92 - prefix.length));
  const tail = `Toptan fiyat, ${FREE_SHIPPING_OVER.toLocaleString("tr-TR")} ₺ üzeri ücretsiz kargo, 14 gün iade.`;
  return `${prefix}${body.replace(/[.\s]+$/, "")}. ${tail}`;
}
