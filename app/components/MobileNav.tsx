"use client";

import { useState } from "react";
import Link from "@/app/components/Link";
import { usePathname } from "next/navigation";
import { EN_CATEGORIES } from "@/lib/en";
import { AR_CATEGORIES } from "@/lib/ar";
import { CATEGORIES } from "@/lib/categories";
import { motion, AnimatePresence } from "framer-motion";
import { UTILITY_LINKS } from "@/lib/storeNav";
import { NAV_GROUPS } from "@/lib/categories";

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const close = () => { setOpen(false); setGroup(null); };
  const pathname = usePathname();
  const yabanci = /^\/(en|fr|ar)(\/|$)/.test(pathname);
  const arapca = /^\/ar(\/|$)/.test(pathname);
  const enLinks: [string, string][] = [
    ["/en", "Home"], ["/en#catalogue", "Get the catalogue"], ["/en/wholesale", "How wholesale works"],
    ...CATEGORIES.filter((c) => EN_CATEGORIES[c.slug]).map((c): [string, string] => [`/en/collections/${c.slug}`, EN_CATEGORIES[c.slug].name]),
    ["/ar", "العربية"], ["/fr", "Français"], ["/", "Türkçe"],
  ];
  const arLinks: [string, string][] = [
    ["/ar", "الرئيسية"], ["/ar#catalogue", "احصل على الكتالوج"], ["/ar/wholesale", "كيف تتم طلبات الجملة"],
    ...CATEGORIES.filter((c) => AR_CATEGORIES[c.slug]).map((c): [string, string] => [`/ar/collections/${c.slug}`, AR_CATEGORIES[c.slug].name]),
    ["/en", "English"], ["/fr", "Français"], ["/", "Türkçe"],
  ];

  return (
    <>
      <button onClick={() => setOpen(true)} className="flex flex-col gap-[6px] p-2 md:hidden" aria-label={yabanci ? "Menu" : "Kategoriler menüsü"}>
        <span className="block h-[2.5px] w-7 rounded bg-stone-900" />
        <span className="block h-[2.5px] w-7 rounded bg-stone-900" />
        <span className="block h-[2.5px] w-7 rounded bg-stone-900" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/40 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={close}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 flex w-[82%] max-w-sm flex-col overflow-y-auto bg-white md:hidden"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
                <span className="text-sm uppercase tracking-[0.3em] text-[#7a5c17]">{yabanci ? "Menu" : "Menü"}</span>
                <button onClick={close} aria-label={yabanci ? "Close" : "Kapat"} className="text-2xl leading-none text-stone-500">
                  ×
                </button>
              </div>
              {yabanci && (arapca ? arLinks : enLinks).map(([href, label]) => (
                <Link key={href} href={href} onClick={close} dir={arapca ? "rtl" : undefined} className="flex items-center justify-between border-b border-stone-100 px-5 py-3.5 text-[15px] text-stone-800">
                  {label} <span className="text-stone-400">›</span>
                </Link>
              ))}
              {!yabanci && <>
              <Link href="/koleksiyon" onClick={close} className="flex items-center justify-between border-b border-stone-100 px-5 py-4 text-[15px] text-stone-800">
                Tüm Ürünler <span className="text-stone-400">›</span>
              </Link>
              {NAV_GROUPS.map((g) =>
                g.categories.length === 1 ? (
                  <Link key={g.label} href={`/koleksiyon/${g.categories[0].slug}`} onClick={close} className="flex items-center justify-between border-b border-stone-100 px-5 py-4 text-[15px] text-stone-800">
                    {g.label} <span className="text-stone-400">›</span>
                  </Link>
                ) : (
                  <div key={g.label} className="border-b border-stone-100">
                    <button
                      onClick={() => setGroup(group === g.label ? null : g.label)}
                      aria-expanded={group === g.label}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-[15px] text-stone-800"
                    >
                      {g.label}
                      <span className={`text-stone-400 transition-transform ${group === g.label ? "rotate-90" : ""}`}>›</span>
                    </button>
                    {group === g.label && (
                      <div className="bg-[#faf9f6] pb-2">
                        {g.categories.map((c) => (
                          <Link key={c.slug} href={`/koleksiyon/${c.slug}`} onClick={close} className="block px-8 py-3 text-[15px] text-stone-700">
                            {c.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              )}
              <Link href="/toptan" onClick={close} className="flex items-center justify-between border-b border-stone-100 px-5 py-4 text-[15px] font-semibold text-[#b8902e]">
                Toptan Sipariş <span>›</span>
              </Link>
              <div className="mt-2 bg-[#f6f4ef] px-5 py-3">
                {UTILITY_LINKS.map((link) => (
                  <Link key={link.href} href={link.href} onClick={close} className="block py-2 text-[13px] text-stone-600">
                    {link.label}
                  </Link>
                ))}
              </div>
              </>}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
