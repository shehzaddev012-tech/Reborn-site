"use client";

import { useState, type FormEvent } from "react";

type Props = { endpoint: string; email: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "success" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(data: { name: string; email: string; message: string }): Errors {
  const errors: Errors = {};
  if (!data.name.trim()) errors.name = "Please tell us your name.";
  if (!data.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(data.email.trim())) errors.email = "That email address does not look right.";
  if (data.message.trim().length < 10) errors.message = "Please write a message of at least 10 characters.";
  return errors;
}

export function ContactForm({ endpoint, email }: Props) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const useMailto = !endpoint;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      message: String(fd.get("message") ?? ""),
    };
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }

    if (useMailto) {
      const subject = encodeURIComponent(`Message from ${data.name.trim()}`);
      const body = encodeURIComponent(`${data.message.trim()}\n\n${data.name.trim()} <${data.email.trim()}>`);
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const field =
    "mt-2 block w-full rounded-xl border bg-surface px-4 py-3 text-base text-fg placeholder:text-muted/70 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30";

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby="form-status">
      <div>
        <label htmlFor="name" className="text-sm font-medium">
          Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={`${field} ${errors.name ? "border-red-600" : "border-line"}`}
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
            {errors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`${field} ${errors.email ? "border-red-600" : "border-line"}`}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
            {errors.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`${field} resize-y ${errors.message ? "border-red-600" : "border-line"}`}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-sm text-red-700 dark:text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 font-medium text-accent-fg transition-colors hover:bg-accent-hover disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : useMailto ? "Open in your email app" : "Send message"}
        </button>
        {useMailto && <p className="text-sm text-muted">This opens your email app with the message filled in.</p>}
      </div>

      <div id="form-status" role="status" aria-live="polite">
        {status === "success" && (
          <p className="rounded-xl bg-accent-soft px-4 py-3 text-sm text-fg">
            {useMailto
              ? "Your email app should now be open with your message. Press send there to reach us."
              : "Thanks, your message has been sent. We will reply by email."}
          </p>
        )}
        {status === "error" && (
          <p className="rounded-xl border border-red-600/40 px-4 py-3 text-sm text-fg">
            Sorry, the message could not be sent. Please try again, or email us at{" "}
            <a href={`mailto:${email}`} className="font-medium text-accent underline">
              {email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
