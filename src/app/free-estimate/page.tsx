import { SectionHeading } from "@/components/sections/SectionHeading";
import { EstimateForm } from "@/components/sections/EstimateForm";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { absoluteUrl, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Request a Free Bathroom Remodeling Estimate",
  description:
    "Request a free estimate from Cleveland Bathroom Pros for bathroom remodeling, shower upgrades, tile installation, and more.",
  path: "/free-estimate",
});

export default function FreeEstimatePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8">
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Free Estimate", url: absoluteUrl("/free-estimate") },
        ])}
      />

      <SectionHeading
        eyebrow="Free Estimate"
        title="Request a Free Bathroom Remodeling Estimate"
        description="Share your goals, project type, and budget range. Our team will follow up to schedule your consultation."
        align="center"
      />
      <div className="mx-auto mt-8 max-w-3xl">
        <EstimateForm />
      </div>
    </main>
  );
}
