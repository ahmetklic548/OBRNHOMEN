"use client";

import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { adminHeaders } from "@/lib/adminClient";

/** Sitede admin düzenlemesi (fiyat/ad/stok): Firestore products/_site_edits → build öncesi data/edits.json (scripts/sync-edits.mjs) */
export type SiteEditPatch = { price?: number; name?: string; inStock?: boolean };

const DIRTY_KEY = "obr-edit-dirty";
const EVT = "obr-edit-dirty-change";

export function getDirtyCount(): number {
  try { return Number(localStorage.getItem(DIRTY_KEY) || 0) || 0; } catch { return 0; }
}
function setDirty(n: number) {
  try { localStorage.setItem(DIRTY_KEY, String(n)); } catch {}
  window.dispatchEvent(new Event(EVT));
}
export function onDirtyChange(cb: () => void) {
  window.addEventListener(EVT, cb);
  return () => window.removeEventListener(EVT, cb);
}

/** Kaydeder (yayınlamaz). Yayın için publishSite() ya da alttaki "Yayınla" şeridi. */
export async function saveSiteEdit(sku: string, patch: SiteEditPatch) {
  if (!db) throw new Error("Firebase yok");
  await setDoc(doc(db, "products", "_site_edits"), { edits: { [sku]: patch }, updatedAt: new Date().toISOString() }, { merge: true });
  setDirty(getDirtyCount() + 1);
}

/** Siteyi yeniden derletir (Vercel deploy hook, /api/deploy). Mesaj döner. */
export async function publishSite(): Promise<{ ok: boolean; msg: string }> {
  try {
    const r = await fetch("/api/deploy", { method: "POST", headers: await adminHeaders() });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { setDirty(0); return { ok: true, msg: "Yayın başlatıldı: 2-3 dakika içinde sitede görünür." }; }
    return { ok: false, msg: `Yayın başlatılamadı (${j.error ?? r.status}).` };
  } catch {
    return { ok: false, msg: "Yayın başlatılamadı." };
  }
}
