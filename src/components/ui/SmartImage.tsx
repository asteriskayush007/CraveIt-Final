import { memo, useEffect, useRef, useState } from "react";
import type { Photo } from "@/types";
import { photoUrl } from "@/data/images";
import { cn } from "@/lib/cn";

interface Props {
  photo: Photo;
  alt: string;
  /** Intrinsic size at 1x. Also fixes the aspect ratio and prevents layout shift. */
  width: number;
  height: number;
  sizes?: string;
  priority?: boolean;
  /** Fill the parent box instead of reserving its own aspect ratio */
  fill?: boolean;
  className?: string;
  imgClassName?: string;
}

/** Lazy image with explicit dimensions and a dominant-colour placeholder. */
export const SmartImage = memo(function SmartImage({
  photo,
  alt,
  width,
  height,
  sizes,
  priority,
  fill,
  className,
  imgClassName,
}: Props) {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  const ratio = width / height;
  const widths = [0.5, 1, 2].map((m) => Math.round(width * m));

  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundColor: photo.tone, ...(fill ? {} : { aspectRatio: `${width} / ${height}` }) }}
    >
      <img
        ref={ref}
        src={photo.url || photoUrl(photo, width, height)}
        srcSet={photo.url ? undefined : widths.map((w) => `${photoUrl(photo, w, Math.round(w / ratio))} ${w}w`).join(", ")}
        sizes={sizes ?? `${width}px`}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn("size-full object-cover transition-opacity duration-500", loaded ? "opacity-100" : "opacity-0", imgClassName)}
      />
    </div>
  );
});
