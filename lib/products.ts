import aileler from "@/data/aileler.json";
import { getReviews, reviewSummary } from "@/lib/reviews";
import productsData from "@/data/products.json";
import priceMarkup from "@/data/price-markup.json";
import { HIDDEN_SLUGS, COVER_IMAGE_INDEX, TEXT_FIXES, PRICE_OVERRIDES, SITE_EDITS } from "@/lib/productCuration";
import { CATEGORIES } from "@/lib/categories";
import { HEDIYE_POSETI } from "@/lib/hediyePoseti";

export interface Product {
  /** yalnız liste kartında (toCard) */
  rating?: number;
  reviewCount?: number;
  variantCount?: number;
  id: string;
  slug: string;
  name: string;
  category: string;
  brand: string;
  price: number;
  currency: string;
  stock: number;
  inStock: boolean;
  color: string | null;
  size: string | null;
  features: string[];
  images: string[];
  metaDescription: string;
  quantity?: number;
  /** Kategori içi ürün tipi (scripts/subcategories.mjs) — benzer ürünler yan yana dizilir */
  subcategory?: string;
  /** Ürün kodu: OBR-<KATEGORİ>-0001 (scripts/classify.mjs, data/sku-map.json) */
  sku?: string;
}

function withCover(p: Product): Product {
  const i = COVER_IMAGE_INDEX[p.slug];
  if (!i || !p.images[i]) return p;
  return { ...p, images: [p.images[i], ...p.images.filter((_, j) => j !== i)] };
}

function withTextFix(p: Product): Product {
  const fix = p.sku ? TEXT_FIXES[p.sku] : undefined;
  if (!fix) return p;
  return {
    ...p,
    name: fix(p.name),
    metaDescription: fix(p.metaDescription),
    features: p.features.map(fix),
  };
}

/** Admin'in sitede yaptığı ad / stok düzenlemesi (fiyat withPriceFix içinde) */
function withSiteEdit(p: Product): Product {
  const e = p.sku ? SITE_EDITS[p.sku] : undefined;
  if (!e) return p;
  return { ...p, name: e.name ?? p.name, inStock: e.inStock ?? p.inStock };
}

/** Tüm ürünler — ürün sayfaları gizli ürünlerde de açılsın diye */
function withPriceFix(p: Product): Product {
  // Elle belirlenen fiyat önce; yoksa "Trendyol + %5" listesi (data/price-markup.json, 2026-12-07)
  const price = p.sku ? SITE_EDITS[p.sku]?.price ?? PRICE_OVERRIDES[p.sku] ?? (priceMarkup as Record<string, number>)[p.sku] : undefined;
  return price ? { ...p, price } : p;
}

/** Trendyol'dan gelen bozuk özellik satırları (resim linki, "Menşei: XL", "T08") gösterilmez */
const BOZUK_OZELLIK = /https?:\/\/|^Menşei: (XS|S|M|L|XL|XXL|\d+)$|^T\d+$/;
function withCleanFeatures(p: Product): Product {
  return { ...p, features: p.features.filter((f) => !BOZUK_OZELLIK.test(f.trim())) };
}

const allProducts = [...(productsData as Product[]), HEDIYE_POSETI].map(withCleanFeatures).map(withCover).map(withTextFix).map(withPriceFix).map(withSiteEdit);
/** Vitrinde görünenler — listeler, arama, sitemap, feed */
const products = allProducts.filter((p) => !HIDDEN_SLUGS.has(p.slug));

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return allProducts.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category);
}

/** Ürünü olan kategori adları, menü sırasıyla (data/categories.json) */
export function getAllCategories(): string[] {
  const present = new Set(products.map((p) => p.category));
  return CATEGORIES.map((c) => c.name).filter((n) => present.has(n));
}

/** Statik üretilecek tüm ürün sayfaları (gizliler dahil) */
export function getAllSlugs(): string[] {
  return allProducts.map((p) => p.slug);
}

export function getFeaturedProducts(): Product[] {
  const picks = ["Tesbih", "Seccade", "Hediyelik Setler", "Kur'an-ı Kerim"];
  return picks
    .map((cat) => products.find((p) => p.category === cat && p.inStock))
    .filter(Boolean) as Product[];
}

export function getCategoryPreview(category: string, count = 3): Product[] {
  return products.filter((p) => p.category === category && p.inStock).slice(0, count);
}

/** SKU → aynı ürünün vitrindeki renk/model sayısı */
const AILE_BOYU = new Map(
  (aileler as { skus: string[] }[]).flatMap((a) => {
    const n = a.skus.filter((s) => products.some((p) => p.sku === s)).length;
    return n > 1 ? a.skus.map((s) => [s, n] as const) : [];
  })
);

/** Liste/kart için hafif ürün — istemciye açıklama ve tüm görseller gönderilmesin */
export function toCard(p: Product): Product {
  const sum = reviewSummary(getReviews(p.slug));
  return {
    ...p, features: [], metaDescription: "", images: p.images.slice(0, 1),
    ...(sum ? { rating: sum.avg, reviewCount: sum.count } : {}),
    ...(p.sku && AILE_BOYU.has(p.sku) ? { variantCount: AILE_BOYU.get(p.sku) } : {}),
  };
}
