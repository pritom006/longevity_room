"use client";

import { useState } from "react";
import { BookButton } from "./BookButton";

/**
 * A quick guide to whether a visitor should book the medical screening before
 * a first session. The three conditions are the ones the site already names;
 * the clinic's medical lead should confirm the wording before launch.
 */
const options = ["A heart or blood-pressure condition", "I’m pregnant", "I’m not sure"];

export function ScreeningCheck() {
  const [picked, setPicked] = useState<string[]>([]);
  const screen = picked.length > 0;

  const toggle = (option: string) =>
    setPicked((current) => (current.includes(option) ? current.filter((o) => o !== option) : [...current, option]));

  return (
    <div className="rounded-2xl border border-frost bg-white p-6 md:p-8">
      <h3 className="font-sans text-base font-semibold tracking-normal text-ink">Do any of these apply to you?</h3>
      <div className="mt-4 flex flex-col gap-2">
        {options.map((option) => {
          const on = picked.includes(option);
          return (
            <button
              key={option}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(option)}
              className={`flex items-center gap-3 rounded-lg border px-4 py-3 text-left transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.99] ${on ? "border-fjord bg-glacier/50 text-fjord" : "border-frost text-ink hover:border-fjord/50"}`}
            >
              <span
                aria-hidden="true"
                className={`grid size-5 shrink-0 place-items-center rounded border transition-colors duration-150 ${on ? "border-fjord bg-fjord text-mist" : "border-frost bg-white"}`}
              >
                {on && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2.5 6.5l2.5 2.5 4.5-5.5" />
                  </svg>
                )}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      <div className="mt-6 border-t border-frost pt-6" aria-live="polite">
        <div key={screen ? "screen" : "book"} className="swap-in">
          <p className="font-serif text-2xl leading-tight text-fjord">
            {screen ? "Book the medical screening first" : "You can book a session straight away"}
          </p>
          <p className="mt-2 text-slate">
            {screen
              ? "A clinician checks your blood pressure and tells you what is safe for you. It takes 15 minutes and can be on the same day as your first session."
              : "Most people don’t need to see a doctor first. Everyone fills in a health form before their first session."}
          </p>
          <div className="mt-5">
            {screen ? (
              <BookButton service="medical-screening">Book a screening</BookButton>
            ) : (
              <BookButton>Book a session</BookButton>
            )}
          </div>
        </div>
      </div>
      <p className="mt-5 text-sm text-slate">A guide only, not medical advice</p>
    </div>
  );
}
