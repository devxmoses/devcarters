"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  budgetRanges,
  contactSchema,
  projectTypes,
  type ContactInput,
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

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: projectTypes[0],
      budget: budgetRanges[0],
      message: "",
      company_website: "",
    },
  });

  async function onSubmit(values: ContactInput) {
    setStatus("idle");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-3 rounded-2xl border border-border bg-surface/60 p-8">
        <CheckCircle2 className="size-8 text-primary-soft" strokeWidth={1.75} />
        <h3 className="font-display text-lg font-semibold text-ink-fg">
          Message sent
        </h3>
        <p className="text-sm leading-relaxed text-ink-fg-muted">
          Thanks for reaching out. We reply to every inquiry within one
          business day — check your inbox soon.
        </p>
        <Button variant="outline" onClick={() => setStatus("idle")} className="mt-2">
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name" error={errors.name?.message}>
          <input
            id="name"
            className={inputClasses}
            placeholder="Jordan Blake"
            {...register("name")}
          />
        </Field>
        <Field label="Email" htmlFor="email" error={errors.email?.message}>
          <input
            id="email"
            type="email"
            className={inputClasses}
            placeholder="jordan@company.com"
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Company (optional)" htmlFor="company" error={errors.company?.message}>
        <input
          id="company"
          className={inputClasses}
          placeholder="Company or project name"
          {...register("company")}
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Project type" htmlFor="projectType">
          <select id="projectType" className={cn(inputClasses, "appearance-none")} {...register("projectType")}>
            {projectTypes.map((type) => (
              <option key={type} value={type} className="bg-surface">
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Budget range" htmlFor="budget">
          <select id="budget" className={cn(inputClasses, "appearance-none")} {...register("budget")}>
            {budgetRanges.map((range) => (
              <option key={range} value={range} className="bg-surface">
                {range}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Project details" htmlFor="message" error={errors.message?.message}>
        <textarea
          id="message"
          rows={5}
          className={cn(inputClasses, "resize-none")}
          placeholder="What are you building, and what does the site or app need to do?"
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
          Something went wrong sending your message. Please try again, or
          email us directly.
        </div>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Sending
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
