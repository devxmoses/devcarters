import Link from "next/link";
import { ArrowRight, FileSearch } from "lucide-react";
import { StackGroups } from "@/components/stack-groups";
import { SupportTicket } from "@/components/support-ticket";
import { Backdrop, ButtonLink, Eyebrow, LevelBadge, ResumeLink, Section } from "@/components/ui";
import { Timeline } from "@/components/timeline";
import { capabilityGroups } from "@/content/capabilities";
import { roles } from "@/content/experience";
import { getProject } from "@/content/projects";
import {
  communication,
  incident,
  method,
  playbooks,
  rslrIncident,
  statusUpdates,
  supportCase,
  type IncidentReport,
} from "@/content/support";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Technical Support",
  description:
    "How I approach technical support: triage, reproduction, isolation, root cause analysis, resolution, documentation, escalation and clear communication.",
  path: "/technical-support",
});

const supportStack = [
  {
    label: "Tools",
    items: ["Zendesk", "Jira", "Postman", "Sentry", "Datadog", "OpenTelemetry", "Statuspage", "Notion"],
  },
  { label: "Stack", items: ["REST APIs", "Webhooks", "Auth", "TypeScript", "React", "PostgreSQL", "Python"] },
  {
    label: "Practice",
    items: [
      "Inbound & outbound calls",
      "SLAs & priority",
      "Incident management",
      "Root cause analysis",
      "Escalation",
      "Runbooks",
      "Knowledge base",
      "Technical writing",
    ],
  },
];

/** Support roles only, in their support-focused form; support projects are shown as worked examples above. */
const supportExperience = roles.flatMap((e) => (e.support ? [{ ...e, ...e.support }] : []));

const supportCv = site.resume.versions.find((v) => v.id === "technical-support")!;

const issueTitles = new Map(getProject(supportCase.href.split("/").pop()!)?.issues?.map((i) => [i.id, i.title]));

