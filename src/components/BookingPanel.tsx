"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { grade, photo } from "@/lib/photos";

type Option = { slug: string; name: string; topic: string; clinikoUrl?: string };

/**
 * The booking steps. Step 1 is chosen here.
 *
 * With a Cliniko link, steps 2 and 3 (availability, health questionnaire,
 * payment) run inside Cliniko in the panel. Each service can carry its own
 * Cliniko link so the calendar opens on that appointment type; otherwise the
 * clinic's general booking link is shown.
 *
 * Without any Cliniko link, step 2 becomes a booking request that goes through
 * the enquiry form, so the "Book" buttons across the site never lead nowhere.
 *
 * A link such as /booking?treatment=cold-plunge arrives with that service chosen.
 */
export function BookingPanel({ options, clinikoUrl }: { options: Option[]; clinikoUrl: string }) {
  const [selected, setSelected] = useState(options[0].slug);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("treatment");
    if (wanted && options.some((o) => o.slug === wanted)) setSelected(wanted);
  }, [options]);

  const current = options.find((o) => o.slug === selected) ?? options[0];
  const calendar = current.clinikoUrl || clinikoUrl;
  const request = `/contact?${new URLSearchParams({ topic: current.topic, service: current.name })}`;

  return (
    <div className="sheet grid overflow-hidden rounded-[28px] lg:grid-cols-[420px_1fr]">
      <div className="border-b border-forest/10 p-6 md:p-10 lg:border-r lg:border-b-0">
        <Step n={1} title="Choose a service" />
        <ul className="mt-6 grid gap-2" role="radiogroup" aria-label="Service">
          {options.map((o) => {
            const on = o.slug === selected;
            return (
              <li key={o.slug}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSelected(o.slug)}
                  className={`flex min-h-[52px] w-full items-center justify-between gap-4 rounded-[14px] border px-5 text-left text-[15px] leading-6 transition-colors duration-150 ${
                    on
                      ? "border-forest bg-forest text-cream"
                      : "border-forest/12 text-forest/80 hover:border-forest/35 hover:text-forest"
                  }`}
                >
                  {o.name}
                  <span
                    className={`size-2 shrink-0 rounded-full transition-colors duration-150 ${on ? "bg-infrared-glow" : "bg-transparent"}`}
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {calendar ? (
        <div className="p-6 md:p-10">
          <Step n={2} title="Pick a time" />
          <iframe
            key={calendar}
            src={calendar}
            title={`Book ${current.name} at The Longevity Room`}
            className="mt-6 h-[720px] w-full rounded-[16px] border border-forest/10 bg-white md:h-[820px]"
            loading="lazy"
          />
          <div className="mt-10">
            <Step n={3} title="Answer a few health questions" />
          </div>
          <p className="mt-3 text-forest/70">
            After you pick a time, the booking asks a few health questions. Your answers go straight into the clinic’s
            secure records.
          </p>
        </div>
      ) : (
        <div className="flex flex-col p-6 md:p-10">
          <Step n={2} title="Request a time" />
          <div className="panel mt-6 flex min-h-[440px] flex-1 flex-col justify-end p-6 md:p-10">
            {/* The chosen treatment's own photograph. */}
            <div key={current.slug} className={`hero-photo absolute inset-0 ${grade(current.slug)}`} aria-hidden="true">
              <Image src={photo(current.slug)} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-pitch/90 via-pitch/50 to-pitch/10" aria-hidden="true" />
            <div className="relative">
              <p className="font-display text-[clamp(32px,3.4vw,48px)] leading-[1.05] text-white" aria-live="polite">
                {current.name}
              </p>
              <p className="mt-4 max-w-[460px] text-white/75">
                Online booking opens soon. Until then, send us a booking request with the days and times that suit you,
                and we will reply to confirm your session.
              </p>
              <Link href={request} className="pill pill-accent mt-8 w-full sm:w-auto">
                Request a booking
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Step({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-baseline gap-4">
      <span className="step-num text-[18px]">0{n}</span>
      <h2 className="h-card">{title}</h2>
    </div>
  );
}
