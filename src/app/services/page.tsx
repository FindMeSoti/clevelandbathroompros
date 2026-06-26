import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { services } from "@/data/services";
import { absoluteUrl, breadcrumbSchema, buildMetadata, serviceSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bathroom Remodeling Services in Cleveland and Northeast Ohio",
  description:
    "Explore complete bathroom remodeling services from Cleveland Bathroom Pros, including custom showers, tile, flooring, vanities, and accessibility upgrades.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Services", url: absoluteUrl("/services") },
        ])}
      />
      <SchemaScript
        schema={serviceSchema(
          "Bathroom Remodeling Services",
          "Comprehensive bathroom remodeling and installation services throughout Cleveland and Northeast Ohio.",
        )}
      />

      <SectionHeading
        eyebrow="Services"
        title="Bathroom Remodeling Services"
        description="From complete renovations to focused upgrades, our team delivers premium bathroom craftsmanship across Northeast Ohio."
      />
      <div className="mt-8">
        <ServiceCards services={services} />
      </div>

      <section className="mt-14 rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(165deg,#fdfbf8,#f3ebe2)] p-7">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Need Help Choosing the Right Service?</h2>
        <p className="mt-3 max-w-2xl leading-relaxed text-[var(--muted)]">
          Tell us about your bathroom goals and we will recommend the best path forward based on your layout,
          timeline, and budget.
        </p>
        <div className="mt-6">
          <CtaButtons />
        </div>
      </section>

      <section className="mt-12">
        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--navy)]">Direct Service Links</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="rounded-full border border-[var(--wood)] bg-white px-4 py-2 text-sm font-semibold text-[var(--navy)]"
            >
              {service.name}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
