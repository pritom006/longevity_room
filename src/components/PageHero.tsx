import Image from "next/image";
import { grade, photo as file } from "@/lib/photos";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Top of every inner page: breadcrumbs, an optional spaced-capital label, the
 * page heading and intro, actions, and optionally a photograph in the arched
 * "doorway" frame (DESIGN.md). tone="forest" sets it in the brand's forest
 * panel, as in the client's Instagram graphics; actions inside it should use
 * the cream and glass buttons.
 */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  photo,
  tone = "light",
  children,
}: {
  crumbs: { name: string; path: string }[];
  eyebrow?: string;
  title: string;
  intro: string;
  photo?: { src: string; alt: string; position?: string };
  tone?: "light" | "forest";
  children?: React.ReactNode;
}) {
  const dark = tone === "forest";
  const text = (
    <div>
      {eyebrow && (
        <span className={`enter eyebrow mb-6 ${dark ? "eyebrow-light" : ""}`} style={{ ["--d" as string]: "40ms" }}>
          {eyebrow}
        </span>
      )}
      <h1 className={`enter h-display max-w-[11em] ${dark ? "!text-cream" : ""}`} style={{ ["--d" as string]: "80ms" }}>
        {title}
      </h1>
      <p className={`enter lead mt-6 max-w-[560px] ${dark ? "!text-cream/75" : ""}`} style={{ ["--d" as string]: "180ms" }}>
        {intro}
      </p>
      {children && (
        <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "280ms" }}>
          {children}
        </div>
      )}
    </div>
  );

  const body = (
    <>
      <Breadcrumbs items={crumbs} light={dark} />
      {photo ? (
        <div className="mt-10 grid items-center gap-12 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-20">
          {text}
          <div className="hero-photo">
            <div className="door aspect-[5/4] sm:aspect-[4/3] lg:aspect-[4/5]">
              <div className={`absolute inset-0 ${grade(photo.src)}`}>
                <Image
                  src={file(photo.src)}
                  alt={photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className={`object-cover ${photo.position ?? ""}`}
                />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-10 lg:mt-14">{text}</div>
      )}
    </>
  );

  if (dark) {
    return (
      <header className="px-2 pt-2 md:px-3 md:pt-3">
        <div className="forest-glow overflow-hidden rounded-[20px] md:rounded-[28px]">
          <div className="wrap-in pt-[calc(var(--header-h)+28px)] pb-16 lg:pt-[calc(var(--header-h)+40px)] lg:pb-24">
            {body}
          </div>
        </div>
      </header>
    );
  }

  return <header className="wrap pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+48px)]">{body}</header>;
}
