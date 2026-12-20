import type { ImgHTMLAttributes } from "react";
import { asset } from "@/lib/assets";

type ImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> & {
  src: string;
  alt: string;
};

export function Image({ src, alt, ...props }: ImageProps) {
  return <img src={asset(src)} alt={alt} {...props} />;
}
