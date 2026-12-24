import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="wrap pt-[calc(var(--header-h)+80px)] pb-24 lg:pb-40">
      <h1 className="enter h-display max-w-[11em]" style={{ ["--d" as string]: "80ms" }}>
        This page doesn’t exist
      </h1>
      <p className="enter lead mt-6" style={{ ["--d" as string]: "180ms" }}>
        The link may be out of date. Try one of these instead.
      </p>
      <div className="enter mt-9 flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "280ms" }}>
        <Button href="/" variant="accent">
          Go to the home page
        </Button>
        <Button href="/services" variant="line">
          Explore services
        </Button>
      </div>
    </section>
  );
}
