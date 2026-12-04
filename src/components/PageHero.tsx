import { Breadcrumbs } from "./Breadcrumbs";
import { Photo } from "./Photo";

/** Top of every inner page: breadcrumbs, label, page heading, intro, and optionally a button and a photo. */
export function PageHero({
  crumbs,
  label,
  title,
  intro,
  photo,
  children,
}: {
  crumbs: { name: string; path: string }[];
  label: string;
  title: string;
  intro: string;
  photo?: { caption: string; tone?: "warm" | "cool"; src?: string };
  children?: React.ReactNode;
}) {
  return (
    <header className={`wrap pt-[calc(var(--header-h)+16px)] ${photo ? "pb-16 lg:pb-28" : "pb-12 lg:pb-16"}`}>
      <Breadcrumbs items={crumbs} />
      <div
        className={
          photo ? "mt-10 grid items-center gap-12 lg:mt-12 lg:grid-cols-[1fr_minmax(0,480px)] lg:gap-20" : "mt-10 lg:mt-14"
        }
      >
        <div>
          <p className="enter t-label">{label}</p>
          <h1 className="enter t-page mt-5 max-w-[14em]" style={{ ["--d" as string]: "100ms" }}>
            {title}
          </h1>
          <p className="enter t-lead mt-6 max-w-[600px]" style={{ ["--d" as string]: "200ms" }}>
            {intro}
          </p>
          {children && (
            <div className="enter mt-8" style={{ ["--d" as string]: "300ms" }}>
              {children}
            </div>
          )}
        </div>
        {photo && (
          <div className="hero-photo">
            <Photo caption={photo.caption} tone={photo.tone} src={photo.src} priority className="card h-[320px] lg:h-[520px]" />
          </div>
        )}
      </div>
    </header>
  );
}
