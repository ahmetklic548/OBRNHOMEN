"use client";

import { useState } from "react";

export default function YorumForm({ o, s, t }: { o: string; s: string; t: string }) {
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [durum, setDurum] = useState<"" | "gonderiliyor" | "tamam" | "hata">("");
  const [mesaj, setMesaj] = useState("");

  const gonder = async (e: React.FormEvent) => {
    e.preventDefault();
    setDurum("gonderiliyor");
    try {
      const r = await fetch("/api/yorum", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ o, s, t, rating, name, text }) });
      const d = await r.json().catch(() => ({}));
      if (r.ok) setDurum("tamam");
      else { setMesaj(d.error || "Gönderilemedi."); setDurum("hata"); }
    } catch {
      setMesaj("Bağlantı hatası, tekrar deneyin."); setDurum("hata");
    }
  };

  if (durum === "tamam") return <p className="text-emerald-700">Teşekkür ederiz! Yorumunuz bize ulaştı, kontrol edilip yayınlanacak 🌙</p>;
  return (
    <form onSubmit={gonder} className="space-y-4">
      <div className="flex gap-1" role="radiogroup" aria-label="Puan">
        {[1, 2, 3, 4, 5].map((i) => (
          <button key={i} type="button" aria-label={`${i} yıldız`} onClick={() => setRating(i)} className="text-3xl leading-none" style={{ color: i <= rating ? "#c9a84c" : "#e5e7eb" }}>★</button>
        ))}
      </div>
      <input required maxLength={60} autoComplete="name" placeholder="Adınız (ör. Ayşe K.)" value={name} onChange={(e) => setName(e.target.value)} className="w-full border px-4 py-2.5 text-sm" />
      <textarea required minLength={5} maxLength={1000} rows={4} placeholder="Ürün nasıldı? Kalite, paketleme, teslimat…" value={text} onChange={(e) => setText(e.target.value)} className="w-full border px-4 py-2.5 text-sm resize-none" />
      {durum === "hata" && <p className="text-sm text-red-600">{mesaj}</p>}
      <button disabled={durum === "gonderiliyor"} className="px-6 py-3 text-[12px] tracking-[0.15em] uppercase text-white disabled:opacity-50" style={{ background: "#1D1D1F" }}>
        {durum === "gonderiliyor" ? "Gönderiliyor…" : "Yorumu gönder"}
      </button>
    </form>
  );
}
