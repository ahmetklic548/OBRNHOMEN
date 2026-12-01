import crypto from "crypto";
import { getDocRest, setDocRest } from "@/lib/firestoreRest";

/**
 * "Sadece ilk sipariş" kuponu (HOSGELDIN10) için kullanım defteri.
 *
 * Siparişler dışarıdan okunamaz (firestore.rules), bu yüzden "bu kişi daha önce sipariş verdi mi"
 * diye siparisler'e bakamayız. Onun yerine kullanım işareti ayrı belgelere yazılır:
 * e-posta ve telefon için ayrı ayrı, kimlik = sha256 (ham e-posta/telefon saklanmaz).
 * Belgeler `siparisTakip` koleksiyonuna gider: kuralları zaten sunucunun oluşturmasına ve
 * tek belgeyi okumasına izin veriyor, listeleme sadece admin — yani kural gevşetilmedi.
 *
 * Kontrol HATA VERİRSE kupon geçerli sayılır (fail-open): kupon denetimi yüzünden satış kaçmasın.
 */
export const ILK_SIPARIS_KUPONU = "HOSGELDIN10";

function kimlikler(email: string, phone: string): string[] {
  const out: string[] = [];
  const e = email.trim().toLowerCase();
  if (e.includes("@")) out.push(`hg10-e-${crypto.createHash("sha256").update(e).digest("hex").slice(0, 40)}`);
  const t = phone.replace(/\D/g, "").slice(-10); // +90 / 0 öneki farkı olmasın
  if (t.length === 10) out.push(`hg10-t-${crypto.createHash("sha256").update(t).digest("hex").slice(0, 40)}`);
  return out;
}

/** Bu e-posta veya telefonla kupon daha önce kullanıldı mı? Okunamazsa false. */
export async function ilkSiparisKuponuKullanildi(email: string, phone: string): Promise<boolean> {
  try {
    for (const id of kimlikler(email, phone)) {
      if ((await getDocRest(`siparisTakip/${id}`)) !== null) return true;
    }
  } catch (err) {
    console.error("Kupon kullanım kontrolü hatası (kupon geçerli sayıldı):", err);
  }
  return false;
}

/** Sipariş tamamlanınca (kart: ödeme başarılı, kapıda: kayıt) kullanımı işaretle. */
export async function ilkSiparisKuponuIsaretle(email: string, phone: string, orderId: string): Promise<void> {
  try {
    for (const id of kimlikler(email, phone)) {
      await setDocRest(`siparisTakip/${id}`, { kupon: ILK_SIPARIS_KUPONU, orderId, kullanildi: Date.now() });
    }
  } catch (err) {
    console.error("Kupon kullanım işareti yazılamadı:", err);
  }
}

export const KUPON_KULLANILDI_MESAJI =
  "HOSGELDIN10 kodu yalnızca ilk siparişe özeldir ve bu telefon/e-posta ile daha önce kullanılmış. Kuponu kaldırıp siparişinize devam edebilirsiniz.";
