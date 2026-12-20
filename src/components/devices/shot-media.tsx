import type { Shot } from "@/content/types";
import { asset, isVideo } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { Image } from "@/components/ui/image";

type ShotMediaProps = {
  shot: Shot;
  alt: string;
  className?: string;
};

export function ShotMedia({ shot, alt, className }: ShotMediaProps) {
  const classes = cn("size-full object-cover object-top", className);

  if (isVideo(shot.src)) {
    return (
      <video
        src={asset(shot.src)}
        poster={shot.poster ? asset(shot.poster) : undefined}
        className={classes}
        aria-label={alt}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    );
  }

  return <Image src={shot.src} alt={alt} className={classes} loading="lazy" />;
}
