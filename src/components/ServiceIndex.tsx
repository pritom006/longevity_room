"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { grade, photo } from "@/lib/photos";
import type { Group, Service } from "@/lib/services";

const groups: { id: Group; anchor: string; name: string; note?: string }[] = [
  { id: "therapy", anchor: "therapies", name: "Heat, cold and body therapies" },
  { id: "assessment", anchor: "assessments", name: "Health and fitness assessments" },
  {
    id: "aesthetics",
    anchor: "aesthetics",
    name: "Nurse-led aesthetics",
    note: "Delivered by an experienced nurse prescriber, with over 15 years of experience.",
  },
];

/**
 * Every service as one list, grouped. On a wide screen the arched photograph
 * beside the list changes to the row under the pointer (or the focused row).
 */
export function ServiceIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState(services[0].slug);
  const current = services.find((s) => s.slug === active) ?? services[0];

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-20">
      <div className="svc-list">
        {groups.map((g) => {
          const items = services.filter((s) => s.group === g.id);
          return (
            <section key={g.id} id={g.anchor} aria-labelledby={`${g.anchor}-heading`} className="mt-16 scroll-mt-28 first:mt-0 lg:mt-24">
              <div className="flex items-baseline justify-between gap-6">
                <h2 id={`${g.anchor}-heading`} className="h-card">
                  {g.name}
                </h2>
                <span className="meta tabular-nums">{String(items.length).padStart(2, "0")}</span>
              </div>
              {g.note && <p className="meta mt-2 max-w-[460px]">{g.note}</p>}
              <ul className="mt-6 border-t border-forest/12">
                {items.map((s) => (
                  <li key={s.slug} className="border-b border-forest/12">
                    <Link
                      href={`/treatments/${s.slug}`}
                      className="svc-row flex items-center gap-5 py-5 transition-opacity duration-200 lg:py-7"
                      onMouseEnter={() => setActive(s.slug)}
                      onFocus={() => setActive(s.slug)}
                    >
                      <span className={`${grade(s.slug)} relative size-16 shrink-0 overflow-hidden rounded-[12px] bg-pitch lg:hidden`}>
                        <Image src={photo(s.slug)} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                      <span className="min-w-0">
                        <span className="svc-name block font-display text-[26px] leading-8 text-forest lg:text-[44px] lg:leading-[50px]">
                          {s.name}
                        </span>
                        <span className="mt-1 block text-[15px] leading-6 text-forest/65 lg:hidden">{s.pillar}</span>
                      </span>
                      <svg
                        className="svc-arrow ml-auto hidden shrink-0 text-sage-deep lg:block"
                        width="34"
                        height="12"
                        viewBox="0 0 34 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        aria-hidden="true"
                      >
                        <path d="M0 6h33M28 1l5 5-5 5" />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-[calc(var(--header-h)+40px)]">
          <div className="door aspect-[4/5]">
            {/* Each photo carries its own grade, so stand-ins and the client's photos can sit side by side. */}
            {services.map((s) => (
              <div key={s.slug} data-on={s.slug === active} className={`svc-img absolute inset-0 ${grade(s.slug)}`}>
                <Image src={photo(s.slug)} alt="" fill sizes="460px" className="object-cover" />
              </div>
            ))}
            <span className="chip absolute bottom-5 left-5">{current.pillar}</span>
          </div>
          <p className="mt-6 min-h-[78px] max-w-[400px] text-[16px] leading-[26px] text-forest/70">{current.summary}</p>
        </div>
      </div>
    </div>
  );
}
