import type { Product } from "@/lib/products";

/** İngilizce vitrin: ad ve özellikler ürünün kendi Türkçe verisinden üretilir (uydurma bilgi yok). */

export const EN_CATEGORIES: Record<string, { name: string; text: string }> = {
  "seccade": { name: "Prayer Rugs", text: "Velvet, plush, chenille and embroidered Turkish prayer rugs (sajadah), including plain and large sizes." },
  "tesbih": { name: "Tasbih / Prayer Beads", text: "Glass pearl, crystal, amber-style and kuka tasbih, plus 7-bead tawaf counters." },
  "hac-umre-kafile-setleri": { name: "Hajj & Umrah Group Gift Sets", text: "Ready gift sets for groups of pilgrims." },
  "hediyelik-setler": { name: "Gift Sets", text: "Yasin & tasbih sets, mini Quran sets and scarf sets for mawlid, weddings and Eid." },
  "ceyiz-bohca-setleri": { name: "Bridal & Prayer Gift Sets", text: "Boxed and wrapped prayer sets for brides, grooms and families." },
  "kuran-i-kerim": { name: "Holy Quran", text: "Quran in pocket, handbag, medium and large sizes." },
  "yasin-dini-kitaplar": { name: "Yasin & Islamic Books", text: "Yasin booklets, learning books and supplication books." },
  "ihram-hac-malzemeleri": { name: "Ihram & Hajj Essentials", text: "Ihram, ihram belts and unscented care products." },
  "misvak-esans-surme": { name: "Miswak, Attar & Kohl", text: "Miswak (siwak), attar and kohl." },
  "zikirmatik": { name: "Digital Tasbih Counters", text: "Electronic finger and ring counters." },
  "namaz-elbisesi-tesettur": { name: "Women's Prayer Dresses", text: "Prayer dresses, caps and sleeves." },
  "takke-yuzuk": { name: "Prayer Caps & Rings", text: "Prayer caps (kufi) and rings." },
  "esarp-yazma-ortu": { name: "Scarves & Covers", text: "Scarves and prayer covers." },
  "hediyelik-esya-dekor": { name: "Gifts & Decor", text: "Decorative pieces and children's gifts." },
};

const SUB: Record<string, string> = {
  "Orta Boy": "Medium-Size Quran", "Çanta Boy": "Bag-Size Quran (12 x 17 cm)", "Çanta & Orta Boy Kuran Setleri": "Bag & Medium-Size Quran Gift Set", "Meal & Tefsir": "Quran Translation & Tafsir", "Seccade Setleri": "Prayer Mat Gift Set",
  "Cami & Rahle Boy": "Large (Mosque / Lectern) Quran", "Yasin & Tesbih Setleri": "Yasin & Tasbih Gift Set",
  "Çift Parça Namaz Elbisesi": "Two-Piece Prayer Dress", "Mini Kuran & Tesbih Setleri": "Mini Quran & Tasbih Gift Set",
  "Kadife, Tafta & Peluş Seccade": "Prayer Mat", "İbadet & Namaz Setleri": "Prayer Gift Set", "Gelin & Damat Bohçası": "Bride & Groom Gift Bundle",
  "İnci & Cam Tesbih": "Tasbih Prayer Beads", "Diğer Kur'an-ı Kerimler": "Holy Quran", "Yasin & Cüz": "Yasin / Juz Booklet",
  "Elifba & Eğitim": "Quran Learning Book", "Mevlid & Diğer Kitaplar": "Islamic Book", "Tavaf & Dağıtmalık Tesbih": "Tawaf / Giveaway Tasbih",
  "Başörtü & Tesbih Setleri": "Scarf & Tasbih Gift Set", "Hafız Boy": "Hafiz-Size Quran", "Cevşen & Dua Kitapları": "Supplication (Dua) Book",
  "Kehribar, Kuka & Erkek Tesbih": "Men's Tasbih", "Zikirmatik & Tesbih Setleri": "Counter & Tasbih Gift Set", "Şönil & Halı Seccade": "Prayer Mat",
  "Cep & Seyahat Seccadesi": "Pocket / Travel Prayer Mat", "Simli Goblen Seccade": "Metallic-Thread Tapestry Prayer Mat", "Diğer Seccadeler": "Prayer Mat",
  "20 Kişilik Setler": "Hajj & Umrah Gift Set for 20", "Namaz & Mevlüt Örtüsü": "Prayer Cover", "Misvak": "Miswak", "Eşarp": "Scarf",
  "Erkek İhram": "Men's Ihram", "30–40 Kişilik Setler": "Hajj & Umrah Group Gift Set (30–40)", "Çocuk Seccadesi": "Children's Prayer Mat",
  "Dijital Zikirmatik": "Digital Tasbih Counter", "Taşlı & Süslü Zikirmatik": "Decorated Tasbih Counter", "İhram Kemeri": "Ihram Belt",
  "50 Kişi ve Üzeri": "Hajj & Umrah Group Gift Set (50+)", "Dekor & Biblo": "Decor Piece", "Çocuk Hediyelikleri": "Children's Gift",
  "Cep Boy": "Pocket Quran", "Kokusuz Bakım": "Unscented Care Product", "Patik, Çorap & Atlet": "Hajj Socks & Underwear", "Yüzük": "Ring",
  "Kristal Tesbih": "Crystal Tasbih", "Tek Parça & Pratik Namaz Elbisesi": "One-Piece Prayer Dress", "Bone & Kolluk": "Under-Scarf Cap & Sleeves",
  "Dağıtmalık Yazma & Eşarp": "Giveaway Scarf", "Çocuk İhramı": "Children's Ihram", "Takke": "Prayer Cap", "Esans": "Attar", "Sürme": "Kohl",
  "Diğer Hediyelik Setler": "Gift Set", "Kına & Diğer": "Gift Item",
};

