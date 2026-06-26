import Link from "next/link";
import { Service } from "@/lib/types";

type ServiceCardsProps = {
  services: Service[];
  limit?: number;
};

export function ServiceCards({ services, limit }: ServiceCardsProps) {
  const visible = typeof limit === "number" ? services.slice(0, limit) : services;

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {visible.map((service) => (
        <article
          key={service.slug}
          className="group rounded-3xl border border-[var(--wood)]/60 bg-white p-6 shadow-[0_10px_45px_rgba(17,28,40,0.06)] transition hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(17,28,40,0.12)]"
        >
          <h3 className="text-xl font-semibold text-[var(--charcoal)]">{service.name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{service.shortDescription}</p>
          <Link
            href={`/services/${service.slug}`}
            className="mt-5 inline-flex items-center text-sm font-semibold text-[var(--navy)] transition group-hover:translate-x-1"
          >
            Learn More →
          </Link>
        </article>
      ))}
    </div>
  );
}
