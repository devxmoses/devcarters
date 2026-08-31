"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, MessageCircle, Mail, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import {
  partnerSchema,
  referralSources,
  type PartnerInput,
} from "@/lib/validations";

const inputClasses =
  "w-full rounded-xl border border-border bg-surface/60 px-4 py-3 text-sm text-ink-fg placeholder:text-ink-fg-subtle outline-none transition-colors focus:border-primary-soft";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-sm font-medium text-ink-fg">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-red-400">{error}</p>
      ) : null}
    </div>
  );
}

function buildWhatsAppMessage(values: PartnerInput) {
  return [
    `New partner application from ${values.name}`,
    `Contact: ${values.contact}`,
    `Referral source: ${values.referralSource}`,
    "",
    values.message,
  ].join("\n");
}

export function PartnerForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [sentVia, setSentVia] = useState<"whatsapp" | "email" | null>(null);
  const [emailPending, setEmailPending] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PartnerInput>({
    resolver: zodResolver(partnerSchema),
    defaultValues: {
      name: "",
      contact: "",
      referralSource: referralSources[0],
      message: "",
      company_website: "",
    },
  });

  const onWhatsApp = handleSubmit((values) => {
    setStatus("idle");
    const url = buildWhatsAppLink(buildWhatsAppMessage(values));
    window.open(url, "_blank", "noopener,noreferrer");
    setSentVia("whatsapp");
    setStatus("success");
    reset();
  });

  const onEmailFallback = handleSubmit(async (values) => {
    setStatus("idle");
    setEmailPending(true);
    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setSentVia("email");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    } finally {
      setEmailPending(false);
    }
  });

  if (status === "success") {
    return (
      <div className="shadow-card flex flex-col items-start gap-3 rounded-2xl bg-surface p-8">
        <CheckCircle2 className="size-8 text-primary-soft" strokeWidth={1.75} />
        <h3 className="font-display text-lg font-semibold text-ink-fg">
          Application sent
        </h3>
        <p className="text-sm leading-relaxed text-ink-fg-muted">
          {sentVia === "whatsapp"
            ? "Send the message in the WhatsApp tab that just opened and we'll take it from there."
            : "Thanks for applying. We reply to every partner application within one business day."}
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")} className="mt-2">
          Send another application
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={(e) => e.preventDefault()} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            className={inputClasses}
            placeholder="Jordan Blake"
            {...register("name")}
          />
        </Field>
        <Field label="Email or phone" htmlFor="contact" error={errors.contact?.message}>
          <input
            id="contact"
            className={inputClasses}
            placeholder="jordan@email.com or 0801 234 5678"
            {...register("contact")}
          />
        </Field>
      </div>

      <Field label="How will you be referring people?" htmlFor="referralSource">
        <select
          id="referralSource"
          className={cn(inputClasses, "appearance-none")}
          {...register("referralSource")}
        >
          {referralSources.map((source) => (
            <option key={source} value={source} className="bg-surface">
              {source}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Tell us about your network" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          className={cn(inputClasses, "resize-none")}
          placeholder="Who do you have in mind, or what kind of businesses do you typically talk to?"
          {...register("message")}
        />
      </Field>

      {/* Honeypot — hidden from real users, left for bots to fill in */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field empty</label>
        <input
          id="company_website"
          tabIndex={-1}
          autoComplete="off"
          {...register("company_website")}
        />
      </div>

      {status === "error" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" />
          Something went wrong sending your application. Please try again.
        </div>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="button" onClick={onWhatsApp} disabled={isSubmitting} className="sm:w-auto">
          <MessageCircle className="size-4" />
          Apply via WhatsApp
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={onEmailFallback}
          disabled={emailPending}
          className="sm:w-auto"
        >
          {emailPending ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Mail className="size-4" />
          )}
          Don&apos;t have WhatsApp? Email us instead
        </Button>
      </div>
    </form>
  );
}
