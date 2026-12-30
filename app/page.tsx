import Link from "@/app/components/Link";
import Image from "next/image";
import type { Metadata } from "next";
import RecentlyViewed from "@/app/components/RecentlyViewed";
import { getAllProducts, getProductsByCategory, getProductBySlug, toCard, type Product } from "@/lib/products";
import { type HeroSlide } from "@/app/components/store/HeroSlider";
import ProductCarousel from "@/app/components/store/ProductCarousel";
import Testimonials from "@/app/components/Testimonials";
import IntroSplash from "@/app/components/IntroSplash";
import { INTRO_PREPAINT_SCRIPT } from "@/lib/intro";
import { categoryHref } from "@/lib/categories";
import TrendyolBadge from "@/app/components/TrendyolBadge";

export const metadata: Metadata = {
  title: "OBRNHOMEN | El İşi Tesbih, Seccade & Hac Umre Hediyeliği",
  description: "Hac, umre, mevlüt ve düğün için el işçiliğiyle üretilmiş tesbih, seccade ve özel hediyelik setler. 600+ ürün, ücretsiz kargo 2000₺ üzeri, 14 gün iade garantisi.",
  keywords: ["tesbih", "seccade", "hac hediyeliği", "umre hediyeliği", "mevlüt hediyeliği", "hediyelik set", "el işi hediye", "namaz örtüsü", "çeyizlik tesbih", "toplu hediyelik", "ramazan hediyesi", "düğün hediyesi dini", "misvak", "ihram", "obrnhomen"],
  openGraph: {
    title: "OBRNHOMEN | El İşi Tesbih, Seccade & Hac Umre Hediyeliği",
    description: "Hac, umre, mevlüt ve düğün için el işçiliğiyle üretilmiş tesbih, seccade ve özel hediyelik setler.",
    url: "https://www.obrnhomen.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "OBRNHOMEN | El İşi Tesbih, Seccade & Hac Umre Hediyeliği",
    description: "Hac, umre, mevlüt ve düğün için el işçiliğiyle üretilmiş tesbih, seccade ve özel hediyelik setler.",
  },
  alternates: { canonical: "https://www.obrnhomen.com", languages: { "tr-TR": "https://www.obrnhomen.com", en: "https://www.obrnhomen.com/en", ar: "https://www.obrnhomen.com/ar", "x-default": "https://www.obrnhomen.com" } },
};

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "OBRNHOMEN",
    url: "https://www.obrnhomen.com",
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: "https://www.obrnhomen.com/koleksiyon?q={search_term_string}" },
      "query-input": "required name=search_term_string",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "OBRNHOMEN",
    url: "https://www.obrnhomen.com",
    logo: "https://www.obrnhomen.com/icons/icon.svg",
    image: "https://www.obrnhomen.com/icons/icon.svg",
    description: "Hac, umre, mevlüt ve düğün için el işçiliğiyle üretilmiş tesbih, seccade ve özel hediyelik setler.",
    telephone: "+905319556830",
    email: "merhaba@obrnhomen.com",
    priceRange: "₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Mercan Mah., Mahmutpaşa Yokuşu Cad., Büyük Çorapçı Han No:155 Z01",
      addressLocality: "Fatih",
      addressRegion: "İstanbul",
      postalCode: "34116",
      addressCountry: "TR",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "07:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "19:00",
      },
    ],
    sameAs: ["https://www.trendyol.com/sr?mid=639975"],
  },
  {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "OBRNHOMEN",
    url: "https://www.obrnhomen.com",
    logo: "https://www.obrnhomen.com/icons/icon.svg",
    description: "Hac, umre, mevlüt ve düğün için el işçiliğiyle üretilmiş tesbih, seccade ve özel hediyelik setler.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+905319556830",
      email: "merhaba@obrnhomen.com",
      contactType: "customer service",
      availableLanguage: "Turkish",
      contactOption: "TollFree",
    },
    sameAs: ["https://www.trendyol.com/sr?mid=639975"],
  },
];

const available = (cat: string) => getProductsByCategory(cat).filter((p) => p.inStock && p.images[0]);
const img = (p?: Product) => p?.images[0] ?? "";

/** Kategorilerden sırayla birer ürün alarak karışık "seçtiklerimiz" listesi */
function picksFor(cats: string[], n: number): Product[] {
  const pools = cats.map(available);
  const out: Product[] = [];
  for (let i = 0; out.length < n && pools.some((p) => p[i]); i++) {
    for (const pool of pools) if (pool[i] && out.length < n) out.push(pool[i]);
  }
  return out;
}

