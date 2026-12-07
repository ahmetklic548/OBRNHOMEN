"use client";

import { usePathname } from "next/navigation";

/** Yalnız İngilizce/Fransızca sayfalarda gösterir */
export default function YabanciOnly({ children }: { children: React.ReactNode }) {
  return /^\/(en|fr)(\/|$)/.test(usePathname()) ? <>{children}</> : null;
}
