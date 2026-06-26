import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Free Estimate", href: "/free-estimate" },
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-[var(--wood)]/40 bg-[var(--charcoal)] text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 sm:px-8">
        <div>
          <h3 className="text-base font-semibold">Services</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {services.slice(0, 7).map((service) => (
              <li key={service.slug}>
                <Link href={`/services/${service.slug}`} className="hover:text-white">
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Service Areas</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {locations.slice(0, 8).map((location) => (
              <li key={location.slug}>
                <Link href={`/service-areas/${location.slug}`} className="hover:text-white">
                  {location.city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold">Contact</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{siteConfig.location}</li>
            <li>
              <Link href={siteConfig.phoneHref} className="hover:text-white">
                {siteConfig.phone}
              </Link>
            </li>
            <li>
              <Link href={`mailto:${siteConfig.email}`} className="hover:text-white">
                {siteConfig.email}
              </Link>
            </li>
          </ul>
          <h4 className="mt-6 text-sm font-semibold uppercase tracking-[0.1em] text-white/80">
            Business Hours
          </h4>
          <ul className="mt-2 space-y-1 text-sm text-white/70">
            {siteConfig.businessHours.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className="mt-6 flex gap-3">
            {['F', 'I', 'Y'].map((icon) => (
              <span
                key={icon}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-xs font-semibold"
                aria-label="Placeholder social icon"
              >
                {icon}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/70">
        <p>
          © {new Date().getFullYear()} Cleveland Bathroom Pros. All rights reserved. |
          <Link href="/privacy-policy" className="ml-1 hover:text-white">
            Privacy Policy
          </Link>
          {' | '}
          <Link href="/terms" className="hover:text-white">
            Terms
          </Link>
        </p>
      </div>
    </footer>
  );
}
