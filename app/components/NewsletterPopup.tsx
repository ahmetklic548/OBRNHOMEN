"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { db } from "@/lib/firebase";
import { doc, setDoc } from "firebase/firestore";
import { readConsent } from "@/app/components/CookieConsent";
import { CONSENT_EVENT } from "@/lib/legal";

export default function NewsletterPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail]     = useState("");
  const [done, setDone]       = useState(false);
  const [loading, setLoading] = useState(false);

  const pathname = usePathname();
  // Ödeme/giriş akışını bölmesin; kafile linkiyle gelen umreci kafile indirimiyle karıştırmasın
  const blocked = /^\/(checkout|odeme|payment|hesap|admin|hediyelik-hazirla|kafile-panel)/.test(pathname ?? "");

  useEffect(() => {
    if (blocked || sessionStorage.getItem("nl_seen")) return;
    // Çerez bandıyla üst üste binmesin: tercih yapılınca 10 sn say
    let t: ReturnType<typeof setTimeout> | undefined;
    const start = () => {
      if (t || !readConsent()) return;
      const show = () => {
        // Sepet açıksa bekle
        if (document.body.dataset.sepetAcik) t = setTimeout(show, 10000);
        else setVisible(true);
      };
      t = setTimeout(show, 10000);
    };
    start();
    window.addEventListener(CONSENT_EVENT, start);
    return () => {
      window.removeEventListener(CONSENT_EVENT, start);
      if (t) clearTimeout(t);
    };
  }, [blocked]);

  const close = () => {
    sessionStorage.setItem("nl_seen", "1");
    setVisible(false);
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    try {
      // Firebase'e kaydet (yedek)
      if (db) await setDoc(doc(db, "newsletter", email), {
        email,
        createdAt: new Date().toISOString(),
        source: "popup",
      });
      // Resend ile hoş geldin e-postası gönder
      await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } finally {
      setLoading(false);
      setDone(true);
      sessionStorage.setItem("nl_seen", "1");
      setTimeout(close, 2500);
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[90] bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-x-4 bottom-6 sm:inset-auto sm:left-1/2 sm:bottom-auto sm:top-1/2 sm:w-[420px] z-[91] overflow-hidden"
            style={{
              background: "#ffffff",
              boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
              border: "1px solid #efefef",
            }}
            initial={{ opacity: 0, y: 40, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Gold top line */}
            <div className="h-px w-full" style={{ background: "#c9a84c" }} />

            <div className="px-8 py-8">
              {/* Close */}
              <button
                onClick={close}
                className="absolute top-5 right-5 w-7 h-7 flex items-center justify-center transition-opacity hover:opacity-50"
                style={{ color: "#999" }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>

              {!done ? (
                <>
                  <p className="text-[9px] tracking-[0.5em] uppercase mb-4" style={{ color: "#c9a84c" }}>
                    Özel Teklif
                  </p>
                  <h2
                    className="mb-3"
                    style={{
                      fontSize: "1.6rem",
                      fontWeight: 400,
                      fontFamily: "var(--font-playfair, 'Playfair Display'), Georgia, serif",
                      color: "#0a0a0a",
                      lineHeight: 1.1,
                    }}
                  >
                    İlk Siparişinde<br />%10 İndirim
                  </h2>
                  <p className="text-sm mb-6 leading-relaxed" style={{ color: "#888" }}>
                    E-posta adresini bırak, kampanyalardan ve yeni ürünlerden ilk sen haberdar ol.
                  </p>

                  <form onSubmit={submit} className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      autoComplete="email" placeholder="E-posta adresin"
                      className="min-w-0 flex-1 px-4 py-3 text-sm outline-none border focus:border-black transition-colors"
                      style={{ borderColor: "#e0e0e0", color: "#0a0a0a" }}
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-3 text-[10px] tracking-[0.2em] uppercase font-medium text-white transition-opacity hover:opacity-75 disabled:opacity-40"
                      style={{ background: "#0a0a0a" }}
                    >
                      {loading ? "..." : "Kaydol"}
                    </button>
                  </form>

                  <p className="text-[9px] mt-3 text-center" style={{ color: "#bbb" }}>
                    Kaydolarak kampanya e-postası almayı kabul edersin; istediğin zaman çıkabilirsin. <a href="/kvkk" className="underline">KVKK</a>
                  </p>
                </>
              ) : (
                <div className="text-center py-2">
                  <div className="w-10 h-10 flex items-center justify-center mx-auto mb-4" style={{ background: "#f0fdf4" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <p className="mb-1 text-base" style={{ color: "#0a0a0a" }}>Teşekkürler!</p>
                  <p className="text-sm mb-5" style={{ color: "#888" }}>İşte senin özel indirim kodun:</p>
                  <div
                    className="px-6 py-4 mb-4 select-all"
                    style={{ background: "#0a0a0a" }}
                  >
                    <p className="text-lg tracking-[0.25em] uppercase" style={{ color: "#c9a84c" }}>
                      HOSGELDIN10
                    </p>
                  </div>
                  <p className="text-xs" style={{ color: "#999" }}>
                    Ödeme sayfasında &quot;İndirim kodu&quot; kutusuna yazın, %10 düşsün.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
