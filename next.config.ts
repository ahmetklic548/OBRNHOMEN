import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: { root: __dirname },
  // Toptan katalog PDF'leri herkese açık değil: sadece bu API e-posta eki olarak gönderir
  outputFileTracingIncludes: { "/api/wholesale-lead": ["./data/katalog/**/*"], "/api/katalog": ["./data/katalog/**/*"] },
  // Eski (ad tabanlı) kategori adresleri → yeni slug adresleri
  async redirects() {
    const old: [string, string][] = [
      ["Hediyelik Setler", "hediyelik-setler"], ["Konsept Hediyelik", "hediyelik-setler"],
      ["Kuran & Dini Kitaplar", "kuran-i-kerim"], ["Din Kitabı", "yasin-dini-kitaplar"],
      ["Seccade", "seccade"], ["Tesbih & Zikirmatik", "tesbih"], ["Tesbih", "tesbih"],
      ["Namaz Elbisesi & Tesettür", "namaz-elbisesi-tesettur"], ["Eşarp & Örtü", "esarp-yazma-ortu"], ["Eşarp", "esarp-yazma-ortu"],
      ["İhram & Hac Umre", "ihram-hac-malzemeleri"], ["İhram", "ihram-hac-malzemeleri"],
      ["Misvak, Esans & Sürme", "misvak-esans-surme"], ["Misvak", "misvak-esans-surme"],
    ];
    // Search Console'da 404 veren, sitede hiç karşılığı olmayan adresler (30 Aralık 2026)
    const kirik = [
      { source: "/:lang(en|ar)/products/simli-goblen-namaz-seccade:ek((?:-namazlik)?_?\\d*)", destination: "/:lang/collections/seccade", permanent: true },
      { source: "/:lang(en|ar)/collections/battal-boy-seccade:ek(\\d*)", destination: "/:lang/collections/seccade", permanent: true },
      { source: "/:lang(en|ar)/collections/yasin-tesbih-seti:ek(\\d*)", destination: "/:lang/collections/tesbih", permanent: true },
      { source: "/koleksiyon/Hediyelik%20Set", destination: "/koleksiyon/hediyelik-setler", permanent: true },
      { source: "/koleksiyon/Hediyelik", destination: "/koleksiyon/hediyelik-setler", permanent: true },
      { source: "/favicon.ico", destination: "/icon.svg", permanent: false },
    ];
    return kirik.concat(old
      // Büyük-küçük harf farkı tek farksa (Seccade → seccade) yönlendirme döngüye girer
      .filter(([name, slug]) => encodeURIComponent(name).toLowerCase() !== slug)
      .map(([name, slug]) => ({ source: `/koleksiyon/${encodeURIComponent(name)}`, destination: `/koleksiyon/${slug}`, permanent: true })));
  },
  // Güvenlik başlıkları. frame-ancestors: site başka sitede çerçeveye alınamaz
  // (iki alan adı da izinli: PayTR iframe'i ödeme sonrası kendi sayfamıza döner)
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: "frame-ancestors 'self' https://obrnhomen.com https://www.obrnhomen.com; base-uri 'self'; object-src 'none'" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
  images: {
    // Vercel ücretsiz görsel optimizasyon kotası doldu (402) → görseller doğrudan CDN'den
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "cdn.dsmcdn.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
};

export default nextConfig;
