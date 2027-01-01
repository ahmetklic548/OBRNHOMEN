# Güncel Durum

## Son Oturum — 2026-05-12

### Tamamlanan

**Firebase Auth Düzeltmeleri**
- `signInWithPopup` primary, COOP ortamında `signInWithRedirect` fallback
- Admin layout `useAuth` hook ile yeniden yazıldı (timing sorunu çözüldü)
- `next.config.ts` www redirect kaldırıldı (ERR_TOO_MANY_REDIRECTS fix)
- Vercel env variables eklendi → redeploy yapıldı

**Admin Güvenliği**
- `/admin` sadece `ahmet.klic548@gmail.com` erişebilir
- Navbar'da Admin Panel linki eklendi (altın renkli, sadece admin maile görünür)

**Search Bar**
- `app/components/SearchBar.tsx` — yeni component
- 105 ürün isim + kategori üzerinden anlık filtreleme
- localStorage'dan geçmiş aramalar (bar'a basınca açılır, X ile tek tek silinir)
- Ok tuşu + Enter navigasyonu
- NavbarClient'a eklendi

### Bekleyen

1. **Google Sign-In test** — production'da popup çalışıyor mu kontrol et
2. **Search bar test** — Vercel build başarılı mı, arama çalışıyor mu
3. **Anthropic API kredisi** — sosyal medya üreteci için `console.anthropic.com`
4. **Search Console** — `sitemap.xml` submit et

## 2026-10-28 oturum özeti
- 10'lu kutulu kadife Yasin 11 renk geri (849 TL), 5'li 499 TL, 50'li beyaz geri (OBR-HED-0077)
- Paketli ilanlarda sayaç "paket" sayar, her yerde "5 paket (50 adet)" ([[tasks]])
- Menüde Toptan Sipariş çerçeveli düğme, yatay kaydırma çubuğu inceltildi
- Merchant Center kuruldu (5891264654): feed /api/merchant-feed 644 ürün sorunsuz, ücretsiz iade
- /returns: ücretsiz iade (iade kodu, anlaşmalı kargo), 7 gün geri ödeme
- Yasin+tesbih 9 ilan (OBR-HED-0002..0010) jelatin → tül kese: lib/productCuration.ts TEXT_FIXES, canlıda ([[tasks]]); Trendyol'da da düzeltilecek
- Yarın: Merchant onay kontrolü, Meta katalog, kargo firma adı, IBAN

## Oturum özeti — 16-17 Kasım 2026 (kafile + güvenlik)
- [[Yol 1]] ödeme kuralı: kapora %50, kalan mal hazır olunca (koli ödemeden sonra), hazırlık başlayınca kapora iadesiz. Site/admin/teklif PDF/Rehber güncel.
- Yol 1 + Yol 2 uçtan uca test edildi, test kayıtları silindi. Yeni: "Kafileye umreci listesi (PDF)" (kim ne istedi + tahsilat), Yol 1 koli kartında kafile adı/no.
- Kafilelere 12 düzeltme + 14 ilk mesaj gitti (16.11). Cevap: Marka Tur + Mabsut (teklif gitti), Mebrur (red), Hac Umre İstanbul hoca → HACUMRE10 (%10/%10, komisyon kalsın), Sevr/Beyt otomatik cevap.
- GÜVENLİK: NEXT_PUBLIC_ADMIN_SECRET açıktaydı → admin API'leri Firebase ID token (lib/adminAuth.ts); send-sms iç anahtar; IP sınırı (lib/rateLimit.ts); Firestore kuralları yayınlandı (firestore.rules kopyası repoda).
- [[Kafile paneli]] /kafile-panel?k=… canlı (Ortak Kodları → "Panel linki"). Veri admin Ortak Kodları açıldıkça güncellenir.
- Sırada: Sevr'e mesaj, 19.11 hatırlatma (20 kafile), 20.11 Marka/Mabsut takip, 17 kafile arama — hepsi Masaüstü/OBRNHOMEN Kafile ve Influencer/19 Kasim Hatirlatma ve Arama Listesi.txt. Vercel'de NEXT_PUBLIC_ADMIN_SECRET/ADMIN_SECRET silinebilir.

