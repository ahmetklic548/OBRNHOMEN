import type { Product } from "@/lib/products";

/** Vitrine française : noms et caractéristiques sont générés à partir des données turques du produit (aucune information inventée). */

export const FR_CATEGORIES: Record<string, { name: string; text: string }> = {
  "seccade": { name: "Tapis de prière", text: "Tapis de prière turcs en velours, peluche, chenille et brodés, en formats classiques et grands formats." },
  "tesbih": { name: "Tasbih / Chapelets", text: "Tasbih en perles de verre, cristal, style ambre et kuka, ainsi que compteurs de tawaf à 7 grains." },
  "hac-umre-kafile-setleri": { name: "Coffrets Hajj & Omra pour groupes", text: "Coffrets cadeaux prêts à l'emploi pour les groupes de pèlerins." },
  "hediyelik-setler": { name: "Coffrets cadeaux", text: "Coffrets Yasin & tasbih, mini Corans et coffrets foulards pour le mawlid, les mariages et l'Aïd." },
  "ceyiz-bohca-setleri": { name: "Coffrets de mariage et de prière", text: "Coffrets de prière en boîte ou emballés pour les mariés et les familles." },
  "kuran-i-kerim": { name: "Saint Coran", text: "Corans en formats poche, sac, moyen et grand." },
  "yasin-dini-kitaplar": { name: "Yasin & livres islamiques", text: "Livrets Yasin, livres d'apprentissage et recueils d'invocations." },
  "ihram-hac-malzemeleri": { name: "Ihram & articles de Hajj", text: "Ihram, ceintures d'ihram et produits d'hygiène non parfumés." },
  "misvak-esans-surme": { name: "Siwak, parfums & khôl", text: "Siwak (misvak), parfums concentrés (attar) et khôl." },
  "zikirmatik": { name: "Compteurs numériques de dhikr", text: "Compteurs électroniques pour le doigt ou en forme de bague." },
  "namaz-elbisesi-tesettur": { name: "Robes de prière pour femmes", text: "Robes de prière, bonnets et manchettes." },
  "takke-yuzuk": { name: "Calottes de prière & bagues", text: "Calottes de prière (kufi) et bagues." },
  "esarp-yazma-ortu": { name: "Foulards & voiles de prière", text: "Foulards et voiles de prière." },
  "hediyelik-esya-dekor": { name: "Cadeaux & décoration", text: "Pièces décoratives et cadeaux pour enfants." },
};

const SUB: Record<string, string> = {
  "Orta Boy": "Coran format moyen", "Çanta Boy": "Coran format sac (12 x 17 cm)", "Çanta & Orta Boy Kuran Setleri": "Coffret Coran format sac et moyen",
  "Meal & Tefsir": "Coran avec traduction et tafsir", "Seccade Setleri": "Coffret tapis de prière",
  "Cami & Rahle Boy": "Grand Coran (mosquée / pupitre)", "Yasin & Tesbih Setleri": "Coffret Yasin & tasbih",
  "Çift Parça Namaz Elbisesi": "Robe de prière deux pièces", "Mini Kuran & Tesbih Setleri": "Coffret mini Coran & tasbih",
  "Kadife, Tafta & Peluş Seccade": "Tapis de prière", "İbadet & Namaz Setleri": "Coffret de prière", "Gelin & Damat Bohçası": "Coffret cadeau mariés",
  "İnci & Cam Tesbih": "Tasbih en perles", "Diğer Kur'an-ı Kerimler": "Saint Coran", "Yasin & Cüz": "Livret Yasin / Juz",
  "Elifba & Eğitim": "Livre d'apprentissage du Coran", "Mevlid & Diğer Kitaplar": "Livre islamique", "Tavaf & Dağıtmalık Tesbih": "Tasbih de tawaf / à offrir",
  "Başörtü & Tesbih Setleri": "Coffret foulard & tasbih", "Hafız Boy": "Coran format hafiz", "Cevşen & Dua Kitapları": "Livre d'invocations (dua)",
  "Kehribar, Kuka & Erkek Tesbih": "Tasbih pour homme", "Zikirmatik & Tesbih Setleri": "Coffret compteur & tasbih", "Şönil & Halı Seccade": "Tapis de prière",
  "Cep & Seyahat Seccadesi": "Tapis de prière de poche / voyage", "Simli Goblen Seccade": "Tapis de prière tapisserie à fil métallisé", "Diğer Seccadeler": "Tapis de prière",
  "20 Kişilik Setler": "Coffret Hajj & Omra pour 20 personnes", "Namaz & Mevlüt Örtüsü": "Voile de prière", "Misvak": "Siwak", "Eşarp": "Foulard",
  "Erkek İhram": "Ihram pour homme", "30–40 Kişilik Setler": "Coffret Hajj & Omra pour groupe (30–40)", "Çocuk Seccadesi": "Tapis de prière pour enfant",
  "Dijital Zikirmatik": "Compteur numérique de dhikr", "Taşlı & Süslü Zikirmatik": "Compteur de dhikr décoré", "İhram Kemeri": "Ceinture d'ihram",
  "50 Kişi ve Üzeri": "Coffret Hajj & Omra pour groupe (50+)", "Dekor & Biblo": "Pièce décorative", "Çocuk Hediyelikleri": "Cadeau pour enfant",
  "Cep Boy": "Coran format poche", "Kokusuz Bakım": "Produit d'hygiène non parfumé", "Patik, Çorap & Atlet": "Chaussettes et sous-vêtements de Hajj", "Yüzük": "Bague",
  "Kristal Tesbih": "Tasbih en cristal", "Tek Parça & Pratik Namaz Elbisesi": "Robe de prière une pièce", "Bone & Kolluk": "Bonnet sous-foulard et manchettes",
  "Dağıtmalık Yazma & Eşarp": "Foulard à offrir", "Çocuk İhramı": "Ihram pour enfant", "Takke": "Calotte de prière", "Esans": "Parfum concentré (attar)", "Sürme": "Khôl",
  "Diğer Hediyelik Setler": "Coffret cadeau", "Kına & Diğer": "Article cadeau",
};

