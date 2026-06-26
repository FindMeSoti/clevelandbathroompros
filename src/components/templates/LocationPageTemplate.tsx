import { CtaButtons } from "@/components/sections/CtaButtons";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { LocationPage } from "@/lib/types";

type LocationPageTemplateProps = {
  location: LocationPage;
};

export function LocationPageTemplate({ location }: LocationPageTemplateProps) {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy)]/80">
          Service Area
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--charcoal)] sm:text-5xl">
          Bathroom Remodeling in {location.city}, Ohio
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[var(--muted)]">{location.intro}</p>
        <div className="mt-8">
          <CtaButtons />
        </div>
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-2">
        <article className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
          <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Local Remodeling Insights</h2>
          <ul className="mt-4 space-y-3 text-[var(--muted)]">
            {location.localInsights.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
          <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Popular Projects in {location.city}</h2>
          <ul className="mt-4 space-y-3 text-[var(--muted)]">
            {location.projectFocus.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Frequently Asked Questions</h2>
        <div className="mt-5">
          <FaqAccordion faqs={location.faqs} />
        </div>
      </section>
    </main>
  );
}
