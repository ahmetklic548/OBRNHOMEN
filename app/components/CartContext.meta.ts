/** Sepete eklerken ürün kodu + renk/ebat bilgisini çıkarır */
export function cartMeta(p: { id: string; sku?: string; color: string | null; size: string | null; quantity?: number }) {
  const variant = [p.color, p.size && p.size !== "Tek Ebat" ? p.size : null].filter(Boolean).join(" · ");
  return { code: p.sku ?? p.id, variant: variant || undefined, packQty: (p.quantity ?? 1) > 1 ? p.quantity : undefined };
}
