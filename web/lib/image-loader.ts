import type { ImageLoaderProps } from "next/image";

const unsplashHostname = "images.unsplash.com";
const maximumImageWidth = 1600;

export default function imageLoader({
  src,
  width,
  quality,
}: ImageLoaderProps) {
  if (!src.startsWith(`https://${unsplashHostname}/photo-`)) {
    return src;
  }

  const url = new URL(src);
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "crop");
  url.searchParams.set("fm", "webp");
  url.searchParams.set("q", String(quality ?? 70));
  url.searchParams.set("w", String(Math.min(width, maximumImageWidth)));

  return url.toString();
}
