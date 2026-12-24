import { PageHero } from "./PageHero";

/** Shared layout for the privacy, cookie and terms pages. */
export function LegalPage({
  title,
  path,
  intro,
  children,
}: {
  title: string;
  path: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <PageHero crumbs={[{ name: title, path }]} title={title} intro={intro} />
      <section className="wrap pt-14 pb-24 lg:pt-20 lg:pb-36">
        <div className="max-w-[680px] space-y-5 border-t border-forest/12 pt-10 text-forest/76">{children}</div>
      </section>
    </>
  );
}
