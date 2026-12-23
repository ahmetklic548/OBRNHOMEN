// Yurt dışı alıcılar için EN/FR blog yazıları. Fiyat/MOQ uydurma yok:
// sadece sitedeki gerçek bilgiler (karışık sipariş, toplam minimum yok, özel etiket,
// 24 saatte proforma, %50 kapora, kataloglar e-posta ile).

export type IntlLang = "en" | "fr" | "ar";

export interface IntlPost {
  slug: string;
  lang: IntlLang;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string;
}

export const INTL_UI: Record<IntlLang, {
  blog: string; home: string; homeHref: string; wholesaleHref: string; cta: string; ctaBtn: string;
  waText: string; read: string; all: string; blogTitle: string; blogDesc: string; blogH1: string; blogSub: string;
}> = {
  en: {
    blog: "Blog", home: "Home", homeHref: "/en", wholesaleHref: "/en/wholesale",
    cta: "Shop owner or reseller? Get our wholesale catalogues by e-mail. Mixed orders welcome, private label available.",
    ctaBtn: "Get the catalogues",
    waText: "Hello OBRNHOMEN, I'm writing from abroad about wholesale. Country:\nProducts:\nQuantity:",
    read: "min read", all: "← All articles",
    blogTitle: "Wholesale Guides | Islamic Gifts from Turkey – OBRNHOMEN",
    blogDesc: "Practical guides for shops and resellers importing prayer mats, tasbih, Qurans and Ramadan, Hajj & Umrah gift sets from Istanbul.",
    blogH1: "Wholesale guides", blogSub: "Practical notes for shops importing Islamic gifts from Istanbul.",
  },
  fr: {
    blog: "Blog", home: "Accueil", homeHref: "/fr", wholesaleHref: "/fr",
    cta: "Boutique ou revendeur ? Recevez nos catalogues grossiste par e-mail. Commandes mixtes bienvenues, marque blanche possible.",
    ctaBtn: "Recevoir les catalogues",
    waText: "Bonjour OBRNHOMEN, je vous écris de l'étranger pour une commande en gros. Pays :\nProduits :\nQuantités :",
    read: "min de lecture", all: "← Tous les articles",
    blogTitle: "Guides grossiste | Articles islamiques de Turquie – OBRNHOMEN",
    blogDesc: "Guides pratiques pour les boutiques et revendeurs qui importent tapis de prière, tasbihs, Corans et coffrets Ramadan, Hajj & Omra depuis Istanbul.",
    blogH1: "Guides grossiste", blogSub: "Conseils pratiques pour importer des articles islamiques depuis Istanbul.",
  },
  ar: {
    blog: "المدونة", home: "الرئيسية", homeHref: "/ar", wholesaleHref: "/ar/wholesale",
    cta: "صاحب محل أو موزّع؟ احصل على كتالوجات الجملة عبر البريد. الطلبات المتنوعة مرحّب بها والعلامة الخاصة متاحة.",
    ctaBtn: "احصل على الكتالوجات",
    waText: "السلام عليكم OBRNHOMEN، أكتب من خارج تركيا بخصوص طلب جملة.\nالبلد:\nالمنتجات:\nالكمية:",
    read: "دقائق قراءة", all: "← جميع المقالات",
    blogTitle: "أدلة الجملة | هدايا إسلامية من تركيا – OBRNHOMEN",
    blogDesc: "أدلة عملية للمحلات والموزعين الذين يستوردون سجاجيد الصلاة والمسابح والمصاحف وأطقم هدايا رمضان والحج والعمرة من إسطنبول.",
    blogH1: "أدلة الجملة", blogSub: "ملاحظات عملية للمحلات التي تستورد الهدايا الإسلامية من إسطنبول.",
  },
};

