"use client";

import { doc, setDoc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { adminHeaders } from "@/lib/adminClient";

/** Sitede admin düzenlemesi (fiyat/ad/stok): Firestore products/_site_edits → build öncesi data/edits.json (scripts/sync-edits.mjs) */
export type SiteEditPatch = { price?: number; name?: string; inStock?: boolean };

const REF = () => doc(db!, "products", "_site_edits");

/** Yayınlanmayı bekleyen düzenleme sayısını Firestore'dan canlı izler (her düzenlemede `at`, yayında `publishedAt` yazılır). */
export function watchPending(cb: (pending: number, total: number) => void): () => void {
  if (!db) return () => {};
  return onSnapshot(REF(), (snap) => {
    const d = snap.data() as { edits?: Record<string, { at?: number }>; publishedAt?: number } | undefined;
    const edits = d?.edits ?? {};
    const pub = d?.publishedAt ?? 0;
    const all = Object.values(edits);
    cb(all.filter((e) => (e?.at ?? 0) > pub).length, all.length);
  }, () => cb(0, 0));
}

/** Kaydeder (yayınlamaz). Yayın için publishSite() ya da alttaki "Yayınla" şeridi. */
export async function saveSiteEdit(sku: string, patch: SiteEditPatch) {
  if (!db) throw new Error("Firebase yok");
  await setDoc(REF(), { edits: { [sku]: { ...patch, at: Date.now() } }, updatedAt: new Date().toISOString() }, { merge: true });
}

/** Siteyi yeniden derletir (Vercel deploy hook, /api/deploy). Mesaj döner. */
export async function publishSite(): Promise<{ ok: boolean; msg: string }> {
  try {
    const startedAt = Date.now();
    const r = await fetch("/api/deploy", { method: "POST", headers: await adminHeaders() });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { if (db) await setDoc(REF(), { publishedAt: startedAt }, { merge: true }).catch(() => {}); return { ok: true, msg: "Yayın başlatıldı: 2-3 dakika içinde sitede görünür." }; }
    return { ok: false, msg: `Yayın başlatılamadı (${j.error ?? r.status}).` };
  } catch {
    return { ok: false, msg: "Yayın başlatılamadı." };
  }
}
