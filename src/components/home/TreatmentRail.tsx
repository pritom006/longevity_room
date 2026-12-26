"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { grade, photo } from "@/lib/photos";
import type { Service } from "@/lib/services";

/**
 * Every treatment as a tall photo card in a row that scrolls sideways (swipe,
 * trackpad or the arrow buttons). Native scrolling with snap points, so it
 * works by touch and keyboard without any script at all.
 */
export function TreatmentRail({ services }: { services: Service[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      setAtStart(el.scrollLeft < 8);
      setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    const by = card ? card.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * by * (window.innerWidth >= 1024 ? 2 : 1), behavior: "smooth" });
  };

  return (
    <div>
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <span className="eyebrow mb-5">Our services</span>
          <h2 id="treatments-heading" className="max-w-[12em] font-display text-[clamp(36px,4.4vw,64px)] leading-[1.05] text-forest">
            Discover your wellness experience.
          </h2>
        </div>
        <div className="hidden shrink-0 gap-2 md:flex">
          <button type="button" className="round-btn" onClick={() => step(-1)} disabled={atStart} aria-label="Previous treatments">
            <Arrow flip />
          </button>
          <button type="button" className="round-btn" onClick={() => step(1)} disabled={atEnd} aria-label="Next treatments">
            <Arrow />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        className="rail mt-10 pb-2 lg:mt-14"
        aria-label="Treatments and assessments"
      >
        {services.map((s, i) => (
          <li key={s.slug}>
            <Link href={`/treatments/${s.slug}`} className="rail-card group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-pitch">
                <div className={`rail-photo absolute inset-0 ${grade(s.slug)}`}>
                  <Image
                    src={photo(s.slug)}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 360px, 78vw"
                    className="object-cover"
                    loading={i < 4 ? "eager" : "lazy"}
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-pitch/60 to-transparent" />
                <span className="chip absolute bottom-4 left-4">{s.pillar}</span>
              </div>
              <p className="mt-5 pr-4 text-[16px] leading-[25px]">
                <span className="font-medium text-forest">{s.name}.</span>{" "}
                <span className="text-forest/65">{s.summary}</span>
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={flip ? "rotate-180" : ""}>
      <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