export const INTL_POSTS: IntlPost[] = [
  {
    slug: "hajj-umrah-gift-sets-wholesale-from-turkey",
    lang: "en",
    title: "Hajj and Umrah Gift Sets Wholesale from Turkey",
    excerpt: "Ready group packs for 20 to 100 pilgrims from Istanbul: what is inside, how to order, payment and handover.",
    date: "2026-12-11",
    readTime: "3",
    content: `
OBRNHOMEN is a store in Istanbul (Mahmutpaşa, Fatih) that supplies Hajj and Umrah gift sets to travel agencies, shops, mosques and families, in Turkey and abroad.

## What is in a group set

We offer ready packs for 20, 30, 40, 50 and 100 people. Contents differ from pack to pack and can include:
- prayer mats
- scarves for women
- tasbih (prayer beads)
- prayer caps for men
- attar and rings

Ask for the exact contents and current photos of the pack you choose.

## Names and logos

Name or logo printing and private-label packaging are available for gift sets, boxes and bags. Quantity, preparation time and price are confirmed in your quote.

## How to order

Send your country, the number of pilgrims and your date on WhatsApp (+90 531 955 68 30). You receive a proforma in USD or EUR within 24 hours. Payment is by international bank transfer: 50% deposit, balance before shipment.

## Shipping

We usually hand the goods to your forwarder in Istanbul. On request we can arrange shipping abroad, quoted separately. Import duties and taxes are paid by the buyer.
    `,
  },
  {
    slug: "coffrets-hajj-omra-en-gros-turquie",
    lang: "fr",
    title: "Coffrets cadeaux Hajj et Omra en gros depuis la Turquie",
    excerpt: "Lots prêts pour 20 à 100 pèlerins depuis Istanbul : contenu, commande, paiement et remise des marchandises.",
    date: "2026-12-11",
    readTime: "3",
    content: `
OBRNHOMEN est un magasin à Istanbul (Mahmutpaşa, Fatih) qui fournit des coffrets cadeaux Hajj et Omra aux agences de voyage, boutiques, mosquées et familles, en Turquie et à l'étranger.

## Que contient un lot de groupe

Nous proposons des lots prêts pour 20, 30, 40, 50 et 100 personnes. Le contenu varie d'un lot à l'autre et peut comprendre :
- des tapis de prière
- des foulards pour femmes
- des tasbihs (chapelets)
- des calottes pour hommes
- des parfums attar et des bagues

Demandez le contenu exact et des photos récentes du lot choisi.

## Noms et logos

L'impression de noms ou de logos et l'emballage à votre marque sont possibles pour les coffrets, boîtes et sacs. La quantité, le délai et le prix sont confirmés dans votre devis.

## Comment commander

Envoyez votre pays, le nombre de pèlerins et la date souhaitée sur WhatsApp (+90 531 955 68 30). Vous recevez une facture proforma en USD ou EUR sous 24 heures. Paiement par virement international : 50 % d'acompte, le solde avant l'expédition.

## Livraison

Nous remettons généralement les marchandises à votre transitaire à Istanbul. Sur demande, nous organisons l'envoi à l'étranger, avec un devis séparé. Les droits et taxes d'importation sont à la charge de l'acheteur.
    `,
  },
  {
    slug: "how-to-buy-prayer-mats-wholesale-from-turkey",
    lang: "en",
    title: "How to Buy Prayer Mats Wholesale from Turkey",
    excerpt: "What shops should check before importing Turkish prayer rugs: types, sizes, packing, samples, payment and shipping.",
    date: "2026-11-25",
    readTime: "4",
    content: `
Turkey is one of the main sources of prayer mats (sajadah) for shops in Europe, Africa and the Middle East. Buying wholesale from Istanbul is simple if you know what to ask for.

## 1. Know the types you want to stock

Most shops mix a few types so every customer budget is covered:
- **Velvet and plush prayer rugs:** soft, the classic best seller, often sold in gift boxes.
- **Chenille and embroidered rugs:** a more premium look for gifts.
- **Large sizes (80×120 cm):** popular for mosques, families and Ramadan gifts.
- **Plain and patterned designs:** ask which colours are in stock before you order.

## 2. Ask for mixed orders

You do not have to fill a whole order with one product. At OBRNHOMEN mixed orders are welcome: prayer mats together with tasbih, Qurans, attar or gift sets in one shipment. There is no minimum total, which makes a first test order easy.

## 3. Check packing and branding

Ask how products are packed (boxes, organza bags, shrink wrap) and whether private label is available if you want your own brand on the packaging.

## 4. Payment and proforma

A normal process: you send product codes and quantities, you receive a proforma invoice with prices in USD or EUR, and production or preparation starts after a deposit. We work with a 50% deposit and send the proforma within 24 hours.

## 5. Shipping

For small orders (a few cartons), express or postal services work. For pallets or a full shipment, freight by sea or air is cheaper per kilo. Shipping cost depends on your country and total weight, so ask for a quote together with your product list.

## Next step

Send us the products and quantities you are considering, together with your country, and we will prepare a proforma and a shipping estimate.
`,
  },
  {
    slug: "ramadan-gift-sets-wholesale-guide",
    lang: "en",
    title: "Ramadan and Eid Gift Sets: A Wholesale Buying Guide for Shops",
    excerpt: "How to plan Ramadan and Eid gift stock: what sells, when to order and how to keep a small first order.",
    date: "2026-11-25",
    readTime: "4",
    content: `
Ramadan and Eid are the busiest weeks of the year for Islamic gift shops. Stock needs to be ordered weeks ahead, because production, packing and shipping all take time.

## What sells every year

- **Yasin and tasbih sets** in organza bags or boxes, easy to give in bulk.
- **Prayer mat and tasbih sets** for family gifts.
- **Mini Quran sets** and Quran with velvet or boxed covers.
- **Attar (alcohol-free) and miswak** as small add-on gifts at the counter.

## Plan your order timeline

Start talking to your supplier at least two months before Ramadan. Work backwards from the date you want the goods in your shop: add time for your customs clearance, shipping, and the order preparation after the deposit.

## Start with a mixed test order

If you are new to a supplier, begin with a mixed order of several set types. You can see quality, packing and delivery time with limited risk, and repeat the best sellers.

## Group and bulk sets

For mosques, associations and Hajj or Umrah groups we prepare ready gift sets for 20 to 100 pilgrims, packed per person. Ask for the group set catalogue.

## How to order from OBRNHOMEN

1. Fill in the catalogue form on our wholesale page.
2. Send product codes and quantities on WhatsApp or e-mail.
3. Receive your proforma (USD or EUR) within 24 hours with a shipping estimate.
4. Pay the 50% deposit and we prepare your order.
`,
  },
  {
    slug: "importing-islamic-gifts-from-turkey-to-africa",
    lang: "en",
    title: "Importing Islamic Gifts from Turkey to West Africa: A Practical Checklist",
    excerpt: "Documents, payment, shipping and import duty points for shops in Senegal and other West African markets.",
    date: "2026-11-25",
    readTime: "5",
    content: `
Many shops in West Africa buy prayer mats, tasbih and gift sets from Istanbul. The steps are the same in most countries, but duties and checks differ, so confirm the details with your local customs agent.

## Documents you will need

- **Commercial invoice** (English or French) with product description and HS code.
- **Packing list** with weights and number of cartons.
- **Certificate of origin** if your importer needs it for duty rates.

## Duties and taxes

Import duty, VAT and local fees are normally paid by the buyer when goods arrive. The rate depends on the HS code of each product and on your country. For larger consignments some countries require a pre-shipment inspection or a cargo tracking document before the goods leave, so ask your importer or forwarder early.

## Shipping options

- **Express or postal:** fast, good for samples and small orders.
- **Air freight:** for urgent medium shipments.
- **Sea freight (LCL or full container):** the cheapest per kilo for large orders, but slower.

Goods with batteries, for example electronic tasbih counters or Quran reading pens, have extra rules for air transport, so tell your forwarder if your order includes them.

## Payment

We send a proforma in USD or EUR and start preparing the order after a 50% deposit. The balance is paid before shipping.

## Get a quote

Send us your country, product list and quantities and we will prepare a proforma and a shipping estimate.
`,
  },
  {
    slug: "grossiste-tapis-de-priere-turquie",
    lang: "fr",
    title: "Grossiste tapis de prière en Turquie : comment commander",
    excerpt: "Ce que les boutiques doivent vérifier avant d'importer des tapis de prière turcs : types, tailles, emballage, paiement et livraison.",
    date: "2026-11-25",
    readTime: "4",
    content: `
La Turquie est l'une des principales sources de tapis de prière (sajjada) pour les boutiques en Europe, en Afrique et au Moyen-Orient. Commander en gros depuis Istanbul est simple si vous savez quoi demander.

## 1. Choisissez vos types de tapis

La plupart des boutiques mélangent plusieurs types pour couvrir tous les budgets :
- **Tapis en velours et peluche :** doux, le grand classique, souvent vendus en coffret.
- **Tapis chenille et brodés :** un rendu plus haut de gamme pour les cadeaux.
- **Grandes tailles (80×120 cm) :** appréciées des familles et pour les cadeaux de Ramadan.
- **Modèles unis ou à motifs :** demandez les couleurs disponibles avant de commander.

## 2. Demandez une commande mixte

Inutile de remplir une commande avec un seul produit. Chez OBRNHOMEN, les commandes mixtes sont bienvenues : tapis de prière, tasbihs, Corans, attar ou coffrets cadeaux dans un même envoi. Il n'y a pas de minimum de commande total, ce qui facilite une première commande test.

## 3. Emballage et marque

Demandez comment les produits sont emballés (boîtes, sachets organza, film) et si la marque blanche est possible pour mettre votre propre marque sur l'emballage.

## 4. Paiement et proforma

Le déroulement classique : vous envoyez les codes produits et quantités, vous recevez une facture proforma en USD ou en EUR, et la préparation commence après un acompte. Nous travaillons avec un acompte de 50 % et envoyons la proforma sous 24 heures.

## 5. Livraison

Pour de petites commandes (quelques cartons), l'express ou la poste conviennent. Pour des palettes ou un envoi complet, le fret maritime ou aérien est moins cher au kilo. Le coût dépend de votre pays et du poids total : demandez un devis avec votre liste de produits.

## Étape suivante

Envoyez-nous les produits et quantités envisagés avec votre pays, nous préparons une proforma et une estimation de livraison.
`,
  },
  {
    slug: "coffrets-cadeaux-ramadan-en-gros",
    lang: "fr",
    title: "Coffrets cadeaux Ramadan et Aïd en gros : guide pour les boutiques",
    excerpt: "Comment préparer son stock de cadeaux pour le Ramadan et l'Aïd : ce qui se vend, quand commander et comment démarrer petit.",
    date: "2026-11-25",
    readTime: "4",
    content: `
Le Ramadan et l'Aïd sont les semaines les plus fortes de l'année pour les boutiques d'articles islamiques. Le stock doit être commandé des semaines à l'avance, car préparation, emballage et transport prennent du temps.

## Ce qui se vend chaque année

- **Coffrets Yasin et tasbih** en sachets organza ou en boîte, faciles à offrir en nombre.
- **Coffrets tapis de prière et tasbih** pour les cadeaux en famille.
- **Mini coffrets Coran** et Corans à couverture velours ou en coffret.
- **Attar (sans alcool) et siwak** comme petits cadeaux à la caisse.

## Prévoyez le calendrier

Contactez votre fournisseur au moins deux mois avant le Ramadan. Comptez à rebours depuis la date à laquelle vous voulez la marchandise en boutique : dédouanement, transport et préparation après l'acompte.

## Démarrez avec une commande mixte test

Avec un nouveau fournisseur, commencez par une commande mixte de plusieurs types de coffrets. Vous voyez la qualité, l'emballage et le délai avec un risque limité, puis vous recommandez les meilleures ventes.

## Coffrets pour groupes

Pour les mosquées, associations et groupes de Hajj ou d'Omra, nous préparons des coffrets prêts pour 20 à 100 pèlerins, emballés par personne. Demandez le catalogue groupes.

## Comment commander chez OBRNHOMEN

1. Remplissez le formulaire de catalogue sur notre page grossiste.
2. Envoyez codes et quantités sur WhatsApp ou par e-mail.
3. Recevez votre proforma (USD ou EUR) sous 24 heures avec une estimation de livraison.
4. Versez l'acompte de 50 % et nous préparons votre commande.
`,
  },
  {
    slug: "importer-articles-islamiques-de-turquie-vers-la-france-et-le-senegal",
    lang: "fr",
    title: "Importer des articles islamiques de Turquie vers la France et le Sénégal",
    excerpt: "Documents, paiement, transport et droits d'import : les points à vérifier pour les boutiques en France et en Afrique de l'Ouest.",
    date: "2026-11-25",
    readTime: "5",
    content: `
De nombreuses boutiques en France et en Afrique de l'Ouest achètent tapis de prière, tasbihs et coffrets cadeaux à Istanbul. Les étapes sont proches d'un pays à l'autre, mais les droits et contrôles diffèrent : confirmez les détails avec votre transitaire ou déclarant en douane.

## Documents nécessaires

- **Facture commerciale** (anglais ou français) avec description des produits et code SH.
- **Liste de colisage** avec poids et nombre de cartons.
- **Certificat d'origine** si votre importateur en a besoin pour les droits.

## Droits et taxes

Les droits de douane, la TVA et les frais locaux sont normalement à la charge de l'acheteur à l'arrivée. Le taux dépend du code SH de chaque produit et du pays. Pour les envois importants, certains pays exigent une inspection avant expédition ou un document de suivi de cargaison avant le départ : renseignez-vous tôt auprès de votre importateur ou transitaire.

## Modes de transport

- **Express ou poste :** rapide, adapté aux échantillons et petites commandes.
- **Fret aérien :** pour les envois moyens urgents.
- **Fret maritime (groupage ou conteneur complet) :** le moins cher au kilo pour les grosses commandes, mais plus lent.

Les produits contenant des piles, comme les compteurs tasbih électroniques ou les stylos lecteurs de Coran, ont des règles particulières en transport aérien : prévenez votre transitaire si votre commande en contient.

## Paiement

Nous envoyons une proforma en USD ou en EUR et préparons la commande après un acompte de 50 %. Le solde est réglé avant l'expédition.

## Demander un devis

Envoyez-nous votre pays, la liste de produits et les quantités, nous préparons une proforma et une estimation de livraison.
`,
  },
  {
    slug: "hajj-umrah-gift-sets-wholesale-from-turkey-ar",
    lang: "ar",
    title: "أطقم هدايا الحج والعمرة بالجملة من تركيا",
    excerpt: "حقائب جاهزة للمجموعات من 20 إلى 100 حاج من إسطنبول: ما بداخلها، وطريقة الطلب، والدفع والتسليم.",
    date: "2026-12-21",
    readTime: "3",
    content: `
OBRNHOMEN متجر في إسطنبول (محمود باشا، الفاتح) يورّد أطقم هدايا الحج والعمرة لوكالات السفر والمحلات والمساجد والعائلات، داخل تركيا وخارجها.

## ماذا يوجد في طقم المجموعات

نوفّر حقائب جاهزة لـ 20 و30 و40 و50 و100 شخص. تختلف المحتويات من حقيبة لأخرى، وقد تشمل:
- سجادات صلاة
- أوشحة للنساء
- مسابح
- طواقي صلاة للرجال
- عطر وخواتم

اطلب المحتويات الدقيقة وصوراً حديثة للحقيبة التي تختارها.

## الأسماء والشعارات

تتوفر الطباعة بالاسم أو بالشعار والتغليف بعلامتك الخاصة على الأطقم والعلب والحقائب. تُؤكَّد الكمية ومدة التجهيز والسعر في عرض السعر.

## كيف تطلب

أرسل لنا بلدك وعدد الحجاج وموعدك عبر واتساب (+90 531 955 68 30). تصلك فاتورة مبدئية بالدولار أو اليورو خلال 24 ساعة. الدفع بحوالة بنكية دولية: عربون 50% والباقي قبل الشحن.

## الشحن

نسلّم البضاعة عادةً لشركة الشحن الخاصة بك في إسطنبول. وعند الطلب يمكننا ترتيب الشحن إلى الخارج بسعر منفصل. الرسوم الجمركية والضرائب على المشتري.
    `,
  },
  {
    slug: "how-to-buy-prayer-mats-wholesale-from-turkey-ar",
    lang: "ar",
    title: "كيف تشتري سجاجيد الصلاة بالجملة من تركيا",
    excerpt: "ما الذي ينبغي للمحلات التحقق منه قبل استيراد سجاجيد الصلاة التركية: الأنواع والمقاسات والتغليف والعينات والدفع والشحن.",
    date: "2026-12-21",
    readTime: "4",
    content: `
تركيا من أهم مصادر سجاجيد الصلاة للمحلات في أوروبا وأفريقيا والشرق الأوسط. الشراء بالجملة من إسطنبول سهل إذا عرفت ما تطلبه.

## 1. حدّد الأنواع التي تريد توفيرها

تخلط أغلب المحلات بين عدة أنواع حتى تناسب كل ميزانية:
- **سجاجيد الصلاة المخمل والبلش:** ناعمة، وهي الأكثر مبيعاً، وغالباً تُباع في علب هدايا.
- **سجاجيد الشنيل والمطرّزة:** مظهر أرقى للهدايا.
- **المقاسات الكبيرة (80×120 سم):** مطلوبة للمساجد والعائلات وهدايا رمضان.
- **التصاميم السادة والمنقوشة:** اسأل عن الألوان المتوفرة قبل الطلب.

## 2. اطلب طلباً متنوعاً

لا يلزم أن يكون الطلب كله من منتج واحد. في OBRNHOMEN الطلبات المتنوعة مرحّب بها: سجاجيد الصلاة مع المسابح والمصاحف والعطور وأطقم الهدايا في شحنة واحدة. لا يوجد حد أدنى للمجموع، مما يسهّل طلب تجربة أول.

## 3. تحقق من التغليف والعلامة

اسأل كيف تُغلَّف المنتجات (علب، أكياس أورغانزا، تغليف بالشرنك) وهل تتوفر العلامة الخاصة إذا أردت علامتك على التغليف.

## 4. الدفع والفاتورة المبدئية

المعتاد أن ترسل رموز المنتجات والكميات، فتصلك فاتورة مبدئية بالدولار أو اليورو، ويبدأ التجهيز بعد دفع عربون. نعمل بعربون 50% ونرسل الفاتورة المبدئية خلال 24 ساعة.

## 5. الشحن

للطلبات الصغيرة (بضعة كراتين) يناسب الشحن السريع أو البريدي. أما للطلبات الكبيرة أو الشحنة الكاملة فالشحن البحري أو الجوي أرخص لكل كيلو. تكلفة الشحن تعتمد على بلدك والوزن الإجمالي، فاطلب عرض سعر مع قائمة منتجاتك.

## الخطوة التالية

أرسل لنا المنتجات والكميات التي تفكر فيها مع بلدك، وسنجهّز فاتورة مبدئية وتقديراً للشحن.
`,
  },
  {
    slug: "ramadan-gift-sets-wholesale-guide-ar",
    lang: "ar",
    title: "أطقم هدايا رمضان والعيد: دليل الشراء بالجملة للمحلات",
    excerpt: "كيف تخطط لمخزون هدايا رمضان والعيد: ما الذي يُباع، ومتى تطلب، وكيف تبدأ بطلب أول صغير.",
    date: "2026-12-21",
    readTime: "4",
    content: `
رمضان والعيد أكثر أسابيع السنة ازدحاماً لمحلات الهدايا الإسلامية. يجب طلب البضاعة قبلها بأسابيع لأن الإنتاج والتغليف والشحن تحتاج وقتاً.

## ما يُباع كل عام

- **أطقم ياسين والمسبحة** في أكياس أورغانزا أو علب، وسهلة التوزيع بالجملة.
- **أطقم سجادة الصلاة والمسبحة** لهدايا العائلة.
- **أطقم المصحف المصغّر** والمصاحف بأغلفة مخملية أو علب.
- **العطر (بدون كحول) والسواك** كهدايا صغيرة إضافية عند الصندوق.

## خطط لجدول طلبك

ابدأ الحديث مع مورّدك قبل رمضان بشهرين على الأقل. احسب بالعكس من التاريخ الذي تريد وصول البضاعة فيه إلى محلك: أضف وقت التخليص الجمركي والشحن وتجهيز الطلب بعد دفع العربون.

## ابدأ بطلب تجريبي متنوع

إذا كنت جديداً مع مورّد، فابدأ بطلب متنوع من عدة أنواع أطقم. سترى الجودة والتغليف ومدة التسليم بمخاطرة محدودة، ثم تكرر الأكثر مبيعاً.

## الأطقم الجماعية والكبيرة

للمساجد والجمعيات ومجموعات الحج والعمرة نجهّز أطقم هدايا جاهزة من 20 إلى 100 حاج، معبّأة لكل شخص. اطلب كتالوج الأطقم الجماعية.

## كيف تطلب من OBRNHOMEN

1. املأ نموذج الكتالوج في صفحة الجملة.
2. أرسل رموز المنتجات والكميات عبر واتساب أو البريد.
3. استلم فاتورتك المبدئية (دولار أو يورو) خلال 24 ساعة مع تقدير للشحن.
4. ادفع عربون 50% ونجهّز طلبك.
`,
  },
  {
    slug: "importing-islamic-gifts-from-turkey-to-africa-ar",
    lang: "ar",
    title: "استيراد الهدايا الإسلامية من تركيا إلى أفريقيا: قائمة عملية",
    excerpt: "المستندات والدفع والشحن ونقاط الرسوم الجمركية للمحلات في الأسواق الأفريقية والعربية.",
    date: "2026-12-21",
    readTime: "5",
    content: `
كثير من المحلات تشتري سجاجيد الصلاة والمسابح وأطقم الهدايا من إسطنبول. الخطوات متشابهة في أغلب الدول، لكن الرسوم والفحوص تختلف، فتأكد من التفاصيل مع المخلّص الجمركي المحلي.

## المستندات المطلوبة

- **فاتورة تجارية** (بالإنجليزية أو الفرنسية) مع وصف المنتج ورمز النظام المنسق (HS).
- **قائمة التعبئة** بالأوزان وعدد الكراتين.
- **شهادة المنشأ** إذا احتاجها المستورد لتحديد الرسوم.

## الرسوم والضرائب

الرسوم الجمركية وضريبة القيمة المضافة والرسوم المحلية يدفعها المشتري عادةً عند وصول البضاعة. تعتمد النسبة على رمز HS لكل منتج وعلى بلدك. وفي الشحنات الكبيرة تطلب بعض الدول فحصاً قبل الشحن أو وثيقة تتبع للشحنة قبل مغادرتها، فاسأل المستورد أو شركة الشحن مبكراً.

## خيارات الشحن

- **السريع أو البريدي:** سريع، ومناسب للعينات والطلبات الصغيرة.
- **الشحن الجوي:** للشحنات المتوسطة العاجلة.
- **الشحن البحري (حاوية جزئية أو كاملة):** الأرخص لكل كيلو للطلبات الكبيرة، لكنه أبطأ.

البضائع التي تحتوي على بطاريات، مثل المسابح الإلكترونية وأقلام قراءة القرآن، لها شروط إضافية في النقل الجوي، فأخبر شركة الشحن إذا كان طلبك يتضمنها.

## الدفع

نرسل فاتورة مبدئية بالدولار أو اليورو ونبدأ التجهيز بعد عربون 50%. ويُدفع الباقي قبل الشحن.

## احصل على عرض سعر

أرسل لنا بلدك وقائمة المنتجات والكميات، وسنجهّز فاتورة مبدئية وتقديراً للشحن.
`,
  },
];

export function postsByLang(lang: IntlLang) {
  return INTL_POSTS.filter((p) => p.lang === lang);
}
export function getPost(lang: IntlLang, slug: string) {
  return INTL_POSTS.find((p) => p.lang === lang && p.slug === slug);
}
