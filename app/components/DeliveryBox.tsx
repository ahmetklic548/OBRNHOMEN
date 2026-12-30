"use client";

import { useEffect, useState } from "react";
import { DELIVERY, isHoliday, isShipDay } from "@/lib/delivery";

/** n'inci kargo günü; arada tatil atlandıysa tatil=true */
function addShipDays(from: Date, days: number) {
  const d = new Date(from);
  let tatil = false;
  for (let left = days; left > 0; ) {
    d.setDate(d.getDate() + 1);
    if (isShipDay(d)) left--;
    else if (isHoliday(d)) tatil = true;
  }
  return { d, tatil };
}

const fmt = (d: Date) => d.toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" });

/** Ürün sayfası teslim kutusu — sitede yazan sürelerle aynı: 1–2 günde kargoda, çoğu sipariş 2–3 günde ulaşır */
export default function DeliveryBox() {
  const [range, setRange] = useState<{ from: string; to: string; tatil: boolean } | null>(null);

  useEffect(() => {
    const now = new Date();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- tarih yalnızca istemcide doğru
    const ilk = addShipDays(now, 2), son = addShipDays(now, 3);
    setRange({ from: fmt(ilk.d), to: fmt(son.d), tatil: son.tatil });
  }, []);

  return (
    <div className="rounded-lg border border-stone-200 px-4 py-3 text-[14px] leading-relaxed text-stone-700">
      <p>
        🚚 <strong className="font-semibold text-emerald-700">{DELIVERY.prepMin}–{DELIVERY.prepMax} iş günü</strong> içinde kargoda
      </p>
      {range && (
        <p>
          📦 Tahmini teslimat: <strong className="font-semibold text-stone-900">{range.from} – {range.to}</strong>
        </p>
      )}
      {range?.tatil && <p className="text-[13px] text-amber-800">Araya resmi tatil girdiği için teslimat uzuyor.</p>}
    </div>
  );
}
