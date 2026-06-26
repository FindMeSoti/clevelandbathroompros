import { FaqItem } from "@/lib/types";

type FaqAccordionProps = {
  faqs: FaqItem[];
};

export function FaqAccordion({ faqs }: FaqAccordionProps) {
  return (
    <div className="space-y-3">
      {faqs.map((faq) => (
        <details key={faq.question} className="rounded-2xl border border-[var(--wood)]/60 bg-white p-5">
          <summary className="cursor-pointer text-base font-semibold text-[var(--charcoal)]">
            {faq.question}
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
