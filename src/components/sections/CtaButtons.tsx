import Link from "next/link";
import { siteConfig } from "@/lib/site";

type CtaButtonsProps = {
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaButtons({
  primaryLabel = "Request a Free Estimate",
  primaryHref = "/free-estimate",
  secondaryLabel = "Call Now",
  secondaryHref = siteConfig.phoneHref,
}: CtaButtonsProps) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link
        href={primaryHref}
        className="rounded-full bg-[var(--navy)] px-7 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#0a2242]"
      >
        {primaryLabel}
      </Link>
      <Link
        href={secondaryHref}
        className="rounded-full border border-[var(--charcoal)]/20 bg-white px-7 py-3 text-center text-sm font-semibold text-[var(--charcoal)] transition hover:border-[var(--navy)] hover:text-[var(--navy)]"
      >
        {secondaryLabel}
      </Link>
    </div>
  );
}
