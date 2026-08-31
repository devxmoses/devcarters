import Image from "next/image";
import { LinkButton } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { techStack } from "@/lib/data";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="relative">
        <Image
          src="/hero-bg4.png"
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectPosition: "95% center" }}
          className="object-contain"
        />
        {/* Mobile: text spans full width, so darken uniformly instead of a
            side gradient (there's no clear "photo side" to spare). */}
        <div
          className="pointer-events-none absolute inset-0 bg-ink/80 sm:hidden"
          aria-hidden="true"
        />
        {/* Desktop: text lives on the left, so keep that side solid dark and
            let the photo read clearly on the right. */}
        <div
          className="pointer-events-none absolute inset-0 hidden sm:block"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, rgba(5,7,13,0.97) 0%, rgba(5,7,13,0.97) 42%, rgba(5,7,13,0.55) 54%, rgba(5,7,13,0.15) 74%, rgba(5,7,13,0.05) 100%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background: "linear-gradient(to top, #05070d 0%, transparent 30%)",
          }}
        />

        <div className="relative mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-6 pt-32 pb-24 sm:px-8 sm:pt-36">
          <Reveal>
            <div className="hidden iline-flex w-fit items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3.5 py-1.5 text-xs font-medium text-ink-fg-muted backdrop-blur">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-soft opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary-soft" />
              </span>
              Currently taking on new projects
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-8 max-w-2xl text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink-fg sm:text-6xl">
              Apps and Web services to make your business look{" "}
              <span className="text-gradient">as capable as it is.</span>
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-7 max-w-lg text-balance text-lg leading-relaxed text-ink-fg-muted">
              Your business needs a place where customers can find you, see
              what you offer, reach you and order from anywhere. We design and builds services for
              businesses that need to move fast in this modern era
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <LinkButton href="/contact" withArrow className="w-full justify-center sm:w-auto">
                Start a project
              </LinkButton>
              <LinkButton
                href="/work"
                variant="outline"
                withArrow
                className="w-full justify-center sm:w-auto"
              >
                See our work
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative border-t border-border bg-ink/60 py-8 backdrop-blur-sm">
        <Marquee items={techStack} />
      </div>
    </section>
  );
}
