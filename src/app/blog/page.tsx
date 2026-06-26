import Link from "next/link";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { SchemaScript } from "@/components/sections/SchemaScript";
import { blogPosts } from "@/data/blog";
import { absoluteUrl, breadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Bathroom Remodeling Blog",
  description:
    "Bathroom remodeling insights, design ideas, and planning guides for Cleveland and Northeast Ohio homeowners.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8">
      <SchemaScript
        schema={breadcrumbSchema([
          { name: "Home", url: absoluteUrl("/") },
          { name: "Blog", url: absoluteUrl("/blog") },
        ])}
      />

      <SectionHeading
        eyebrow="Blog"
        title="Bathroom Remodeling Guides and Insights"
        description="Planning resources for homeowners preparing for bathroom renovations in Cleveland and across Northeast Ohio."
      />

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {blogPosts.map((post) => (
          <article key={post.slug} className="rounded-3xl border border-[var(--wood)]/60 bg-white p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--navy)]/80">
              {post.published} · {post.readTime}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--charcoal)]">{post.title}</h2>
            <p className="mt-3 leading-relaxed text-[var(--muted)]">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-5 inline-flex text-sm font-semibold text-[var(--navy)]"
            >
              Read Article →
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
