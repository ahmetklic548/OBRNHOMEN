"use client";

import { useState } from "react";
import Link from "@/app/components/Link";
import Image from "next/image";
import type { Product } from "@/lib/products";
import { salePrice } from "@/lib/pricing";
import { useCart, cartMeta } from "@/app/components/CartContext";
import { trackAddToCart } from "@/lib/analytics";
import AdminProductTools, { useIsAdmin } from "@/app/components/AdminProductTools";
import { saveSiteEdit } from "@/lib/siteEdits";

export function formatTL(n: number) {
  return n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₺";
}

/** Ürün kartı — net fiyat (indirim rozeti yok), büyük ve açık "Sepete Ekle" düğmesi */
export default function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const price = salePrice(product.price);
  const isAdmin = useIsAdmin();
  const [editing, setEditing] = useState(false);
  const [val, setVal] = useState("");
  const [pendingPrice, setPendingPrice] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const savePrice = async () => {
    const v = Number(val.replace(",", "."));
    if (!product.sku || !(v > 0)) { setErr("Geçerli fiyat"); return; }
    try {
      await saveSiteEdit(product.sku, { price: v });
      setPendingPrice(v); setEditing(false); setErr("");
    } catch { setErr("Kaydedilemedi"); }
  };

  const quickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    add({ slug: product.slug, name: product.name, price, image: product.images[0] ?? "", ...cartMeta(product) });
    trackAddToCart({ slug: product.slug, name: product.name, price, category: product.category });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="group relative flex h-full flex-col">
      <AdminProductTools slug={product.slug} name={product.name} compact />
      <Link href={`/products/${product.slug}`} className="mb-3 block">
        <div className="relative aspect-square overflow-hidden rounded-md bg-[#efece6]">
          {product.images[0] && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              priority={priority}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            />
          )}
          {!product.inStock && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/70">
              <span className="text-sm text-stone-600">Tükendi</span>
            </div>
          )}
        </div>

        <h3 className="mt-3 line-clamp-2 text-[14px] font-normal leading-snug text-stone-900" style={{ fontFamily: "inherit" }}>
          {product.name}
        </h3>
        {product.rating && (
          <p className="mt-1 text-[12px] text-stone-500">
            <span className="text-[#c9a84c]">★</span> {product.rating.toLocaleString("tr-TR")} ({product.reviewCount})
          </p>
        )}
        {product.variantCount && <p className="mt-1 text-[12px] text-[#9a7a2c]">{product.variantCount} renk / model</p>}
        <p className="mt-1.5 flex items-center gap-2 text-[17px] font-semibold text-stone-900">
          <span>{formatTL(pendingPrice ?? price)}</span>
          {pendingPrice != null && <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-medium text-amber-800">yayın bekliyor</span>}
          {isAdmin && product.sku && (
            <button
              type="button"
              title="Fiyatı hızlı düzenle (admin)"
              aria-label="Fiyatı hızlı düzenle"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setVal(String(pendingPrice ?? price)); setEditing(true); }}
              className="rounded border border-stone-300 px-1.5 py-0.5 text-[12px] font-normal text-stone-600 hover:bg-stone-100"
            >✎</button>
          )}
        </p>
        {price >= 2000 && <p className="mt-0.5 text-[12px] font-medium text-emerald-700">Kargo bedava</p>}
        {product.sku && <p className="mt-0.5 text-[11px] text-stone-400">Kod: {product.sku}</p>}
      </Link>

      {isAdmin && editing && (
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 p-2">
          <input
            autoFocus
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") savePrice(); if (e.key === "Escape") setEditing(false); }}
            inputMode="decimal"
            aria-label="Yeni fiyat"
            className="w-full min-w-0 rounded border border-stone-300 px-2 py-1 text-[14px]"
          />
          <button type="button" onClick={savePrice} className="rounded bg-emerald-700 px-2.5 py-1 text-[13px] font-semibold text-white">Kaydet</button>
          <button type="button" onClick={() => { setEditing(false); setErr(""); }} className="px-1.5 text-[13px] text-stone-600">✕</button>
        </div>
      )}
      {err && <p className="mt-1 text-[12px] text-red-700">{err}</p>}

      {product.inStock && (
        <button
          onClick={quickAdd}
          aria-label={`${product.name} sepete ekle`}
          className="mt-auto w-full rounded-md border py-2.5 text-[13px] font-medium transition-colors"
          style={added
            ? { background: "#f0fdf4", borderColor: "#16a34a", color: "#16a34a" }
            : { background: "#0a0a0a", borderColor: "#0a0a0a", color: "#fff" }}
        >
          {added ? "✓ Sepete eklendi" : "Sepete Ekle"}
        </button>
      )}
    </div>
  );
}
