import type { MetadataRoute } from "next";

// Vercel ücretsiz kotası (ISR okuma) için: SEO tarayıcı botları ve noindex yabancı dil ürün sayfaları taranmasın.
const AGRESIF_BOTLAR = ["AhrefsBot", "SemrushBot", "MJ12bot", "DotBot", "PetalBot", "Bytespider", "BLEXBot", "DataForSeoBot", "serpstatbot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/checkout", "/hesap", "/odeme", "/api/", "/en/products/", "/fr/products/", "/ar/products/"],
      },
      { userAgent: AGRESIF_BOTLAR, disallow: "/" },
    ],
    sitemap: "https://www.obrnhomen.com/sitemap.xml",
  };
}
