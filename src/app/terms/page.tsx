import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: "Terms and conditions placeholder page for Cleveland Bathroom Pros.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8">
      <h1 className="text-4xl font-semibold text-[var(--charcoal)]">Terms and Conditions</h1>
      <p className="mt-5 leading-relaxed text-[var(--muted)]">
        Placeholder terms and conditions content. Replace with your finalized legal terms before launch.
      </p>
    </main>
  );
}
