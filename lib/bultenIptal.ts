import { createHmac } from "crypto";

/** Bülten iptal linki imzası (RESEND_API_KEY'den türetilir; yeni env gerekmez). */
export const bultenImza = (email: string) =>
  createHmac("sha256", process.env.RESEND_API_KEY || "").update(`bulten:${email.toLowerCase()}`).digest("hex").slice(0, 32);

export const bultenIptalLink = (email: string) =>
  `https://www.obrnhomen.com/api/newsletter/iptal?e=${encodeURIComponent(email)}&t=${bultenImza(email)}`;
