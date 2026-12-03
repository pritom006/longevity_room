"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Review = { quote: string; name: string };

/**
 * Sliding row of reviews. Previous and Next move one card (500ms ease-in-out),
 * and the row advances by itself every 6s once there are real reviews.
 * With no reviews yet it shows the three placeholder slots from the design.
 */
export function Reviews({ reviews }: { reviews: Review[] }) {
  const real = reviews.length > 0;
  const items: Review[] = real
    ? reviews
    : Array.from({ length: 3 }, () => ({ quote: "Genuine client review to be added after launch.", name: "Client name" }));

  const track = useRef<HTMLUListElement>(null);
  const [per, setPer] = useState(3);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const max = Math.max(0, items.length - per);
  const at = Math.min(index, max);

  // Cards per view comes from CSS (1 on phones, 2 on tablets, 3 on desktop).
  const measure = useCallback(() => {
    if (!track.current) return;
    setPer(Number(getComputedStyle(track.current).getPropertyValue("--per")) || 1);
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  useEffect(() => {
    if (!real || paused || max === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (Math.min(i, max) >= max ? 0 : i + 1)), 6000);
    return () => window.clearInterval(id);
  }, [real, paused, max]);

  const arrow = "btn btn-secondary btn-sm disabled:pointer-events-none disabled:opacity-45";

  return (
    <div onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="t-label">Client experiences</p>
          <h2 id="reviews-heading" className="t-h2 mt-4">
            The experiences that define us.
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:flex">
          <button type="button" className={arrow} disabled={at === 0} onClick={() => setIndex(at - 1)}>
            Previous
          </button>
          <button type="button" className={arrow} disabled={at >= max} onClick={() => setIndex(at + 1)}>
            Next
          </button>
        </div>
      </div>

      <div className="mt-10 overflow-hidden lg:mt-14">
        <ul
          ref={track}
          className="reviews-track [--gap:20px] [--per:1] md:[--per:2] lg:[--gap:28px] lg:[--per:3]"
          style={{ transform: `translateX(calc(${-at} * (100% + var(--gap)) / var(--per)))` }}
        >
          {items.map((r, i) => (
            <li key={i} aria-hidden={i < at || i >= at + per || undefined}>
              <figure
                className={`flex h-full min-h-[220px] flex-col justify-between rounded-brand p-9 ${
                  real ? "border border-[var(--line)] bg-forest" : "border border-dashed border-sage/55"
                }`}
              >
                <blockquote className={real ? "text-cream/90" : ""}>{r.quote}</blockquote>
                <figcaption className="mt-10 text-[15px] leading-6 text-sage">{r.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      {!real && (
        <p className="mt-6 text-[14px] leading-[22px] text-sage">
          A sliding row of reviews. The Google rating will show here once there are reviews.
        </p>
      )}
    </div>
  );
}
