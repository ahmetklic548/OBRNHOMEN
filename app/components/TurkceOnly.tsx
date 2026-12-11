"use client";

import { usePathname } from "next/navigation";

/** İngilizce/Fransızca/Arapça sayfalarda Türkçe şerit ve açılır pencereleri göstermez */
export default function TurkceOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return /^\/(en|fr|ar)(\/|$)/.test(pathname) ? null : <>{children}</>;
}
