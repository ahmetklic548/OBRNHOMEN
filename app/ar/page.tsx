import type { Metadata } from "next";
import Link from "@/app/components/Link";
import WholesaleLeadForm from "@/app/components/WholesaleLeadForm";
import { getProductsByCategory } from "@/lib/products";
import { CATEGORIES } from "@/lib/categories";
import { HIDDEN_SLUGS } from "@/lib/productCuration";
import { AR_CATEGORIES as AR } from "@/lib/ar";
import { WHATSAPP_URL, CONTACT_EMAIL, STORE_ADDRESS } from "@/lib/storeNav";

// app/en/page.tsx'in Arapça karşılığı. Vaatler İngilizce sayfayla aynı tutulur.
const URL = "https://www.obrnhomen.com/ar";

export const metadata: Metadata = {
  title: { absolute: "هدايا إسلامية من إسطنبول | سجاجيد صلاة ومسابح وهدايا الحج والعمرة – OBRNHOMEN" },
  description:
    "هدايا إسلامية مباشرة من إسطنبول: سجاجيد صلاة ومسابح ومصاحف وإحرام وسواك وأطقم هدايا الحج والعمرة. بيع بالتجزئة والجملة للمشترين حول العالم، مع التسليم في إسطنبول.",
  alternates: {
    canonical: URL,
    languages: { "tr-TR": "https://www.obrnhomen.com", en: "https://www.obrnhomen.com/en", ar: URL, "x-default": "https://www.obrnhomen.com" },
  },
  openGraph: {
    title: "هدايا إسلامية من إسطنبول – OBRNHOMEN",
    description: "سجاجيد صلاة ومسابح ومصاحف وأطقم هدايا الحج والعمرة، بالتجزئة والجملة من إسطنبول.",
    url: URL,
    locale: "ar_AR",
    type: "website",
  },
};

const waText = encodeURIComponent(
  "السلام عليكم OBRNHOMEN، أراسلكم من خارج تركيا وأريد عرض سعر (المنتجات والكميات والتسليم في إسطنبول):\n\nالبلد:\nالمنتجات:\nالكمية:"
);

