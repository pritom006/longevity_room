import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";

/** Accessible FAQ built on <details>, with FAQPage structured data. The first answer starts open. */
export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-forest/12">
      <JsonLd data={faqSchema(faqs)} />
      {faqs.map((f, i) => (
        <details key={f.q} open={i === 0} className="faq border-b border-forest/12">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[22px] leading-8 transition-colors duration-150 lg:text-[24px] [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg className="faq-icon shrink-0 text-forest/60" width="14" height="14" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <line x1="0" y1="6" x2="12" y2="6" />
              <line x1="6" y1="0" x2="6" y2="12" />
            </svg>
          </summary>
          <p className="max-w-[62ch] pb-7 text-forest/72">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
