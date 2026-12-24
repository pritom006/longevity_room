import Image from "next/image";
import { grade, photo as file } from "@/lib/photos";
import { Breadcrumbs } from "./Breadcrumbs";

/**
 * Top of every inner page: breadcrumbs, the page heading and intro, actions,
 * and optionally a photograph in the arched "doorway" frame (DESIGN.md).
 */
export function PageHero({
  crumbs,
  title,
  intro,
  photo,
  children,
}: {
  crumbs: { name: string; path: string }[];
  title: string;
  intro: string;
  photo?: { src: string; alt: string; position?: string };
  children?: React.ReactNode;
}) {
  const text = (
    <div>
      <h1 className="enter h-display max-w-[11em]" style={{ ["--d" as string]: "80ms" }}>
        {title}
      </h1>
      <p className="enter lead mt-6 max-w-[560px]" style={{ ["--d" as string]: "180ms" }}>
        {intro}
      </p>
      {children && (
        <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "280ms" }}>
          {children}
        </div>
      )}
    </div>
  );

  return (
    <header className="wrap pt-[calc(var(--header-h)+32px)] lg:pt-[calc(var(--header-h)+48px)]">
      <Breadcrumbs items={crumbs} />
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
    </header>
  );
}
