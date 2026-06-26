import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: "Privacy policy placeholder page for Cleveland Bathroom Pros.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl px-5 py-14 sm:px-8">
      <h1 className="text-4xl font-semibold text-[var(--charcoal)]">Privacy Policy</h1>
      <p className="mt-5 leading-relaxed text-[var(--muted)]">
        Placeholder privacy policy content. Replace with your finalized legal policy before launch.
      </p>
    </main>
  );
}
