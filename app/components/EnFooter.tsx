import Link from "@/app/components/Link";
import { INSTAGRAM_URL, WHATSAPP_URL, CONTACT_EMAIL, STORE_ADDRESS } from "@/lib/storeNav";
import { CATEGORIES } from "@/lib/categories";
import { EN_CATEGORIES } from "@/lib/en";

export default function EnFooter() {
  return (
    <footer lang="en" className="site-chrome border-t border-stone-200 bg-[#f6f4ef] text-stone-700">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-14 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <p className="mb-4 text-xl uppercase text-[#7a5c17]" style={{ fontFamily: "var(--font-playfair), serif", letterSpacing: "0.3em" }}>Obrnhomen</p>
          <p className="max-w-xs text-[13px] leading-relaxed text-stone-500">Prayer rugs, tasbih and Hajj, Umrah and Ramadan gift sets from Istanbul.</p>
          <div className="mt-5 flex gap-3 text-[13px]">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a>
          </div>
        </div>
        <div>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-stone-900">Categories</p>
          <ul className="grid grid-cols-1 gap-y-2.5 text-[13px] sm:grid-cols-2 sm:gap-x-4">
            {CATEGORIES.filter((c) => EN_CATEGORIES[c.slug]).map((c) => (
              <li key={c.slug}><Link href={`/en/collections/${c.slug}`} className="hover:text-[#b8902e]">{EN_CATEGORIES[c.slug].name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-stone-900">Wholesale</p>
          <ul className="space-y-2.5 text-[13px]">
            <li><Link href="/en/wholesale" className="hover:text-[#b8902e]">How wholesale works</Link></li>
            <li><Link href="/en#catalogue" className="hover:text-[#b8902e]">Get the catalogue</Link></li>
            <li><Link href="/en/blog" className="hover:text-[#b8902e]">Wholesale guides</Link></li>
            <li><Link href="/fr" className="hover:text-[#b8902e]">Français</Link></li>
            <li><Link href="/" className="hover:text-[#b8902e]">Türkçe</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-wider text-stone-900">Contact</p>
          <ul className="space-y-2.5 text-[13px]">
            <li>WhatsApp: <a href={WHATSAPP_URL} className="hover:text-[#b8902e]">+90 531 955 68 30</a></li>
            <li>E-mail: <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#b8902e]">{CONTACT_EMAIL}</a></li>
            <li><a href={STORE_ADDRESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#b8902e]">Store (Eminönü): {STORE_ADDRESS.line1}, {STORE_ADDRESS.line2}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-200 px-4 py-5 text-center text-[12px] text-stone-500">© {new Date().getFullYear()} OBRNHOMEN · Istanbul, Türkiye</div>
    </footer>
  );
}
