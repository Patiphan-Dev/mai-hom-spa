import Image from "next/image";
import type { MediaId } from "@/lib/media/ids";
import { resolveMediaSrc } from "@/lib/media/resolve";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface MediaImageProps {
  id: MediaId;
  alt: string;
  className?: string;
  rounded?: string;
  caption?: string;
  sizes?: string;
  preload?: boolean;
}

/**
 * Server component: shows `public/media/<id>.webp` when the file exists at
 * build time, otherwise falls back to the gradient placeholder.
 */
export function MediaImage({
  id,
  alt,
  className = "",
  rounded = "rounded-2xl",
  caption,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  preload = false,
}: MediaImageProps) {
  const src = resolveMediaSrc(id);

  return (
    <div className={`relative flex items-end overflow-hidden ${rounded} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
      ) : (
        <PlaceholderImage seed={id} />
      )}
      {caption ? (
        <p
          className={`relative z-10 m-3 rounded-full px-3 py-1 text-sm font-semibold ${
            src ? "bg-charcoal/70 text-cream" : "bg-cream/80 text-charcoal"
          }`}
        >
          {caption}
        </p>
      ) : null}
    </div>
  );
}
