import type { ImgHTMLAttributes } from "react";

function toWebpSrc(src: string): string | null {
  if (!src.startsWith("/images/services/") || !src.endsWith(".jpg")) return null;
  return `${src.slice(0, -4)}.webp`;
}

export function ResponsiveImage({
  src,
  alt = "",
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  const webpSrc = toWebpSrc(src);
  if (!webpSrc) {
    return <img src={src} alt={alt} {...props} />;
  }
  return (
    <picture className="contents">
      <source srcSet={webpSrc} type="image/webp" />
      <img src={src} alt={alt} {...props} />
    </picture>
  );
}
