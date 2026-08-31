"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { faqs } from "@/lib/data";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-b border-border bg-ink-2 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading
            eyebrow="Questions"
            title="Frequently asked questions"
            description="Anything else, send it directly. Every question gets answered by someone who'd actually work on your project."
          />

          <div className="divide-y divide-border border-t border-border">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="bg-gradient-to-br from-primary-soft to-violet bg-clip-text font-display text-base font-semibold text-transparent sm:text-lg">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-base font-medium text-ink-fg sm:text-lg">
                        {faq.question}
                      </span>
                    </span>
                    <Plus
                      className={cn(
                        "size-5 shrink-0 text-ink-fg-subtle transition-transform duration-300",
                        isOpen && "rotate-45 text-primary-soft"
                      )}
                      strokeWidth={1.75}
                    />
                  </button>
                  <div
                    className={cn(
                      "grid overflow-hidden transition-[grid-template-rows] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-6 text-sm leading-relaxed text-ink-fg-muted">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
