import { notFound } from "next/navigation";
import { locations, locationSlugs } from "@/data/locations";
import { LocationPageTemplate } from "@/components/templates/LocationPageTemplate";
import { SchemaScript } from "@/components/sections/SchemaScript";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  serviceSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return locationSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const location = locations.find((item) => item.slug === params.slug);

  if (!location) {
    return {};
  }

  return buildMetadata({
    title: location.seoTitle,
    description: location.metaDescription,
    path: `/service-areas/${location.slug}`,
  });
}

export default function LocationDetailPage({ params }: { params: { slug: string } }) {
  const location = locations.find((item) => item.slug === params.slug);

  if (!location) {
    notFound();
  }

  return (
    <>
      <SchemaScript
        schema={serviceSchema(
          `Bathroom Remodeling in ${location.city}`,
          location.metaDescription,
          location.city,
        )}
      />
      <SchemaScript schema={faqSchema(location.faqs)} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Service Areas", url: absoluteUrl("/service-areas") },
          { name: location.city, url: absoluteUrl(`/service-areas/${location.slug}`) },
        ])}
      />
      <LocationPageTemplate location={location} />
    </>
  );
}
