import type { Metadata } from "next";
import { getAllProducts, getAllCategories } from "@/lib/products";
import { salePrice, WHOLESALE_MIN_TOTAL, WHOLESALE_TIERS } from "@/lib/pricing";
import ToptanClient, { type ToptanProduct } from "./ToptanClient";

export const metadata: Metadata = {
  title: "Toptan Sipariş | Hac Umre, Mevlüt, Dernek ve Mağazalara Toptan Hediyelik",
  description:
    `Hac/umre kafileleri, mevlüt ve düğün, cami/dernek ve hediyelik mağazaları için toptan tesbih, seccade ve hediyelik set. Ürünleri seçin, adetleri yazın, WhatsApp'tan toptan fiyat alın. Minimum ${WHOLESALE_MIN_TOTAL.toLocaleString("tr-TR")} ₺.`,
  keywords: [
    "toptan tesbih", "toptan seccade", "toptan hac hediyeliği", "toptan umre hediyeliği",
    "mevlüt hediyeliği toptan", "toplu hediyelik", "kafile hediyesi", "toptan zikirmatik",
  ],
  openGraph: {
    title: "Toptan Sipariş | OBRNHOMEN",
    description: "Ürünleri seçin, adetleri yazın, WhatsApp'tan toptan fiyat alın.",
    url: "https://www.obrnhomen.com/toptan",
  },
  alternates: { canonical: "https://www.obrnhomen.com/toptan", languages: { "tr-TR": "https://www.obrnhomen.com/toptan", en: "https://www.obrnhomen.com/en/wholesale", fr: "https://www.obrnhomen.com/fr", "x-default": "https://www.obrnhomen.com/en/wholesale" } },
};

export default function ToptanPage() {
  // İstemciye sadece seçim için gereken hafif veri gider
  const products: ToptanProduct[] = getAllProducts()
    .filter((p) => p.inStock)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      category: p.category,
      price: salePrice(p.price),
      image: p.images[0] ?? "",
      code: p.sku ?? p.id,
      color: p.color,
      size: p.size,
      subcategory: p.subcategory,
      packQty: p.quantity ?? 1,
    }));

  return (
    <>
      <ToptanClient products={products} categories={getAllCategories()} />
      <section className="mx-auto max-w-4xl px-6 pb-16">
        <h2 className="text-xl font-semibold text-stone-900">Toptan alımda sık sorulanlar</h2>
        <dl className="mt-4 grid gap-4 text-[14px] leading-relaxed text-stone-600 md:grid-cols-2">
          <div><dt className="font-semibold text-stone-900">Minimum sipariş</dt><dd>Liste tutarı en az {WHOLESALE_MIN_TOTAL.toLocaleString("tr-TR")} ₺. Karışık ürün seçebilirsiniz.</dd></div>
          <div><dt className="font-semibold text-stone-900">Toplu alım indirimi</dt><dd>Aynı üründen alınan pakete göre kademeli indirim: {WHOLESALE_TIERS.map((t) => `${t.min}+ paket %${t.pct}`).join(", ")}. Net fiyat, listeniz WhatsApp&apos;a ulaştığında size yazılı verilir.</dd></div>
          <div><dt className="font-semibold text-stone-900">Numune</dt><dd>Karar vermeden önce ürün görmek isterseniz WhatsApp&apos;tan yazın; Eminönü mağazamızda ürünleri yerinde görebilirsiniz.</dd></div>
          <div><dt className="font-semibold text-stone-900">İsme özel / logolu baskı</dt><dd>Hediyelik set, kutu ve poşetlerde isim veya logo baskısı ile özel paketleme yapılır. İsim listesini ya da logonuzu WhatsApp'tan gönderin; adet, hazırlık süresi ve fiyat teklifte yazılı netleşir. İsme özel hazırlanan ürünler üretime alındıktan sonra iade edilemez.</dd></div>
          <div><dt className="font-semibold text-stone-900">Ödeme, fatura ve vade</dt><dd>Ödeme havale/EFT ile: sipariş onayında %50 kapora, kalan tutar gönderimden önce. Vadeli satış yapılmaz. Fatura kesilir.</dd></div>
          <div><dt className="font-semibold text-stone-900">Teslimat</dt><dd>Türkiye içindeki toptan siparişlerde kargo bize aittir; ürünler belirttiğiniz adrese gönderilir.</dd></div>
          <div><dt className="font-semibold text-stone-900">Yurt dışı</dt><dd>English and French pages are available. Write to us on WhatsApp for export quotes; goods are usually handed to your forwarder in Istanbul, and shipping abroad can be arranged on request.</dd></div>
        </dl>
      </section>
    </>
  );
}
