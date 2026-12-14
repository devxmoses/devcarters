import { ArrowUpRight, Download } from "lucide-react";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Resume",
  description: `Resumes of ${site.name} for software engineering, AI engineering and technical support roles.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <div className="container-page page-enter max-w-3xl py-14 md:py-20">
      <h1 className="display text-4xl md:text-5xl">Choose a resume</h1>
      <p className="mt-3 text-fg-muted">One for each kind of role.</p>

      <ul className="mt-8 divide-y divide-line rounded-xl border border-line bg-surface">
        {site.resume.versions.map((v) => (
          <li key={v.id} id={v.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
            <div className="min-w-0">
              <h2 className="font-medium">{v.label}</h2>
              <p className="mt-0.5 text-sm text-fg-muted">{v.summary}</p>
            </div>
            <div className="flex gap-2">
              <a
                href={v.pdf}
                download
                className="inline-flex h-9 items-center gap-2 rounded-md bg-fg px-3.5 text-sm font-medium text-bg transition-colors hover:bg-fg/85"
              >
                <Download aria-hidden className="size-4" /> Download
                <span className="sr-only"> {v.label} resume (PDF)</span>
              </a>
              <a
                href={v.pdf}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-line-strong px-3.5 text-sm font-medium transition-colors hover:border-fg/40"
              >
                Open <ArrowUpRight aria-hidden className="size-3.5" />
                <span className="sr-only"> {v.label} resume in a new tab</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
