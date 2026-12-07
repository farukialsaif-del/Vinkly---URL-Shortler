import Link from "next/link";
import { Card } from "@/components/Card";
import { BRAND } from "@/lib/brand";

export default function PrivacyPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-16 sm:px-6">
      <Card className="p-8">
        <h1 className="font-display text-h1 font-extrabold tracking-[-0.03em] text-text">
          Privacy Policy
        </h1>
        <p className="mt-4 text-body text-text-muted">
          {BRAND.name} does not require an account or collect personal profiles. Your recent link history is stored locally in your browser via localStorage.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        >
          Back to home
        </Link>
      </Card>
    </main>
  );
}