// Kategori kartları — her biri için elle seçilmiş, yazısız ortam fotoğrafı
const CATEGORY_TILES = [
  { cat: "Hediyelik Setler", label: "Hediyelik Setler", slug: "mini-kuran-tesbih-seti-20-li-mevlut-hediyesi-beyaz" },
  { cat: "Kur'an-ı Kerim", label: "Kur'an-ı Kerim", slug: "30-cuz-kuran-arapca-iri-yazili-kurani-kerim-hatim-seti-cami-boy-ayfa" },
  { cat: "Seccade", label: "Seccade", slug: "5-adet-sade-az-desenli-kadife-seccade-namazlik-sik-dokuma-dodya-iplik-goz-yormayan-desen" },
  { cat: "Tesbih", label: "Tesbih", slug: "10-adet-karma-renk-99-luk-ahsap-namaz-tesbihi-hac-umre-mevlut-ceyiz-bohca-hediyelik-dagitm" },
  { cat: "Namaz Elbisesi & Tesettür", label: "Namaz Elbisesi", slug: "mevsimlik-cift-parca-kadin-tesettur-islemeli-namaz-elbisesi-terletmez-namaz-kiyafeti-bordo" },
  { cat: "Çeyiz & Bohça Setleri", label: "Çeyiz & Bohça", slug: "luks-ceyizlik-kadife-sandikli-kur-an-i-kerim-seccade-tesbih-seti-pleksi-ayracli" },
  { cat: "İhram & Hac Malzemeleri", label: "İhram & Hac", slug: "1250gr-100-pamuk-hac-umre-icin-erkek-ihram" },
  { cat: "Hac Umre Kafile Setleri", label: "Kafile Setleri", slug: "20-kisilik-hac-umre-hediyelik-seti-seccade-yazma-tesbih-takke-esans-yuzuk" },
];

const catHref = (cat: string) => categoryHref(cat);

/** Hero/banner için elle seçilmiş, üzerinde yazı olmayan ortam fotoğrafları */
const imagesOf = (...slugs: string[]) => slugs.map((s) => img(getProductBySlug(s))).filter(Boolean);

// Her karede 3 farklı kategoriden fotoğraf; ilk (aydınlık) kare: namaz elbisesi + seccade + tesbih
const HERO_SLIDES: HeroSlide[] = [
  {
    title: "Huzurla kılınan namazlar için",
    subtitle: "Namaz Elbisesi · Seccade · Tesbih",
    href: catHref("Namaz Elbisesi & Tesettür"),
    images: imagesOf(
      "iki-parcali-tesettur-kadin-pratik-namaz-elbisesi-hac-umre-uygun-cift-parca-pratik-giy-cika",
      "10-adet-tafta-pamuk-osmanli-seccade-namazlik-karma-renk-hac-umre-mevlut-hediyelik-dagitmal",
      "10-adet-bordo-cam-inci-hediyelik-99-lu-vavli-tesbih",
    ),
  },
  {
    title: "Sevdiklerinize anlamlı hediyeler",
    subtitle: "Çeyiz · Kur'an-ı Kerim · Hediyelik Setler",
    href: catHref("Hediyelik Setler"),
    images: imagesOf(
      "luks-ceyizlik-kadife-sandikli-kur-an-i-kerim-seccade-tesbih-seti-pleksi-ayracli",
      "30-cuz-kuran-arapca-iri-yazili-kurani-kerim-hatim-seti-cami-boy-ayfa",
      "mini-kuran-tesbih-seti-20-li-mevlut-hediyesi-altin",
    ),
  },
  {
    title: "Mevlüt, hac ve umre için",
    subtitle: "Tesbih · Seccade · Yasin Setleri",
    href: "/toptan",
    images: imagesOf(
      "10-adet-cam-inci-tesbih-99-luk-namaz-tesbihi-tespih-hac-umre-mevlut-hediyelik-dagitmalik-c",
      "5-adet-karma-yumusak-sik-desensiz-duz-seccade-700-gr-hafif-namazlik",
      "10-adet-hediyelik-jelatinde-kadife-yasin-cuzu-ve-tesbih-seti-mevlit-hac-umre",
    ),
  },
].filter((s) => s.images.length === 3);

