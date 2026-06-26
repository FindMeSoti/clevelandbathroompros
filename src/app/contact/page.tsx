import { SectionHeading } from "@/components/sections/SectionHeading";
import { EstimateForm } from "@/components/sections/EstimateForm";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, breadcrumbSchema, buildMetadata, localBusinessSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Cleveland Bathroom Pros",
  description:
    "Contact Cleveland Bathroom Pros to request a free bathroom remodeling estimate in Cleveland and Northeast Ohio.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
      <SchemaScript schema={localBusinessSchema()} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Contact", url: absoluteUrl("/contact") },
        ])}
      />

      <section>
        <SectionHeading
          eyebrow="Contact"
          title="Schedule Your Bathroom Remodeling Consultation"
          description="Reach out by phone, email, or the form to get expert recommendations and a free estimate."
        />
        <ul className="mt-8 space-y-3 text-[var(--muted)]">
          <li>
            <strong className="text-[var(--charcoal)]">Phone:</strong> {siteConfig.phone}
          </li>
          <li>
            <strong className="text-[var(--charcoal)]">Email:</strong> {siteConfig.email}
          </li>
          <li>
            <strong className="text-[var(--charcoal)]">Location:</strong> {siteConfig.location}
          </li>
        </ul>
      </section>
      <EstimateForm />
    </main>
  );
}
