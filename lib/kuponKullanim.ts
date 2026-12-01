import crypto from "crypto";
import { createDocRest, deleteDocRest, getDocDurumRest } from "@/lib/firestoreRest";

/**
 * "Sadece ilk sipariş" kuponu (HOSGELDIN10) için kullanım defteri.
 *
 * Siparişler dışarıdan okunamaz (firestore.rules), bu yüzden "bu kişi daha önce sipariş verdi mi"
 * diye siparisler'e bakamayız. Onun yerine işaret belgeleri `siparisTakip` koleksiyonuna yazılır
 * (kuralları: herkes oluşturur/tek belge okur/siler, listeleme sadece admin — kural GEVŞETİLMEDİ).
 *
 * Bu koleksiyon istemciye açık olduğu için belge kimlikleri SUNUCUYA ÖZEL ANAHTARLA (HMAC) üretilir:
 * anahtarı bilmeyen biri bir e-posta/telefonun kimliğini hesaplayamaz → o kişinin işaretini
 * silemez, varlığını yoklayamaz, başkası adına sahte işaret yazamaz. Anahtar PAYTR_MERCHANT_KEY'den
 * türer (yeni env değişkeni gerekmez).
 *
 * İki belge türü (mevcut kurallar update'e izin vermediği için durum geçişi yerine ayrı belgeler):
 *  - r-<id>  REZERVASYON: sipariş başlarken "yalnızca oluştur" ile atomik yazılır (yarış durumu kapanır),
 *            ödeme başarısız/terk edilirse silinir, 45 dk sonra eskimiş sayılır.
 *  - k-<id>  KULLANILDI: ödeme başarılı / sipariş kaydedilince yazılır, kalıcıdır.
 *
 * Doğrulanamazsa (Firestore hatası) KUPON REDDEDİLİR — sadece kupon; sipariş kuponsuz sürebilir.
 */
export const ILK_SIPARIS_KUPONU = "HOSGELDIN10";
const ESKIME_MS = 45 * 60_000;

export type KuponDurum = "serbest" | "kullanilmis" | "beklemede" | "dogrulanamadi";

export const KUPON_MESAJLARI: Record<Exclude<KuponDurum, "serbest">, string> = {
  kullanilmis:
    "HOSGELDIN10 kodu yalnızca ilk siparişe özeldir ve bu telefon/e-posta ile daha önce kullanılmış. Kuponu kaldırıp siparişinize devam edebilirsiniz.",
  beklemede:
    "Bu telefon/e-posta ile HOSGELDIN10 kullanan, tamamlanmamış bir sipariş görünüyor. Birkaç dakika sonra tekrar deneyebilir ya da kuponu kaldırıp devam edebilirsiniz.",
  dogrulanamadi:
    "HOSGELDIN10 kuponu şu an doğrulanamadı. Kuponu kaldırıp siparişinize devam edebilir ya da birkaç dakika sonra tekrar deneyebilirsiniz.",
};

function anahtar(): Buffer | null {
  const k = process.env.PAYTR_MERCHANT_KEY || "";
  if (!k) return null;
  return crypto.createHmac("sha256", k).update("kupon-defteri-v1").digest();
}

/** E-posta takma adlarını tek kişi say: +etiket silinir, gmail/googlemail'de noktalar silinir. */
export function epostaNormalize(raw: string): string {
  const e = raw.trim().toLowerCase();
  const at = e.lastIndexOf("@");
  if (at < 1) return "";
  let local = e.slice(0, at).split("+")[0];
  let domain = e.slice(at + 1);
  if (domain === "googlemail.com") domain = "gmail.com";
  if (domain === "gmail.com") local = local.replace(/\./g, "");
  return local && domain ? `${local}@${domain}` : "";
}

/** Telefon: sadece rakam, son 10 hane (+90 / 0 önekinin farkı sayılmaz). */
export function telefonNormalize(raw: string): string {
  const t = raw.replace(/\D/g, "").slice(-10);
  return t.length === 10 ? t : "";
}

function kimlikler(email: string, phone: string): string[] | null {
  const key = anahtar();
  if (!key) return null;
  const h = (tur: string, v: string) => crypto.createHmac("sha256", key).update(`${tur}:${v}`).digest("hex").slice(0, 40);
  const out: string[] = [];
  const e = epostaNormalize(email);
  if (e) out.push(h("e", e));
  const t = telefonNormalize(phone);
  if (t) out.push(h("t", t));
  return out;
}

/**
 * Siparişten ÖNCE çağır: önceki kullanım var mı bak, yoksa rezervasyonu atomik yaz.
 * "serbest" dönerse çağıran ya kesinlestir() ya da birak() yapmak ZORUNDA.
 */
export async function ilkSiparisKuponuAyir(email: string, phone: string, orderId: string): Promise<KuponDurum> {
  const ids = kimlikler(email, phone);
  if (!ids || ids.length === 0) return "dogrulanamadi";
  const alinanlar: string[] = [];
  const geri = async (d: KuponDurum): Promise<KuponDurum> => {
    await Promise.all(alinanlar.map((id) => deleteDocRest(`siparisTakip/r-${id}`)));
    return d;
  };
  for (const id of ids) {
    const k = await getDocDurumRest(`siparisTakip/k-${id}`);
    if (k.durum === "hata") return geri("dogrulanamadi");
    if (k.durum === "var") return geri("kullanilmis");

    const veri = { kupon: ILK_SIPARIS_KUPONU, orderId, ts: Date.now() };
    let r = await createDocRest(`siparisTakip/r-${id}`, veri);
    if (r === "var") {
      const mevcut = await getDocDurumRest(`siparisTakip/r-${id}`);
      if (mevcut.durum === "hata") return geri("dogrulanamadi");
      const ts = mevcut.durum === "var" && typeof mevcut.data.ts === "number" ? mevcut.data.ts : 0;
      if (mevcut.durum === "var" && Date.now() - ts < ESKIME_MS) return geri("beklemede");
      // Eskimiş (terk edilmiş) rezervasyon: sil ve yeniden al
      await deleteDocRest(`siparisTakip/r-${id}`);
      r = await createDocRest(`siparisTakip/r-${id}`, veri);
    }
    if (r === "ok") alinanlar.push(id);
    else return geri(r === "var" ? "beklemede" : "dogrulanamadi");
  }
  return "serbest";
}

/** Sipariş tamamlandı (kart: ödeme başarılı, kapıda: sipariş kaydı): kalıcı işaret yaz, rezervasyonu sil. */
export async function ilkSiparisKuponuKesinlestir(email: string, phone: string, orderId: string): Promise<void> {
  const ids = kimlikler(email, phone);
  if (!ids) return;
  for (const id of ids) {
    const veri = { kupon: ILK_SIPARIS_KUPONU, orderId, kullanildi: Date.now() };
    let r = await createDocRest(`siparisTakip/k-${id}`, veri);
    if (r === "hata") r = await createDocRest(`siparisTakip/k-${id}`, veri); // bir kez daha dene
    // Kalıcı işaret yazılamadıysa rezervasyonu SİLME: 45 dk boyunca kuponu bloklu tutar
    if (r === "hata") continue;
    await deleteDocRest(`siparisTakip/r-${id}`);
  }
}

/** Sipariş tamamlanmadı (ödeme başarısız / hata): rezervasyonu serbest bırak. */
export async function ilkSiparisKuponuBirak(email: string, phone: string): Promise<void> {
  const ids = kimlikler(email, phone);
  if (!ids) return;
  await Promise.all(ids.map((id) => deleteDocRest(`siparisTakip/r-${id}`)));
}
