import { Button } from "@/components/Button";
import { ComingSoon } from "@/components/ComingSoon";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { ServiceIndex } from "@/components/ServiceIndex";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Heat, cold and body therapies, health and fitness assessments, and nurse-led aesthetics at The Longevity Room, Rossington Hall, Doncaster.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Our services"
        tone="forest"
        title="Therapies, assessments and aesthetics"
        intro="Heat, cold and body therapies, health and fitness assessments, and nurse-led aesthetics, all at Rossington Hall."
        photo={{
          src: "/photos/lymphatic-body-roller.jpg",
          alt: "A treatment room at The Longevity Room, with reclining chairs lit red beneath the LR monogram",
          position: "object-[60%_50%]",
        }}
      >
        <Button href="/booking" variant="cream">
          Book an experience
        </Button>
        <Button href="/memberships" variant="glass">
          Explore memberships
        </Button>
      </PageHero>

      <div className="wrap py-24 lg:py-36">
        <ServiceIndex services={services} />
      </div>

      <ComingSoon />
      <CtaBand />
    </>
  );
}
