import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { ArchitectureDiagram } from "./architecture-diagram";
import { GithubIcon } from "./brand-icons";
import { Tag } from "./ui";

export function StatusPill({ status }: { status: Project["status"] }) {
  const live = status === "In active development";
  return (
    <span className="inline-flex items-center gap-1.5 font-mono text-[0.6875rem] text-fg-muted">
      <span aria-hidden className={cn("size-1.5 rounded-full", live ? "bg-ok" : "bg-fg-subtle")} />
      {status}
    </span>
  );
}

/** Large editorial feature block for the home page and work index. */
export function ProjectFeature({
  project,
  index,
  preload = false,
  withDiagram = false,
  compact = false,
}: {
  project: Project;
  index: number;
  preload?: boolean;
  /** Also show the architecture diagram under the screenshot. */
  withDiagram?: boolean;
  /** Shorter text (3-line summary, 4 tags) so it stays beside the image. Used on the home page. */
  compact?: boolean;
}) {
  const shot = project.screenshots[0];
  const href = `/works/${project.slug}`;
  return (
    <article
      className={cn(
        "group relative grid gap-8 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14",
        compact && "md:items-center",
      )}
    >
      <div data-reveal="left" className="flex flex-col md:col-span-5">
        <div className="flex items-center gap-3">
          <span className="label text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
          <span className="label">{project.period}</span>
        </div>
        <h3 className={cn("display mt-4", compact ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl")}>
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {project.name}
          </Link>
        </h3>
        <p className="mt-3 text-base font-medium text-fg">{project.tagline}</p>
        <p className={cn("mt-3 leading-relaxed text-fg-muted", compact && "line-clamp-3")}>{project.summary}</p>

        <dl className={cn("grid grid-cols-3 gap-4 border-t border-line", compact ? "mt-5 pt-4" : "mt-6 pt-5")}>
          {project.metrics.slice(0, 3).map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd>
                <span className="block font-mono text-lg tracking-tight text-fg">{m.value}</span>
                <span className="mt-0.5 block text-xs leading-snug text-fg-muted">{m.label}</span>
              </dd>
            </div>
          ))}
        </dl>

        <div className={cn("flex flex-wrap gap-1.5", compact ? "mt-4" : "mt-6")}>
          {project.stack.slice(0, compact ? 4 : 6).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div
          className={cn(
            "mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium",
            compact ? "pt-6" : "pt-8",
          )}
        >
          <p className="inline-flex items-center gap-2 text-fg">
            Read the case study
            <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </p>
          {/* Above the card-wide link overlay, so these stay clickable on their own. */}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg"
            >
              <GithubIcon aria-hidden className="size-4" />
              GitHub
              <span className="sr-only"> repository for {project.name} (opens in a new tab)</span>
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg"
            >
              Live site
              <ArrowUpRight aria-hidden className="size-3.5" />
              <span className="sr-only"> for {project.name} (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>

      <div data-reveal="right" className="md:col-span-7">
        {shot ? (
          /* Gallery mat: signal lanes and warm light behind a floating browser frame */
          <div className="relative isolate overflow-hidden rounded-2xl border border-line bg-bg-elevated p-4 sm:p-8">
            <div data-parallax>
              <div className="overflow-hidden rounded-lg border border-line bg-surface shadow-float transition-transform duration-500 ease-out group-hover:-translate-y-1">
                <div aria-hidden className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="size-2 rounded-full bg-line-strong" />
                  <span className="ml-3 h-4 flex-1 rounded bg-bg-elevated" />
                </div>
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  sizes="(min-width: 1200px) 680px, (min-width: 768px) 58vw, 100vw"
                  preload={preload}
                  className="h-auto w-full"
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="relative isolate overflow-hidden rounded-2xl border border-line bg-bg-elevated p-4 sm:p-8">
            <div className="rounded-lg shadow-float transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <ArchitectureDiagram architecture={project.architecture} />
            </div>
          </div>
        )}
      </div>
      {shot && withDiagram && (
        <div data-reveal className="md:col-span-12">
          <ArchitectureDiagram architecture={project.architecture} />
        </div>
      )}
    </article>
  );
}

/** Compact row used in lists and the filterable index. */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <article
      data-reveal
      className="group relative grid gap-4 border-t border-line py-7 transition-colors md:grid-cols-12 md:items-baseline md:gap-8"
    >
      <div className="md:col-span-3">
        <p className="label">{project.period}</p>
        <div className="mt-2">
          <StatusPill status={project.status} />
        </div>
      </div>
      <div className="md:col-span-6">
        <h3 className="text-xl font-medium tracking-[-0.01em]">
          <Link href={`/works/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            <span className="transition-colors group-hover:text-accent-ink">{project.name}</span>
          </Link>
        </h3>
        <p className="mt-2 leading-relaxed text-fg-muted">{project.tagline}</p>
      </div>
      <div className="flex items-start justify-between gap-4 md:col-span-3">
        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <Tag key={c}>{c}</Tag>
          ))}
        </div>
        <ArrowRight
          aria-hidden
          className="mt-1 size-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-1 group-hover:text-fg"
        />
      </div>
    </article>
  );
}
