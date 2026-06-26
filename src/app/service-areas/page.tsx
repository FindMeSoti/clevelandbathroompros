import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { locations } from "@/data/locations";
import { absoluteUrl, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bathroom Remodeling Service Areas",
  description:
    "Cleveland Bathroom Pros provides premium bathroom remodeling services across Cleveland and Northeast Ohio communities.",
  path: "/service-areas",
});

export default function ServiceAreasPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Service Areas", url: absoluteUrl("/service-areas") },
        ])}
      />

      <SectionHeading
        eyebrow="Service Areas"
        title="Bathroom Remodeling Across Cleveland and Northeast Ohio"
        description="We serve homeowners throughout greater Cleveland with premium remodeling solutions and local project expertise."
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {locations.map((location) => (
          <Link
            key={location.slug}
            href={`/service-areas/${location.slug}`}
            className="rounded-2xl border border-[var(--wood)]/60 bg-white p-5 text-lg font-semibold text-[var(--charcoal)] transition hover:-translate-y-0.5 hover:text-[var(--navy)]"
          >
            {location.city}
          </Link>
        ))}
      </div>

      <section className="mt-14 rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(165deg,#fdfbf8,#f3ebe2)] p-7">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Not Sure If We Serve Your Area?</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">
          Reach out to confirm coverage and schedule a free estimate. We continue to expand service coverage throughout Northeast Ohio.
        </p>
        <div className="mt-6">
          <CtaButtons secondaryLabel="Schedule a Consultation" secondaryHref="/contact" />
        </div>
      </section>
    </main>
  );
}
