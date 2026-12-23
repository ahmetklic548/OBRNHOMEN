import type { Metadata } from "next";
import Link from "@/app/components/Link";
import { notFound } from "next/navigation";
import { collectionAlternates } from "@/lib/intlAlt";
import { getProductsByCategory } from "@/lib/products";
import { CATEGORIES, categoryBySlug } from "@/lib/categories";
import { EN_CATEGORIES, enName } from "@/lib/en";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const en = EN_CATEGORIES[slug];
  return en ? { title: `${en.name} Wholesale from Istanbul`, description: en.text, alternates: collectionAlternates(slug, "en") } : {};
}

export default async function EnCollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();
  const en = EN_CATEGORIES[slug] ?? { name: "Products", text: "" };
  const items = getProductsByCategory(cat.name).filter((p) => p.images[0]);

  return (
    <div lang="en" className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-3 text-[13px] text-stone-500"><Link href="/en" className="hover:text-black">Home</Link> › {en.name}</nav>
      <h1 className="text-3xl text-stone-900" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>{en.name}</h1>
      <p className="mt-2 text-[15px] text-stone-600">{en.text} {items.length} products. <Link href="/en#catalogue" className="underline">Get the catalogue</Link>.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <Link key={p.slug} href={`/en/products/${p.slug}`} className="overflow-hidden rounded-xl border border-stone-200 bg-white hover:border-stone-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.images[0]} alt={enName(p)} loading="lazy" className="aspect-square w-full object-cover" />
            <div className="p-3">
              <p className="text-[13px] leading-snug text-stone-900">{enName(p)}</p>
              <p className="mt-1 text-[12px] text-stone-500">{p.sku ?? p.id}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
