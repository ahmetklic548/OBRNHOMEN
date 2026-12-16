import Link from "@/app/components/Link";
import { INSTAGRAM_URL, WHATSAPP_URL, CONTACT_EMAIL, STORE_ADDRESS } from "@/lib/storeNav";
import { CATEGORIES } from "@/lib/categories";
import { AR_CATEGORIES } from "@/lib/ar";

export default function ArFooter() {
  return (
    <footer lang="ar" dir="rtl" className="site-chrome border-t border-stone-200 bg-[#f6f4ef] text-stone-700">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-14 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div>
          <p dir="ltr" className="mb-4 text-right text-xl uppercase text-[#7a5c17]" style={{ fontFamily: "var(--font-playfair), serif", letterSpacing: "0.3em" }}>Obrnhomen</p>
          <p className="max-w-xs text-[14px] leading-loose text-stone-500">سجاجيد صلاة ومسابح وأطقم هدايا للحج والعمرة ورمضان من إسطنبول.</p>
          <div className="mt-5 flex gap-3 text-[13px]">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">Instagram</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:underline">WhatsApp</a>
          </div>
        </div>
        <div>
          <p className="mb-4 text-[14px] font-semibold text-stone-900">الأقسام</p>
          <ul className="grid grid-cols-1 gap-y-2.5 text-[13px] sm:grid-cols-2 sm:gap-x-4">
            {CATEGORIES.filter((c) => AR_CATEGORIES[c.slug]).map((c) => (
              <li key={c.slug}><Link href={`/ar/collections/${c.slug}`} className="hover:text-[#b8902e]">{AR_CATEGORIES[c.slug].name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[14px] font-semibold text-stone-900">الجملة</p>
          <ul className="space-y-2.5 text-[13px]">
            <li><Link href="/ar/wholesale" className="hover:text-[#b8902e]">كيف تتم طلبات الجملة</Link></li>
            <li><Link href="/ar#catalogue" className="hover:text-[#b8902e]">احصل على الكتالوج</Link></li>
            <li><Link href="/en" className="hover:text-[#b8902e]">English</Link></li>
            <li><Link href="/fr" className="hover:text-[#b8902e]">Français</Link></li>
            <li><Link href="/" className="hover:text-[#b8902e]">Türkçe</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[14px] font-semibold text-stone-900">تواصل معنا</p>
          <ul className="space-y-2.5 text-[13px]">
            <li>واتساب: <a href={WHATSAPP_URL} dir="ltr" className="hover:text-[#b8902e]">+90 531 955 68 30</a></li>
            <li>البريد: <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#b8902e]">{CONTACT_EMAIL}</a></li>
            <li><a href={STORE_ADDRESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#b8902e]">المتجر (أمينونو): <bdi dir="ltr">{STORE_ADDRESS.line1}, {STORE_ADDRESS.line2}</bdi></a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-200 px-4 py-5 text-center text-[12px] text-stone-500">© {new Date().getFullYear()} OBRNHOMEN · إسطنبول، تركيا</div>
    </footer>
  );
}
