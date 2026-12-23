const BASE = "https://www.obrnhomen.com";

/** Kategori sayfasının TR/EN/AR/FR karşılıkları (hreflang kümesi). */
export function collectionAlternates(slug: string, self: "en" | "ar" | "fr") {
  const urls = {
    "tr-TR": `${BASE}/koleksiyon/${slug}`,
    en: `${BASE}/en/collections/${slug}`,
    ar: `${BASE}/ar/collections/${slug}`,
    fr: `${BASE}/fr/collections/${slug}`,
  };
  return { canonical: urls[self], languages: { ...urls, "x-default": urls["tr-TR"] } };
}

/** Toptan sayfaları kümesi: /toptan, /en/wholesale, /fr, /ar/wholesale (hepsi birbirine karşılıklı). */
export const WHOLESALE_LANGS = {
  "tr-TR": `${BASE}/toptan`,
  en: `${BASE}/en/wholesale`,
  fr: `${BASE}/fr`,
  ar: `${BASE}/ar/wholesale`,
  "x-default": `${BASE}/en/wholesale`,
} as const;
