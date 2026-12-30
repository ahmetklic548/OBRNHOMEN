"use client";

import { useState } from "react";
import Image from "next/image";

/** Ürün sayfası galerisi: büyük fotoğraf, oklar ve altında küçük resimler */
export default function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  const n = images.length;

  if (n === 0) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-[#F5F5F7] text-sm text-stone-500">
        Görsel yok
      </div>
    );
  }

  const go = (d: number) => setI((v) => (v + d + n) % n);
  const arrow = "absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl text-stone-800 shadow";

  return (
    <div className="mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#F5F5F7]">
        <Image
          key={images[i]}
          src={images[i]}
          alt={`${name} — görsel ${i + 1}`}
          fill
          priority={i === 0}
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 560px"
        />
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} className={`${arrow} left-3`} aria-label="Önceki fotoğraf">‹</button>
            <button type="button" onClick={() => go(1)} className={`${arrow} right-3`} aria-label="Sonraki fotoğraf">›</button>
          </>
        )}
      </div>
      {n > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((src, k) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Fotoğraf ${k + 1}`}
              aria-current={k === i}
              className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 ${k === i ? "border-[#9a7a2c]" : "border-transparent"}`}
            >
              <Image src={src} alt="" fill sizes="64px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
