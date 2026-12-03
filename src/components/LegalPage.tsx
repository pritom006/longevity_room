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
      <PageHero crumbs={[{ name: title, path }]} label="Legal" title={title} intro={intro} />
      <section className="wrap pb-20 lg:pb-32">
        <div className="max-w-[680px] space-y-5 border-t border-[var(--line)] pt-10">{children}</div>
      </section>
    </>
  );
}
