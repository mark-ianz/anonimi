"use client";

import { useState } from "react";
import { isAxiosError } from "axios";
import { ArrowUpRight, Check } from "lucide-react";
import api from "@/lib/api";
import { cn } from "@/lib/utils";

const fieldClass =
  "block w-full border-0 border-b border-input bg-transparent px-0 py-3 text-base outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-foreground";

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-[0.08em] text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    // Honeypot: real people never fill this hidden field.
    const phoneNumber = formData.get("phone_number");
    if (phoneNumber && phoneNumber.toString().trim().length > 0) return;

    setIsLoading(true);
    try {
      await api.post("/contact", {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        subject: formData.get("subject") as string,
        message: formData.get("message") as string,
      });
      setSubmitted(true);
    } catch (err: unknown) {
      const message = isAxiosError<{ message?: string }>(err) ? err.response?.data?.message : undefined;
      setError(message || "Your message didn't send. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="animate-fade-in py-10 text-center" role="status">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-foreground text-background">
          <Check className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-2xl font-semibold tracking-[-0.03em]">Message sent.</h2>
        <p className="mt-2 text-muted-foreground">Thanks for writing. We usually reply within two working days.</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 text-sm underline underline-offset-4 transition-colors hover:text-primary"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <input
        type="text"
        name="phone_number"
        className="absolute -left-[9999px] top-0"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="grid gap-8 sm:grid-cols-2">
        <Field id="name" label="Name">
          <input id="name" name="name" autoComplete="name" className={fieldClass} placeholder="Your name" required />
        </Field>
        <Field id="email" label="Email">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClass}
            placeholder="you@example.com"
            required
          />
        </Field>
      </div>

      <Field id="subject" label="Subject">
        <input id="subject" name="subject" className={fieldClass} placeholder="What's it about?" required />
      </Field>

      <Field id="message" label="Message">
        <textarea
          id="message"
          name="message"
          rows={5}
          className={cn(fieldClass, "resize-none")}
          placeholder="Tell us more…"
          required
        />
      </Field>

      {error && (
        <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="pressable group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
      >
        {isLoading ? "Sending…" : "Send message"}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </button>
    </form>
  );
}
