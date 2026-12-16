import { NextRequest, NextResponse } from "next/server";
import { sinirAsildi, COK_ISTEK } from "@/lib/rateLimit";
import { setDocRest } from "@/lib/firestoreRest";
import { computeOrder, readCustomer } from "@/lib/order";
import { sendOrderEmails } from "@/lib/orderEmail";
import { ILK_SIPARIS_KUPONU, ilkSiparisKuponuAyir, ilkSiparisKuponuBirak, ilkSiparisKuponuKesinlestir, KUPON_MESAJLARI } from "@/lib/kuponKullanim";
import { COD_ENABLED } from "@/lib/pricing";

/**
 * Kapıda ödemeli sipariş. Tutar sunucuda hesaplanır (+70 ₺ kapıda ödeme bedeli).
 * Sipariş müşterinin son adımda gönderdiği WhatsApp mesajıyla kesinleşir; Firestore kaydı
 * admin paneli için en iyi çaba ile yazılır (yazılamazsa sipariş WhatsApp'ta yine eksiksizdir).
 */
export async function POST(req: NextRequest) {
  if (!COD_ENABLED) return NextResponse.json({ error: "Kapıda ödeme şu an kapalı. Lütfen kartla ödemeyi seçin." }, { status: 403 });
  if (sinirAsildi(req, "order-cod", 5, 10 * 60_000)) return NextResponse.json(COK_ISTEK, { status: 429 });
  let kuponAyrildi: { email: string; phone: string } | null = null;
  try {
    const body = await req.json();
    const customer = readCustomer(body);
    if (!customer.name || !customer.phone || !customer.address) {
      return NextResponse.json({ error: "Lütfen ad, telefon ve adres bilgilerini doldurun." }, { status: 400 });
    }

    const order = await computeOrder(body.items, body.coupon, true);
    if ("error" in order) return NextResponse.json({ error: order.error }, { status: 400 });

    const orderId = `KO${Date.now()}`;

    /* HOSGELDIN10 sadece ilk sipariş: önceki kullanımı kontrol et + rezervasyonu atomik al */
    if (order.coupon === ILK_SIPARIS_KUPONU) {
      const durum = await ilkSiparisKuponuAyir(customer.email, customer.phone, orderId);
      if (durum !== "serbest") return NextResponse.json({ error: KUPON_MESAJLARI[durum] }, { status: 400 });
      kuponAyrildi = { email: customer.email, phone: customer.phone };
    }

    const saved = await setDocRest(`siparisler/${orderId}`, {
          orderId,
          ...customer,
          items: order.lines,
          total: order.total,
          beklenenTutar: order.total,
          coupon: order.coupon,
          ortak: order.ortak,
          codFee: order.codFee,
          shipping: order.shipping,
          paymentMethod: "kapida-odeme",
          status: "kapida-odeme",
          paidAt: Date.now(),
    });

    // Kupon siparişe uygulandı (kayıt yazılamasa bile sipariş WhatsApp'ta kesinleşir) → kalıcı işaretle
    if (kuponAyrildi) {
      await ilkSiparisKuponuKesinlestir(kuponAyrildi.email, kuponAyrildi.phone, orderId);
      kuponAyrildi = null;
    }

    await sendOrderEmails({
      orderId,
      method: "kapida",
      ...customer,
      lines: order.lines,
      shipping: order.shipping,
      codFee: order.codFee,
      discountAmount: order.discountAmount,
      coupon: order.coupon,
      ortak: order.ortak,
      total: order.total,
    });

    return NextResponse.json({ orderId, saved, ...order });
  } catch (err) {
    console.error("Kapıda ödeme hatası:", err);
    if (kuponAyrildi) await ilkSiparisKuponuBirak(kuponAyrildi.email, kuponAyrildi.phone);
    return NextResponse.json({ error: "Sunucu hatası. Lütfen tekrar deneyin ya da WhatsApp'tan yazın." }, { status: 500 });
  }
}
