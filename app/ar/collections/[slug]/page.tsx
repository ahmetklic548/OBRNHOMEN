import type { Metadata } from "next";
import Link from "@/app/components/Link";
import { notFound } from "next/navigation";
import { collectionAlternates } from "@/lib/intlAlt";
import { getProductsByCategory } from "@/lib/products";
import { CATEGORIES, categoryBySlug } from "@/lib/categories";
import { AR_CATEGORIES, arName } from "@/lib/ar";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const ar = AR_CATEGORIES[slug];
  return ar ? { title: `${ar.name} بالجملة من إسطنبول`, description: ar.text, alternates: collectionAlternates(slug, "ar") } : {};
}

export default async function ArCollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();
  const ar = AR_CATEGORIES[slug] ?? { name: "المنتجات", text: "" };
  const items = getProductsByCategory(cat.name).filter((p) => p.images[0]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-3 text-[13px] text-stone-500"><Link href="/ar" className="hover:text-black">الرئيسية</Link> ‹ {ar.name}</nav>
      <h1 className="text-3xl text-stone-900">{ar.name}</h1>
      <p className="mt-2 text-[15px] leading-loose text-stone-600">{ar.text} {items.length} منتج. <Link href="/ar#catalogue" className="underline">احصل على الكتالوج</Link>.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <Link key={p.slug} href={`/ar/products/${p.slug}`} className="overflow-hidden rounded-xl border border-stone-200 bg-white hover:border-stone-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.images[0]} alt={arName(p)} loading="lazy" className="aspect-square w-full object-cover" />
            <div className="p-3">
              <p className="text-[14px] leading-relaxed text-stone-900">{arName(p)}</p>
              <p className="mt-1 text-[12px] text-stone-500">{p.sku ?? p.id}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
