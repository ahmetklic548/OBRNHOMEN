"use client";

import { useEffect, useMemo, useState } from "react";
import { useWishlist } from "./WishlistContext";
import type { Product } from "@/lib/products";
import { salePrice } from "@/lib/pricing";
import { prepare, searchProducts, LIST_FILTER_EVENT, type ListFilter } from "@/lib/search";
import ProductCard from "./store/ProductCard";
import { useHiddenSlugs } from "@/lib/hidden";

type Sort = "onerilen" | "fiyat-artan" | "fiyat-azalan";
/** "Tümü" görünümünde her kategoriden gösterilecek ürün sayısı */
const PREVIEW = 8;

/** Dağınık renk yazımlarını (KAHVERENGİ, "Bordo - 12 adet", "Saks Mavi") ana renge toplar */
const RENKLER: [string, string, RegExp][] = [
  ["Beyaz", "#ffffff", /beyaz/], ["Krem & Bej", "#e8dcc0", /krem|bej|vizon/], ["Siyah", "#111111", /siyah/],
  ["Gri", "#9ca3af", /gri|füme|gümüş/], ["Yeşil", "#2f855a", /yeşil|haki/], ["Mavi", "#2b6cb0", /mavi|lacivert/],
  ["Pembe", "#f4a7b9", /pembe|pudra|foşya/], ["Mor", "#7c3aed", /mor|eflatun|mürdüm/], ["Kırmızı & Bordo", "#9b1c31", /kırmızı|bordo/],
  ["Kahverengi", "#7b4a2b", /kahve/], ["Altın", "#c9a84c", /altın|gold/],
  ["Karışık renk", "conic-gradient(red, orange, yellow, green, blue, purple, red)", /karışık|karma|çok renkli/],
];
const renkleri = (p: Product) => {
  const c = (p.color ?? "").toLocaleLowerCase("tr-TR");
  return c ? RENKLER.filter(([, , re]) => re.test(c)).map(([ad]) => ad) : [];
};
const FIYATLAR: [string, number, number][] = [
  ["250 ₺ altı", 0, 250], ["250 – 500 ₺", 250, 500], ["500 – 1.000 ₺", 500, 1000],
  ["1.000 – 2.000 ₺", 1000, 2000], ["2.000 ₺ ve üzeri", 2000, Infinity],
];
const isimliMi = (p: Product) => /isme özel|isimli/.test(p.name.toLocaleLowerCase("tr-TR").replace(/ısim/g, "isim"));

/**
 * Koleksiyon ve kategori sayfası ürün listesi.
 * products.json kategori → alt grup → benzer ad sırasıyla dizili (scripts/subcategories.mjs);
 * liste bu sırayı korur ve başlıklarla gruplar, böylece benzer ürünler yan yana durur.
 * URL: ?q=arama (üst arama çubuğundan), ?alt=alt grup (arama önerilerinden)
 */
