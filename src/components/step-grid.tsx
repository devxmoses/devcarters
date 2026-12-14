/** Numbered method steps in a card grid, with an accent rail that strengthens as the steps advance. */
export function StepGrid({ steps }: { steps: { id: string; verb: string; goal: string }[] }) {
  return (
    <ol
      data-reveal-stagger
      className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-[0_1px_2px_rgb(20_20_19/0.04)] sm:grid-cols-4"
    >
      {steps.map((step, i) => (
        <li key={step.id} className="spotlight relative bg-surface p-5">
          <span
            aria-hidden
            className="absolute inset-x-0 top-0 h-[2px] bg-linear-to-r from-accent to-transparent"
            style={{ opacity: 0.2 + i * 0.1 }}
          />
          <span className="label text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
          <p className="mt-3 font-medium">{step.verb}</p>
          <p className="mt-1 text-sm leading-snug text-fg-muted">{step.goal}</p>
        </li>
      ))}
    </ol>
  );
}

/** Highlighted one-line principle with a short explanation. */
export function PrincipleNote({ headline, body }: { headline: string; body: string }) {
  return (
    <p className="max-w-3xl border-l-2 border-accent pl-5 text-lg leading-relaxed">
      <span className="font-medium">{headline}</span> <span className="text-fg-muted">{body}</span>
    </p>
  );
}
