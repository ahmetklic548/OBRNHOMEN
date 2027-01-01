"use client";

import { useEffect, useState } from "react";
import { Great_Vibes } from "next/font/google";

const yazi = Great_Vibes({ weight: "400", subsets: ["latin", "latin-ext"], preload: false });

/** Yazılan isim ödeme sayfasındaki isim alanına buradan taşınır */
export const ISIM_ANAHTARI = "obrnhomen-isim";

/** İsme özel üründe ismin altın yaldız nakışla nasıl görüneceğine dair temsili önizleme */
export default function IsimOnizleme() {
  const [isim, setIsim] = useState("");

  useEffect(() => {
    try { setIsim(localStorage.getItem(ISIM_ANAHTARI) ?? ""); } catch {}
  }, []);

  const yaz = (v: string) => {
    setIsim(v);
    try { localStorage.setItem(ISIM_ANAHTARI, v); } catch {}
  };

  return (
    <div className="rounded-lg border border-stone-200 bg-[#f6f4ef] p-4">
      <label htmlFor="isim-onizleme" className="mb-2 block text-[15px] font-medium text-stone-800">
        ✎ Bu ürün isme özel. İsmi yazın, nasıl duracağını görün
      </label>
      <input
        id="isim-onizleme"
        value={isim}
        maxLength={30}
        onChange={(e) => yaz(e.target.value)}
        placeholder="Örn: Ayşe & Mehmet"
        className="w-full rounded-md border border-stone-300 bg-white px-3 py-2.5 text-[16px] focus:border-black focus:outline-none"
      />
      <div
        className="mt-3 flex min-h-[110px] items-center justify-center overflow-hidden rounded-md px-3 py-5"
        style={{ background: "radial-gradient(circle at 50% 40%, #1f5a44, #0f3326)" }}
        aria-live="polite"
      >
        <span
          className={`${yazi.className} break-words text-center leading-tight`}
          style={{
            fontSize: isim.length > 18 ? "30px" : "40px",
            background: "linear-gradient(180deg, #f7e7b0, #c9a84c 55%, #f1d98a)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            padding: "0 6px",
          }}
        >
          {isim.trim() || "Ayşe & Mehmet"}
        </span>
      </div>
      <p className="mt-2 text-[13px] text-stone-500">
        Temsili önizlemedir; renk ve yazı tipi üründe farklı olabilir. İsmi ödeme adımında kontrol edersiniz.
      </p>
    </div>
  );
}
