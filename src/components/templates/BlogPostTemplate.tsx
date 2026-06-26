import { BlogPost } from "@/lib/types";
import { CtaButtons } from "@/components/sections/CtaButtons";
import { FaqAccordion } from "@/components/sections/FaqAccordion";

type BlogPostTemplateProps = {
  post: BlogPost;
};

export function BlogPostTemplate({ post }: BlogPostTemplateProps) {
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy)]/80">Blog Article</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[var(--charcoal)] sm:text-5xl">
        {post.title}
      </h1>
      <p className="mt-3 text-sm text-[var(--muted)]">
        Published {post.published} · {post.readTime}
      </p>
      <p className="mt-6 text-lg leading-relaxed text-[var(--muted)]">{post.excerpt}</p>

      <article className="mt-12 space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold text-[var(--charcoal)]">{section.heading}</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">{section.body}</p>
          </section>
        ))}
      </article>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Frequently Asked Questions</h2>
        <div className="mt-5">
          <FaqAccordion faqs={post.faqs} />
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-[var(--wood)]/60 bg-[linear-gradient(160deg,#fdfbf8,#f4ebe0)] p-7">
        <h2 className="text-2xl font-semibold text-[var(--charcoal)]">Planning a Bathroom Remodel?</h2>
        <p className="mt-3 leading-relaxed text-[var(--muted)]">
          Request a free estimate and get expert recommendations tailored to your bathroom, timeline, and budget.
        </p>
        <div className="mt-6">
          <CtaButtons primaryLabel="Request a Free Estimate" />
        </div>
      </section>
    </main>
  );
}
