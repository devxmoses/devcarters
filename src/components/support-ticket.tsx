import { CheckCircle2, Lock, MessageSquare } from "lucide-react";
import { cn } from "@/lib/utils";

const statuses = ["New", "Triaged", "Reproduced", "Fixed", "Solved"] as const;

type Message = {
  kind: "customer" | "internal" | "reply";
  author: string;
  time: string;
  body: string;
};

const thread: Message[] = [
  {
    kind: "customer",
    author: "Customer",
    time: "09:12",
    body: "My cart shows the same item twice. Screenshot attached.",
  },
  {
    kind: "internal",
    author: "Internal note",
    time: "09:31",
    body: "Reproduced: add a product without a size option twice → two rows. Only rows where variantId is NULL. Data layer, not the browser.",
  },
  {
    kind: "reply",
    author: "Moses",
    time: "10:05",
    body: "Thanks for the screenshot, it helped. The fault is fixed, your cart is corrected and nothing was charged twice.",
  },
];

const kindStyles: Record<Message["kind"], { wrap: string; icon: React.ReactNode }> = {
  customer: {
    wrap: "border-line bg-surface",
    icon: <MessageSquare className="size-3.5" />,
  },
  internal: {
    wrap: "border-[color-mix(in_oklab,var(--accent)_30%,transparent)] bg-accent-soft/60",
    icon: <Lock className="size-3.5" />,
  },
  reply: {
    wrap: "border-line bg-bg-elevated",
    icon: <CheckCircle2 className="size-3.5" />,
  },
};

/**
 * An illustrative help desk ticket, based on the real NUV-INC-01 incident.
 * Server-rendered markup; the entrance, status progress and typing dots are
 * CSS-only and switch off under reduced motion.
 */
export function SupportTicket({ className }: { className?: string }) {
  return (
    <figure
      aria-labelledby="ticket-caption"
      className={cn("relative overflow-hidden rounded-xl border border-line bg-surface shadow-float", className)}
    >
      {/* Ticket header */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span aria-hidden className="flex gap-1">
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
            <span className="size-2 rounded-full bg-line-strong" />
          </span>
          <span className="truncate font-mono text-[0.6875rem] text-fg-muted">ticket · #NUV-INC-01</span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-sm bg-ok-soft px-1.5 py-0.5 font-mono text-[0.625rem] tracking-wide text-ok uppercase">
          <span aria-hidden className="pulse-dot relative inline-block size-1.5 rounded-full bg-ok text-ok" /> solved
        </span>
      </div>

      <div className="border-b border-line px-4 pt-3.5 pb-4">
        <p className="font-medium">Same item appears twice in my cart</p>
        <dl className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.625rem] text-fg-muted">
          {[
            ["Priority", "P2 · normal"],
            ["Channel", "Email"],
            ["Layer", "Data"],
          ].map(([k, v]) => (
            <div key={k} className="flex gap-1.5">
              <dt className="text-fg-subtle">{k}</dt>
              <dd className="text-fg">{v}</dd>
            </div>
          ))}
        </dl>

        {/* Status track: the fill replays the ticket's journey */}
        <div className="mt-4">
          <div aria-hidden className="relative h-[3px] rounded-full bg-line">
            <span className="ticket-progress absolute inset-y-0 left-0 w-full rounded-full bg-linear-to-r from-accent to-ok" />
          </div>
          <ol aria-label="Ticket status" className="mt-2 grid grid-cols-5 font-mono text-[0.625rem]">
            {statuses.map((s, i) => (
              <li
                key={s}
                className={cn(
                  "truncate",
                  i === 0 && "text-left",
                  i > 0 && i < statuses.length - 1 && "text-center",
                  i === statuses.length - 1 && "text-right text-ok",
                  i < statuses.length - 1 && "text-fg-muted",
                )}
              >
                {s}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Thread */}
      <ol aria-label="Ticket conversation" className="space-y-2.5 bg-bg/40 px-4 py-4">
        {thread.map((m, i) => (
          <li
            key={m.kind}
            className={cn("ticket-msg rounded-lg border px-3 py-2.5", kindStyles[m.kind].wrap)}
            style={{ ["--d" as string]: `${500 + i * 450}ms` }}
          >
            <div className="flex items-center justify-between gap-3 font-mono text-[0.625rem] text-fg-muted">
              <span className={cn("inline-flex items-center gap-1.5", m.kind === "internal" && "text-accent-ink")}>
                <span aria-hidden>{kindStyles[m.kind].icon}</span>
                {m.author}
              </span>
              <span>{m.time}</span>
            </div>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-fg">{m.body}</p>
          </li>
        ))}
        <li
          aria-hidden
          className="ticket-msg flex items-center gap-2 px-1 font-mono text-[0.625rem] text-fg-muted"
          style={{ ["--d" as string]: "1900ms" }}
        >
          <span className="flex gap-1">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="typing-dot size-1 rounded-full bg-fg-muted"
                style={{ ["--d" as string]: `${d * 160}ms` }}
              />
            ))}
          </span>
          Writing the knowledge-base article
        </li>
      </ol>

      <figcaption id="ticket-caption" className="border-t border-line px-4 py-3 text-xs leading-relaxed text-fg-muted">
        Illustrative ticket, based on a real bug I traced and fixed. Full write-up below.
      </figcaption>
    </figure>
  );
}
