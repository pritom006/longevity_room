"use client";

import Image from "next/image";
import { useState } from "react";
import { grade, photo } from "@/lib/photos";

const reasons = [
  {
    title: "Clinical expertise",
    text: "Professional healthcare knowledge at the foundation of our approach.",
    image: "advanced-aesthetics",
  },
  {
    title: "Advanced technology",
    text: "Carefully selected therapies and assessment technologies.",
    image: "lymphatic-body-roller",
  },
  {
    title: "Measurable health",
    text: "Understand your body and track meaningful changes over time.",
    image: "body-composition-scan",
  },
  {
    title: "Long-term focus",
    text: "A philosophy centred on living well, performing well and ageing well.",
    image: "cold-plunge",
  },
  {
    title: "An exceptional setting",
    text: "A private wellness experience within the historic surroundings of Rossington Hall.",
    image: "infrared-sauna",
  },
];

/** "Why The Longevity Room?": one reason open at a time, its photograph beside the list. */
export function WhyAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <div className="lg:pt-6">
        <h2 id="why-heading" className="max-w-[10em] font-display text-[clamp(36px,4.4vw,64px)] leading-[1.05] text-forest">
          Beyond conventional wellness.
        </h2>
        <p className="t-lead mt-5 max-w-[460px] text-forest/70">Why The Longevity Room.</p>

        <ul className="mt-10 border-t border-forest/12 lg:mt-14">
          {reasons.map((r, i) => {
            const on = open === i;
            return (
              <li key={r.title} data-open={on} className="border-b border-forest/12">
                <h3>
                  <button
                    type="button"
                    id={`why-${i}`}
                    aria-expanded={on}
                    aria-controls={`why-panel-${i}`}
                    onClick={() => setOpen(i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[24px] leading-8 text-forest transition-colors hover:text-sage-deep lg:py-6 lg:text-[28px]"
                  >
                    {r.title}
                    <svg className="why-chev shrink-0" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M3 6l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </h3>
                <div id={`why-panel-${i}`} role="region" aria-labelledby={`why-${i}`} className="why-body" inert={!on}>
                  <div>
                    <p className="max-w-[440px] pb-6 text-forest/75">{r.text}</p>
                    {/* On phones the photograph sits inside the open row. */}
                    <div className={`relative mb-6 aspect-[4/3] overflow-hidden rounded-[20px] bg-pitch lg:hidden ${grade(r.image)}`}>
                      <Image src={photo(r.image)} alt="" fill sizes="100vw" className="object-cover" />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="sticky top-28 hidden lg:block" aria-hidden="true">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-pitch">
          {reasons.map((r, i) => (
            <div key={r.title} data-on={open === i} className={`why-img absolute inset-0 ${grade(r.image)}`}>
              <Image src={photo(r.image)} alt="" fill sizes="(min-width: 1024px) 45vw, 1px" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
