"use client";

import { useEffect, useRef } from "react";

/**
 * Slides its content up 32px and fades it in the first time it scrolls into view.
 * Content already on screen at load is left alone, and nothing is hidden without
 * script or when the visitor prefers reduced motion.
 *
 * delay: milliseconds, used to stagger a row (100 between cards, 120 between numbered cards).
 * duration: 600 for cards (default), 500 for numbered cards.
 * as: "li" when it is an item of a list.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add("reveal");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("reveal-in");
        io.disconnect();
      },
      // No bottom inset: content at the very end of the page must still be able to trigger.
      { threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: Record<string, string> = {};
  if (delay) style["--d"] = `${delay}ms`;
  if (duration) style["--t"] = `${duration}ms`;

  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement & HTMLLIElement>} className={className} style={style}>
      {children}
    </Tag>
  );
}
