import type { Metadata } from "next";
import Link from "@/app/components/Link";
import { notFound } from "next/navigation";
import { collectionAlternates } from "@/lib/intlAlt";
import { getProductsByCategory } from "@/lib/products";
import { CATEGORIES, categoryBySlug } from "@/lib/categories";
import { FR_CATEGORIES, frName } from "@/lib/fr";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const en = FR_CATEGORIES[slug];
  return en ? { title: `${en.name} en gros depuis Istanbul`, description: en.text, alternates: collectionAlternates(slug, "fr") } : {};
}

export default async function FrCollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = categoryBySlug(slug);
  if (!cat) notFound();
  const en = FR_CATEGORIES[slug] ?? { name: "Produits", text: "" };
  const items = getProductsByCategory(cat.name).filter((p) => p.images[0]);

  return (
    <div lang="fr" className="mx-auto max-w-6xl px-6 py-8">
      <nav className="mb-3 text-[13px] text-stone-500"><Link href="/fr" className="hover:text-black">Accueil</Link> › {en.name}</nav>
      <h1 className="text-3xl text-stone-900" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>{en.name}</h1>
      <p className="mt-2 text-[15px] text-stone-600">{en.text} {items.length} produits. <Link href="/fr#catalogue" className="underline">Recevoir le catalogue</Link>.</p>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <Link key={p.slug} href={`/fr/products/${p.slug}`} className="overflow-hidden rounded-xl border border-stone-200 bg-white hover:border-stone-900">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.images[0]} alt={frName(p)} loading="lazy" className="aspect-square w-full object-cover" />
            <div className="p-3">
              <p className="text-[13px] leading-snug text-stone-900">{frName(p)}</p>
              <p className="mt-1 text-[12px] text-stone-500">{p.sku ?? p.id}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
