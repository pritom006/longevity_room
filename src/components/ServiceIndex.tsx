"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { grade } from "@/lib/photos";
import type { Group, Service } from "@/lib/services";

const groups: { id: Group; name: string }[] = [
  { id: "therapy", name: "Therapies" },
  { id: "assessment", name: "Assessments" },
  { id: "aesthetics", name: "Aesthetics" },
];

/**
 * Every service as one quiet list. On a wide screen the photograph beside
 * the list changes to the row under the pointer (or the focused row).
 */
export function ServiceIndex({ services }: { services: Service[] }) {
  const [active, setActive] = useState(services[0].slug);
  const current = services.find((s) => s.slug === active) ?? services[0];

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-24">
      <div className="svc-list">
        {groups.map((g) => (
          <section key={g.id} aria-label={g.name} className="mt-12 first:mt-0">
            <h3 className="t-label">{g.name}</h3>
            <ul className="mt-4 border-t border-[var(--line)]">
              {services
                .filter((s) => s.group === g.id)
                .map((s) => (
                  <li key={s.slug} className="border-b border-[var(--line)]">
                    <Link
                      href={`/treatments/${s.slug}`}
                      className="svc-row flex items-center gap-5 py-5 lg:py-6"
                      onMouseEnter={() => setActive(s.slug)}
                      onFocus={() => setActive(s.slug)}
                    >
                      <span
                        className={`${grade(`/photos/${s.slug}.jpg`)} relative size-14 shrink-0 overflow-hidden rounded-brand lg:hidden`}
                      >
                        <Image src={`/photos/${s.slug}.jpg`} alt="" fill sizes="56px" className="object-cover" />
                      </span>
                      <span className="font-display text-[26px] leading-8 text-cream lg:text-[40px] lg:leading-[46px]">
                        {s.name}
                      </span>
                      <svg
                        className="svc-arrow ml-auto hidden shrink-0 text-cream lg:block"
                        width="34"
                        height="12"
                        viewBox="0 0 34 12"
                        fill="none"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M0 6h33M28 1l5 5-5 5" />
                      </svg>
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="hidden lg:block" aria-hidden="true">
        <div className="sticky top-[calc(var(--header-h)+32px)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] bg-pitch">
            {/* Each photo carries its own grade, so stand-ins and the client's photos can sit side by side. */}
            {services.map((s) => (
              <div
                key={s.slug}
                data-on={s.slug === active}
                className={`svc-img absolute inset-0 ${grade(`/photos/${s.slug}.jpg`)}`}
              >
                <Image src={`/photos/${s.slug}.jpg`} alt="" fill sizes="440px" className="object-cover" />
              </div>
            ))}
          </div>
          <p className="t-small mt-6 min-h-[78px] max-w-[400px]">{current.summary}</p>
        </div>
      </div>
    </div>
  );
}
