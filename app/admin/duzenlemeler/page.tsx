"use client";

import { useCallback, useEffect, useState } from "react";
import { doc, getDoc, updateDoc, deleteField } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { adminHeaders } from "@/lib/adminClient";

type Edit = { price?: number; name?: string; inStock?: boolean };

export default function AdminDuzenlemeler() {
  const [edits, setEdits] = useState<Record<string, Edit>>({});
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    if (!db) return;
    const s = await getDoc(doc(db, "products", "_site_edits"));
    setEdits((s.data()?.edits ?? {}) as Record<string, Edit>);
  }, []);
  useEffect(() => { load(); }, [load]);

  const publish = async () => {
    setBusy(true);
    try {
      const r = await fetch("/api/deploy", { method: "POST", headers: await adminHeaders() });
      const j = await r.json().catch(() => ({}));
      setMsg(r.ok ? "Yayın başlatıldı: 2-3 dakika içinde sitede görünür." : `Yayın başlatılamadı (${j.error ?? r.status}).`);
    } finally { setBusy(false); }
  };
  const revert = async (sku: string) => {
    if (!db || !window.confirm(`${sku} düzenlemesi geri alınsın mı?`)) return;
    await updateDoc(doc(db, "products", "_site_edits"), { [`edits.${sku}`]: deleteField() });
    await load();
    setMsg("Geri alındı. Sitede görünmesi için 'Şimdi yayınla'ya basın.");
  };

  const rows = Object.entries(edits);
  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <h1 className="mb-2 text-xl font-semibold" style={{ color: "#1D1D1F" }}>Ürün düzenlemeleri</h1>
      <p className="mb-6 text-sm text-stone-500">Ürün sayfasındaki sarı &ldquo;Admin düzenle&rdquo; kutusundan yaptığınız fiyat, ad ve stok değişiklikleri. Yayınlanınca sitede görünür.</p>
      <button type="button" onClick={publish} disabled={busy} className="mb-6 rounded-md bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60">Şimdi yayınla</button>
      {msg && <p className="mb-4 text-sm text-stone-700">{msg}</p>}
      {rows.length === 0 ? <p className="text-sm text-stone-500">Bekleyen düzenleme yok.</p> : (
        <table className="w-full text-left text-sm">
          <thead><tr className="border-b text-stone-500"><th className="py-2">Ürün kodu</th><th>Fiyat</th><th>Ad</th><th>Stok</th><th /></tr></thead>
          <tbody>
            {rows.map(([sku, e]) => (
              <tr key={sku} className="border-b">
                <td className="py-2 font-medium">{sku}</td>
                <td>{e.price != null ? `${e.price} ₺` : "-"}</td>
                <td className="max-w-xs truncate">{e.name ?? "-"}</td>
                <td>{e.inStock == null ? "-" : e.inStock ? "Var" : "Yok"}</td>
                <td className="text-right"><button type="button" onClick={() => revert(sku)} className="text-red-700 underline">Geri al</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
