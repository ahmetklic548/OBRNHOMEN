import NextLink from "next/link";
import type { ComponentProps } from "react";

// Ön yükleme kapalı: görünen her bağlantıyı önceden indirmek Vercel ISR/istek kotasını
// tüketiyordu (ana sayfada ziyaret başına ~160 istek). Gerekirse prefetch={true} verilebilir.
export default function Link(props: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={false} {...props} />;
}
