import { createHmac } from "crypto";

/** Toptan katalog indirme linki imzası (RESEND_API_KEY'den türetilir; yeni env gerekmez). */
export const katalogImza = (dil: string) =>
  createHmac("sha256", process.env.RESEND_API_KEY || "").update(`katalog:${dil}`).digest("hex").slice(0, 24);
