import Image from "next/image";

type Props = {
  /** What the picture should show. Displayed in the slot until the real photo is supplied. */
  caption: string;
  tone?: "warm" | "cool";
  className?: string;
  /** Set once the client supplies the photo: the slot then shows it in place of the glow. */
  src?: string;
  alt?: string;
  sizes?: string;
  /** The contact page slot is a map, not a photo. */
  prefix?: string;
};

/** Photo slot. Shows the design's low, glowing placeholder until `src` is set. */
export function Photo({
  caption,
  tone = "warm",
  className = "",
  src,
  alt = "",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  prefix = "Photo: ",
}: Props) {
  return (
    <div className={`photo ${className}`}>
      <div className="photo-zoom">
        {src ? (
          <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
        ) : (
          <div className={`photo-glow glow-${tone}`} aria-hidden="true" />
        )}
      </div>
      {!src && (
        <p className="photo-caption">
          {prefix}
          {caption}
        </p>
      )}
    </div>
  );
}
