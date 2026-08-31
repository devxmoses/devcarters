import { LinkButton } from "@/components/ui/button";
import { BlobField } from "@/components/ui/blob-field";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { HeroVisual } from "@/components/sections/hero-visual";
import { techStack } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative border-b border-border bg-noise">
      <BlobField />

      <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-ink-fg-muted backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-soft opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary-soft" />
              </span>
              Currently taking on new projects
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-8 max-w-2xl text-balance font-display text-6xl font-semibold leading-[1.05] tracking-tight text-ink-fg sm:text-7xl xl:text-[5.25rem]">
              Web products built to make your business look{" "}
              <span className="text-gradient">as capable as it is.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-8 max-w-lg text-balance text-xl leading-relaxed text-ink-fg-muted">
              DevCarters designs and builds web applications, e-commerce
              platforms, and marketing sites for businesses that need to move
              fast without breaking their design.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <LinkButton href="/contact" withArrow>
                Start a project
              </LinkButton>
              <LinkButton href="/work" variant="outline" withArrow>
                See our work
              </LinkButton>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <HeroVisual />
        </Reveal>
      </div>

      <div className="relative border-t border-border py-8">
        <Marquee items={techStack} />
      </div>
    </section>
  );
}
