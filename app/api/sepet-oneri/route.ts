import { getAllProducts } from "@/lib/products";
import { salePrice } from "@/lib/pricing";
import { cartMeta } from "@/app/components/CartContext.meta";

/** Sepette "kargo bedava olsun" önerileri: dağıtmalık set tamamlayıcıları. Build'de bir kez üretilir. */
export const dynamic = "force-static";

const SKUS = ["OBR-SEC-0023", "OBR-TES-0006", "OBR-TAK-0001", "OBR-MIS-0005", "OBR-KIT-0007", "OBR-ESA-0012"];

export function GET() {
  const all = getAllProducts();
  const items = SKUS.map((sku) => all.find((p) => p.sku === sku && p.inStock))
    .filter((p) => p !== undefined)
    .map((p) => ({ slug: p.slug, name: p.name, price: salePrice(p.price, p.slug), image: p.images[0] ?? "", ...cartMeta(p) }));
  return Response.json(items);
}
