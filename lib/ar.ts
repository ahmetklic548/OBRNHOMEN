import type { Product } from "@/lib/products";

/** Arapça vitrin: lib/en.ts ile aynı mantık; ad ve özellikler ürünün kendi Türkçe verisinden üretilir. */

export const AR_CATEGORIES: Record<string, { name: string; text: string }> = {
  "seccade": { name: "سجاجيد الصلاة", text: "سجاجيد صلاة تركية من المخمل والبلش والشانيل والمطرّزة، منها السادة والمقاسات الكبيرة." },
  "tesbih": { name: "المسابح", text: "مسابح من اللؤلؤ الزجاجي والكريستال وطراز الكهرمان والكوك، وعدّادات الطواف ذات السبع حبّات." },
  "hac-umre-kafile-setleri": { name: "هدايا حملات الحج والعمرة", text: "أطقم هدايا جاهزة لمجموعات الحجاج والمعتمرين." },
  "hediyelik-setler": { name: "أطقم الهدايا", text: "أطقم سورة يس والمسبحة والمصحف الصغير والأوشحة للمولد والأعراس والأعياد." },
  "ceyiz-bohca-setleri": { name: "أطقم هدايا العرائس والصلاة", text: "أطقم صلاة في علب وصُرَر للعروس والعريس والعائلة." },
  "kuran-i-kerim": { name: "المصحف الشريف", text: "مصاحف بحجم الجيب وحقيبة اليد والمتوسط والكبير." },
  "yasin-dini-kitaplar": { name: "سورة يس والكتب الإسلامية", text: "كتيّبات سورة يس وكتب التعليم والأدعية." },
  "ihram-hac-malzemeleri": { name: "الإحرام ومستلزمات الحج", text: "ملابس الإحرام وأحزمته ومنتجات العناية غير المعطّرة." },
  "misvak-esans-surme": { name: "السواك والعطور والكحل", text: "السواك والعطور الزيتية والكحل." },
  "zikirmatik": { name: "المسابح الإلكترونية", text: "عدّادات إلكترونية للإصبع وبشكل الخاتم." },
  "namaz-elbisesi-tesettur": { name: "ملابس الصلاة النسائية", text: "أثواب الصلاة وأغطية الرأس الداخلية والأكمام." },
  "takke-yuzuk": { name: "طواقي الصلاة والخواتم", text: "طواقي الصلاة والخواتم." },
  "esarp-yazma-ortu": { name: "الأوشحة والأغطية", text: "أوشحة وأغطية صلاة." },
  "hediyelik-esya-dekor": { name: "الهدايا والديكور", text: "قطع ديكور وهدايا للأطفال." },
};

const SUB: Record<string, string> = {
  "Orta Boy": "مصحف حجم متوسط", "Çanta Boy": "مصحف حجم الحقيبة (12 × 17 سم)", "Çanta & Orta Boy Kuran Setleri": "طقم هدية مصحف حجم الحقيبة والمتوسط", "Meal & Tefsir": "ترجمة وتفسير القرآن", "Seccade Setleri": "طقم هدية بسجادة صلاة",
  "Cami & Rahle Boy": "مصحف كبير (للمسجد أو الحامل)", "Yasin & Tesbih Setleri": "طقم هدية سورة يس ومسبحة",
  "Çift Parça Namaz Elbisesi": "ثوب صلاة من قطعتين", "Mini Kuran & Tesbih Setleri": "طقم هدية مصحف صغير ومسبحة",
  "Kadife, Tafta & Peluş Seccade": "سجادة صلاة", "İbadet & Namaz Setleri": "طقم هدية للصلاة", "Gelin & Damat Bohçası": "صُرّة هدايا للعروس والعريس",
  "İnci & Cam Tesbih": "مسبحة", "Diğer Kur'an-ı Kerimler": "مصحف شريف", "Yasin & Cüz": "كتيّب سورة يس / جزء",
  "Elifba & Eğitim": "كتاب تعليم القرآن", "Mevlid & Diğer Kitaplar": "كتاب إسلامي", "Tavaf & Dağıtmalık Tesbih": "مسبحة طواف / للتوزيع",
  "Başörtü & Tesbih Setleri": "طقم هدية وشاح ومسبحة", "Hafız Boy": "مصحف حجم الحافظ", "Cevşen & Dua Kitapları": "كتاب أدعية",
  "Kehribar, Kuka & Erkek Tesbih": "مسبحة رجالية", "Zikirmatik & Tesbih Setleri": "طقم هدية عدّاد ومسبحة", "Şönil & Halı Seccade": "سجادة صلاة",
  "Cep & Seyahat Seccadesi": "سجادة صلاة للجيب والسفر", "Simli Goblen Seccade": "سجادة صلاة منسوجة بخيوط لامعة", "Diğer Seccadeler": "سجادة صلاة",
  "20 Kişilik Setler": "طقم هدايا حج وعمرة لعشرين شخصًا", "Namaz & Mevlüt Örtüsü": "غطاء صلاة", "Misvak": "سواك", "Eşarp": "وشاح",
  "Erkek İhram": "إحرام رجالي", "30–40 Kişilik Setler": "طقم هدايا حج وعمرة للمجموعات (30–40)", "Çocuk Seccadesi": "سجادة صلاة للأطفال",
  "Dijital Zikirmatik": "مسبحة إلكترونية", "Taşlı & Süslü Zikirmatik": "عدّاد تسبيح مزخرف", "İhram Kemeri": "حزام الإحرام",
  "50 Kişi ve Üzeri": "طقم هدايا حج وعمرة للمجموعات (+50)", "Dekor & Biblo": "قطعة ديكور", "Çocuk Hediyelikleri": "هدية للأطفال",
  "Cep Boy": "مصحف حجم الجيب", "Kokusuz Bakım": "منتج عناية غير معطّر", "Patik, Çorap & Atlet": "جوارب وملابس داخلية للحج", "Yüzük": "خاتم",
  "Kristal Tesbih": "مسبحة كريستال", "Tek Parça & Pratik Namaz Elbisesi": "ثوب صلاة من قطعة واحدة", "Bone & Kolluk": "غطاء رأس داخلي وأكمام",
  "Dağıtmalık Yazma & Eşarp": "وشاح للتوزيع", "Çocuk İhramı": "إحرام للأطفال", "Takke": "طاقية صلاة", "Esans": "عطر زيتي", "Sürme": "كحل",
  "Diğer Hediyelik Setler": "طقم هدية", "Kına & Diğer": "هدية",
};

