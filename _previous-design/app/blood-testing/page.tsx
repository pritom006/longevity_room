import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Blood Testing – Coming Soon",
  description:
    "In-clinic blood testing is coming soon to The Longevity Room. Doctor-reviewed blood panels linked to your longevity health assessment.",
  path: "/blood-testing",
});

export default function BloodTestingPage() {
  return (
    <>
      <PageHeader
        title="Blood testing"
        intro="We’re preparing in-clinic blood panels, reviewed by our doctors and explained in plain language. They will link directly to your longevity health assessment."
        crumbs={[{ name: "Blood testing", path: "/blood-testing" }]}
      />
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <div className="grid gap-10 rounded-[2rem] bg-fjord p-8 text-mist md:grid-cols-[1.2fr_1fr] md:p-14">
          <div>
            <h2 className="text-3xl md:text-4xl">Coming soon</h2>
            <p className="mt-4 max-w-[48ch] text-glacier/80">
              Blood testing will launch after we open. Leave your details and we’ll email you as soon as appointments are
              available.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-soft bg-aspen px-6 py-3.5 font-medium text-fjord-deep hover:bg-aspen-light"
            >
              Tell me when it launches
            </Link>
          </div>
          <div>
            <h3 className="font-sans text-base font-semibold tracking-normal text-mist">Planned for launch</h3>
            <ul className="mt-4 space-y-3 text-glacier/85">
              {/* TODO: confirm panels with the clinic’s medical lead. */}
              <li className="border-b border-glacier/15 pb-3">General health and wellbeing panels</li>
              <li className="border-b border-glacier/15 pb-3">Heart and metabolic health markers</li>
              <li className="border-b border-glacier/15 pb-3">Hormone and energy panels</li>
              <li>A doctor review of every result</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