export default function ArabicPage() {
  const cats = CATEGORIES.filter((c) => AR[c.slug])
    .map((c) => {
      const products = getProductsByCategory(c.name).filter((p) => !HIDDEN_SLUGS.has(p.slug) && p.images[0]);
      return { c, ar: AR[c.slug], count: products.length, img: products[0]?.images[0] };
    })
    .filter((x) => x.count > 0);

  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "OBRNHOMEN",
    url: URL,
    description: "هدايا إسلامية وسجاجيد صلاة ومسابح وأطقم هدايا الحج والعمرة من إسطنبول.",
    email: CONTACT_EMAIL,
    telephone: "+905319556830",
    address: { "@type": "PostalAddress", streetAddress: STORE_ADDRESS.line1, addressLocality: "Fatih, Istanbul", addressCountry: "TR" },
    areaServed: "Worldwide",
  };

  const faqs = [
    { q: "هل تبيعون للمشترين خارج تركيا؟", a: "نعم. أرسلوا لنا اسم بلدكم والمنتجات المطلوبة عبر واتساب ونرد عليكم بعرض سعر. نسلّم البضاعة عادةً إلى شركة الشحن الخاصة بكم في إسطنبول، ويمكننا عند الطلب ترتيب الشحن إلى الخارج بسعر منفصل. رسوم الاستيراد والضرائب على المشتري." },
    { q: "هل يمكن الطلب بالجملة؟", a: "نعم. نزوّد المحلات والمساجد والجمعيات ووكالات الحج والعمرة. تُحدَّد أسعار الجملة لكل طلب عبر واتساب." },
    { q: "كيف يتم الدفع؟", a: "نؤكد طرق الدفع مع عرض السعر. ويمكن للعملاء في تركيا الدفع بالبطاقة عبر موقعنا التركي." },
    { q: "أين مقرّكم؟", a: "متجرنا في منطقة السوق المسقوف في إسطنبول (محمود باشا، الفاتح)." },
  ];
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="bg-[#f6f4ef] px-6 py-14 text-center">
        <p className="text-[14px] font-semibold text-[#9a7b2f]">جملة وتجزئة من إسطنبول · إلى جميع أنحاء العالم</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl leading-relaxed text-stone-900 md:text-5xl md:leading-snug">
          هدايا إسلامية وسجاجيد صلاة وأطقم هدايا الحج والعمرة
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-loose text-stone-600">
          أكثر من 600 منتج من متجرنا في إسطنبول: سجاجيد صلاة تركية ومسابح ومصاحف وإحرام وسواك وأطقم هدايا جاهزة.
          طلبات بالتجزئة والجملة. نسلّم البضاعة عادةً إلى شركة الشحن الخاصة بكم في إسطنبول، ويمكننا عند الطلب ترتيب الشحن إلى الخارج بسعر منفصل. رسوم الاستيراد والضرائب على المشتري. اطلبوا الكتالوج أو أخبرونا بما تحتاجون عبر واتساب.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#catalogue" className="rounded-full bg-stone-900 px-7 py-3 text-[15px] font-semibold text-white hover:opacity-85">
            احصل على كتالوج 2027
          </a>
          <a href={`${WHATSAPP_URL}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#1f7a4d] px-7 py-3 text-[15px] font-semibold text-white hover:bg-[#186440]">
            اطلب عرض سعر عبر واتساب
          </a>
          <a href="#categories" className="rounded-full border border-stone-300 bg-white px-7 py-3 text-[15px] font-semibold text-stone-800 hover:border-stone-900">
            تصفّح المنتجات
          </a>
          <Link href="/ar/wholesale" className="rounded-full border border-stone-300 bg-white px-7 py-3 text-[15px] font-semibold text-stone-800 hover:border-stone-900">
            كيف تتم طلبات الجملة ←
          </Link>
        </div>
        <p className="mt-3 text-[13px] text-stone-500">واتساب: <span dir="ltr">+90 531 955 68 30</span> · {CONTACT_EMAIL}</p>
      </section>

      <section id="catalogue" className="scroll-mt-32 border-b border-stone-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl text-stone-900">احصل على كتالوج الجملة</h2>
          <p className="mb-6 mt-2 text-[15px] leading-loose text-stone-600">كتالوج 2027 بصيغة PDF (باللغة الإنجليزية) يصلكم بالبريد الإلكتروني خلال دقيقة. <b>الأسعار عند الطلب</b> خلال 24 ساعة.</p>
          <WholesaleLeadForm dil="ar" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-4 text-center sm:grid-cols-3">
          {[
            ["1", "اختر", "تصفّح الأقسام أدناه ودوّن المنتجات والكميات التي تريدها."],
            ["2", "اطلب عرض السعر", "راسلنا عبر واتساب مع اسم بلدك ونرسل لك عرض السعر."],
            ["3", "استلم", "نجهّز طلبك في إسطنبول ونسلّمه إلى شركة الشحن الخاصة بك، أو نشحنه إلى الخارج عند الطلب."],
          ].map(([n, t, d]) => (
            <div key={n} className="rounded-2xl border border-stone-200 p-6">
              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-sm font-semibold text-white">{n}</div>
              <h2 className="mt-3 text-lg font-semibold text-stone-900">{t}</h2>
              <p className="mt-1 text-[15px] leading-loose text-stone-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-6xl scroll-mt-32 px-6 pb-12">
        <h2 className="text-2xl text-stone-900">ماذا نقدّم</h2>
        <p className="mt-1 text-[14px] text-stone-500">افتح أي قسم ثم اسألنا عن سعر الجملة لأي منتج عبر واتساب.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cats.map(({ c, ar, count, img }) => (
            <Link key={c.slug} href={`/ar/collections/${c.slug}`} className="group overflow-hidden rounded-2xl border border-stone-200 bg-white hover:border-stone-900">
              {img && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={img} alt={ar.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
              )}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-stone-900">{ar.name}</h3>
                <p className="mt-1 text-[15px] leading-loose text-stone-600">{ar.text}</p>
                <p className="mt-2 text-[13px] font-medium text-[#9a7b2f]">{count} منتج ←</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-stone-200 bg-[#f6f4ef]">
        <div className="mx-auto max-w-3xl px-6 py-12">
          <h2 className="text-2xl text-stone-900">الأسئلة الشائعة</h2>
          <div className="mt-4 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="px-4 py-3">
                <summary className="cursor-pointer list-none font-medium text-stone-900">{f.q}</summary>
                <p className="mt-2 text-[15px] leading-loose text-stone-600">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a href={`${WHATSAPP_URL}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-block rounded-full bg-[#1f7a4d] px-7 py-3 text-[15px] font-semibold text-white hover:bg-[#186440]">
              راسلنا عبر واتساب
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
