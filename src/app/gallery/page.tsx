import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { absoluteUrl, breadcrumbSchema, buildMetadata, serviceSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bathroom Remodeling Gallery",
  description:
    "Browse before-and-after bathroom remodeling project examples from Cleveland Bathroom Pros, including luxury baths and walk-in showers.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Gallery", url: absoluteUrl("/gallery") },
        ])}
      />
      <SchemaScript
        schema={serviceSchema(
          "Bathroom Remodeling Gallery",
          "Before and after project gallery showcasing bathroom renovations.",
        )}
      />

      <SectionHeading
        eyebrow="Gallery"
        title="Before-and-After Bathroom Remodeling Projects"
        description="Visual placeholders for modern bathrooms, luxury bathrooms, walk-in showers, tile projects, and vanity installations. Replace with real portfolio media."
      />
      <div className="mt-8">
        <GalleryGrid />
      </div>

      <section className="mt-14 rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(165deg,#fdfbf8,#f3ebe2)] p-7">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Like What You See?</h2>
        <p className="mt-3 leading-relaxed text-[var(--muted)]">
          Schedule a consultation and let us design a bathroom remodel tailored to your home and goals.
        </p>
        <div className="mt-6">
          <CtaButtons />
        </div>
      </section>
    </main>
  );
}