const COLORS: Record<string, string> = {
  "çok renkli": "ألوان متنوعة", "karışık": "ألوان متنوعة", "karışık renk": "ألوان متنوعة", "karışık renkler": "ألوان متنوعة", "karma renk": "ألوان متنوعة",
  "beyaz": "أبيض", "siyah": "أسود", "gri": "رمادي", "koyu gri": "رمادي غامق", "füme": "رمادي دخاني", "yeşil": "أخضر", "haki": "زيتي", "pembe": "وردي",
  "pudra": "وردي بودرة", "açık pudra": "وردي بودرة فاتح", "lacivert": "كحلي", "mavi": "أزرق", "koyu mavi": "أزرق غامق", "saks mavi": "أزرق ملكي",
  "bebe mavi": "أزرق سماوي", "bebemavi": "أزرق سماوي", "indigo mavi": "نيلي", "mor": "بنفسجي", "mürdüm": "برقوقي", "eflatun": "ليلكي", "altın": "ذهبي",
  "gold": "ذهبي", "gümüş": "فضي", "bordo": "عنابي", "kırmızı": "أحمر", "kahverengi": "بني", "krem": "كريمي", "bej": "بيج", "sarı": "أصفر",
  "turuncu": "برتقالي", "vizon": "بيج مِنك", "ahşap": "خشبي", "foşya": "فوشيا",
};

const kucuk = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/ı̇/g, "i");

export function arColor(color?: string | null): string | null {
  return color ? COLORS[kucuk(color.trim())] ?? null : null;
}

export const arCategory = (slug?: string) => (slug ? AR_CATEGORIES[slug]?.name : undefined);

const MATERIALS: [RegExp, string][] = [
  [/kadife/, "مخمل"], [/peluş|welsoft/, "بلش"], [/şönil|şonil/, "شانيل"], [/tafta/, "تفتا"], [/bambu/, "خيزران"],
  [/inci/, "لؤلؤ"], [/kristal/, "كريستال"], [/kehribar/, "طراز الكهرمان"], [/kuka/, "كوك"], [/dantel/, "دانتيل"], [/işlemeli/, "تطريز"],
];

const CONTENTS: [RegExp, string][] = [
  [/kur'?an|kuran/, "مصحف"], [/yasin/, "كتيّب يس"], [/seccade|namazlık/, "سجادة صلاة"], [/tesbih|tespih/, "مسبحة"],
  [/zikirmatik/, "عدّاد إلكتروني"], [/başörtü|eşarp|yazma|tülbent/, "وشاح"], [/namaz örtüsü/, "غطاء صلاة"], [/takke/, "طاقية"],
  [/misvak/, "سواك"], [/esans/, "عطر"], [/rahle/, "حامل مصحف"],
];

const QURAN: [RegExp, string][] = [
  [/meal/, "مع ترجمة تركية"], [/okunuş/, "مع كتابة النطق بالحروف اللاتينية"], [/tecvid/, "تجويد"], [/gölgeli/, "خط باهت للكتابة فوقه"],
  [/fermuar/, "بغلاف بسحّاب"], [/kılıf/, "مع غلاف"], [/kadife/, "غلاف مخمل"],
];

export function arDetails(p: Product) {
  const ad = kucuk(p.name);
  const set = /set|bohça|çeyiz|kafile/.test(kucuk(`${p.category} ${p.subcategory ?? ""}`)) || /\bset/.test(ad);
  const contents = set ? CONTENTS.filter(([r]) => r.test(ad)).map(([, v]) => v) : [];
  const quran = p.category === "Kur'an-ı Kerim" ? QURAN.filter(([r]) => r.test(ad)).map(([, v]) => v) : [];
  return { set, contents, quran };
}

export function arName(p: Product): string {
  const ad = kucuk(p.name);
  let name = SUB[p.subcategory ?? ""] ?? "هدية إسلامية";
  const { set, contents, quran } = arDetails(p);
  const material = !set && /Seccade|Tesbih/.test(p.category) ? MATERIALS.find(([r]) => r.test(ad))?.[1] : undefined;
  if (material && !name.includes(material)) name += ` – ${material}`;
  if (contents.length > 1) name += `: ${contents.slice(0, 4).join("، ")}`;
  if (quran.length) name += ` (${quran.slice(0, 2).join("، ")})`;
  const color = arColor(p.color);
  if (color) name += ` – ${color}`;
  if (p.quantity && p.quantity > 1) name += ` – عبوة ${p.quantity} قطعة`;
  return name;
}
