"use client";

import { useEffect, useRef, useState } from "react";
import type { Group } from "@/lib/services";

const colour: Record<Group, string> = {
  therapy: "var(--color-infrared-glow)",
  assessment: "var(--color-cream)",
  aesthetics: "var(--color-sage)",
};

/**
 * One dot per treatment, coloured by kind, set in a ring with a faint outer
 * ring for depth. The dots draw in one by one the first time it is seen.
 */
export function TreatmentRing({ groups }: { groups: Group[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const n = groups.length;
  const outer = 28;

  return (
    <svg ref={ref} viewBox="0 0 320 320" className={`mx-auto w-full max-w-[300px] ${on ? "ring-on" : ""}`} aria-hidden="true">
      {Array.from({ length: outer }, (_, i) => {
        const a = (i / outer) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle
            key={`o${i}`}
            className="ring-dot"
            style={{ ["--i" as string]: n + i / 3 }}
            cx={160 + Math.cos(a) * 146}
            cy={160 + Math.sin(a) * 146}
            r="2.6"
            fill="rgb(239 228 214 / 0.22)"
          />
        );
      })}
      {groups.map((g, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return (
          <circle
            key={i}
            className="ring-dot"
            style={{ ["--i" as string]: i }}
            cx={160 + Math.cos(a) * 104}
            cy={160 + Math.sin(a) * 104}
            r="9"
            fill={colour[g]}
          />
        );
      })}
      <text x="160" y="172" textAnchor="middle" className="font-display" fontSize="64" fill="var(--color-cream)">
        {n}
      </text>
    </svg>
  );
}

