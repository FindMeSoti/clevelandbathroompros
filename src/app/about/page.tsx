import { SectionHeading } from "@/components/sections/SectionHeading";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { absoluteUrl, breadcrumbSchema, buildMetadata, localBusinessSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Cleveland Bathroom Pros",
  description:
    "Learn about Cleveland Bathroom Pros, a trusted local bathroom remodeling company focused on premium craftsmanship and transparent project management.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8">
      <SchemaScript schema={localBusinessSchema()} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "About", url: absoluteUrl("/about") },
        ])}
      />

      <SectionHeading
        eyebrow="About"
        title="A Premium Local Contractor Built for Long-Term Results"
        description="Cleveland Bathroom Pros helps homeowners across Northeast Ohio transform bathrooms with thoughtful design, detail-focused installation, and a process built on trust."
      />

      <section className="mt-8 space-y-5 rounded-3xl border border-[var(--wood)]/60 bg-white p-7">
        <p className="leading-relaxed text-[var(--muted)]">
          We are a bathroom remodeling team committed to craftsmanship and clear communication. Every project is scoped with realistic expectations, accurate material planning, and a quality-first construction approach.
        </p>
        <p className="leading-relaxed text-[var(--muted)]">
          From full remodels to targeted shower and tile upgrades, our work is tailored to each home&apos;s structure, style, and homeowner goals.
        </p>
      </section>

      <section className="mt-10 rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(165deg,#fdfbf8,#f3ebe2)] p-7">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Ready to Work With a Trusted Local Team?</h2>
        <p className="mt-3 leading-relaxed text-[var(--muted)]">
          Contact us to discuss your bathroom remodeling goals and schedule a free estimate.
        </p>
        <div className="mt-6">
          <CtaButtons />
        </div>
      </section>
    </main>
  );
}
