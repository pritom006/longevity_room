import Image from "next/image";
import { photo } from "@/lib/photos";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

/** The closing panel on every page: the plunge pools under the lit monogram, rounded at the foot. */
export function CtaBand() {
  return (
    <section aria-labelledby="cta-heading" className="mx-auto max-w-[1360px] px-2 pb-16 md:px-8 lg:pb-24">
      <div className="panel bowl flex min-h-[780px] items-end justify-center md:min-h-[700px] lg:min-h-[760px]">
        <Image src={photo("cold-plunge")} alt="" fill sizes="(min-width: 1360px) 1300px, 100vw" className="object-cover object-[50%_48%]" />
        {/* Shade the foot for the type; leave the lit monogram above it bright. */}
        <div className="absolute inset-0 bg-gradient-to-t from-pitch/90 via-pitch/45 to-pitch/10" aria-hidden="true" />
        <Reveal className="relative px-6 pb-24 text-center md:pb-32 lg:pb-40">
          <h2 id="cta-heading" className="mx-auto max-w-[10em] font-display text-[clamp(40px,5.6vw,84px)] leading-[1.02] text-white">
            Your health. Your future.
          </h2>
          <p className="lead mx-auto mt-5 max-w-[440px] !text-white/80">Make time for yourself today, for the life ahead.</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button href="/booking" variant="accent">
              Book an experience
            </Button>
            <Button href="/memberships" variant="glass">
              Become a member
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
