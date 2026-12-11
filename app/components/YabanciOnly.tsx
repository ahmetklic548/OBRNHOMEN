"use client";

import { usePathname } from "next/navigation";

/** Yalnız yabancı dil sayfalarında gösterir; /ar altında Arapça karşılığı kullanılır */
export default function YabanciOnly({ children, ar }: { children: React.ReactNode; ar?: React.ReactNode }) {
  const pathname = usePathname();
  if (/^\/ar(\/|$)/.test(pathname)) return <>{ar ?? children}</>;
  return /^\/(en|fr)(\/|$)/.test(pathname) ? <>{children}</> : null;
}
