import type { Metadata } from "next";
import Link from "@/app/components/Link";
import { notFound } from "next/navigation";
import { getProductBySlug, getAllSlugs, getProductsByCategory } from "@/lib/products";
import { categoryByName } from "@/lib/categories";
import { enName, enColor, enCategory, enDetails } from "@/lib/en";
import { WHATSAPP_URL } from "@/lib/storeNav";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProductBySlug((await params).slug);
  if (!p) return {};
  // Şablonla üretilen sayfalar: Google'a ince içerik olarak sokulmaz, bağlantılar izlenir
  return { title: `${enName(p)} (${p.sku ?? p.id}) – Wholesale from Istanbul`, robots: { index: false, follow: true } };
}

export default async function EnProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProductBySlug((await params).slug);
  if (!p) notFound();
  const cat = categoryByName(p.category);
  const { contents, quran } = enDetails(p);
  const code = p.sku ?? p.id;
  const wa = `${WHATSAPP_URL}?text=${encodeURIComponent(`Hello OBRNHOMEN, please send me the wholesale price for ${code} (${enName(p)}).\nQuantity:\nCountry:`)}`;
  const rows: [string, string][] = [["Product code", code]];
  if (enCategory(cat?.slug)) rows.push(["Category", enCategory(cat?.slug)!]);
  if (contents.length) rows.push(["Includes", contents.join(", ")]);
  if (quran.length) rows.push(["Edition", quran.join(", ")]);
  if (enColor(p.color)) rows.push(["Colour", enColor(p.color)!]);
  if (p.size && /\d/.test(p.size)) rows.push(["Size", p.size]);
  if (p.quantity && p.quantity > 1) rows.push(["Pack", `${p.quantity} pieces`]);
  const related = getProductsByCategory(p.category).filter((x) => x.slug !== p.slug && x.inStock && x.images[0]).slice(0, 4);

  return (
    <div lang="en" className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-5 text-[13px] text-stone-500">
        <Link href="/en" className="hover:text-black">Home</Link>
        {cat && <> › <Link href={`/en/collections/${cat.slug}`} className="hover:text-black">{enCategory(cat.slug)}</Link></>}
      </nav>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-3">
          {p.images.slice(0, 5).map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt={enName(p)} loading={i ? "lazy" : "eager"} className="w-full rounded-2xl" />
          ))}
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h1 className="text-2xl text-stone-900 md:text-3xl" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>{enName(p)}</h1>
          <p className="mt-3 text-[15px] text-stone-600">{p.inStock ? "In stock" : "Currently out of stock"} · Wholesale price in USD or EUR on request</p>
          <dl className="mt-5 divide-y divide-stone-200 border-y border-stone-200">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[130px_1fr] gap-3 py-3 text-[15px]"><dt className="text-stone-500">{k}</dt><dd className="text-stone-900">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-6 flex flex-col gap-3">
            <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-md bg-[#1f7a4d] px-6 py-3.5 text-center text-[15px] font-semibold text-white">Ask the price on WhatsApp</a>
            <Link href="/en#catalogue" className="rounded-md bg-stone-900 px-6 py-3.5 text-center text-[15px] font-semibold text-white">Get the 2027 catalogue</Link>
            <Link href={`/products/${p.slug}`} className="text-center text-[13px] text-stone-500 underline">Buy retail in Turkey (Turkish page)</Link>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 text-xl text-stone-900">More in this category</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((x) => (
              <Link key={x.slug} href={`/en/products/${x.slug}`} className="overflow-hidden rounded-xl border border-stone-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={x.images[0]} alt={enName(x)} loading="lazy" className="aspect-square w-full object-cover" />
                <p className="p-3 text-[13px] text-stone-800">{enName(x)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
