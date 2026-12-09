"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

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
    <div className="card grid bg-forest lg:grid-cols-[440px_1fr]">
      <div className="border-b border-[var(--line)] p-6 md:p-10 lg:border-r lg:border-b-0">
        <p className="t-label">Step 01</p>
        <h2 className="t-h3 mt-2">Choose a service</h2>
        <ul className="mt-6 grid gap-2.5" role="radiogroup" aria-label="Service">
          {options.map((o) => {
            const on = o.slug === selected;
            return (
              <li key={o.slug}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  onClick={() => setSelected(o.slug)}
                  className={`flex min-h-[56px] w-full items-center rounded-brand border px-[18px] text-left text-[15px] leading-6 transition-colors duration-150 ${
                    on
                      ? "border-cream bg-cream font-normal text-night"
                      : "border-[var(--line)] text-cream/75 hover:border-cream hover:text-cream"
                  }`}
                >
                  {o.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {calendar ? (
        <div className="p-6 md:p-10">
          <p className="t-label">Step 02</p>
          <h2 className="t-h3 mt-2">Pick a time</h2>
          <iframe
            key={calendar}
            src={calendar}
            title={`Book ${current.name} at The Longevity Room`}
            className="mt-6 h-[720px] w-full rounded-brand border border-[var(--line)] bg-cream md:h-[820px]"
            loading="lazy"
          />

          <p className="t-label mt-10">Step 03</p>
          <h2 className="t-h3 mt-2">Answer a few health questions</h2>
          <p className="mt-2">
            After you pick a time, the booking asks a few health questions. Your answers go straight into the clinic’s
            secure records.
          </p>
        </div>
      ) : (
        <div className="p-6 md:p-10">
          <p className="t-label">Step 02</p>
          <h2 className="t-h3 mt-2">Request a time</h2>
          <div className="mt-6 rounded-brand border border-[var(--line)] bg-night px-6 py-10 md:px-10 md:py-12">
            <p className="t-h3 font-display text-cream" aria-live="polite">
              {current.name}
            </p>
            <p className="mt-3 max-w-[460px]">
              Online booking opens soon. Until then, send us a booking request with the days and times that suit you,
              and we will reply to confirm your session.
            </p>
            <Link href={request} className="btn btn-primary mt-8 w-full sm:w-auto">
              Request a booking
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