export default function SupportPage() {
  const supportCaps = capabilityGroups.filter((g) => g.id === "support" || g.id === "customer");

  return (
    <>
      {/* Hero: written for support hiring managers who land here first */}
      <div className="relative isolate -mt-16 overflow-hidden pt-16">
        <Backdrop />
        <header className="container-page relative pt-12 pb-14 md:pt-20 md:pb-20">
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="page-enter lg:col-span-7">
              <Eyebrow index="03">Technical support</Eyebrow>
              <h1 className="display mt-7 text-[2.4rem] leading-[1.06] sm:text-[3.4rem] lg:text-[3.1rem] xl:text-[3.6rem]">
                I take non-technical users&rsquo; issues from first ticket to root cause and a verified fix,{" "}
                <em className="text-accent-gradient">keeping them informed throughout.</em>
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-fg-muted">
                I handle technical customer support from triage to resolution, prioritising each ticket, reading the
                logs, reproducing the bug and finding the root cause. I then fix, verify and escalate with evidence,
                keeping the customer updated at every stage and documenting each fix so the next one is faster.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact">Discuss a support role</ButtonLink>
                <ResumeLink version="technical-support" />
                <ButtonLink href="#method" variant="ghost" icon="none">
                  How I troubleshoot
                </ButtonLink>
              </div>

              <div className="mt-10 border-t border-line pt-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="label">Tools &amp; systems</p>
                  <p className="text-xs text-fg-muted">
                    {site.availability.label} · {site.workPreference}
                  </p>
                </div>
                <StackGroups groups={supportStack} className="mt-3" />
              </div>
            </div>

            <div className="page-enter-delay relative lg:col-span-5">
              <div
                aria-hidden
                className="absolute inset-x-8 top-8 -bottom-5 rounded-xl border border-line bg-surface/60 shadow-panel"
              />
              <div
                aria-hidden
                className="absolute inset-x-4 top-4 -bottom-2.5 rounded-xl border border-line bg-surface/85"
              />
              <SupportTicket className="relative" />
              <div
                aria-hidden
                className="float-slower absolute -top-10 -right-3 z-10 hidden items-center gap-2.5 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-float backdrop-blur sm:flex xl:-right-8"
              >
                <span className="flex size-7 items-center justify-center rounded-lg bg-accent-soft text-accent-ink">
                  <FileSearch className="size-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm font-medium">Escalation-ready</span>
                  <span className="block font-mono text-[0.625rem] text-fg-muted">
                    repro steps · logs · failing layer
                  </span>
                </span>
              </div>
            </div>
          </div>
        </header>
      </div>

      <Section
        id="incident"
        label="01 · Worked examples"
        title="Root cause analysis, and technical support with product testing"
        intro="Three real pieces of work, written up the way I'd handle them on a support team."
      >
        <h3 className="font-medium">A. Nuvita: root cause analysis</h3>
        <p className="mt-1 mb-5 text-sm text-fg-muted">
          Written up the way I&rsquo;d close a ticket. Source:{" "}
          <Link href={incident.source.href} className="link-underline text-fg">
            {incident.source.label}
          </Link>
          .
        </p>
        <IncidentCard report={incident} />

        <h3 id="customer-support" className="mt-14 scroll-mt-28 font-medium">
          B. Sales CRM on Hercules: technical support and product testing, six issues from ticket to escalation
        </h3>
        <p className="mt-1 mb-5 text-sm text-fg-muted">
          How each issue in Hercules, an AI app builder, would reach support, the first response, and where it
          escalates. I found them by testing it as a customer would, building a sales CRM. Full write-up:{" "}
          <Link href={supportCase.href} className="link-underline text-fg">
            the Hercules technical support case study
          </Link>
          .
        </p>
        <div className="overflow-x-auto rounded-lg border border-line bg-surface" tabIndex={0}>
          <table className="w-full min-w-[52rem] text-left text-sm">
            <caption className="sr-only">
              How each issue would arrive as a ticket: what the customer says, the first response and where it escalates
            </caption>
            <thead className="border-b border-line bg-bg-elevated">
              <tr>
                {["Issue", "What the customer says", "First response", "Escalate to"].map((h) => (
                  <th key={h} scope="col" className="label px-4 py-3 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {supportCase.cases.map((c) => (
                <tr key={c.issue} className="align-top">
                  <th scope="row" className="w-[30%] px-4 py-3 text-left font-normal">
                    <span className="block font-mono text-xs text-fg-muted">{c.issue}</span>
                    <span className="mt-1 block leading-snug font-medium">{c.title ?? issueTitles.get(c.issue)}</span>
                  </th>
                  <td className="px-4 py-3 leading-snug text-fg-muted">{c.customer}</td>
                  <td className="px-4 py-3 leading-snug text-fg-muted">{c.response}</td>
                  <td className="px-4 py-3 leading-snug text-fg-muted">{c.escalate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ButtonLink href={supportCase.href}>Read the case study</ButtonLink>
          <a href={supportCase.report} className="link-underline text-sm">
            Download the report (PDF)
          </a>
        </div>

        <h3 id="law-reports" className="mt-14 scroll-mt-28 font-medium">
          C. Rivers State Law Reports (RSLR): root cause analysis of a case page missing the parties&rsquo; names
        </h3>
        <p className="mt-1 mb-5 text-sm text-fg-muted">
          Found by testing RSLR, the law reports platform I support, the way a lawyer would use it. Traced from what the
          reader sees back to how the PDF importer reads a case title.
        </p>
        <IncidentCard report={rslrIncident} />
      </Section>

      {/* How I work: the method in brief, then how I write for each reader */}
      <Section id="method" label="02 · How I work" title="From first report to root cause, step by step">
        <ol
          aria-label="Troubleshooting method"
          className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
        >
          {method.map((step, i) => (
            <li key={step.id} className="bg-bg p-5">
              <span className="label text-accent-ink">
                {String(i + 1).padStart(2, "0")} · {step.verb}
              </span>
              <p className="mt-2 text-sm leading-snug text-fg-muted">{step.goal}</p>
            </li>
          ))}
        </ol>

        <h3 id="communication" className="mt-14 scroll-mt-28 font-medium">
          Plain language for the customer, root cause and evidence for the developer
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-fg-muted">
          A customer needs to know what happened and what to do. The developer fixing it needs the cause, the evidence
          and the change. Mixing the two serves neither. {communication.basedOn}
        </p>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <article aria-labelledby="to-customer" className="rounded-xl border-2 border-accent bg-surface p-6 md:p-7">
            <h3 id="to-customer" className="font-medium text-accent-ink">
              To the customer
            </h3>
            <p className="mt-1 font-mono text-[0.6875rem] text-fg-muted">{communication.customer.subject}</p>
            <div className="mt-4 space-y-3 leading-relaxed">
              {communication.customer.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </article>
          <article aria-labelledby="to-developers" className="rounded-xl border border-line bg-bg-elevated p-6 md:p-7">
            <h3 id="to-developers" className="font-medium">
              To the development team
            </h3>
            <p className="mt-1 font-mono text-[0.6875rem] text-fg-muted">{incident.id} · internal note</p>
            <dl className="mt-4 space-y-3 leading-relaxed">
              {communication.team.map((t) => (
                <div key={t.label}>
                  <dt className="inline font-medium">{t.label}: </dt>
                  <dd className="inline text-fg-muted">{t.value}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </Section>

      <Section id="experience" label="03 · Experience" title="Where I&rsquo;ve done support work">
        <Timeline entries={supportExperience} />
      </Section>

      <Section
        id="playbooks"
        label="04 · Diagnostic playbooks"
        title="Work down the layers, one variable at a time"
        intro="Three common tickets and the order I check things in. Each check rules out a whole layer before moving to the next."
      >
        <div data-reveal-stagger className="grid gap-6 lg:grid-cols-3">
          {playbooks.map((p) => (
            <article
              key={p.symptom}
              className="spotlight flex flex-col rounded-xl border border-line bg-surface transition-shadow duration-300 hover:shadow-float"
            >
              <h3 className="display border-b border-line px-5 py-4 text-2xl">{p.symptom}</h3>
              <ol className="flex-1 px-5 py-2">
                {p.ladder.map((step, i) => (
                  <li key={step.check} className="grid grid-cols-[1.5rem_1fr] gap-2 border-line py-3 not-last:border-b">
                    <span className="font-mono text-[0.6875rem] text-accent-ink">{i + 1}</span>
                    <div>
                      <p className="text-sm leading-snug">{step.check}</p>
                      <p className="mt-1 font-mono text-[0.6875rem] text-fg-muted">{step.tool}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>

        <h3 id="status-updates" className="mt-14 scroll-mt-28 font-medium">
          During an outage: status updates people can act on
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-fg-muted">
          The status page is the support team&rsquo;s voice. Each update says what&rsquo;s broken, who&rsquo;s affected
          and when the next update comes. {statusUpdates.basedOn}
        </p>
        <ol aria-label="Status page updates" className="mt-6 grid gap-7 md:grid-cols-3 md:gap-6">
          {statusUpdates.updates.map((u, i) => (
            <li key={u.stage} className="relative">
              {i < statusUpdates.updates.length - 1 && (
                <span
                  aria-hidden
                  className="absolute top-[0.8125rem] left-7 hidden h-0.5 w-[calc(100%-1.75rem+1.5rem)] bg-accent/60 md:block"
                />
              )}
              <span aria-hidden className="relative block size-7 rounded-full border-[5px] border-accent bg-bg" />
              <p className="mt-4 font-medium">{u.stage}</p>
              <p className="mt-1 text-sm leading-relaxed text-fg-muted">{u.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="skills" label="05 · Capabilities" title="Support capabilities, with evidence">
        <div className="grid gap-10 md:grid-cols-2">
          {supportCaps.map((g) => (
            <div key={g.id}>
              <h3 className="font-medium">{g.title}</h3>
              <ul className="mt-4">
                {g.items.map((i) => (
                  <li
                    key={i.name}
                    className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-line py-3"
                  >
                    <span className="text-sm">{i.name}</span>
                    <LevelBadge level={i.level} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* Closing CTA */}
      <section aria-labelledby="support-cta-heading" className="container-page mt-20 md:mt-28">
        <div
          data-reveal="scale"
          className="relative isolate overflow-hidden rounded-3xl bg-fg px-6 py-14 text-bg shadow-float md:px-14 md:py-20"
        >
          <p className="label !text-bg/60">Hiring for support?</p>
          <h2 id="support-cta-heading" className="display mt-5 max-w-3xl text-4xl md:text-6xl">
            Technical support, application support or customer support.{" "}
            <em className="text-accent dark:text-[#b13a17]">Let&rsquo;s talk.</em>
          </h2>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-bg px-5 text-sm font-medium text-fg transition-colors hover:bg-bg/90"
            >
              Get in touch <ArrowRight aria-hidden className="size-4" />
            </Link>
            <a
              href={supportCv.pdf}
              download
              className="inline-flex h-11 items-center gap-2 rounded-md border border-bg/25 px-5 text-sm font-medium text-bg transition-colors hover:border-bg/60"
            >
              Download resume <span className="sr-only">({supportCv.label}, PDF)</span>
            </a>
            <Link
              href="/work"
              className="inline-flex h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-bg/80 transition-colors hover:text-bg"
            >
              See the engineering work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** One incident report: header, fields and a five-step timeline. */
function IncidentCard({ report }: { report: Omit<IncidentReport, "source"> }) {
  const titleId = `${report.id.toLowerCase()}-title`;
  return (
    <article aria-labelledby={titleId} className="overflow-hidden rounded-lg border border-line bg-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-fg-muted">{report.id}</span>
          <h3 id={titleId} className="font-medium">
            {report.title}
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-sm bg-ok-soft px-2 py-0.5 font-mono text-[0.625rem] tracking-wide text-ok uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-ok" /> {report.status ?? "Resolved · prevented"}
        </span>
      </header>
      <dl className="divide-y divide-line">
        {report.fields.map((f) => (
          <div key={f.label} className="grid gap-1 px-5 py-4 md:grid-cols-[10rem_1fr] md:gap-6 md:px-6">
            <dt className="label pt-0.5">{f.label}</dt>
            <dd className="leading-relaxed">{f.value}</dd>
          </div>
        ))}
      </dl>
      <ol aria-label="Incident timeline" className="grid border-t border-line bg-bg-elevated sm:grid-cols-5">
        {report.timeline.map((t, i) => (
          <li
            key={t.step}
            className="relative border-line px-5 py-4 not-last:border-b sm:not-last:border-r sm:not-last:border-b-0"
          >
            <span className="label text-accent-ink">
              {String(i + 1).padStart(2, "0")} · {t.step}
            </span>
            <p className="mt-1.5 text-sm leading-snug text-fg-muted">{t.note}</p>
          </li>
        ))}
      </ol>
    </article>
  );
}
