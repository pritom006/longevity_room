import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="wrap pt-[calc(var(--header-h)+72px)] pb-24 lg:pb-40">
      <p className="enter t-label">Page not found</p>
      <h1 className="enter t-page mt-5 max-w-[12em]" style={{ ["--d" as string]: "100ms" }}>
        This page doesn’t exist
      </h1>
      <p className="enter t-lead mt-6" style={{ ["--d" as string]: "200ms" }}>
        The link may be out of date. Try one of these instead.
      </p>
      <div className="enter mt-8 flex flex-col gap-4 sm:flex-row" style={{ ["--d" as string]: "300ms" }}>
        <Button href="/">Go to the home page</Button>
        <Button href="/services" variant="secondary">
          Explore services
        </Button>
      </div>
    </section>
  );
}
