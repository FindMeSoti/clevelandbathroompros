import Link from "next/link";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { Service } from "@/lib/types";
import { services } from "@/data/services";

type ServicePageTemplateProps = {
  service: Service;
};

export function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const related = services.filter((item) => service.relatedSlugs.includes(item.slug));

  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy)]/80">Service</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--charcoal)] sm:text-5xl">
          {service.name}
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">{service.intro}</p>
        <div className="mt-8">
          <CtaButtons primaryLabel="Schedule a Consultation" primaryHref="/free-estimate" />
        </div>
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
          <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Benefits</h2>
          <ul className="mt-4 space-y-3 text-[var(--muted)]">
            {service.benefits.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
          <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Our Process</h2>
          <ol className="mt-4 space-y-3 text-[var(--muted)]">
            {service.process.map((step, index) => (
              <li key={step}>
                {index + 1}. {step}
              </li>
            ))}
          </ol>
        </article>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Common Questions</h2>
        <div className="mt-5">
          <FaqAccordion faqs={service.faqs} />
        </div>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Related Services</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="rounded-full border border-[var(--wood)] px-4 py-2 text-sm font-semibold text-[var(--navy)]"
            >
              {item.name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
