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

export const TEXT_FIXES: Record<string, (s: string) => string> = Object.fromEntries(
  TUL_KESE_SKUS.map((sku) => [sku, jelatinToTul]),
);

/**
 * Elle fiyat düzeltmesi (SKU → baz fiyat ₺). sync-trendyol products.json'ı ezdiği için burada tutulur.
 * 11-30: site indirimi %0 oldu, baz = gösterilen fiyat.
 */
export const PRICE_OVERRIDES: Record<string, number> = {
  "OBR-HED-0047": 1200, // 5li başörtü seti (kullanıcı, 2026-12-02)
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
  "OBR-HED-0048": 2700,
};
