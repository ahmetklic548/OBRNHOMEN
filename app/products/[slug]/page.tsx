import { notFound } from "next/navigation";
import Link from "@/app/components/Link";
import { categoryHref } from "@/lib/categories";
import type { Metadata } from "next";
import { getAllProducts, getAllSlugs, getProductBySlug, getProductsByCategory } from "@/lib/products";
import StackedImages from "@/app/components/StackedImages";
import ProductInfo from "@/app/components/ProductInfo";
import productInfo from "@/data/product-info.json";
import { TEXT_FIXES } from "@/lib/productCuration";
import RecentlyViewed from "@/app/components/RecentlyViewed";
import ProductReviews from "@/app/components/ProductReviews";
import { salePrice } from "@/lib/pricing";
import AdminEditPanel from "@/app/components/AdminEditPanel";
import BirlikteAl, { type BirlikteItem } from "@/app/components/BirlikteAl";
import aileler from "@/data/aileler.json";
import { productSeoTitle, productSeoDescription } from "@/lib/seo";

export const dynamicParams = false;

/** Birlikte al: dağıtmalık set bileşenleri (Tafta seccade, inci tesbih, takke, misvak, yasin cüzü, yazma) */
const TAMAMLAYICI_SKUS = ["OBR-SEC-0023", "OBR-TES-0006", "OBR-TAK-0001", "OBR-MIS-0005", "OBR-KIT-0007", "OBR-ESA-0012"];
const TAMAMLAYICI_KATEGORILER = new Set(["Tesbih", "Seccade", "Hediyelik Setler", "Takke & Yüzük", "Misvak, Esans & Sürme", "Yasin & Dini Kitaplar", "Eşarp, Yazma & Örtü", "Hac Umre Kafile Setleri", "İhram & Hac Malzemeleri"]);

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  const title = productSeoTitle(product);
  const description = productSeoDescription(product);
  const url = `https://www.obrnhomen.com/products/${product.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    keywords: [
      product.name,
      product.category,
      product.brand,
      "hediyelik",
      "hac umre",
      "el işçiliği",
      ...(product.color ? [product.color] : []),
    ].filter(Boolean),
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: product.images[0] ? [{ url: product.images[0], alt: product.name }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: product.images[0] ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const ek = (productInfo as Record<string, { d: string; u: string }>)[product.slug];
  const fix = product.sku ? TEXT_FIXES[product.sku] : undefined;
  const aciklama = ek?.d ? (fix ? fix(ek.d) : ek.d) : undefined;

  const related = getProductsByCategory(product.category)
    .filter(p => p.slug !== product.slug && p.inStock && p.images[0])
    .slice(0, 4);

  // Birlikte al (paketli/dağıtmalık ürünlerde): kendisi + sadece farklı kategoriden 3 tamamlayıcı (aynı kategori "benzer ürünler"de zaten var)
  const komple = getAllProducts();
  const birlikte: BirlikteItem[] = TAMAMLAYICI_KATEGORILER.has(product.category) && product.inStock && (product.quantity ?? 1) > 1
    ? [product, ...TAMAMLAYICI_SKUS
        .map(sku => komple.find(p => p.sku === sku))
        .filter((p): p is NonNullable<typeof p> => !!p && p.inStock && p.slug !== product.slug && p.category !== product.category && !!p.images[0])
        .slice(0, 3)
      ].map(p => ({ slug: p.slug, name: p.name, price: salePrice(p.price, p.slug), image: p.images[0] ?? "", code: p.sku ?? p.id,
        variant: [p.color, p.size && p.size !== "Tek Ebat" ? p.size : null].filter(Boolean).join(" · ") || undefined,
        packQty: (p.quantity ?? 1) > 1 ? p.quantity : undefined }))
    : [];

  // Aynı ürünün diğer renk/modelleri (data/aileler.json)
  const aile = product.sku ? (aileler as { ad: string; skus: string[] }[]).find(a => a.skus.includes(product.sku!)) : undefined;
  const aileUyeleri = aile
    ? aile.skus.map(sku => komple.find(p => p.sku === sku)).filter((p): p is NonNullable<typeof p> => !!p && !!p.images[0])
    : [];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.name,
      description: product.metaDescription,
      image: product.images,
      brand: { "@type": "Brand", name: product.brand },
      offers: {
        "@type": "Offer",
        url: `https://www.obrnhomen.com/products/${product.slug}`,
        priceCurrency: "TRY",
        price: salePrice(product.price).toFixed(2),
        availability: product.inStock
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
        seller: { "@type": "Organization", name: "OBRNHOMEN" },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Anasayfa", item: "https://www.obrnhomen.com" },
        { "@type": "ListItem", position: 2, name: "Koleksiyon", item: "https://www.obrnhomen.com/koleksiyon" },
        { "@type": "ListItem", position: 3, name: product.category, item: `https://www.obrnhomen.com${categoryHref(product.category)}` },
        { "@type": "ListItem", position: 4, name: product.name, item: `https://www.obrnhomen.com/products/${product.slug}` },
      ],
    },
  ];

  return (
    <div className="min-h-screen" style={{ background: "#ffffff" }}>
      {jsonLd.map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      ))}

      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 pt-10 pb-4">
        <nav className="flex flex-wrap items-center gap-2 text-[13px] text-stone-500" aria-label="Konum">
          <Link href="/" className="hover:text-black transition-colors">Anasayfa</Link>
          <span>›</span>
          <Link href={categoryHref(product.category)} className="hover:text-black transition-colors">{product.category}</Link>
          {product.subcategory && (
            <>
              <span>›</span>
              <Link href={categoryHref(product.category, product.subcategory)} className="hover:text-black transition-colors">{product.subcategory}</Link>
            </>
          )}
        </nav>
      </div>

      {product.sku && <AdminEditPanel sku={product.sku} name={product.name} price={salePrice(product.price, product.slug)} inStock={product.inStock} />}

      {/* Main — stacked images left, sticky info right */}
      <div className="max-w-screen-xl mx-auto px-6 pb-16">
        <div className="lg:grid lg:grid-cols-[3fr_2fr] lg:gap-16 xl:gap-24 items-start">
          <div className="mb-12 lg:mb-0">
            <StackedImages images={product.images} name={product.name} />
          </div>
          <div className="lg:sticky lg:top-24">
            <ProductInfo product={product} aciklama={aciklama} />
          </div>
        </div>
      </div>

      {aileUyeleri.length > 1 && (
        <div id="renkler" className="max-w-screen-xl mx-auto px-6 pb-16 scroll-mt-24">
          <p className="text-[11px] tracking-[0.4em] uppercase font-medium mb-6" style={{ color: "#86868B" }}>
            Bu ürünün diğer renk ve modelleri
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            {aileUyeleri.map(p => {
              const secili = p.slug === product.slug;
              const etiket = [p.color, p.size && p.size !== "Tek Ebat" ? p.size : null].filter(Boolean).join(" · ") || p.name;
              return (
                <Link key={p.slug} href={`/products/${p.slug}`} className="group" aria-current={secili ? "page" : undefined}>
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-2" style={{ background: "#F5F5F7", outline: secili ? "2px solid #1D1D1F" : "none", outlineOffset: 2 }}>
                    <img src={p.images[0]} alt={p.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]" />
                  </div>
                  <p className="text-[11px] font-medium line-clamp-2 text-center" style={{ color: "#1D1D1F" }}>{etiket}</p>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {birlikte.length >= 3 && <BirlikteAl items={birlikte} />}

      {/* Ürün yorumları */}
      <ProductReviews slug={product.slug} name={product.name} trendyolUrl={ek?.u} />

      {/* Recently viewed */}
      <RecentlyViewed currentSlug={product.slug} />

      {/* Related products */}
      {related.length > 0 && (
        <div className="border-t px-6 py-16" style={{ borderColor: "rgba(0,0,0,0.06)", background: "#F5F5F7" }}>
          <div className="max-w-screen-xl mx-auto">
            <p className="text-[11px] tracking-[0.4em] uppercase font-medium mb-8" style={{ color: "#86868B" }}>
              Bunları da beğenebilirsiniz
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map(p => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="group">
                  <div className="relative aspect-square rounded-2xl overflow-hidden mb-3" style={{ background: "#ffffff" }}>
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="text-xs font-medium line-clamp-2 mb-1" style={{ color: "#1D1D1F" }}>{p.name}</p>
                  <div className="flex items-baseline gap-1.5">
                    <p className="text-xs font-medium" style={{ color: "#1D1D1F" }}>
                      {salePrice(p.price).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₺
                    </p>
                    <p className="text-[10px] line-through" style={{ color: "#86868B" }}>
                      {p.price.toLocaleString("tr-TR")} ₺
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
