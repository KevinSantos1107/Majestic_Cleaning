import type { ImgHTMLAttributes } from "react";

export function ResponsiveImage({
  src,
  alt = "",
  ...props
}: ImgHTMLAttributes<HTMLImageElement> & { src: string }) {
  return <img src={src} alt={alt} {...props} />;
}
