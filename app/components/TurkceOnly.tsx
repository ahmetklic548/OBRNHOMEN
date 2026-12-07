"use client";

import { usePathname } from "next/navigation";

/** İngilizce/Fransızca sayfalarda Türkçe şerit ve açılır pencereleri göstermez */
export default function TurkceOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return /^\/(en|fr)(\/|$)/.test(pathname) ? null : <>{children}</>;
}
