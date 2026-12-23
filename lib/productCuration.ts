/**
 * Vitrin düzenlemesi. products.json 2026-10-27'de kullanıcının Trendyol koleksiyonlarından
 * (site, ss1, sw, Aksesuarn, knmkk, dıdıd, buhııjın, hııhınon, okggu, kdododp, ıvıbonoj,
 * ıg ki kbb ln, upvp üç jp, hcphcu) yeniden kuruldu; aynı ilanlar ve büyük paketler ayıklandı.
 * Önceki katalog: data/products.before-trendyol-2026-10-27.json
 *
 * HIDDEN_SLUGS: listelerde, aramada, sitemap'te ve Merchant feed'de görünmez;
 * ürün sayfası eski linkler kırılmasın diye açık kalır.
 */
import siteHidden from "@/data/hidden.json";
import siteEditsJson from "@/data/edits.json";

/** Sitede admin'in yaptığı düzenlemeler (SKU → fiyat/ad/stok). scripts/sync-edits.mjs build öncesi Firestore'dan yazar. */
export type SiteEdit = { price?: number; name?: string; inStock?: boolean };
export const SITE_EDITS = siteEditsJson as Record<string, SiteEdit>;

/** Admin'in sitede "Sil" ile kaldırdıkları (scripts/sync-hidden.mjs, build öncesi) + elle eklenenler */
/** Vitrinde görünmez ama sipariş edilebilir: hediye poşeti sadece /hediyelik-hazirla özetinde eklenir */
export const HIDDEN_SLUGS = new Set<string>([...(siteHidden as string[]), "umre-hediye-poseti"]);

/** Kapak olarak ilk görsel yerine kullanılacak görselin sırası */
export const COVER_IMAGE_INDEX: Record<string, number> = {};

/**
 * Trendyol'dan yanlış gelen metinler — sync-trendyol products.json'ı ezdiği için düzeltme burada.
 * Slug'lar bilerek değişmiyor (eski linkler ve Merchant Center ilanları kırılmasın).
 * 2026-10-28: Yasin + tesbih setleri jelatinde değil tül kesede (kullanıcı teyidi).
 */
const TUL_KESE_SKUS = [
  "OBR-HED-0002", "OBR-HED-0003", "OBR-HED-0004", "OBR-HED-0005", "OBR-HED-0006",
  "OBR-HED-0007", "OBR-HED-0008", "OBR-HED-0009", "OBR-HED-0010",
];

function jelatinToTul(s: string): string {
  return s
    .replace(/Jelatinde/g, "Tül Kesede")
    .replace(/jelatinde/g, "tül kesede")
    .replace(/Jelatinli/g, "Tül Keseli")
    .replace(/jelatinli/g, "tül keseli")
    .replace(/Jelatin/g, "Tül kese")
    .replace(/jelatin/g, "tül kese");
}

/** Trendyol başlıklarından gelen yazım hataları (Lüx, Dagitmalik) — 2026-12-23 rakip analizi sonrası. */
const YAZIM_SKUS = ["OBR-HED-0033", "OBR-HED-0044", "OBR-HED-0059", "OBR-HED-0060", "OBR-HED-0061", "OBR-HED-0062", "OBR-HED-0063", "OBR-HED-0064", "OBR-HED-0065", "OBR-HED-0066", "OBR-HED-0071", "OBR-CEY-0001", "OBR-CEY-0015", "OBR-CEY-0035", "OBR-CEY-0078", "OBR-KAF-0002", "OBR-KAF-0003", "OBR-KAF-0009", "OBR-KAF-0010", "OBR-KUR-0042", "OBR-KIT-0041", "OBR-KIT-0042", "OBR-KIT-0043", "OBR-KIT-0044", "OBR-KIT-0045", "OBR-KIT-0046", "OBR-KIT-0047", "OBR-SEC-0009", "OBR-SEC-0010", "OBR-SEC-0011", "OBR-SEC-0012", "OBR-SEC-0013", "OBR-SEC-0014", "OBR-SEC-0021", "OBR-SEC-0022", "OBR-SEC-0023", "OBR-SEC-0037", "OBR-SEC-0054", "OBR-TES-0001", "OBR-TES-0003", "OBR-TES-0005", "OBR-TES-0006", "OBR-TES-0007", "OBR-TES-0008", "OBR-TES-0009", "OBR-TES-0010", "OBR-TES-0011", "OBR-TES-0012", "OBR-TES-0013", "OBR-TES-0014", "OBR-TES-0015", "OBR-TES-0016", "OBR-TES-0017", "OBR-TES-0018", "OBR-TES-0033", "OBR-TES-0036", "OBR-ESA-0006", "OBR-ESA-0012", "OBR-ESA-0013", "OBR-IHR-0001", "OBR-TAK-0003", "OBR-MIS-0003", "OBR-MIS-0008", "OBR-MIS-0009"];

