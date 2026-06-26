import { notFound } from "next/navigation";
import { services, serviceSlugs } from "@/data/services";
import { ServicePageTemplate } from "@/components/templates/ServicePageTemplate";
import { SchemaScript } from "@/components/sections/SchemaScript";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildMetadata,
  faqSchema,
  serviceSchema,
} from "@/lib/seo";

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const service = services.find((item) => item.slug === params.slug);

  if (!service) {
    return {};
  }

  return buildMetadata({
    title: service.seoTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((item) => item.slug === params.slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <SchemaScript schema={serviceSchema(service.name, service.metaDescription)} />
      <SchemaScript schema={faqSchema(service.faqs)} />
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Services", url: absoluteUrl("/services") },
          { name: service.name, url: absoluteUrl(`/services/${service.slug}`) },
        ])}
      />
      <ServicePageTemplate service={service} />
    </>
  );
}
