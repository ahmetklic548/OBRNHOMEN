"use client";

import { useEffect, useState } from "react";
import { doc, getDoc, setDoc, updateDoc, deleteField } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { adminHeaders } from "@/lib/adminClient";
import { useIsAdmin } from "./AdminProductTools";

type Edit = { price?: number; name?: string; inStock?: boolean };
const ref = () => doc(db!, "products", "_site_edits");

/** Admin'e özel: ürün sayfasında fiyat / ad / stok düzenleme. Kayıt Firestore'a yazılır, "Yayınla" siteyi yeniden derler (~2-3 dk). */
export default function AdminEditPanel({ sku, name, price, inStock }: { sku: string; name: string; price: number; inStock: boolean }) {
  const isAdmin = useIsAdmin();
  const [open, setOpen] = useState(false);
  const [p, setP] = useState(String(price));
  const [n, setN] = useState(name);
  const [stock, setStock] = useState(inStock);
  const [pending, setPending] = useState<Edit | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isAdmin || !db) return;
    getDoc(ref()).then((s) => {
      const e = (s.data()?.edits ?? {})[sku] as Edit | undefined;
      setPending(e ?? null);
    }).catch(() => {});
  }, [isAdmin, sku]);

  if (!isAdmin) return null;

  const publish = async () => {
    try {
      const r = await fetch("/api/deploy", { method: "POST", headers: await adminHeaders() });
      const j = await r.json().catch(() => ({}));
      return r.ok ? "Yayın başlatıldı: 2-3 dakika içinde sitede görünür." : `Kaydedildi ama yayın başlatılamadı (${j.error ?? r.status}). Bir sonraki yayında uygulanır.`;
    } catch {
      return "Kaydedildi ama yayın başlatılamadı. Bir sonraki yayında uygulanır.";
    }
  };

  const save = async () => {
    const price2 = Number(String(p).replace(",", "."));
    if (!db) return;
    if (!(price2 > 0)) { setMsg("Geçerli bir fiyat yazın."); return; }
    const e: Edit = {};
    if (price2 !== price) e.price = price2;
    if (n.trim() && n.trim() !== name) e.name = n.trim();
    if (stock !== inStock) e.inStock = stock;
    if (Object.keys(e).length === 0) { setMsg("Değişiklik yok."); return; }
    setBusy(true); setMsg("");
    try {
      await setDoc(ref(), { edits: { [sku]: e }, updatedAt: new Date().toISOString() }, { merge: true });
      setPending(e);
      setMsg(await publish());
    } catch (err) {
      setMsg("Kaydedilemedi: admin hesabıyla giriş yaptığınızdan emin olun. " + (err instanceof Error ? err.message : ""));
    } finally { setBusy(false); }
  };

  const revert = async () => {
    if (!db || !window.confirm("Bu ürünün düzenlemesi geri alınsın mı?")) return;
    setBusy(true); setMsg("");
    try {
      await updateDoc(ref(), { [`edits.${sku}`]: deleteField(), updatedAt: new Date().toISOString() });
      setPending(null);
      setMsg(await publish());
    } catch (err) {
      setMsg("Geri alınamadı. " + (err instanceof Error ? err.message : ""));
    } finally { setBusy(false); }
  };

  return (
    <div className="mx-auto mb-4 max-w-screen-xl px-6">
      <div className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-[14px]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-amber-900">
            <strong>Admin düzenle:</strong> {sku} · şu an sitede {price.toLocaleString("tr-TR")} ₺
            {pending && <span className="ml-2 rounded bg-amber-200 px-2 py-0.5 text-[12px]">Bekleyen: {[pending.price != null && `${pending.price} ₺`, pending.name && "ad", pending.inStock != null && (pending.inStock ? "stokta" : "stok yok")].filter(Boolean).join(", ")}</span>}
          </span>
          <button type="button" onClick={() => setOpen(!open)} className="rounded-md bg-stone-900 px-4 py-2 font-semibold text-white">{open ? "Kapat" : "Fiyat / ad / stok düzenle"}</button>
        </div>
        {open && (
          <div className="mt-3 grid gap-3 md:grid-cols-[140px_1fr_auto_auto]">
            <label className="text-[12px] text-stone-600">Fiyat (₺)
              <input value={p} onChange={(e) => setP(e.target.value)} inputMode="decimal" className="mt-1 w-full rounded border border-stone-300 px-3 py-2 text-[15px]" />
            </label>
            <label className="text-[12px] text-stone-600">Ürün adı
              <input value={n} onChange={(e) => setN(e.target.value)} className="mt-1 w-full rounded border border-stone-300 px-3 py-2 text-[15px]" />
            </label>
            <label className="flex items-end gap-2 pb-2 text-[14px] text-stone-700">
              <input type="checkbox" checked={stock} onChange={(e) => setStock(e.target.checked)} className="h-5 w-5" /> Stokta
            </label>
            <div className="flex items-end gap-2">
              <button type="button" onClick={save} disabled={busy} className="rounded-md bg-emerald-700 px-4 py-2 font-semibold text-white disabled:opacity-60">{busy ? "…" : "Kaydet ve yayınla"}</button>
              {pending && <button type="button" onClick={revert} disabled={busy} className="rounded-md border border-stone-400 px-3 py-2 text-stone-700 disabled:opacity-60">Geri al</button>}
            </div>
          </div>
        )}
        {msg && <p className="mt-2 text-[13px] text-amber-900">{msg}</p>}
        <p className="mt-2 text-[12px] text-amber-800">Fiyat değişikliği müşteri için yayın bittikten sonra geçerli olur (site statik üretilir; ödeme tutarıyla ekrandaki fiyat hep aynı kalır).</p>
      </div>
    </div>
  );
}
