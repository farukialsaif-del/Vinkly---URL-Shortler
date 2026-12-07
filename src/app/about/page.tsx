import Link from "next/link";
import { Card } from "@/components/Card";
import { BRAND } from "@/lib/brand";

export default function AboutPage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-4 py-16 sm:px-6">
      <Card className="p-8">
        <h1 className="font-display text-h1 font-extrabold tracking-[-0.03em] text-text">
          About {BRAND.name}
        </h1>
        <p className="mt-4 text-body text-text-muted">
          {BRAND.name} is a free, lightweight URL shortener built for fast everyday sharing with no sign-up required.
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
