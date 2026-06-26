import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { ServiceCards } from "@/components/sections/ServiceCards";
import { GalleryGrid } from "@/components/sections/GalleryGrid";
import { EstimateForm } from "@/components/sections/EstimateForm";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  localBusinessSchema,
  serviceSchema,
} from "@/lib/seo";

const homeFaqs = [
  {
    question: "How much does bathroom remodeling cost in Cleveland?",
    answer:
      "Costs vary by scope and finish level. After an in-home consultation, we provide a clear estimate based on your goals, layout, and selected materials.",
  },
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes. We provide free estimates and consultation-driven recommendations for Cleveland and Northeast Ohio homeowners.",
  },
  {
    question: "What remodeling services do you provide?",
    answer:
      "We offer complete bathroom remodeling, walk-in showers, tub conversions, tile work, flooring, vanities, lighting, and accessibility upgrades.",
  },
];

export const metadata = buildMetadata({
  title: "Cleveland's Trusted Bathroom Remodeling Experts",
  description:
    "Transform your bathroom with custom remodeling solutions, beautiful tile work, walk-in showers, and modern bathroom renovations throughout Cleveland and Northeast Ohio.",
  path: "/",
});

export default function HomePage() {
  const process = [
    "Consultation and vision planning",
    "Design, selections, and proposal approval",
    "Construction by skilled remodeling professionals",
    "Final walkthrough and quality assurance",
  ];

  const testimonials = [
    {
      quote:
        "Placeholder testimonial: The team transformed our dated master bath into a bright, modern space and kept us informed every step.",
      author: "Placeholder - Homeowner in Westlake",
    },
    {
      quote:
        "Placeholder testimonial: Fast communication, excellent tile work, and a finished bathroom that feels truly custom.",
      author: "Placeholder - Homeowner in Parma",
    },
    {
      quote:
        "Placeholder testimonial: Our walk-in shower conversion looks incredible and made the bathroom easier to use daily.",
      author: "Placeholder - Homeowner in Mentor",
    },
  ];

  return (
    <main>
      <SchemaScript schema={localBusinessSchema()} />
      <SchemaScript schema={serviceSchema("Bathroom Remodeling", metadata.description as string)} />
      <SchemaScript schema={faqSchema(homeFaqs)} />
      <SchemaScript
        schema={breadcrumbSchema([{ name: "Home", url: absoluteUrl("/") }])}
      />

      <Hero
        title="Cleveland's Trusted Bathroom Remodeling Experts"
        subtitle="Transform your bathroom with custom remodeling solutions, beautiful tile work, walk-in showers, and modern bathroom renovations throughout Cleveland and Northeast Ohio."
      />

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Cleveland Bathroom Pros"
          title="Beautiful Bathrooms. Expert Craftsmanship. Trusted Local Professionals."
          description="We combine premium design direction with disciplined installation standards, transparent communication, and local market experience across Northeast Ohio."
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {[
            "Locally focused remodeling team",
            "Premium materials and precision installs",
            "Clear scheduling and responsive updates",
          ].map((item) => (
            <article key={item} className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
              <p className="text-lg font-semibold text-[var(--charcoal)]">{item}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Bathroom Remodeling Services"
          title="Complete Services for High-Performance, High-Style Bathrooms"
        />
        <div className="mt-8">
          <ServiceCards services={services} />
        </div>
      </section>

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Our Remodeling Process" title="A Proven System Built Around Clarity and Quality" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((step, index) => (
            <article key={step} className="rounded-3xl border border-[var(--wood)]/60 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy)]">Step {index + 1}</p>
              <p className="mt-2 font-medium text-[var(--charcoal)]">{step}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Before & After Gallery" title="Project Showcase" />
        <div className="mt-8">
          <GalleryGrid />
        </div>
      </section>

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Service Areas" title="Serving Cleveland and Northeast Ohio" />
        <div className="mt-7 flex flex-wrap gap-3">
          {locations.map((location) => (
            <Link
              key={location.slug}
              href={`/service-areas/${location.slug}`}
              className="rounded-full border border-[var(--wood)] bg-white px-4 py-2 text-sm font-semibold text-[var(--navy)]"
            >
              {location.city}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Customer FAQs" title="Answers to Common Remodeling Questions" />
        <div className="mt-6">
          <FaqAccordion faqs={homeFaqs} />
        </div>
      </section>

      <section className="mx-auto mt-18 grid w-full max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Request an Estimate"
            title="Start Your Bathroom Remodeling Project"
            description="Tell us about your project and preferred budget range. We will follow up with next steps for your free estimate."
          />
        </div>
        <EstimateForm />
      </section>

      <section className="mx-auto mt-18 mb-8 w-full max-w-7xl rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(150deg,#fdfbf8,#f3ebe3)] px-5 py-10 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Final Call To Action"
          title="Ready to Build a Better Bathroom?"
          description="Call now, request a free estimate, or schedule a consultation with Cleveland Bathroom Pros."
        />
        <div className="mt-6 flex justify-center">
          <CtaButtons
            primaryLabel="Request a Free Estimate"
            secondaryLabel="Schedule a Consultation"
            secondaryHref="/contact"
          />
        </div>
      </section>

      <section className="mx-auto mt-18 w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="Testimonials" title="What Homeowners Are Saying" />
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.author} className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
              <p className="text-sm leading-relaxed text-[var(--muted)]">&ldquo;{item.quote}&rdquo;</p>
              <footer className="mt-4 text-sm font-semibold text-[var(--charcoal)]">{item.author}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </main>
  );
}
