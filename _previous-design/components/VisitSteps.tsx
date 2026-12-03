"use client";

import { useEffect, useRef, useState } from "react";

/** The steps of a visit. A line fills along them as the visitor scrolls, and each step lights up as the line reaches it. */
export function VisitSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  // Everything is lit until script takes over, so the list reads fine without it.
  const [active, setActive] = useState(steps.length);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.8 - r.top) / (r.height + vh * 0.3)));
      el.style.setProperty("--p", p.toFixed(3));
      setActive(Math.min(steps.length, Math.ceil(p * steps.length)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [steps.length]);

  return (
    <div ref={ref} className="relative mt-12 border-l-2 border-fjord/15 md:border-t-2 md:border-l-0">
      <span className="steps-fill" aria-hidden="true" />
      <ol className="grid gap-10 md:grid-cols-4 md:gap-8">
        {steps.map((s, i) => (
          <li
            key={s.title}
            className={`pl-6 transition-opacity duration-500 md:pt-6 md:pl-0 ${i < active ? "opacity-100" : "opacity-40"}`}
          >
            <span className="font-serif text-xl text-aspen-deep">{i + 1}</span>
            <h3 className="mt-2 font-sans text-lg font-semibold tracking-normal text-ink">{s.title}</h3>
            <p className="mt-2 text-slate">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