## 2026-11-30 — Search Console / SEO
- GSC: 736 dizinde değil (584 keşfedildi-taranmadı, 98 tarandı-dizinde değil); 404'ler eski `_next/static` chunk'ları (zararsız); yönlendirme hataları (apex→www) düzelmiş.
- 644 ürünün hepsine koleksiyon sayfalarından iç link zaten var.
- `lib/seo.ts` (8e7bc28, CANLI): başlık+açıklamaya renk/ölçü varyantı eklendi (renk boşsa slug sonundan), bozuk açıklamalar ürün adına düşer.
- Dizin isteği gönderilen 6 ürün: ihram 1250gr, Delâilü'l Hayrât, vakumlu misvak, 12'li zikirmatik, yetişkin ihramı, motivasyon ajandası. Günlük kota ~10.
- Sonraki: 1-2 hafta sonra GSC "kopya" ve "keşfedildi" sayılarını karşılaştır.

## 2026-11-30 — Güven + fiyat işleri (CANLIDA: 2026-12-01 deploy obrnhomen-rucd-mfcm0h0sz, commit c0516ce; HOSGELDIN10 ilk-sipariş kuralı lib/kuponKullanim.ts: siparisTakip defteri, HMAC kimlik (PAYTR_MERCHANT_KEY türevi), atomik r-/k- belgeleri, fail-closed, 45dk rezervasyon; blog koleksiyon linkleri slug olarak düzeltildi)
- Site indirimi %5 → %0 (DISCOUNT_PERCENT=0): site fiyatı = Trendyol fiyatı. OBR-HED-0047/0048 override 900 / 2700 (gösterilen fiyat aynı kaldı).
- Adet kademeleri (lib/pricing.ts WHOLESALE_TIERS): 2→%2, 3→%3, 5→%4, 10→%5, 25→%10, 50→%15, 100→%20.
- Ürün sayfasında paketli ürünlerde "Adet fiyatı".
- Yorum sistemi: sahte localStorage yorumları kaldırıldı. Yorumlar data/reviews.json'dan (Trendyol + onaylı site yorumu), JSON-LD aggregateRating sadece gerçek yorum varsa. Admin > Siparişler > teslim edilmiş siparişleri seç > "Yorum isteği maili" → müşteriye imzalı /yorum bağlantısı (lib/yorum.ts HMAC, PAYTR_MERCHANT_KEY). Gelen yorum mağaza mailine düşer → onayla → reviews.json'a ekle → deploy.
- EN sayfalar: "shipping included/worldwide" kaldırıldı, teslim İstanbul'da (ihracat kuralı).
- AÇIK: HOSGELDIN10 "sadece ilk sipariş" sunucuda zorlanmıyor (siparişler anonim okunamaz); Trendyol yorumlarının içe aktarımı (satıcı API'sinde yorum yok → panel dışa aktarımı/elle); vergi no/unvan.

## 2026-12-01 — Deploy bilgisi düzeltmesi
- `git push origin main` Vercel Git bağlantısıyla OTOMATİK production build tetikliyor (CLAUDE.md "push deploy etmez" notu yanlış). Sonuç: push + `npx vercel --prod` = iki production deploy; biri hata verirse (ör. Google Fonts "lora" geçici indirme hatası) canlı alias eskisinde kalır, bozulmaz.
- HOSGELDIN10 eski sha256 işaretleri (hg10-e-/hg10-t-) yalnızca ~15 dk canlıydı (13:05-13:20 TR); o aralıkta HOSGELDIN10 siparişi YOKTU (mail kontrol) → geçiş gerekmedi.

## Oturum özeti — 2026-12-08
- Site ikonu (sekme, telefon ana ekran, Google logo dosyası) Kâbe işaretine çevrildi, canlıda ([[tasks]])

## 2026-12-09 — Toptan katalog
- Sitenin maille yolladığı EN/FR katalog artık fiyatsız (commit 3018629); form sonrası Spam/Promotions uyarısı.

## 2026-12-09 Merchant feed iyileştirmesi (CANLIDA, 3ce17d9)
- /api/merchant-feed: renk varyantları `item_group_id` ile gruplandı (58 grup / 261 ürün; rengi dolu+farklı olanlar, boşsa addan çıkarılır), gruplu ürünlerde renk başlığa eklenir, başlık kelime sınırında kesilir.
- `data/feed-titles.json`: 10 ürüne kısa feed başlığı (sadece feed, site sayfaları aynı).
- Bulgu: Merchant Kasım 148 tıklama/72,6 bin gösterim (TO %0,2). Sesli seccade (2.499,99 ₺) ve gölgeli rahle Kur'an (1.299,99 ₺) piyasanın 2-4 katı; fiyat kararı patronda BEKLİYOR. Fotoğraflar Trendyol CDN'den (dsmcdn), değişim için yeni foto lazım.
- Takip: 1-2 hafta sonra Merchant Center'da tıklama/TO ve "onaylanmamış" ürün sayısını karşılaştır.

## 2026-12-14 — Kur'an kategorileri + Vercel depolama (CANLIDA, commit 981335f)
- Çanta boy Kur'an ve çanta/orta boy Kur'an setleri "Mini Kuran" altından ayrıldı: `scripts/classify.mjs` (export classify), yeni alt kategoriler "Çanta Boy" (Kur'an-ı Kerim) ve "Çanta & Orta Boy Kuran Setleri" (Hediyelik Setler); `data/categories.json`, `lib/en.ts`, `lib/ar.ts`, `app/hediyelik-hazirla/page.tsx` güncellendi. 21 üründe sadece alt kategori değişti (HED-0034..0040, 0052..0057, KUR-0202..0208, KUR-0211); SKU, fiyat, stok aynı.
- Vercel ak-5bd55798 Deployment Storage dolmuştu: 7 eski deployment silindi (quentr, fitness-coach, obrnhomen eski, vitrin-studio); her projenin en yeni ve tüm obrnhomen-rucd deployment'ları duruyor. Deploy sonrası ana sayfa, /toptan, /koleksiyon 200.
- AÇIK: `?alt=Çanta Boy` URL'si sunucu tarafında filtrelemiyor gibi (başka KUR ürünleri de görünüyor), menüden elle kontrol edilecek.
- Katalog kodu (PM-05, HS-23...) ↔ site SKU (OBR-...) eşleştirme için `Desktop\Claude\02 Skill ve Araçlar\kod-ara\kod.py` aracı var. Siteye kod eşleme eklenmedi; kullanıcı kararı: yanıtlarda kodlar parantezle açıklanacak.
- OBR-HED-0035 (Furkan Neşriyat, çanta boy bilgisayar hatlı kadife Kur'an seti, 499 ₺): Hafs/Osmani bilgisi üründe yok, elle teyit gerekiyor (Kuveyt müşterisi sordu).

## 2026-12-26 — Sepet düzeltmesi + analitik (CANLIDA, commit abad499)
- Sepet çekmecesi: ürün listesi ezilmesi düzeltildi; kargo, "bedava kargoya X ₺" ve toplam sepette.
- Vercel Web Analytics açıldı (`app/layout.tsx`).
- Kargo ücreti 200 → 350 ₺ (patron onayı 26.12), canlıda.
- Vercel ISR Reads 1,04M / 1M (limit aşıldı). Reklam şimdilik başlatılmayacak (patron kararı).
- Sepette bedava kargo çubuğu + 'Yanına ekleyin' önerileri (/api/sepet-oneri), indirim penceresi sepet açıkken çıkmıyor, paylaşım görseli hatası giderildi (CANLIDA).

## 2026-12-30 — Trendyol benzeri tasarım + kafile/güvenlik (CANLIDA, e456a39)
- Ürün sayfası: galeri (küçük resimli), renk küçük resimleri, teslim kutusu (resmi + dini tatil atlanır, lib/delivery.ts), telefonda sabit satın alma çubuğu.
- Liste: renk/fiyat/isme özel filtresi; kartta yorum puanı, renk sayısı, kargo bedava.
- Ana sayfa: yuvarlak kategoriler, üç kare vitrin kartı, ince güven satırı, en çok değerlendirilenler, son bakılanlar, üçlü tanıtım. Koyu toptan şeridi kaldırıldı.
- KAF-0014..0019, set açıklamaları, güvenlik başlıkları, 404 yönlendirmeleri.
- Kontrol edilecek: indirim penceresinin telefonda görünümü (düzeltildi, gözle görülmedi).

## 1 Ocak 2027 yayını
- Kart ödemesi başarısız olunca obrnhomen.destek'e uyarı maili (ad, telefon, tutar, PayTR sebebi): `app/api/paytr-notify`, `lib/orderEmail.ts`.
- İsme özel ürün sayfasında isim önizlemesi, yazılan isim ödeme sayfasına taşınıyor: `app/components/IsimOnizleme.tsx`.
- `/koleksiyon/Hediyelik%20Set` yönlendirmesi.
- Analiz: son başarılı sipariş 18.12; 31.12'de 20.535 TL'lik ödeme 3 kez başarısız. Katalog bildirimleri destek kutusuna geliyor.