const BULK_BANNER_IMAGES = imagesOf(
  "10-adet-tasli-zikirmatik-ve-inci-tesbih-seti-kutulu-mevlut-hac-ve-umre-hediyeligi-karisik",
  "20-kisilik-hac-umre-hediyelik-seti-seccade-yazma-tesbih-takke-esans-yuzuk",
  "mini-kuran-tesbih-seti-20-li-mevlut-hediyesi-altin",
);
const BANNERS = [
  { title: "Kafile ve toptan", text: "Listenizi gönderin, size özel fiyat alın", href: "/toptan" },
  { title: "İsme özel hediyeler", text: "İsim yazdırılan ürünleri görün", href: "/koleksiyon?q=isme%20%C3%B6zel" },
  { title: "Hediyenizi hazırlayın", text: "Hac ve umre dönüşü için adım adım seçin", href: "/hediyelik-hazirla" },
];
const SECCADE_BANNER = getProductBySlug("10-adet-tafta-pamuk-osmanli-seccade-namazlik-karma-renk-hac-umre-mevlut-hediyelik-dagitmal");

export default function Home() {
  const hediyelik = available("Hediyelik Setler");
  const seccade = available("Seccade");
  const tesbih = available("Tesbih");
  const kitap = available("Kur'an-ı Kerim");
  const elbise = available("Namaz Elbisesi & Tesettür");
  const picks = picksFor(["Hediyelik Setler", "Seccade", "Tesbih", "Kur'an-ı Kerim", "Namaz Elbisesi & Tesettür", "Çeyiz & Bohça Setleri"], 15);

  // yalnız gerçek yorumu olan ürünler, yorum sayısına göre
  const begenilen = getAllProducts()
    .filter((p) => p.inStock && p.images[0])
    .map(toCard)
    .filter((p) => p.reviewCount)
    .sort((a, b) => (b.reviewCount ?? 0) - (a.reviewCount ?? 0))
    .slice(0, 15);

  return (
    <>
      {jsonLd.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      {/* Açılış animasyonu: bu oturumda görüldüyse ilk boyamadan önce gizle */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_PREPAINT_SCRIPT }} />
      <IntroSplash />

      <h1 className="sr-only">OBRNHOMEN — El İşi Tesbih, Seccade ve Hac Umre Hediyelikleri</h1>

      {/* Toptan alıcılar — ilk ekranda görünsün diye slider'ın üstünde */}
      <section className="bg-[#1a1208] text-white">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between md:gap-6 md:px-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#e9d48f]">Hac · Umre · Mevlüt hediyelikleri</p>
            <p className="mt-1 text-[15px] md:text-lg" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
              Seç, sepete ekle, kartla güvenle öde. 1–2 günde kargoda, çoğu sipariş 2–3 günde elinizde.
            </p>
          </div>
          <ol className="flex flex-wrap gap-x-5 gap-y-1 text-[12px] text-white/80">
            <li><span className="text-[#e9d48f]">①</span> Ürünü seçin</li>
            <li><span className="text-[#e9d48f]">②</span> Sepete ekleyin</li>
            <li><span className="text-[#e9d48f]">③</span> Kartla ödeyin</li>
          </ol>
          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <Link
              href="/koleksiyon"
              className="bg-[#e9d48f] px-6 py-2.5 text-[12px] uppercase tracking-[0.15em] text-black transition-colors hover:bg-white"
            >
              Alışverişe Başla
            </Link>
            <Link href="/toptan" className="text-[12px] text-white/70 underline underline-offset-4 hover:text-white">
              Toptan alım
            </Link>
          </div>
        </div>
      </section>

      {/* Yuvarlak kategori kısayolları */}
      <nav aria-label="Kategoriler" className="mx-auto flex max-w-[1500px] gap-4 overflow-x-auto px-4 py-4 md:justify-center md:gap-7 md:px-6">
        {CATEGORY_TILES.map(({ cat, label, slug }) => {
          const p = getProductBySlug(slug) ?? available(cat)[0];
          if (!p) return null;
          return (
            <Link key={label} href={catHref(cat)} className="group w-[76px] shrink-0 text-center md:w-24">
              <span className="relative mx-auto block h-[72px] w-[72px] overflow-hidden rounded-full border-2 border-[#c9a84c] bg-[#efece6] md:h-[88px] md:w-[88px]">
                <Image src={img(p)} alt="" fill sizes="96px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
              </span>
              <span className="mt-2 block text-[12px] leading-tight text-stone-800">{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Üç vitrin kartı — fotoğraflar kare, kırpılmadan */}
      <section className="mx-auto flex max-w-[1200px] snap-x gap-4 overflow-x-auto px-4 pb-4 md:grid md:grid-cols-3 md:overflow-visible md:px-6">
        {HERO_SLIDES.map((s, i) => (
          <Link key={s.title} href={s.href} className="group relative block aspect-square w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#efece6] md:w-auto">
            <Image src={s.images[0]} alt="" fill priority={i === 0} sizes="(max-width: 768px) 82vw, 400px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#e9d48f]">{s.subtitle}</p>
              <p className="mt-1.5 text-2xl leading-tight" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>{s.title}</p>
            </div>
          </Link>
        ))}
      </section>

      <TrustBar />

      <div className="mx-auto flex max-w-[1500px] justify-center px-4 pb-8 md:px-6">
        <TrendyolBadge />
      </div>

      <ProductCarousel title="Sizin İçin Seçtiklerimiz" products={picks.map(toCard)} href="/koleksiyon" />

      {begenilen.length >= 5 && <ProductCarousel title="En Çok Değerlendirilenler" products={begenilen} />}

      <RecentlyViewed currentSlug="" />

      {/* Üçlü tanıtım kutuları */}
      <section className="mx-auto grid max-w-[1500px] gap-4 px-4 py-4 md:grid-cols-3 md:px-6">
        {BANNERS.map((b, i) => (
          <Link key={b.title} href={b.href} className="group relative block h-44 overflow-hidden rounded-xl bg-[#1a1208] md:h-52">
            {BULK_BANNER_IMAGES[i] && (
              <Image src={BULK_BANNER_IMAGES[i]} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-105" />
            )}
            <div className="relative flex h-full flex-col justify-end p-5 text-white">
              <p className="text-2xl" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>{b.title}</p>
              <p className="mt-1 text-[13px] text-white/85">{b.text} →</p>
            </div>
          </Link>
        ))}
      </section>

      <ProductCarousel title="Hediyelik Setler" products={hediyelik.slice(0, 15).map(toCard)} href={catHref("Hediyelik Setler")} />

      {/* Seccade banner */}
      {SECCADE_BANNER && (
        <section className="mx-auto max-w-[1500px] px-4 md:px-6">
          <Link href={catHref("Seccade")} className="group relative grid overflow-hidden bg-[#2b3a2c] md:grid-cols-2">
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[440px]">
              <Image src={img(SECCADE_BANNER)} alt="Seccade koleksiyonu" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </div>
            <div className="flex flex-col items-start justify-center gap-4 p-8 text-white md:p-14">
              <p className="text-[11px] uppercase tracking-[0.4em] text-[#e9d48f]">{seccade.length}+ model</p>
              <p className="text-3xl font-medium leading-tight md:text-5xl" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                Seccade koleksiyonunu keşfedin
              </p>
              <span className="mt-2 border-b border-white pb-1 text-[13px] uppercase tracking-[0.15em]">Alışverişe Başla</span>
            </div>
          </Link>
        </section>
      )}

      <ProductCarousel title="Seccade" products={seccade.slice(0, 15).map(toCard)} href={catHref("Seccade")} />
      <ProductCarousel title="Tesbih" products={tesbih.slice(0, 15).map(toCard)} href={catHref("Tesbih")} />
      <ProductCarousel title="Namaz Elbisesi" products={elbise.slice(0, 15).map(toCard)} href={catHref("Namaz Elbisesi & Tesettür")} />
      <ProductCarousel title="Kur'an-ı Kerim" products={kitap.slice(0, 15).map(toCard)} href={catHref("Kur'an-ı Kerim")} />

      <Testimonials />
    </>
  );
}

function TrustBar() {
  const items = [
    { t: "Ücretsiz Kargo", d: "2000 ₺ üzeri siparişlerde" },
    { t: "14 Gün İade", d: "İade garantisi" },
    { t: "Güvenli Ödeme", d: "PayTR altyapısı ile" },
    { t: "WhatsApp Destek", d: "Her gün 07:00–19:00 (Pazar 10:00–19:00)" },
  ];
  return (
    <section className="border-b border-stone-200 bg-white">
      <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-y-4 px-4 py-5 md:grid-cols-4 md:px-6">
        {items.map(({ t, d }) => (
          <div key={t} className="text-center">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-stone-900">{t}</p>
            <p className="text-[12px] text-stone-500">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
