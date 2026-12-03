"use client";

import { useEffect, useState } from "react";

type Option = { slug: string; name: string };

/**
 * The three booking steps. Step 1 is chosen here; steps 2 and 3 (availability,
 * health questionnaire, payment) are handled by Cliniko inside the panel.
 * A link such as /booking?treatment=cold-plunge arrives with that service chosen.
 */
export function BookingPanel({ options, clinikoUrl }: { options: Option[]; clinikoUrl: string }) {
  const [selected, setSelected] = useState(options[0].slug);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("treatment");
    if (wanted && options.some((o) => o.slug === wanted)) setSelected(wanted);
  }, [options]);

  const current = options.find((o) => o.slug === selected) ?? options[0];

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
                      : "border-[var(--line)] text-cream/75 hover:border-amber hover:text-cream"
                  }`}
                >
                  {o.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-6 md:p-10">
        <p className="t-label">Step 02</p>
        <h2 className="t-h3 mt-2">Pick a time</h2>
        {clinikoUrl ? (
          <iframe
            src={clinikoUrl}
            title={`Book ${current.name} at The Longevity Room`}
            className="mt-6 h-[820px] w-full rounded-brand border border-[var(--line)] bg-cream"
            loading="lazy"
          />
        ) : (
          <div className="mt-6 grid min-h-[320px] place-items-center rounded-brand border border-dashed border-sage/55 bg-night px-6 py-12 text-center">
            <div>
              <p className="t-h3 font-display tracking-[0.06em] text-cream uppercase">The Cliniko calendar appears here</p>
              <p className="mx-auto mt-3 max-w-[400px] text-[15px] leading-6 text-sage">
                Live availability, the health questionnaire and payment are handled by the clinic’s Cliniko booking
                system, shown inside this panel.
              </p>
            </div>
          </div>
        )}

        <p className="t-label mt-10">Step 03</p>
        <h2 className="t-h3 mt-2">Answer a few health questions</h2>
        <p className="mt-2">Your answers go straight into the clinic’s secure records.</p>
      </div>
    </div>
  );
}
