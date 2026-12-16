import type { Metadata } from "next";
import Link from "@/app/components/Link";
import WholesaleLeadForm from "@/app/components/WholesaleLeadForm";
import { WHATSAPP_URL } from "@/lib/storeNav";

const URL = "https://www.obrnhomen.com/ar/wholesale";

export const metadata: Metadata = {
  title: { absolute: "بيع الهدايا الإسلامية بالجملة من تركيا | سجاجيد ومسابح وهدايا رمضان والحج – OBRNHOMEN" },
  description:
    "مورّد جملة في إسطنبول لسجاجيد الصلاة والمسابح والمصاحف والعطور والإحرام وأطقم هدايا رمضان والعيد والحج والعمرة. بدون حدّ أدنى لإجمالي الطلب، طلبات متنوعة، وعلامة خاصة.",
  alternates: { canonical: URL, languages: { ar: URL, en: "https://www.obrnhomen.com/en/wholesale", fr: "https://www.obrnhomen.com/fr", "tr-TR": "https://www.obrnhomen.com/toptan" } },
  openGraph: { title: "هدايا إسلامية بالجملة من إسطنبول – OBRNHOMEN", description: "سجاجيد صلاة ومسابح ومصاحف وأطقم هدايا للمحلات حول العالم.", url: URL, locale: "ar_AR", type: "website" },
};

const ADIMLAR = [
  ["احصل على الكتالوج", "املأ النموذج ويصلك كتالوج 2027 على بريدك الإلكتروني."],
  ["أرسل الرموز والكميات", "مثال: A-01 x 5 و C-02 x 20 عبر واتساب أو البريد. الطلبات المتنوعة مرحّب بها."],
  ["استلم الفاتورة المبدئية", "الأسعار بالدولار أو اليورو خلال 24 ساعة."],
  ["عربون 50%", "نبدأ بتجهيز طلبك فور وصول العربون."],
  ["صور، ثم الباقي، ثم التسليم", "تشاهد صورًا ومقاطع لبضاعتك، وتدفع الباقي، ونسلّمها إلى شركة الشحن الخاصة بك في إسطنبول، أو نشحنها إلى الخارج إن طلبت."],
];

const SSS: [string, string][] = [
  ["هل يوجد حدّ أدنى للطلب؟", "الطلبات المتنوعة مرحّب بها بحدود دنيا مرنة، ويمكنكم البدء بطلب تجريبي صغير."],
  ["هل ترسلون عيّنات؟", "لا نرسل عيّنات، لا مجانية ولا قطعًا مفردة مدفوعة. يمكننا إرسال صور ومقاطع للمنتجات عبر واتساب."],
  ["ما العملات وطرق الدفع؟", "نسعّر بالدولار أو اليورو. الدفع بحوالة بنكية دولية: 50% عربون والباقي قبل الشحن."],
  ["كيف يتم الشحن؟", "نسلّم البضاعة عادةً إلى شركة الشحن الخاصة بكم في إسطنبول (EXW). ويمكننا عند الطلب ترتيب الشحن إلى الخارج بسعر منفصل. رسوم الاستيراد والضرائب في بلدكم على المشتري."],
  ["هل يمكنكم طباعة شعارنا أو الأسماء؟", "نعم. تتوفر طباعة الأسماء أو الشعار والتغليف بعلامتكم الخاصة لأطقم الهدايا والعلب والأكياس."],
  ["هل يمكن اختيار الألوان؟", "الألوان تكون متنوعة عادةً. إن أردتم ألوانًا محددة فأخبرونا ونتحقق من توفرها."],
  ["كم تستغرق مدة التجهيز؟", "البضاعة المتوفرة تُشحن خلال أيام قليلة، والطلبات الكبيرة أو المخصّصة تستغرق وقتًا أطول. نؤكد الموعد في الفاتورة المبدئية."],
];

export default function ArWholesalePage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SSS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <div style={{ background: "#fafaf8" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="border-b border-stone-200 px-6 py-14 text-center">
        <p className="text-[14px] text-[#9a7a2c]">البيع بالجملة · إسطنبول، تركيا</p>
        <h1 className="mx-auto mt-3 max-w-3xl text-3xl leading-relaxed text-stone-900 md:text-5xl md:leading-snug">هدايا إسلامية ومستلزمات العبادة لمتجرك</h1>
        <p className="mx-auto mt-4 max-w-2xl text-[17px] leading-loose text-stone-600">
          سجاجيد صلاة ومسابح ومصاحف وعطور وإحرام وأطقم هدايا جاهزة لرمضان والعيد والحج والعمرة، تُورَّد مباشرة من إسطنبول إلى المحلات
          والمتاجر الإلكترونية ووكالات السفر والمساجد حول العالم.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a href="#catalogue" className="rounded-md bg-black px-6 py-3.5 text-[15px] font-semibold text-white">احصل على الكتالوج</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="rounded-md border border-stone-300 bg-white px-6 py-3.5 text-[15px] font-semibold text-stone-900">راسلنا عبر واتساب</a>
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 text-[14px] text-stone-700 sm:grid-cols-4">
          {[["+600", "منتج"], ["بدون", "حدّ أدنى للإجمالي"], ["USD / EUR", "فاتورة مبدئية خلال 24 ساعة"], ["خاص", "علامتك وشعارك"]].map(([a, b]) => (
            <div key={b} className="rounded-lg border border-stone-200 bg-white p-3"><div className="text-[18px] font-semibold text-stone-900">{a}</div>{b}</div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <h2 className="mb-6 text-center text-2xl text-stone-900">كيف يتم الطلب</h2>
        <ol className="grid gap-4 md:grid-cols-5">
          {ADIMLAR.map(([b, a], i) => (
            <li key={b} className="rounded-lg border border-stone-200 bg-white p-4 text-[14px] leading-loose text-stone-600">
              <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-stone-900 text-[13px] font-semibold text-white">{i + 1}</div>
              <div className="mb-1 font-semibold text-stone-900">{b}</div>{a}
            </li>
          ))}
        </ol>
      </section>

      <section id="catalogue" className="scroll-mt-32 border-y border-stone-200 bg-white px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl text-stone-900">احصل على كتالوج الجملة</h2>
          <p className="mb-6 mt-2 text-[15px] leading-loose text-stone-600">كتالوج 2027 بصيغة PDF (باللغة الإنجليزية) يصلكم بالبريد الإلكتروني خلال دقيقة. <b>الأسعار عند الطلب</b> خلال 24 ساعة.</p>
          <WholesaleLeadForm dil="ar" />
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="mb-4 text-2xl text-stone-900">أسئلة</h2>
        {SSS.map(([q, a]) => (
          <details key={q} className="border-b border-stone-200 py-4">
            <summary className="cursor-pointer text-[16px] font-medium text-stone-900">{q}</summary>
            <p className="mt-2 text-[15px] leading-loose text-stone-600">{a}</p>
          </details>
        ))}
        <p className="mt-8 text-[15px] text-stone-600">تتسوّق لنفسك؟ اطّلع على <Link href="/ar" className="underline">متجرنا بالعربية</Link>.</p>
      </section>
    </div>
  );
}
