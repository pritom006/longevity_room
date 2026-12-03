import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";

/** Accessible FAQ built on <details>, with FAQPage structured data. The first answer starts open, as in the design. */
export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div>
      <JsonLd data={faqSchema(faqs)} />
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} className="faq border-b border-[var(--line)]">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] leading-7 font-normal text-cream transition-colors duration-150 hover:text-amber [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg
              className="faq-icon shrink-0 text-amber"
              width="12"
              height="12"
              viewBox="0 0 12 12"
              stroke="currentColor"
              strokeWidth="1"
              aria-hidden="true"
            >
              <line x1="0" y1="6" x2="12" y2="6" />
              <line x1="6" y1="0" x2="6" y2="12" />
            </svg>
          </summary>
          <p className="max-w-[66ch] pb-7">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