function yazimDuzelt(s: string): string {
  return s
    .replace(/\bL[uü]x\b/g, "Lüks")
    .replace(/\bLUX\b/g, "LÜKS")
    .replace(/Dag[ıi]tmal[ıi]k/g, "Dağıtmalık")
    .replace(/Dağitmal[ıi]k/g, "Dağıtmalık");
}

export const TEXT_FIXES: Record<string, (s: string) => string> = {
  ...Object.fromEntries(YAZIM_SKUS.map((sku) => [sku, yazimDuzelt])),
  ...Object.fromEntries(TUL_KESE_SKUS.map((sku) => [sku, (s: string) => yazimDuzelt(jelatinToTul(s))])),
};

/**
 * Elle fiyat düzeltmesi (SKU → baz fiyat ₺). sync-trendyol products.json'ı ezdiği için burada tutulur.
 * 11-30: site indirimi %0 oldu, baz = gösterilen fiyat.
 */
export const PRICE_OVERRIDES: Record<string, number> = {
  "OBR-HED-0059": 1200, // 5li başörtü seti (kullanıcı, 2026-12-02)
  // Welsoft düz peluş seccade (gri/mor/zümrüt): tek fiyat 747 ₺ (kullanıcı, 2026-12-02)
  "OBR-SEC-0006": 747,
  "OBR-SEC-0007": 747,
  "OBR-SEC-0024": 747,
  // Çeyizlik lüks seccade seti (kullanıcı, 2026-12-02)
  "OBR-CEY-0036": 299,
  "OBR-CEY-0037": 249,
  "OBR-CEY-0038": 249,
  // Damat bohçası (kullanıcı, 2026-12-02)
  "OBR-CEY-0058": 399,
  // Kadife Yasin seccade seti (beyaz 399, diğer renkler 429) (kullanıcı, 2026-12-02)
  "OBR-CEY-0018": 429,
  "OBR-CEY-0019": 429,
  "OBR-CEY-0020": 399,
  "OBR-CEY-0021": 429,
  "OBR-CEY-0022": 429,
  "OBR-CEY-0023": 429,
  "OBR-CEY-0024": 429,
  "OBR-CEY-0025": 429,
  "OBR-CEY-0026": 429,
  "OBR-CEY-0027": 429,
  "OBR-CEY-0028": 429,
  "OBR-CEY-0029": 429,
  // Osmanlı tafta seccade seti (kullanıcı, 2026-12-02)
  "OBR-CEY-0003": 299,
  "OBR-CEY-0004": 299,
  // 33lü çift arpa tesbih, kahverengi (kullanıcı, 2026-12-02)
  "OBR-TES-0026": 150,
  // Düz flamlı eşarp (kullanıcı, 2026-12-02)
  "OBR-ESA-0002": 99,
  "OBR-ESA-0004": 99,
  "OBR-ESA-0005": 99,
  // Cep seccadesi (kullanıcı, 2026-12-02)
  "OBR-SEC-0040": 399,
  "OBR-SEC-0041": 399,
  "OBR-SEC-0042": 399,
  "OBR-SEC-0043": 399,
  "OBR-SEC-0044": 399,
  "OBR-SEC-0045": 399,
  // Simli goblen seccade (kullanıcı, 2026-12-02)
  "OBR-SEC-0025": 149.99,
  "OBR-SEC-0026": 149.99,
  "OBR-SEC-0027": 149.99,
  "OBR-SEC-0028": 149.99,
  "OBR-SEC-0029": 149.99,
  "OBR-SEC-0030": 149.99,
  "OBR-SEC-0031": 149.99,
  // 10lu mevlid seti (tülbent, tesbih, zikirmatik) (kullanıcı, 2026-12-02)
  "OBR-CEY-0062": 1999,
  "OBR-CEY-0063": 1999,
  "OBR-CEY-0064": 1999,
  "OBR-CEY-0065": 1999,
  "OBR-CEY-0066": 1999,
  "OBR-CEY-0067": 1999,
  "OBR-CEY-0068": 1999,
  "OBR-CEY-0069": 1999,
  "OBR-CEY-0070": 1999,
  "OBR-CEY-0071": 1999,
  // 15'li: 180 ₺/adet × 15 = 2.700 ₺ gösterilen
  "OBR-HED-0060": 2700,
  // Aynı ürünün renk fiyatları tek fiyata çekildi (kullanıcı onayı A, 2026-12-23)
  "OBR-HED-0005": 629,
  "OBR-HED-0007": 629,
  "OBR-HED-0008": 629,
  "OBR-HED-0009": 629,
  "OBR-HED-0010": 629,
  "OBR-CEY-0002": 299,
  "OBR-CEY-0050": 429,
  "OBR-SEC-0003": 367,
  "OBR-SEC-0004": 369.99,
  "OBR-SEC-0016": 555,
  "OBR-SEC-0018": 555,
  "OBR-SEC-0019": 555,
  "OBR-TES-0007": 299,
  "OBR-TES-0015": 299,
  "OBR-ESA-0001": 99,
  "OBR-ESA-0003": 99,
};
