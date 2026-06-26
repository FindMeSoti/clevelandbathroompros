import Link from "next/link";
import { navigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--wood)]/40 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-[var(--navy)]" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--navy)]">
              Cleveland Bathroom Pros
            </p>
            <p className="text-xs text-[var(--muted)]">Trusted Local Professionals</p>
          </div>
        </Link>
        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--charcoal)] transition hover:text-[var(--navy)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href={siteConfig.phoneHref}
          className="rounded-full bg-[var(--charcoal)] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[var(--navy)]"
        >
          {siteConfig.phone}
        </Link>
      </div>
    </header>
  );
}
