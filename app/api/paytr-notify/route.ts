import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { getDocRest, setDocRest, deleteDocRest } from "@/lib/firestoreRest";
import { sendOrderEmails, sendPaymentFailedNotice } from "@/lib/orderEmail";
import { smsIcAnahtar } from "@/lib/icAnahtar";
import { ILK_SIPARIS_KUPONU, ilkSiparisKuponuKesinlestir, ilkSiparisKuponuBirak } from "@/lib/kuponKullanim";

/** Aynı siparişte art arda gelen başarısız denemeler için tek uyarı (sunucu örneği açık kaldıkça) */
const uyarilan = new Set<string>();

export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    const params = new URLSearchParams(body);

    const merchant_oid  = params.get("merchant_oid") ?? "";
    const status        = params.get("status") ?? "";
    const total_amount  = params.get("total_amount") ?? "";
    const hash          = params.get("hash") ?? "";

    const merchant_key  = process.env.PAYTR_MERCHANT_KEY!;
    const merchant_salt = process.env.PAYTR_MERCHANT_SALT!;

    /* Hash doğrula */
    const hash_str = merchant_oid + merchant_salt + status + total_amount;
    const expected = crypto
      .createHmac("sha256", merchant_key)
      .update(hash_str)
      .digest("base64");

    if (expected !== hash) {
      console.error("PayTR notify: hash uyuşmuyor");
      return new NextResponse("PAYTR_HASH_MISMATCH", { status: 400 });
    }

    if (status === "success") {
      // SMS bildirimi gönder (arka planda, hata olsa da devam et)
      // PayTR bildirimi telefon/isim döndürmüyor; checkout anında saklanan kaydı okuyoruz.
      {
        try {
          const takipPath = `siparisTakip/${merchant_oid}`;
          const info = (await getDocRest(takipPath)) as { name?: string; phone?: string; email?: string; address?: string; items?: unknown; total?: number; coupon?: string | null; ortak?: unknown; giftWrap?: boolean; giftNote?: string; isimNotu?: string } | null;

          // Tutar kontrolü: sitenin hesapladığı (toptan kademe + kupon + kargo) tutar ile
          // PayTR'nin tahsil ettiği sipariş tutarı. payment_amount taksit farkı içermez;
          // yoksa total_amount'a düşülür (taksitli ödemede fark çıkabilir).
          const paid     = Number(params.get("payment_amount") || total_amount) / 100;
          const beklenen = typeof info?.total === "number" ? info.total : null;
          const tutarUyumlu = beklenen === null ? null : Math.abs(paid - beklenen) < 0.01;
          if (tutarUyumlu === false) {
            console.error(`PayTR tutar uyuşmazlığı: ${merchant_oid} beklenen ${beklenen} ödenen ${paid}`);
          }

          if (info?.phone) {
            await fetch(`${process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.obrnhomen.com"}/api/send-sms`, {
              method: "POST",
              headers: { "Content-Type": "application/json", "x-ic-anahtar": smsIcAnahtar() },
              body: JSON.stringify({
                type: "order_confirm",
                data: {
                  phone: info.phone,
                  orderId: merchant_oid,
                  name: info.name ?? "",
                  total: (Number(total_amount) / 100).toLocaleString("tr-TR"),
                },
              }),
            }).catch(() => {});
          }

          // Kalıcı sipariş kaydı — daha önce siparisTakip anlık SMS için kullanılıp
          // hemen siliniyordu, hiçbir yerde sipariş geçmişi tutulmuyordu.
          {
            await setDocRest(`siparisler/${merchant_oid}`, {
              orderId: merchant_oid,
              name: info?.name ?? "",
              phone: info?.phone ?? "",
              email: info?.email ?? "",
              address: info?.address ?? "",
              items: info?.items ?? [],
              total: Number(total_amount) / 100,
              odenenTutar: paid,
              beklenenTutar: beklenen,
              tutarUyumlu,
              coupon: info?.coupon ?? null,
              ortak: info?.ortak ?? null,
              giftWrap: info?.giftWrap ?? false,
              giftNote: info?.giftNote ?? "",
              isimNotu: info?.isimNotu ?? "",
              paymentMethod: "kart",
              status: "success",
              paidAt: Date.now(),
            });
          }

          // HOSGELDIN10 kullanıldıysa işaretle (sadece ödeme BAŞARILI olunca; terk edilen ödeme kuponu yakmaz)
          if (info?.coupon === ILK_SIPARIS_KUPONU) {
            await ilkSiparisKuponuKesinlestir(info.email ?? "", info.phone ?? "", merchant_oid);
          }

          // E-posta: mağazaya bildirim + müşteriye onay. info yoksa (PayTR bildirimi tekrarı) gönderilmez.
          if (info) {
            type PItem = { slug?: string; name: string; sku?: string; qty: number; price: number; pack?: number };
            const items = (Array.isArray(info.items) ? info.items : []) as PItem[];
            const kargo = items.find((i) => i.slug === "kargo");
            await sendOrderEmails({
              orderId: merchant_oid,
              method: "kart",
              name: info.name ?? "",
              email: info.email,
              phone: info.phone ?? "",
              address: info.address ?? "",
              lines: items.filter((i) => i.slug !== "kargo"),
              shipping: kargo ? kargo.price : 0,
              coupon: info.coupon ?? null,
              ortak: (info.ortak as { ad: string; komisyonTutari: number } | null) ?? null,
              total: paid,
              giftWrap: info.giftWrap,
              giftNote: info.giftNote,
              isimNotu: info.isimNotu,
              tutarUyumlu,
            });
          } else {
            // Ödeme alındı ama checkout kaydı okunamadı — siparişi kaçırmamak için en azından haber ver
            await sendOrderEmails({
              orderId: merchant_oid,
              method: "kart",
              name: "(müşteri bilgisi okunamadı — PayTR panelinden bakın)",
              phone: "",
              address: "-",
              lines: [],
              shipping: 0,
              total: paid,
              tutarUyumlu,
            });
          }

          if (info) await deleteDocRest(takipPath);
        } catch (err) {
          console.error("siparisTakip okuma hatası:", err);
        }
      }
    } else {
      console.error(`PayTR ödeme başarısız: ${merchant_oid} — durum: ${status}`);
      // Başarısız ödeme HOSGELDIN10 rezervasyonunu serbest bırakır (kupon yanmaz)
      try {
        const info = (await getDocRest(`siparisTakip/${merchant_oid}`)) as { name?: string; email?: string; phone?: string; total?: number; items?: unknown; coupon?: string | null } | null;
        if (info?.coupon === ILK_SIPARIS_KUPONU) await ilkSiparisKuponuBirak(info.email ?? "", info.phone ?? "");

        if (!uyarilan.has(merchant_oid)) {
          uyarilan.add(merchant_oid);
          const items = (Array.isArray(info?.items) ? info.items : []) as { slug?: string; name: string; qty: number }[];
          const gitti = await sendPaymentFailedNotice({
            orderId: merchant_oid,
            name: info?.name ?? "",
            phone: info?.phone ?? "",
            email: info?.email,
            total: typeof info?.total === "number" ? info.total : null,
            urunler: items.filter((i) => i.slug !== "kargo"),
            sebep: params.get("failed_reason_msg") ?? "",
          });
          if (!gitti) uyarilan.delete(merchant_oid);
        }
      } catch (err) {
        console.error("Başarısız ödeme işlenemedi:", err);
      }
    }

    /* PayTR OK beklediğini söyler */
    return new NextResponse("OK", { status: 200 });
  } catch (err) {
    console.error("PayTR notify hatası:", err);
    return new NextResponse("ERROR", { status: 500 });
  }
}
