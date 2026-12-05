"use client";

import { useState } from "react";
import { CheckIcon } from "./icons";

type Status = "idle" | "sending" | "sent" | "error";
type FieldErrors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

const inputCls =
  "w-full rounded-lg border bg-bg px-3.5 py-2.5 text-base outline-none sm:text-[15px] transition placeholder:text-subtle focus:border-accent focus:ring-4 focus:ring-[var(--ring)]";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fields, setFields] = useState<FieldErrors>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    setError("");
    setFields({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFields(data.fields ?? {});
        setError(data.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("sent");
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-line bg-surface p-6 text-center sm:p-10" role="status">
        <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CheckIcon width={24} height={24} />
        </div>
        <h3 className="mt-5 text-lg font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted">Thanks for reaching out. I&apos;ll get back to you at the email you provided.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 rounded-lg border border-line px-4 py-2 text-sm font-medium hover:bg-surface-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-5 rounded-2xl border border-line bg-surface p-5 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" error={fields.name}>
          <input id="name" name="name" required maxLength={100} autoComplete="name" placeholder="Your name" className={`${inputCls} ${fields.name ? "border-red-500" : "border-line"}`} />
        </Field>
        <Field label="Email" name="email" error={fields.email}>
          <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@example.com" className={`${inputCls} ${fields.email ? "border-red-500" : "border-line"}`} />
        </Field>
      </div>
      <Field label="Subject" name="subject" optional error={fields.subject}>
        <input id="subject" name="subject" maxLength={150} placeholder="Collaboration, role, project…" className={`${inputCls} ${fields.subject ? "border-red-500" : "border-line"}`} />
      </Field>
      <Field label="Message" name="message" error={fields.message}>
        <textarea id="message" name="message" required rows={6} maxLength={5000} placeholder="Tell me a bit about what you have in mind." className={`${inputCls} resize-y ${fields.message ? "border-red-500" : "border-line"}`} />
      </Field>

      {/* Honeypot for bots: hidden from people and screen readers */}
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        {/* Deliberately meaningless name so browser autofill never fills it (a field called "company"
            can be autofilled, which would silently drop a real message). Keep in sync with the API. */}
        <label htmlFor="hp_7f3">Leave this empty</label>
        <input id="hp_7f3" name="hp_7f3" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && error && (
        <p role="alert" className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-medium text-bg transition hover:opacity-85 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" && <span className="size-4 animate-spin rounded-full border-2 border-bg/30 border-t-bg" />}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({ label, name, optional, error, children }: { label: string; name: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-subtle">Optional</span>}
      </label>
      {children}
      {error && <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
