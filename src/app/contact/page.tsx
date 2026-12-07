"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Input } from "@/components/Input";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/cn";

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: ContactErrors = {};
    if (!name.trim()) nextErrors.name = "Please enter your name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!message.trim()) nextErrors.message = "Please enter a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSent(true);
    }
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-4 py-14 sm:px-6 sm:py-20">
      <Card className="p-7 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="bg-brand-gradient inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-accent-foreground shadow-glow-sm">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-text">
              Contact {BRAND.name}
            </h1>
            <p className="text-sm text-text-muted">
              Questions about {BRAND.name} or {BRAND.name} Premium? Send us a note.
            </p>
          </div>
        </div>

        {sent ? (
          <div
            role="status"
            className="animate-slide-in mt-6 rounded-control border border-success/30 bg-success-soft p-4 text-sm text-success"
          >
            <div className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Message validated</span>
            </div>
            <p className="mt-1 text-text-muted">
              Thanks for reaching out to {BRAND.name}. This contact form is a UI preview with no backend email handler attached.
            </p>
            <Link
              href="/"
              className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
            >
              Back to home
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-sm font-medium text-text"
              >
                Name
              </label>
              <Input
                id="contact-name"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                error={errors.name}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-1.5 block text-sm font-medium text-text"
              >
                Email
              </label>
              <Input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                error={errors.email}
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-sm font-medium text-text"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="How can we help?"
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message)
                    setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                aria-invalid={errors.message ? true : undefined}
                className={cn(
                  "w-full rounded-control border bg-surface px-3.5 py-2.5 text-sm text-text placeholder:text-text-muted/70 transition-all duration-200 focus:outline-none focus:ring-2",
                  errors.message
                    ? "border-error/70 focus:border-error focus:ring-error/20"
                    : "border-border hover:border-border-strong focus:border-accent focus:ring-accent/20"
                )}
              />
              {errors.message && (
                <p
                  className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-error"
                  role="alert"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.message}</span>
                </p>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              Send message
            </Button>
          </form>
        )}
      </Card>
    </main>
  );
}
