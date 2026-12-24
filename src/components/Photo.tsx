import Image from "next/image";
import { grade, photo } from "@/lib/photos";

type Props = {
  /** What the picture should show. Displayed in the slot (in development only) until a photo is supplied. */
  caption: string;
  tone?: "warm" | "cool";
  className?: string;
  /** Path of the photograph, e.g. /photos/cold-plunge.jpg. Without it the slot shows a soft placeholder. */
  src?: string;
  alt?: string;
  sizes?: string;
  priority?: boolean;
  /** The contact page slot is a map, not a photo. */
  prefix?: string;
};

/** Photo slot. Stock stand-ins take the green grade; the client's own photos keep their colours. */
export function Photo({
  caption,
  tone = "warm",
  className = "",
  src,
  alt = "",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority = false,
  prefix = "Photo: ",
}: Props) {
  return (
    <div className={`photo ${className}`}>
      <div className={`photo-zoom ${src ? grade(src) : ""}`}>
        {src ? (
          <Image src={photo(src)} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
        ) : (
          <div className={`photo-glow glow-${tone}`} aria-hidden="true" />
        )}
      </div>
      {/* The caption is a note for whoever supplies photos, so it shows in development only. */}
      {!src && process.env.NODE_ENV !== "production" && (
        <p className="photo-caption">
          {prefix}
          {caption}
        </p>
      )}
    </div>
  );
}
