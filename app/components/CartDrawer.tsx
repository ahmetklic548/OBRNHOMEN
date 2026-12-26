"use client";
import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

import { useRouter } from "next/navigation";
import Link from "@/app/components/Link";
import { useCart } from "./CartContext";
import { useWholesaleList } from "./WholesaleListContext";
import Image from "next/image";
import { unitPriceFor, tierPct, nextTier, orderTotals, QUOTE_FROM_QTY, FREE_SHIPPING_OVER } from "@/lib/pricing";
import { isPack, unitWord } from "@/lib/pack";
import DeliveryCheck, { TrustBlock } from "./DeliveryCheck";
import SepetOneri from "./SepetOneri";

const noopSubscribe = () => () => {};

const springConfig = { type: "spring", stiffness: 320, damping: 32, mass: 0.8 } as const;

export default function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, setQty, remove, clear, total, count } = useCart();
  const router = useRouter();
  const isClient = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const tl = (n: number) => n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  // Toptan fiyat talebi sepetten değil /toptan sayfasından (min. tutarlı) yapılır
  const bigOrder = count >= QUOTE_FROM_QTY;
  // Kargo sepette de görünsün; kupon ödeme sayfasında uygulanır
  const { shipping, grandTotal } = orderTotals(total, 0);
  // Paketli ilanlarda (10'lu…) toplam ürün adedi = paket × paketteki adet
  const units = items.reduce((s, i) => s + i.qty * (i.packQty ?? 1), 0);
  const wholesale = useWholesaleList();

  const moveToWholesale = () => {
    for (const i of items) {
      wholesale.add({ slug: i.slug, name: i.name, price: i.price, image: i.image, code: i.code, variant: i.variant, packQty: i.packQty }, i.qty);
    }
    clear();
    onClose();
    router.push("/toptan");
  };

  // Sepet açıkken indirim penceresi üstüne çıkmasın (NewsletterPopup bakar)
  useEffect(() => {
    if (!open) return;
    document.body.dataset.sepetAcik = "1";
    return () => { delete document.body.dataset.sepetAcik; };
  }, [open]);

  // Header sticky/z-index'li bir katman; çekmece onun içinde kalırsa sohbet ve
  // yukarı-çık butonları üstüne biniyor — bu yüzden body'ye portal ile çiziliyor.
  if (!isClient) return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-[79]"
            style={{ background: "rgba(0,0,0,0.4)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            className="fixed top-0 right-0 h-full w-full max-w-sm z-[80] flex flex-col"
            style={{ background: "#fff" }}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={springConfig}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b" style={{ borderColor: "#efefef" }}>
              <div>
                <p className="text-[12px] tracking-[0.04em] uppercase mb-0.5" style={{ color: "#999" }}>Sepet</p>
                <p className="text-sm" style={{ color: "#0a0a0a" }}>{items.length} çeşit · {units} adet ürün</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center transition-opacity hover:opacity-50"
                aria-label="Kapat"
                style={{ color: "#999" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto">
            {/* Toptan alıcıları ayrı akışa yönlendir */}
            <Link
              href="/toptan"
              onClick={onClose}
              className="block px-6 py-2.5 text-[13px] leading-snug hover:underline"
              style={{ background: "#fffbf0", color: "#5c4710" }}
            >
              <strong>Kafile, mevlüt, dernek veya mağaza için mi?</strong> Toptan Sipariş sayfasından özel fiyat alın →
            </Link>

            {/* Items */}
            <div className="px-6 py-4 space-y-5">
              {items.length === 0 ? (
                <div className="text-center py-16 flex flex-col items-center gap-4">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#e5e5e5" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
                  </svg>
                  <div>
                    <p className="text-xs tracking-widest uppercase text-stone-400 mb-1">Sepetiniz boş</p>
                    <p className="text-[13px] text-stone-300">Koleksiyonumuza göz atın</p>
                  </div>
                  <Link
                    href="/koleksiyon"
                    onClick={onClose}
                    className="mt-2 px-6 py-2.5 text-[13px] tracking-[0.04em] uppercase transition-opacity hover:opacity-75"
                    style={{ background: "#0a0a0a", color: "#ffffff" }}
                  >
                    Koleksiyonu Gör
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.slug} className="flex gap-4">
                    <div className="relative w-16 h-16 flex-shrink-0 bg-stone-100 overflow-hidden">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-stone-300 text-xl">◻</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-stone-700 leading-snug line-clamp-2 mb-1">{item.name}</p>
                      {(item.variant || item.code) && (
                        <p className="text-[13px] text-stone-400 mb-1">
                          {[item.variant, item.code && `Kod: ${item.code}`].filter(Boolean).join(" · ")}
                        </p>
                      )}
                      <p className="text-xs text-stone-400 mb-2">
                        {tl(unitPriceFor(item.price, item.qty, item.slug))} ₺ / {unitWord(item.packQty)} · <span className="text-stone-700">{tl(unitPriceFor(item.price, item.qty, item.slug) * item.qty)} ₺</span>
                        {tierPct(item.qty, item.slug) > 0 && (
                          <span className="ml-1.5 px-1.5 py-0.5 text-[12px] font-medium" style={{ background: "#fffbf0", color: "#9a7a2c" }}>
                            Toptan -%{tierPct(item.qty, item.slug)}
                          </span>
                        )}
                      </p>
                      <div className="flex items-center border w-fit" style={{ borderColor: "#e5e5e5" }}>
                        <button onClick={() => setQty(item.slug, item.qty - 1)} className="w-7 h-7 text-stone-500 hover:text-black" aria-label="Azalt">−</button>
                        <input
                          type="number"
                          min={1}
                          value={item.qty}
                          onChange={(e) => setQty(item.slug, Number(e.target.value))}
                          className="w-12 h-7 text-center text-xs outline-none border-x"
                          style={{ borderColor: "#e5e5e5" }}
                          aria-label="Adet"
                        />
                        <button onClick={() => setQty(item.slug, item.qty + 1)} className="w-7 h-7 text-stone-500 hover:text-black" aria-label="Artır">+</button>
                      </div>
                      {isPack(item.packQty) && (
                        <p className="text-[13px] mt-1 text-stone-600">
                          {item.qty} paket = <strong>{item.qty * item.packQty!} adet</strong> ({item.packQty}&apos;lu)
                        </p>
                      )}
                      {nextTier(item.qty) && (
                        <p className="text-[13px] mt-1.5" style={{ color: "#9a7a2c" }}>
                          {nextTier(item.qty)!.min - item.qty} {unitWord(item.packQty)} daha ekle → toptan %{nextTier(item.qty)!.pct}
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => remove(item.slug)}
                      className="text-stone-300 hover:text-red-400 transition-colors text-sm flex-shrink-0 mt-1"
                      aria-label="Kaldır"
                    >
                      ✕
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="px-6 pb-4 border-t pt-4" style={{ borderColor: "#efefef" }}>
                {bigOrder && (
                  <div className="text-[13px] leading-snug mb-4 px-3 py-2.5" style={{ background: "#fffbf0", color: "#7a5f1a" }}>
                    Büyük bir sipariş gibi görünüyor — toptan alıcıysanız daha iyi fiyat verebiliriz.
                    <button
                      type="button"
                      onClick={moveToWholesale}
                      className="mt-2 block w-full py-2 text-[13px] uppercase tracking-[0.15em] text-white"
                      style={{ background: "#1a1208" }}
                    >
                      Sepeti Toptan Listeme Taşı
                    </button>
                  </div>
                )}
                {shipping > 0 && <SepetOneri />}
                <div className="mb-4"><DeliveryCheck compact /></div>
                <div className="mb-4"><TrustBlock /></div>

                <button
                  onClick={clear}
                  className="block w-full text-center text-[12px] tracking-widest uppercase transition-opacity hover:opacity-50 py-1"
                  style={{ color: "#bbb" }}
                >
                  Sepeti Temizle
                </button>
              </div>
            )}
            </div>

            {/* Footer: her zaman görünür, kısa tutulur */}
            {items.length > 0 && (
              <div className="px-6 py-4 border-t" style={{ borderColor: "#efefef" }}>
                <div className="flex justify-between text-[13px] mb-1 text-stone-500">
                  <span>Kargo</span>
                  <span>{shipping === 0 ? "Bedava" : `${tl(shipping)} ₺`}</span>
                </div>
                {shipping > 0 && (
                  <div className="mb-2">
                    <p className="text-[13px] mb-1" style={{ color: "#9a7a2c" }}>
                      {tl(FREE_SHIPPING_OVER - total)} ₺ daha ekleyin, kargo bedava
                    </p>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-100">
                      <div className="h-full" style={{ width: `${Math.min(100, (total / FREE_SHIPPING_OVER) * 100)}%`, background: "#c9a84c" }} />
                    </div>
                  </div>
                )}
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[12px] tracking-[0.04em] uppercase" style={{ color: "#999" }}>Toplam</span>
                  <span
                    style={{
                      fontSize: "1.4rem",
                      fontWeight: 400,
                      fontFamily: "var(--font-playfair, 'Playfair Display'), Georgia, serif",
                      color: "#0a0a0a",
                    }}
                  >
                    {tl(grandTotal)} ₺
                  </span>
                </div>
                <button
                  onClick={() => { onClose(); router.push("/checkout"); }}
                  className="block w-full py-4 text-[13px] tracking-[0.04em] uppercase text-center transition-opacity hover:opacity-75"
                  style={{ background: "#0a0a0a", color: "#ffffff" }}
                >
                  Siparişi Tamamla →
                </button>
                <p className="mt-2 text-center text-[13px] text-stone-500">
                  Bir sonraki adımda adres ve kart bilgilerinizi gireceksiniz.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
