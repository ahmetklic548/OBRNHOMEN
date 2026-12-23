/**
 * Build öncesi: admin'in sitede yaptığı ürün düzenlemelerini (fiyat, ad, stok) Firestore'dan
 * (products/_site_edits) data/edits.json'a yazar; lib/productCuration.ts SITE_EDITS olarak okur.
 * Ağ hatasında mevcut dosya korunur, build durmaz. (package.json "prebuild")
 * Biçim: { "OBR-SEC-0002": { "price": 367, "name": "...", "inStock": false } }
 */
import fs from "fs";

const OUT = new URL("../data/edits.json", import.meta.url);
const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "obrnhomen-73ed9";
const URL_ = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/products/_site_edits`;

const val = (v) => {
  if (!v) return undefined;
  if ("doubleValue" in v) return Number(v.doubleValue);
  if ("integerValue" in v) return Number(v.integerValue);
  if ("stringValue" in v) return v.stringValue;
  if ("booleanValue" in v) return v.booleanValue;
  return undefined;
};

try {
  const res = await fetch(URL_);
  if (res.status === 404) {
    fs.writeFileSync(OUT, "{}\n");
    console.log("sync-edits: düzenleme yok");
  } else if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  } else {
    const data = await res.json();
    const raw = data.fields?.edits?.mapValue?.fields ?? {};
    const out = {};
    for (const [sku, m] of Object.entries(raw)) {
      const f = m.mapValue?.fields ?? {};
      const e = {};
      const price = val(f.price);
      if (typeof price === "number" && price > 0 && price < 1000000) e.price = price;
      const name = val(f.name);
      if (typeof name === "string" && name.trim()) e.name = name.trim().slice(0, 200);
      const inStock = val(f.inStock);
      if (typeof inStock === "boolean") e.inStock = inStock;
      if (Object.keys(e).length) out[sku] = e;
    }
    fs.writeFileSync(OUT, JSON.stringify(out, null, 2) + "\n");
    console.log(`sync-edits: ${Object.keys(out).length} ürün düzenlemesi`);
  }
} catch (e) {
  if (!fs.existsSync(OUT)) fs.writeFileSync(OUT, "{}\n");
  console.warn("sync-edits: Firestore okunamadı, mevcut dosya kullanılıyor —", e.message);
}
