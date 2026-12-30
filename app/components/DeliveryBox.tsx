"use client";

import { useEffect, useState } from "react";
import { DELIVERY } from "@/lib/delivery";

/** Pazar ve sabit resmi tatillerde kargo yok (ay-gün). Dini bayramlar hesaba katılmaz. */
const TATIL = new Set(["1-1", "4-23", "5-1", "5-19", "7-15", "8-30", "10-29"]);

function addShipDays(from: Date, days: number) {
  const d = new Date(from);
  for (let left = days; left > 0; ) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && !TATIL.has(`${d.getMonth() + 1}-${d.getDate()}`)) left--;
  }
  return d;
}

const fmt = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" });

/** Ürün sayfası teslim kutusu — sitede yazan sürelerle aynı: 1–2 günde kargoda, çoğu sipariş 2–3 günde ulaşır */
export default function DeliveryBox() {
  const [range, setRange] = useState<[string, string] | null>(null);

  useEffect(() => {
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- tarih yalnızca istemcide doğru
    setRange([fmt(addShipDays(now, 2)), fmt(addShipDays(now, 3))]);
  }, []);

  return (
    <div className="rounded-lg border border-stone-200 px-4 py-3 text-[14px] leading-relaxed text-stone-700">
      <p>
        🚚 <strong className="font-semibold text-emerald-700">{DELIVERY.prepMin}–{DELIVERY.prepMax} iş günü</strong> içinde kargoda
      </p>
      {range && (
        <p>
          📦 Tahmini teslimat: <strong className="font-semibold text-stone-900">{range[0]} – {range[1]}</strong>
        </p>
      )}
    </div>
  );
}
