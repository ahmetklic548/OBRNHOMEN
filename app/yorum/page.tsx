import type { Metadata } from "next";
import { getProductBySlug } from "@/lib/products";
import { yorumImzaGecerli } from "@/lib/yorum";
import YorumForm from "./YorumForm";

export const metadata: Metadata = { title: "Ürünü değerlendirin | OBRNHOMEN", robots: { index: false, follow: false } };

export default async function YorumPage({ searchParams }: { searchParams: Promise<{ o?: string; s?: string; t?: string }> }) {
  const { o = "", s = "", t = "" } = await searchParams;
  const p = getProductBySlug(s);
  const gecerli = !!p && yorumImzaGecerli(o, s, t);
  return (
    <main className="max-w-xl mx-auto px-6 py-16">
      {gecerli && p ? (
        <>
          <p className="text-[11px] tracking-[0.3em] uppercase mb-2" style={{ color: "#86868B" }}>Doğrulanmış alıcı yorumu</p>
          <h1 className="text-xl font-semibold mb-1">{p.name}</h1>
          <p className="text-sm mb-8" style={{ color: "#86868B" }}>Sipariş {o}. Yorumunuz kontrol edildikten sonra ürün sayfasında yayınlanır.</p>
          <YorumForm o={o} s={s} t={t} />
        </>
      ) : (
        <p className="text-sm">Bu bağlantı geçerli değil. Yorum bağlantısı siparişiniz teslim edildikten sonra e-postanıza gönderilir.</p>
      )}
    </main>
  );
}
