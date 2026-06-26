import { CtaButtons } from "@/components/sections/CtaButtons";

type HeroProps = {
  title: string;
  subtitle: string;
};

export function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(10,42,74,0.12),transparent_45%),radial-gradient(circle_at_85%_10%,rgba(199,178,153,0.25),transparent_38%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-18 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="inline-flex rounded-full border border-[var(--wood)] bg-[var(--wood)]/20 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy)]">
            Premium Cleveland Bathroom Remodeler
          </p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-tight tracking-tight text-[var(--charcoal)] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--muted)]">{subtitle}</p>
          <div className="mt-8">
            <CtaButtons />
          </div>
        </div>

        <div className="relative">
          <div className="h-[380px] rounded-3xl border border-[var(--wood)]/50 bg-[linear-gradient(150deg,#fdfbf8,#f3ebe3)] p-7 shadow-[0_24px_80px_rgba(20,26,34,0.1)] sm:h-[460px]">
            <div className="grid h-full place-content-end rounded-2xl border border-white/70 bg-[linear-gradient(165deg,rgba(10,42,74,0.9),rgba(30,35,42,0.88))] p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">Featured Project</p>
              <h2 className="mt-3 text-2xl font-semibold">Luxury Walk-In Shower Upgrade</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
                Placeholder hero image card representing a modern bathroom remodel with frameless glass,
                warm wood vanity, and large-format tile.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
