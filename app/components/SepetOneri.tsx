"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useCart, type CartItem } from "./CartContext";

type Oneri = Omit<CartItem, "qty">;

const tl = (n: number) => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** Bedava kargo sınırının altındaki sepete küçük ekleme önerileri */
export default function SepetOneri() {
  const { items, add } = useCart();
  const [list, setList] = useState<Oneri[]>([]);

  useEffect(() => {
    let alive = true;
    fetch("/api/sepet-oneri")
      .then((r) => (r.ok ? r.json() : []))
      .then((d: Oneri[]) => { if (alive) setList(d); })
      .catch(() => {});
    return () => { alive = false; };
  }, []);

  const inCart = new Set(items.map((i) => i.slug));
  const show = list.filter((p) => !inCart.has(p.slug)).slice(0, 3);
  if (show.length === 0) return null;

  return (
    <div className="mb-4">
      <p className="mb-2 text-[12px] uppercase tracking-[0.04em] text-stone-500">Yanına ekleyin</p>
      <ul className="space-y-2">
        {show.map((p) => (
          <li key={p.slug} className="flex items-center gap-3">
            <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden bg-stone-100">
              {p.image && <Image src={p.image} alt={p.name} fill sizes="48px" className="object-cover" />}
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-1 text-xs text-stone-700">{p.name}</p>
              <p className="text-xs text-stone-500">{tl(p.price)} ₺{p.packQty ? ` · ${p.packQty}\'lu paket` : ""}</p>
            </div>
            <button type="button" onClick={() => add(p, 1)} className="flex-shrink-0 border border-stone-300 px-3 py-1.5 text-[13px] hover:border-black">
              Ekle
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