const COLORS: Record<string, string> = {
  "çok renkli": "Mixed colours", "karışık": "Mixed colours", "karışık renk": "Mixed colours", "karışık renkler": "Mixed colours", "karma renk": "Mixed colours",
  "beyaz": "White", "siyah": "Black", "gri": "Grey", "koyu gri": "Dark grey", "füme": "Smoke grey", "yeşil": "Green", "haki": "Khaki", "pembe": "Pink",
  "pudra": "Powder pink", "açık pudra": "Light powder pink", "lacivert": "Navy", "mavi": "Blue", "koyu mavi": "Dark blue", "saks mavi": "Royal blue",
  "bebe mavi": "Baby blue", "bebemavi": "Baby blue", "indigo mavi": "Indigo", "mor": "Purple", "mürdüm": "Plum", "eflatun": "Lilac", "altın": "Gold",
  "gold": "Gold", "gümüş": "Silver", "bordo": "Burgundy", "kırmızı": "Red", "kahverengi": "Brown", "krem": "Cream", "bej": "Beige", "sarı": "Yellow",
  "turuncu": "Orange", "vizon": "Mink", "ahşap": "Wood", "foşya": "Fuchsia",
};

const kucuk = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/ı̇/g, "i");

export function enColor(color?: string | null): string | null {
  return color ? COLORS[kucuk(color.trim())] ?? null : null;
}

export const enCategory = (slug?: string) => (slug ? EN_CATEGORIES[slug]?.name : undefined);

const MATERIALS: [RegExp, string][] = [
  [/kadife/, "Velvet"], [/peluş|welsoft/, "Plush"], [/şönil|şonil/, "Chenille"], [/tafta/, "Taffeta"], [/bambu/, "Bamboo"],
  [/inci/, "Pearl"], [/kristal/, "Crystal"], [/kehribar/, "Amber-Style"], [/kuka/, "Kuka"], [/dantel/, "Lace"], [/işlemeli/, "Embroidered"],
];

const CONTENTS: [RegExp, string][] = [
  [/kur'?an|kuran/, "Quran"], [/yasin/, "Yasin booklet"], [/seccade|namazlık/, "prayer mat"], [/tesbih|tespih/, "tasbih"],
  [/zikirmatik/, "digital counter"], [/başörtü|eşarp|yazma|tülbent/, "scarf"], [/namaz örtüsü/, "prayer veil"], [/takke/, "prayer cap"],
  [/misvak/, "miswak"], [/esans/, "attar"], [/rahle/, "book stand"],
];

const QURAN: [RegExp, string][] = [
  [/meal/, "with Turkish translation"], [/okunuş/, "with transliteration"], [/tecvid/, "tajweed"], [/gölgeli/, "traceable script"],
  [/fermuar/, "zip case"], [/kılıf/, "with cover"], [/kadife/, "velvet cover"],
];

export function enDetails(p: Product) {
  const ad = kucuk(p.name);
  const set = /set|bohça|çeyiz|kafile/.test(kucuk(`${p.category} ${p.subcategory ?? ""}`)) || /\bset/.test(ad);
  const contents = set ? CONTENTS.filter(([r]) => r.test(ad)).map(([, v]) => v) : [];
  const quran = p.category === "Kur'an-ı Kerim" ? QURAN.filter(([r]) => r.test(ad)).map(([, v]) => v) : [];
  return { set, contents, quran };
}

export function enName(p: Product): string {
  const ad = kucuk(p.name);
  const base = SUB[p.subcategory ?? ""] ?? "Islamic Gift";
  const { set, contents, quran } = enDetails(p);
  const material = !set && /Seccade|Tesbih/.test(p.category) ? MATERIALS.find(([r]) => r.test(ad))?.[1] : undefined;
  let name = material && !base.includes(material) ? `${material} ${base}` : base;
  if (contents.length > 1) name += `: ${contents.slice(0, 4).join(", ")}`;
  if (quran.length) name += ` (${quran.slice(0, 2).join(", ")})`;
  const color = enColor(p.color);
  if (color) name += ` – ${color}`;
  if (p.quantity && p.quantity > 1) name += ` – pack of ${p.quantity}`;
  return name;
}
