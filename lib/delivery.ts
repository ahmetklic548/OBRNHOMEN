/**
 * Teslimat süresi — TEK YER. Metinler ve "yetişir mi" hesabı buradan.
 * Hazırlık: stoktaki ürün 1–2 iş gününde kargoya verilir (sözleşmede en geç 3 iş günü, lib/legal.ts).
 * Kargo (HepsiJet): 1–3 iş günü.
 */
export const DELIVERY = {
  /** Kargoya verme — olağan / en geç (iş günü) */
  prepMin: 1,
  prepMax: 2,
  prepWorst: 3,
  /** Kargo teslimat (iş günü) */
  shipMin: 1,
  shipMax: 3,
} as const;

/** Olağan: hazırlık + kargo (en iyi / olağan üst sınır) ve garanti (en kötü) */
/**
 * "Yetişir mi" eşikleri (kullanıcı kararı 2026-11-26): cumartesi sayılır, pazar sayılmaz.
 *  - sipariş günü + 1 gün (yarın)      → WhatsApp'tan yazsın
 *  - 2 gün sonrası                    → büyük ihtimalle elinde
 *  - 3 gün ve sonrası                 → çoğunlukla yetişmiş olur
 */
export const MIN_DAYS_LIKELY = 2;
export const MIN_DAYS_SAFE = 3;

/** Sabit resmi tatiller (ay-gün) */
const RESMI_TATIL = new Set(["1-1", "4-23", "5-1", "5-19", "7-15", "8-30", "10-29"]);
const HICRI = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", { month: "numeric", day: "numeric", timeZone: "UTC" });

function hicri(d: Date) {
  const parts = HICRI.formatToParts(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())));
  const al = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { ay: al("month"), gun: al("day") };
}

/**
 * Resmi tatil mi? Dini bayramlar hicri takvimden (Umm al-Qura) kendiliğinden hesaplanır, arifeler dahil.
 * 2027 tarihleri Diyanet takvimiyle tutuyor; sonraki yıllarda ay görünümü yüzünden 1 gün kayma olabilir.
 */
export function isHoliday(d: Date): boolean {
  if (RESMI_TATIL.has(`${d.getMonth() + 1}-${d.getDate()}`)) return true;
  const { ay, gun } = hicri(d);
  const yarin = hicri(new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1));
  return (
    (ay === 10 && gun <= 3) || (yarin.ay === 10 && yarin.gun === 1) || // Ramazan Bayramı + arife
    (ay === 12 && gun >= 9 && gun <= 13) // Kurban arifesi + bayramı
  );
}

/** Kargo günü: pazartesi–cumartesi, resmi tatil değil */
export const isShipDay = (d: Date) => d.getDay() !== 0 && !isHoliday(d);

/** Bugünden hedef tarihe kaç kargo günü var: pazar ve resmi tatiller sayılmaz. */
export function businessDaysUntil(target: Date, from: Date = new Date()): number {
  const a = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  const b = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  if (b <= a) return 0;
  let n = 0;
  const d = new Date(a);
  while (d < b) {
    d.setDate(d.getDate() + 1);
    if (isShipDay(d)) n++; // pazar ve tatilde kargo yok
  }
  return n;
}

export type Verdict = "guvenli" | "buyukihtimal" | "riskli" | "gecmis";

/** Etkinlik tarihine göre sonuç. Gün sayısı = siparişten etkinliğe kalan iş günü. */
export function verdictFor(days: number): Verdict {
  if (days <= 0) return "gecmis";
  if (days >= MIN_DAYS_SAFE) return "guvenli";
  if (days >= MIN_DAYS_LIKELY) return "buyukihtimal";
  return "riskli";
}