const COLORS: Record<string, string> = {
  "çok renkli": "Multicolore", "karışık": "Couleurs assorties", "karışık renk": "Couleurs assorties", "karışık renkler": "Couleurs assorties", "karma renk": "Couleurs assorties",
  "beyaz": "Blanc", "siyah": "Noir", "gri": "Gris", "koyu gri": "Gris foncé", "füme": "Gris fumé", "yeşil": "Vert", "haki": "Kaki", "pembe": "Rose",
  "pudra": "Rose poudré", "açık pudra": "Rose poudré clair", "lacivert": "Bleu marine", "mavi": "Bleu", "koyu mavi": "Bleu foncé", "saks mavi": "Bleu roi",
  "bebe mavi": "Bleu bébé", "bebemavi": "Bleu bébé", "indigo mavi": "Indigo", "mor": "Violet", "mürdüm": "Prune", "eflatun": "Lilas", "altın": "Or",
  "gold": "Or", "gümüş": "Argent", "bordo": "Bordeaux", "kırmızı": "Rouge", "kahverengi": "Marron", "krem": "Crème", "bej": "Beige", "sarı": "Jaune",
  "turuncu": "Orange", "vizon": "Vison", "ahşap": "Bois", "foşya": "Fuchsia",
};

const kucuk = (s: string) => s.toLocaleLowerCase("tr-TR").replace(/ı̇/g, "i");

export function frColor(color?: string | null): string | null {
  return color ? COLORS[kucuk(color.trim())] ?? null : null;
}

export const frCategory = (slug?: string) => (slug ? FR_CATEGORIES[slug]?.name : undefined);

const MATERIALS: [RegExp, string][] = [
  [/kadife/, "velours"], [/peluş|welsoft/, "peluche"], [/şönil|şonil/, "chenille"], [/tafta/, "taffetas"], [/bambu/, "bambou"],
  [/inci/, "perles"], [/kristal/, "cristal"], [/kehribar/, "style ambre"], [/kuka/, "kuka"], [/dantel/, "dentelle"], [/işlemeli/, "brodé"],
];

const CONTENTS: [RegExp, string][] = [
  [/kur'?an|kuran/, "Coran"], [/yasin/, "livret Yasin"], [/seccade|namazlık/, "tapis de prière"], [/tesbih|tespih/, "tasbih"],
  [/zikirmatik/, "compteur numérique"], [/başörtü|eşarp|yazma|tülbent/, "foulard"], [/namaz örtüsü/, "voile de prière"], [/takke/, "calotte de prière"],
  [/misvak/, "siwak"], [/esans/, "attar"], [/rahle/, "pupitre"],
];

const QURAN: [RegExp, string][] = [
  [/meal/, "avec traduction turque"], [/okunuş/, "avec translittération"], [/tecvid/, "tajwid"], [/gölgeli/, "écriture à décalquer"],
  [/fermuar/, "étui zippé"], [/kılıf/, "avec housse"], [/kadife/, "housse en velours"],
];

export function frDetails(p: Product) {
  const ad = kucuk(p.name);
  const set = /set|bohça|çeyiz|kafile/.test(kucuk(`${p.category} ${p.subcategory ?? ""}`)) || /\bset/.test(ad);
  const contents = set ? CONTENTS.filter(([r]) => r.test(ad)).map(([, v]) => v) : [];
  const quran = p.category === "Kur'an-ı Kerim" ? QURAN.filter(([r]) => r.test(ad)).map(([, v]) => v) : [];
  return { set, contents, quran };
}

export function frName(p: Product): string {
  const ad = kucuk(p.name);
  const base = SUB[p.subcategory ?? ""] ?? "Article islamique";
  const { set, contents, quran } = frDetails(p);
  const material = !set && /Seccade|Tesbih/.test(p.category) ? MATERIALS.find(([r]) => r.test(ad))?.[1] : undefined;
  let name = material && !base.toLowerCase().includes(material) ? `${base} en ${material}` : base;
  if (contents.length > 1) name += ` : ${contents.slice(0, 4).join(", ")}`;
  if (quran.length) name += ` (${quran.slice(0, 2).join(", ")})`;
  const color = frColor(p.color);
  if (color) name += ` – ${color}`;
  if (p.quantity && p.quantity > 1) name += ` – lot de ${p.quantity}`;
  return name;
}
