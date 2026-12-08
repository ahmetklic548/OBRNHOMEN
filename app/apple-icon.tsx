import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Kâbe işareti — app/icon.svg ile aynı çizim
const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180"><rect width="64" height="64" fill="#f7f1e3"/><g transform="translate(32 32) scale(1.8) translate(-32 -40.75)"><path d="M19 31l13 5.5V56l-13-5.5z" fill="#1d1a14"/><path d="M32 36.5L45 31v19.5L32 56z" fill="#2c2820"/><path d="M19 31l13-5.5L45 31l-13 5.5z" fill="#3a3428"/><path d="M19 36l13 5.5L45 36" fill="none" stroke="#c9a84c" stroke-width="2.6"/><path d="M36.5 45.6l4-1.7v7l-4 1.7z" fill="#c9a84c"/></g></svg>';

export default function AppleIcon() {
  return new ImageResponse(
    (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" width={180} height={180} src={`data:image/svg+xml;utf8,${encodeURIComponent(SVG)}`} />
    ),
    { ...size }
  );
}
