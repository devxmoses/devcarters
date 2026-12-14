"use client";

import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, LoaderCircle } from "lucide-react";
import { submitContact } from "@/app/contact/actions";
import { contactSchema, firstErrors, topics, type ContactField, type ContactState } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";

type Values = Record<ContactField, string>;
const empty: Values = { name: "", email: "", company: "", topic: "", message: "" };
const order: ContactField[] = ["name", "email", "company", "topic", "message"];

export function ContactForm({ fallbackEmail }: { fallbackEmail: string }) {
  const [state, dispatch] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const [isPending, startTransition] = useTransition();
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [clientErrors, setClientErrors] = useState<Partial<Record<ContactField, string>>>({});
  const startedAt = useRef(0);
  // Fields edited since the last submit: their server-side errors are stale.
  const [edited, setEdited] = useState<Partial<Record<ContactField, boolean>>>({});
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  // Record when the visitor first saw the form (used by the server's timing check).
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const serverErrors = state.status === "error" ? (state.fieldErrors ?? {}) : {};
  const errors: Partial<Record<ContactField, string>> = {};
  for (const f of order) {
    const e = clientErrors[f] ?? (edited[f] ? undefined : serverErrors[f]);
    if (e) errors[f] = e;
  }

  // Move focus to the result so screen reader and keyboard users hear it.
  useEffect(() => {
    if (state.status === "success") {
      statusRef.current?.focus();
    } else if (state.status === "error") {
      const firstInvalid = order.find((f) => state.fieldErrors?.[f]);
      if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      else statusRef.current?.focus();
    }
  }, [state]);

  function validate(next: Values) {
    const parsed = contactSchema.safeParse(next);
    return parsed.success ? {} : firstErrors(parsed.error);
  }

  function update(field: ContactField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    setEdited((d) => ({ ...d, [field]: true }));
    if (touched[field]) setClientErrors(validate(next));
  }

  function blur(field: ContactField) {
    setTouched((t) => ({ ...t, [field]: true }));
    const all = validate(values);
    setClientErrors((prev) => ({ ...prev, [field]: all[field] }));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const all = validate(values);
    setTouched({ name: true, email: true, company: true, topic: true, message: true });
    setClientErrors(all);
    const firstInvalid = order.find((f) => all[f]);
    if (firstInvalid) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    setEdited({});
    const data = new FormData(e.currentTarget);
    data.set("startedAt", String(startedAt.current));
    startTransition(() => dispatch(data));
  }

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="page-enter rounded-lg border border-line bg-surface p-8 outline-none md:p-10"
      >
        <CheckCircle2 aria-hidden className="size-7 text-ok" strokeWidth={1.5} />
        <h2 className="display mt-5 text-4xl">Message sent.</h2>
        <p className="mt-3 max-w-md leading-relaxed text-fg-muted">{state.message}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 inline-flex h-10 items-center rounded-md border border-line-strong px-4 text-sm font-medium transition-colors hover:border-fg/40"
        >
          Send another message
        </button>
      </div>
    );
  }

  const describedBy = (f: ContactField) => (errors[f] ? `${f}-error` : undefined);

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-status" className="space-y-6">
      <div ref={statusRef} id="form-status" tabIndex={-1} aria-live="polite" className="outline-none">
        {state.status === "error" && (
          <div role="alert" className="flex gap-3 rounded-md border border-accent/40 bg-accent-soft px-4 py-3 text-sm">
            <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-ink" />
            <p>
              {state.message}{" "}
              {!state.fieldErrors && (
                <a href={`mailto:${fallbackEmail}`} className="link-underline font-medium">
                  {fallbackEmail}
                </a>
              )}
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" name="name" error={errors.name} required>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            onBlur={() => blur("name")}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
            aria-required
            maxLength={100}
            className={inputCls(!!errors.name)}
          />
        </Field>
        <Field label="Email" name="email" error={errors.email} required>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            onBlur={() => blur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            aria-required
            maxLength={254}
            className={inputCls(!!errors.email)}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Company" name="company" error={errors.company} hint="Optional">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(e) => update("company", e.target.value)}
            onBlur={() => blur("company")}
            aria-invalid={!!errors.company}
            aria-describedby={describedBy("company")}
            maxLength={120}
            className={inputCls(!!errors.company)}
          />
        </Field>
        <Field label="Topic" name="topic" error={errors.topic} required>
          <select
            id="topic"
            name="topic"
            value={values.topic}
            onChange={(e) => update("topic", e.target.value)}
            onBlur={() => blur("topic")}
            aria-invalid={!!errors.topic}
            aria-describedby={describedBy("topic")}
            aria-required
            className={cn(
              inputCls(!!errors.topic),
              "appearance-none bg-[length:12px] bg-[right_0.9rem_center] bg-no-repeat pr-9",
            )}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.5 4.5 6 8l3.5-3.5' fill='none' stroke='%23888' stroke-width='1.5'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="" disabled>
              Choose one…
            </option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field
        label="Message"
        name="message"
        error={errors.message}
        required
        hint={`${values.message.trim().length} / 5000`}
      >
        <textarea
          id="message"
          name="message"
          rows={7}
          value={values.message}
          onChange={(e) => update("message", e.target.value)}
          onBlur={() => blur("message")}
          aria-invalid={!!errors.message}
          aria-describedby={describedBy("message")}
          aria-required
          maxLength={5000}
          placeholder="What's the role or project, and how can I help?"
          className={cn(inputCls(!!errors.message), "h-auto resize-y py-3 leading-relaxed")}
        />
      </Field>

      {/* Spam protection: honeypot, hidden from people and assistive tech. The timing token is added on submit. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className="flex flex-col-reverse gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-fg-muted">Your details are only used to reply to you.</p>
        <button
          type="submit"
          disabled={isPending}
          aria-disabled={isPending}
          className="group inline-flex h-11 items-center justify-center gap-2 rounded-md bg-fg px-6 text-sm font-medium text-bg transition-colors hover:bg-fg/85 disabled:cursor-progress disabled:opacity-70"
        >
          {isPending ? (
            <>
              <LoaderCircle aria-hidden className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function inputCls(invalid: boolean) {
  return cn(
    "block h-11 w-full rounded-md border bg-surface px-3.5 text-[0.9375rem] text-fg transition-[border-color,box-shadow] placeholder:text-fg-subtle",
    "focus:border-fg/50 focus:ring-4 focus:ring-fg/5 focus:outline-none",
    invalid ? "border-accent" : "border-line-strong",
  );
}

function Field({
  label,
  name,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={name} className="text-sm font-medium">
          {label}
          {required && (
            <span aria-hidden className="ml-0.5 text-accent-ink">
              *
            </span>
          )}
        </label>
        {hint && <span className="font-mono text-[0.6875rem] text-fg-subtle">{hint}</span>}
      </div>
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-sm text-accent-ink">
          <AlertCircle aria-hidden className="size-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
