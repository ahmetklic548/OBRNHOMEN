import { getReviews, reviewSummary } from "@/lib/reviews";
import { TRENDYOL_STORE_URL } from "./TrendyolBadge";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={rating >= i ? "#c9a84c" : "#e5e7eb"}>
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

/**
 * Gerçek yorumlar (data/reviews.json): Trendyol'daki aynı ürünün yorumları + siteden gelen doğrulanmış alıcı yorumları.
 * Tarayıcıda kendiliğinden yorum yazma yok — yorum bağlantısı teslimattan sonra sipariş sahibine e-postayla gider (/yorum).
 */
export default function ProductReviews({ slug, name, trendyolUrl }: { slug: string; name?: string; trendyolUrl?: string }) {
  const reviews = getReviews(slug);
  const sum = reviewSummary(reviews);

  return (
    <div className="border-t px-6 py-14" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
      <div className="max-w-2xl mx-auto">
        <p className="text-[11px] tracking-[0.4em] uppercase font-medium mb-1" style={{ color: "#86868B" }}>Müşteri Yorumları</p>
        {sum && (
          <div className="flex items-center gap-2 mb-8">
            <Stars rating={Math.round(sum.avg)} />
            <span className="text-sm font-medium" style={{ color: "#1D1D1F" }}>{sum.avg.toLocaleString("tr-TR")}</span>
            <span className="text-xs" style={{ color: "#86868B" }}>({sum.count} yorum)</span>
          </div>
        )}

        {reviews.length === 0 ? (
          <p className="text-sm leading-relaxed" style={{ color: "#555" }}>
            Bu ürünün yorumları sitemize yeni taşınıyor. Aynı ürünü Trendyol mağazamızda binlerce siparişin ardından
            gelen müşteri değerlendirmeleriyle görebilirsiniz:{" "}
            <a href={trendyolUrl || TRENDYOL_STORE_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2" style={{ color: "#9a7a2c" }}>
              Trendyol&apos;daki yorumları gör →
            </a>
          </p>
        ) : (
          <div className="space-y-6">
            {reviews.map((r, i) => (
              <div key={i} className="pb-6 border-b" style={{ borderColor: "rgba(0,0,0,0.06)" }}>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold" style={{ background: "#1D1D1F", color: "#c9a84c" }}>
                    {r.name[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: "#1D1D1F" }}>{r.name}</p>
                    <p className="text-[10px]" style={{ color: "#86868B" }}>
                      {new Date(r.date).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" })}
                      {" · "}
                      {r.source === "trendyol" ? "Trendyol'da doğrulanmış alıcı" : "Doğrulanmış alıcı"}
                    </p>
                  </div>
                  <div className="ml-auto"><Stars rating={r.rating} /></div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: "#555" }}>{r.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
      {sum && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Product",
              name: name ?? slug,
              aggregateRating: { "@type": "AggregateRating", ratingValue: sum.avg, reviewCount: sum.count },
            }).replace(/</g, "\\u003c"),
          }}
        />
      )}
    </div>
  );
}