export default function ProductGrid({
  products: allProducts,
  categories,
}: {
  products: Product[];
  /** Boşsa tek kategori sayfasıdır: kategori sekmeleri gizlenir, alt gruplar gösterilir */
  categories: string[];
}) {
  const hidden = useHiddenSlugs();
  const products = useMemo(() => allProducts.filter((p) => !hidden.has(p.slug)), [allProducts, hidden]);
  const singleCategory = categories.length === 0;
  const [active, setActive] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<Sort>("onerilen");
  const { toggle, has } = useWishlist();
  const [colors, setColors] = useState<string[]>([]);
  const [fiyat, setFiyat] = useState<number | null>(null);
  const [isimli, setIsimli] = useState(false);
  const [panel, setPanel] = useState(false);
  const filtering = colors.length > 0 || fiyat !== null || isimli;
  const clearFilters = () => { setColors([]); setFiyat(null); setIsimli(false); };

  // Üst arama çubuğu /koleksiyon?q=… ile, arama önerileri ?alt=… ile gelir
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const alt = params.get("alt");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- URL yalnızca istemcide okunabilir
    if (q) setSearch(q);
    if (alt) setSub(alt);

    const onFilter = (e: Event) => {
      const { q, alt } = (e as CustomEvent<ListFilter>).detail;
      setActive(null);
      setSub(alt || null);
      setSearch(q ?? "");
      window.scrollTo({ top: 0 });
    };
    window.addEventListener(LIST_FILTER_EVENT, onFilter);
    return () => window.removeEventListener(LIST_FILTER_EVENT, onFilter);
  }, []);

  const prepared = useMemo(() => prepare(products), [products]);
  const category = singleCategory ? products[0]?.category ?? null : active;

  const inCategory = useMemo(
    () => (category ? products.filter((p) => p.category === category) : products),
    [products, category]
  );

  const subgroups = useMemo(() => {
    if (!category) return [];
    const counts = new Map<string, number>();
    for (const p of inCategory) counts.set(p.subcategory ?? "Diğer", (counts.get(p.subcategory ?? "Diğer") ?? 0) + 1);
    return [...counts.entries()];
  }, [inCategory, category]);

  const searching = search.trim().length > 0;

  const list = useMemo(() => {
    let base = searching ? searchProducts(prepared, search) : products;
    if (category) base = base.filter((p) => p.category === category);
    if (sub) base = base.filter((p) => (p.subcategory ?? "Diğer") === sub);
    if (colors.length) base = base.filter((p) => renkleri(p).some((r) => colors.includes(r)));
    if (fiyat !== null) {
      const [, min, max] = FIYATLAR[fiyat];
      base = base.filter((p) => salePrice(p.price) >= min && salePrice(p.price) < max);
    }
    if (isimli) base = base.filter(isimliMi);
    if (sort !== "onerilen") {
      base = [...base].sort((a, b) =>
        sort === "fiyat-artan" ? salePrice(a.price) - salePrice(b.price) : salePrice(b.price) - salePrice(a.price)
      );
    }
    return base;
  }, [prepared, products, search, searching, category, sub, sort, colors, fiyat, isimli]);

  // Gruplama: arama/fiyat sıralamasında düz liste; aksi halde başlıklar
  const groups = useMemo(() => {
    if (searching || filtering || sort !== "onerilen") return [{ key: "", title: "", items: list, total: list.length }];
    const by = category ? "subcategory" : "category";
    const map = new Map<string, Product[]>();
    for (const p of list) {
      const k = (by === "category" ? p.category : p.subcategory) ?? "Diğer";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(p);
    }
    return [...map.entries()].map(([k, items]) => ({
      key: k,
      title: k,
      items: by === "category" ? items.slice(0, PREVIEW) : items,
      total: items.length,
    }));
  }, [list, searching, filtering, sort, category]);

  const pickCategory = (cat: string | null) => {
    setActive(cat);
    setSub(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chip = (on: boolean) =>
    `shrink-0 rounded-full border px-3.5 py-1.5 text-[12px] transition-colors ${
      on ? "border-black bg-black text-white" : "border-stone-200 bg-white text-stone-600 hover:border-stone-400"
    }`;

  return (
    <div className="py-4">
      {/* ── Araç çubuğu ── */}
      <div className="sticky top-[44px] z-20 -mx-6 mb-8 border-b bg-white/95 px-6 py-3 backdrop-blur md:top-[108px]" style={{ borderColor: "#efefef" }}>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-0 basis-full md:basis-auto md:flex-1 md:max-w-sm">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx={11} cy={11} r={8} /><path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={category ? `${category} içinde ara…` : "Ürün, renk veya ürün kodu ara…"}
              className="w-full rounded-full border bg-white py-2 pl-9 pr-8 text-[13px] text-stone-800 outline-none focus:border-black"
              style={{ borderColor: "#e0e0e0" }}
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-black" aria-label="Aramayı temizle">×</button>
            )}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-full border bg-white px-3 py-2 text-[12px] text-stone-700 outline-none"
            style={{ borderColor: "#e0e0e0" }}
            aria-label="Sırala"
          >
            <option value="onerilen">Önerilen sıralama</option>
            <option value="fiyat-artan">Fiyat: düşükten yükseğe</option>
            <option value="fiyat-azalan">Fiyat: yüksekten düşüğe</option>
          </select>
          <button type="button" onClick={() => setPanel((v) => !v)} aria-expanded={panel} className={`${chip(filtering)} lg:hidden`}>
            Filtrele
          </button>
          <span className="ml-auto text-[11px] uppercase tracking-widest text-stone-400">{list.length} ürün</span>
        </div>

        {/* Kategori sekmeleri (tüm ürünler sayfası) */}
        {!singleCategory && (
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            <button onClick={() => pickCategory(null)} className={chip(active === null)}>Tümü</button>
            {categories.map((cat) => (
              <button key={cat} onClick={() => pickCategory(cat)} className={chip(active === cat)}>{cat}</button>
            ))}
          </div>
        )}

        {/* Alt gruplar (bir kategori seçiliyken) */}
        {category && subgroups.length > 1 && (
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            <button onClick={() => setSub(null)} className={chip(sub === null)}>Hepsi</button>
            {subgroups.map(([s, n]) => (
              <button key={s} onClick={() => setSub(sub === s ? null : s)} className={chip(sub === s)}>
                {s} <span className="opacity-60">({n})</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lg:grid lg:grid-cols-[210px_1fr] lg:items-start lg:gap-8">
      <aside className={`${panel ? "block" : "hidden"} mb-8 space-y-6 text-[14px] text-stone-700 lg:sticky lg:top-[220px] lg:mb-0 lg:block lg:max-h-[calc(100vh-240px)] lg:overflow-y-auto`}>
        {filtering && <button type="button" onClick={clearFilters} className="text-[13px] underline">Filtreleri temizle</button>}
        <fieldset>
          <legend className="mb-2 font-semibold text-stone-900">Renk</legend>
          {RENKLER.map(([ad, renk]) => (
            <label key={ad} className="flex cursor-pointer items-center gap-2 py-1">
              <input type="checkbox" checked={colors.includes(ad)} onChange={() => setColors((c) => (c.includes(ad) ? c.filter((x) => x !== ad) : [...c, ad]))} />
              <span className="h-4 w-4 rounded-full border border-stone-300" style={{ background: renk }} />
              {ad}
            </label>
          ))}
        </fieldset>
        <fieldset>
          <legend className="mb-2 font-semibold text-stone-900">Fiyat</legend>
          {FIYATLAR.map(([ad], k) => (
            <label key={ad} className="flex cursor-pointer items-center gap-2 py-1">
              <input type="checkbox" checked={fiyat === k} onChange={() => setFiyat(fiyat === k ? null : k)} />
              {ad}
            </label>
          ))}
        </fieldset>
        <label className="flex cursor-pointer items-center gap-2 font-medium">
          <input type="checkbox" checked={isimli} onChange={() => setIsimli(!isimli)} />
          İsme özel ürünler
        </label>
      </aside>
      <div className="min-w-0">
      {searching && (
        <p className="mb-6 text-sm text-stone-600">
          &ldquo;{search}&rdquo; için <strong>{list.length}</strong> sonuç{category ? ` · ${category}` : ""}
        </p>
      )}

      {list.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-sm text-stone-500">Aradığınız kriterlere uygun ürün bulunamadı.</p>
          <button onClick={() => { setSearch(""); setSub(null); clearFilters(); }} className="mt-4 text-xs underline text-stone-600">Filtreleri temizle</button>
        </div>
      ) : (
        <div className="space-y-14">
          {groups.map((g) => (
            <section key={g.key || "all"} aria-label={g.title || undefined}>
              {g.title && (
                <div className="mb-5 flex items-end justify-between gap-4 border-b pb-3" style={{ borderColor: "#efefef" }}>
                  <h2 className="text-xl text-stone-900 md:text-2xl" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
                    {g.title} <span className="text-sm text-stone-400">({g.total})</span>
                  </h2>
                  {!category && g.total > g.items.length && (
                    <button onClick={() => pickCategory(g.key)} className="shrink-0 text-[12px] font-medium text-[#9a7a2c] hover:underline">
                      Tümünü gör ({g.total}) →
                    </button>
                  )}
                </div>
              )}
              <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-4 xl:grid-cols-4">
                {g.items.map((product) => (
                  <div key={product.id} className="group relative">
                    <ProductCard product={product} />
                    <button
                      onClick={() => toggle(product.slug)}
                      className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 transition-opacity md:opacity-0 md:group-hover:opacity-100"
                      aria-label="Favorilere ekle"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill={has(product.slug) ? "#c9a84c" : "none"} stroke={has(product.slug) ? "#c9a84c" : "#0a0a0a"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      </div>
      </div>
    </div>
  );
}
