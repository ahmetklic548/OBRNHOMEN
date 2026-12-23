"use client";
import { useState } from "react";
import Image from "next/image";
import { useCart } from "./CartContext";
import { FREE_SHIPPING_OVER, unitPriceFor } from "@/lib/pricing";

export interface BirlikteItem {
  slug: string;
  name: string;
  /** Site birim fiyatı (salePrice) */
  price: number;
  image: string;
  code?: string;
  variant?: string;
  packQty?: number;
}

const tl = (n: number) => n.toLocaleString("tr-TR", { maximumFractionDigits: 0 });

/** "Birlikte al": bu ürünle sık birlikte alınan tamamlayıcı ürünler, tek tıkla sepete. Ek indirim iddiası yok. */
export default function BirlikteAl({ items }: { items: BirlikteItem[] }) {
  const cart = useCart();
  const [off, setOff] = useState<Set<string>>(new Set());
  const [done, setDone] = useState(false);
  const chosen = items.filter((i) => !off.has(i.slug));
  const total = Math.round(chosen.reduce((s, i) => s + unitPriceFor(i.price, 1, i.slug), 0));
  const toggle = (slug: string) => {
    const n = new Set(off);
    if (n.has(slug)) n.delete(slug); else n.add(slug);
    setOff(n);
  };
  const addAll = () => {
    for (const i of chosen) cart.add({ slug: i.slug, name: i.name, price: i.price, image: i.image, code: i.code, variant: i.variant, packQty: i.packQty }, 1);
    setDone(true);
    setTimeout(() => setDone(false), 3500);
  };
  return (
    <section aria-label="Birlikte alınanlar" className="border-t px-6 py-12" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <div className="mx-auto max-w-screen-xl">
        <p className="mb-6 text-[11px] font-medium uppercase tracking-[0.4em]" style={{ color: "#86868B" }}>Birlikte alınanlar</p>
        <div className="grid gap-4 md:grid-cols-[1fr_280px]">
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {items.map((i, n) => {
              const on = !off.has(i.slug);
              return (
                <li key={i.slug}>
                  <label className="block cursor-pointer">
                    <div className="relative mb-2 aspect-square overflow-hidden rounded-xl bg-[#f5f5f7]" style={{ opacity: on ? 1 : 0.45 }}>
                      {i.image && <Image src={i.image} alt={i.name} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover" />}
                      <input type="checkbox" checked={on} onChange={() => toggle(i.slug)} aria-label={`${i.name} seç`} className="absolute left-2 top-2 h-5 w-5" />
                    </div>
                    <p className="line-clamp-2 text-xs font-medium text-stone-800">{n === 0 ? "Bu ürün: " : ""}{i.name}</p>
                    <p className="mt-1 text-xs text-stone-600">{tl(i.price)} ₺</p>
                  </label>
                </li>
              );
            })}
          </ul>
          <div className="flex flex-col justify-center rounded-xl border border-stone-200 bg-[#fafaf8] p-4">
            <p className="text-[13px] text-stone-600">{chosen.length} ürün · tek siparişte, tek kargo</p>
            <p className="mt-1 text-2xl font-semibold text-stone-900">{tl(total)} ₺</p>
            <p className="mt-1 text-[12px] text-stone-500">
              {total >= FREE_SHIPPING_OVER ? "Kargo bedava" : `${tl(FREE_SHIPPING_OVER - total)} ₺ daha eklerseniz kargo bedava`}
            </p>
            <button
              type="button"
              onClick={addAll}
              disabled={chosen.length === 0}
              className="mt-3 rounded-md py-3 text-[14px] font-semibold text-white disabled:opacity-40"
              style={{ background: done ? "#1f9d55" : "#1a1208" }}
            >
              {done ? "✓ Sepete eklendi" : "Seçilenleri sepete ekle"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
