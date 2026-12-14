import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchitectureDiagram } from "@/components/architecture-diagram";
import { ProjectRow } from "@/components/project-card";
import { LevelBadge, PageHeader, ResumeLink, Section } from "@/components/ui";
import { capabilityGroups } from "@/content/capabilities";
import { getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "AI Engineering",
  description:
    "AI engineering in Python: LLM integration, schema-bound extraction, retrieval-augmented generation with citations, tool-calling agents, fine-tuning and measured evaluation.",
  path: "/ai",
});

const principles = [
  {
    title: "Constrain the output",
    body: "A model's answer becomes a typed object validated against a schema. Invalid output is re-prompted, never passed downstream.",
  },
  {
    title: "Cite, or say you don't know",
    body: "Answers are grounded in retrieved sources with document and page, and the system refuses when the answer isn't there.",
  },
  {
    title: "Route uncertainty to people",
    body: "Confidence is computed per field. Anything ambiguous goes to a review queue instead of being guessed.",
  },
  {
    title: "Measure before choosing",
    body: "Accuracy, latency and cost per route are measured on labelled sets, so a tradeoff is a decision backed by numbers.",
  },
];

const experiment = {
  caption: "SenseDoc Experiment 1b: the same 11 photo and scan documents, same model, two ways of sending them.",
  rows: [
    { route: "Vision (send the image)", accuracy: "100%", seconds: "8.4", cost: "$4.29" },
    { route: "OCR (send extracted text)", accuracy: "98%", seconds: "2.1", cost: "$2.93" },
  ],
};

const developing = [
  "Multi-step agents with planning, memory and step-level evaluation",
  "Evaluation on a labelled set of real documents rather than synthetic ones",
  "Model routing: cheaper models for easy pages, stronger ones for hard ones",
];

export default function AIPage() {
  const aiProjects = projects.filter((p) => p.categories.includes("AI & ML"));
  const sensedoc = getProject("sensedoc");
  const aiCaps = capabilityGroups.find((g) => g.id === "ai");

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="AI engineering"
        title={
          <>
            Language models as <em className="text-accent-ink">dependable components.</em>
          </>
        }
        lede="I build Python services that put LLMs to practical work: extracting structured data, answering questions from documents with citations, and calling typed tools. Then I measure whether they actually work."
      >
        <ResumeLink version="ai-engineer" />
      </PageHeader>

      <Section id="principles" label="01 · Principles" bordered>
        <ol
          data-reveal-stagger
          className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2"
        >
          {principles.map((p, i) => (
            <li key={p.title} className="spotlight bg-bg p-6 md:p-7">
              <span className="label text-accent-ink">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="display mt-4 text-3xl">{p.title}</h2>
              <p className="mt-3 leading-relaxed text-fg-muted">{p.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {sensedoc && (
        <Section
          id="pipeline"
          label="02 · Flagship"
          title="SenseDoc: from a phone photo to validated data"
          intro="One parse feeds both extraction and a retrieval-augmented knowledge assistant. Uncertain values go to a person."
        >
          <ArchitectureDiagram architecture={sensedoc.architecture} />
          <div className="mt-6">
            <Link href="/work/sensedoc" className="group inline-flex items-center gap-2 text-sm font-medium">
              Read the SenseDoc case study
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Section>
      )}

      <Section
        id="evaluation"
        label="03 · Measured, not assumed"
        title="What changes when you send text instead of pixels?"
        intro="A real experiment from SenseDoc's evaluation harness. Sending OCR text was four times faster and about a third cheaper, for a two-point drop in field accuracy. The route is now a setting rather than a guess."
      >
        <div
          className="overflow-x-auto rounded-lg border border-line"
          tabIndex={0}
          role="region"
          aria-label="Experiment results table"
        >
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <caption className="border-b border-line bg-bg-elevated px-5 py-3 text-left text-xs text-fg-muted">
              {experiment.caption}
            </caption>
            <thead>
              <tr className="border-b border-line">
                <th scope="col" className="label px-5 py-3 font-normal">
                  Route
                </th>
                <th scope="col" className="label px-5 py-3 text-right font-normal">
                  Field accuracy
                </th>
                <th scope="col" className="label px-5 py-3 text-right font-normal">
                  Median seconds
                </th>
                <th scope="col" className="label px-5 py-3 text-right font-normal">
                  USD / 1,000 pages
                </th>
              </tr>
            </thead>
            <tbody>
              {experiment.rows.map((r) => (
                <tr key={r.route} className="border-b border-line last:border-0">
                  <th scope="row" className="px-5 py-4 font-medium">
                    {r.route}
                  </th>
                  <td className="px-5 py-4 text-right font-mono">{r.accuracy}</td>
                  <td className="px-5 py-4 text-right font-mono">{r.seconds}</td>
                  <td className="px-5 py-4 text-right font-mono">{r.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-fg-muted">
          <span className="text-fg">Caveat, as stated in the project:</span> these documents are synthetic, generated
          with known answers and then blurred and tilted. A near-perfect score means the set is too easy. It
          doesn&rsquo;t mean the system is perfect. A real-document evaluation set is being labelled now.
        </p>
      </Section>

      <Section id="projects" label="04 · AI projects" title="AI and ML work">
        <div className="border-b border-line">
          {aiProjects.map((p) => (
            <ProjectRow key={p.slug} project={p} />
          ))}
        </div>
      </Section>

      {aiCaps && (
        <Section id="toolkit" label="05 · Toolkit" title="Capabilities, with evidence">
          <ul className="grid gap-x-10 md:grid-cols-2">
            {aiCaps.items.map((i) => (
              <li key={i.name} className="border-t border-line py-4">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                  <span className="font-medium">{i.name}</span>
                  <LevelBadge level={i.level} />
                </div>
                <p className="mt-1.5 text-sm text-fg-muted">{i.context}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="developing" label="06 · Currently developing" title="What I'm working on next">
        <ul data-reveal-stagger className="space-y-3">
          {developing.map((d) => (
            <li
              key={d}
              className="flex items-start gap-3 rounded-md border border-dashed border-line-strong px-4 py-3 text-fg-muted"
            >
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
              {d}
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
