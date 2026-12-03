"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { BookButton } from "./BookButton";
import { site } from "@/lib/site";

/**
 * The home hero and the site's signature moment: a temperature dial running
 * from ice-bath cold to sauna heat. Dragging it changes the reading, the
 * colour of the whole hero and the line that says what happens at that
 * temperature. The numbers are the real operating temperatures.
 */
const MIN = 3;
const MAX = 90;
const BODY = 37;
const SCALE = 96; // the track runs 0–96 so the ends never sit in the rounded caps
const COLD = [11, 39, 46]; // fjord-deep
const HOT = [84, 46, 20]; // sauna wood, darkened to carry light text
const marks = [MAX, BODY, MIN];

const clamp = (n: number) => Math.min(MAX, Math.max(MIN, Math.round(n)));

function zone(t: number) {
  if (t >= 75)
    return {
      name: "Sauna",
      line: "Dry Finnish-style heat at 80–90°C, in rounds of 10 to 15 minutes",
      href: "/treatments/sauna",
      cta: "About the sauna",
    };
  if (t <= 8)
    return {
      name: "Ice bath",
      line: "Filtered cold water at 3–6°C, with staff to talk you through it",
      href: "/treatments/ice-bath",
      cta: "About the ice bath",
    };
  if (t >= 33 && t <= 41)
    return {
      name: "You",
      line: "Body temperature, and where the doctor comes in. A short screening sets your limits for heat and cold",
      href: "/treatments/medical-screening",
      cta: "About medical screening",
    };
  return {
    name: "Between the two",
    line: "Contrast therapy takes you from one to the other and back, in one 60-minute session",
    href: "/treatments/contrast-therapy",
    cta: "About contrast therapy",
  };
}

export function ThermalHero() {
  const [t, setT] = useState(BODY);
  const [touched, setTouched] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const value = useRef(BODY);
  const dragging = useRef(false);
  const raf = useRef(0);

  const apply = useCallback((next: number) => {
    value.current = next;
    setT(next);
  }, []);

  const tween = useCallback(
    (to: number, duration: number, delay = 0) => {
      cancelAnimationFrame(raf.current);
      const from = value.current;
      const start = performance.now() + delay;
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start) / duration));
        const eased = 1 - Math.pow(1 - p, 3);
        apply(Math.round(from + (to - from) * eased));
        if (p < 1) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    },
    [apply],
  );

  // On load the reading climbs from body temperature to sauna heat, once.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) apply(MAX);
    else tween(MAX, 1400, 300);
    return () => cancelAnimationFrame(raf.current);
  }, [apply, tween]);

  const fromPointer = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = track.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const vertical = r.height > r.width;
    const f = vertical ? 1 - (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
    cancelAnimationFrame(raf.current);
    apply(clamp(f * SCALE));
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const steps: Record<string, number> = {
      ArrowUp: 1,
      ArrowRight: 1,
      ArrowDown: -1,
      ArrowLeft: -1,
      PageUp: 10,
      PageDown: -10,
    };
    let next: number | null = null;
    if (e.key in steps) next = clamp(value.current + steps[e.key]);
    else if (e.key === "Home") next = MIN;
    else if (e.key === "End") next = MAX;
    if (next === null) return;
    e.preventDefault();
    cancelAnimationFrame(raf.current);
    setTouched(true);
    apply(next);
  };

  const heat = (t - MIN) / (MAX - MIN);
  const bg = `rgb(${COLD.map((c, i) => Math.round(c + (HOT[i] - c) * heat)).join(" ")})`;
  const z = zone(t);

  return (
    <section className="text-mist transition-[background-color] duration-300" style={{ backgroundColor: bg }}>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-12 pb-16 md:px-8 md:pt-16 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16 lg:py-16">
        <div>
          <p className="enter text-aspen-light">Opening {site.openingDateLabel}</p>
          <h1 className="enter mt-5 text-4xl sm:text-5xl xl:text-6xl" style={{ ["--d" as string]: "60ms" }}>
            <span className="block">Sauna and ice bath on one side.</span>
            <span className="block">A doctor on the other</span>
          </h1>
          <p className="enter mt-6 max-w-[46ch] text-lg text-glacier/85" style={{ ["--d" as string]: "120ms" }}>
            A recovery centre with a traditional sauna and ice baths, joined to a private medical clinic. Come in to
            recover after training, to see a doctor, or to do both on the same visit.
          </p>
          <div className="enter mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "180ms" }}>
            <BookButton variant="light">Book a session</BookButton>
            <Link
              href="#treatments"
              className="inline-flex items-center justify-center rounded-soft border border-mist/30 px-6 py-3.5 text-[0.95rem] font-medium text-mist transition-[border-color,transform] duration-150 hover:border-mist active:scale-[0.98]"
            >
              See treatments
            </Link>
          </div>
        </div>

        <div className="enter flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-end lg:gap-6" style={{ ["--d" as string]: "240ms" }}>
          <div className="lg:flex-1 lg:text-right">
            <p className="font-serif text-8xl leading-none tabular-nums xl:text-[9rem]">{t}°</p>
            <p className="mt-3 font-serif text-2xl text-aspen-light">{z.name}</p>
            <p className="mt-2 min-h-[5rem] max-w-[32ch] text-glacier/85 lg:ml-auto">{z.line}</p>
            <Link
              href={z.href}
              className="mt-2 inline-block font-medium text-mist underline decoration-aspen decoration-2 underline-offset-4"
            >
              {z.cta}
            </Link>
            <p
              className={`mt-6 text-sm text-glacier/75 transition-opacity duration-300 ${touched ? "opacity-0" : "opacity-100"}`}
              aria-hidden={touched}
            >
              Drag the scale to change the temperature
            </p>
          </div>

          <div className="relative mb-10 shrink-0 lg:mb-0 lg:ml-16">
            <div
              ref={track}
              role="slider"
              tabIndex={0}
              aria-label="Temperature"
              aria-orientation="vertical"
              aria-valuemin={MIN}
              aria-valuemax={MAX}
              aria-valuenow={t}
              aria-valuetext={`${t}°C, ${z.name}`}
              className="dial-track relative h-12 w-full cursor-grab touch-pan-y rounded-full ring-1 ring-white/15 active:cursor-grabbing lg:h-[30rem] lg:w-24 lg:touch-none"
              style={{ ["--f" as string]: t / SCALE }}
              onKeyDown={onKeyDown}
              onPointerDown={(e) => {
                dragging.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                setTouched(true);
                fromPointer(e);
              }}
              onPointerMove={(e) => {
                if (dragging.current) fromPointer(e);
              }}
              onPointerUp={() => (dragging.current = false)}
              onPointerCancel={() => (dragging.current = false)}
            >
              <span className="dial-thumb" aria-hidden="true" />
            </div>
            {marks.map((m) => (
              <button
                key={m}
                type="button"
                className="dial-tick tabular-nums"
                style={{ ["--p" as string]: m / SCALE }}
                aria-label={`Set to ${m} degrees, ${zone(m).name}`}
                onClick={() => {
                  setTouched(true);
                  tween(m, 600);
                }}
              >
                {m}°
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
