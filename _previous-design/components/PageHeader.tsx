import { Breadcrumbs } from "./Breadcrumbs";

export function PageHeader({
  title,
  intro,
  crumbs,
  children,
}: {
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  return (
    <header className="mx-auto max-w-7xl px-5 pt-10 pb-14 md:px-8 md:pt-14 md:pb-20">
      <Breadcrumbs items={crumbs} />
      <h1 className="enter mt-8 max-w-[20ch] text-4xl text-fjord md:text-5xl lg:text-6xl">{title}</h1>
      <p className="enter mt-5 max-w-[60ch] text-lg text-slate" style={{ ["--d" as string]: "60ms" }}>
        {intro}
      </p>
      {children && (
        <div className="enter" style={{ ["--d" as string]: "120ms" }}>
          {children}
        </div>
      )}
    </header>
  );
}
