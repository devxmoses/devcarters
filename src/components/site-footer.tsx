import Link from "next/link";
import { navigation, site } from "@/content/site";
import { projects } from "@/content/projects";
import { ExternalLink } from "./ui";

export function SiteFooter() {
  return (
    <footer className="no-print mt-24 border-t border-line">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="display text-3xl md:text-4xl">
            Have a problem worth solving?{" "}
            <Link href="/contact" className="link-underline text-accent-ink">
              Let&rsquo;s talk.
            </Link>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-fg-muted">{site.role}.</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          <div>
            <p className="label">Site</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-fg-muted transition-colors hover:text-fg">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-fg-muted transition-colors hover:text-fg">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="label">Case studies</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link href={`/works/${p.slug}`} className="text-fg-muted transition-colors hover:text-fg">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="text-fg-muted transition-colors hover:text-fg">
                  Email
                </a>
              </li>
              <li>
                <ExternalLink href={site.github} className="text-fg-muted transition-colors hover:text-fg">
                  GitHub
                </ExternalLink>
              </li>
              {site.linkedin && (
                <li>
                  <ExternalLink href={site.linkedin} className="text-fg-muted transition-colors hover:text-fg">
                    LinkedIn
                  </ExternalLink>
                </li>
              )}
              <li>
                <Link href={site.resume.page} className="text-fg-muted transition-colors hover:text-fg">
                  Resume
                </Link>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="container-page">
        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-fg-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}
          </p>
          <p className="font-mono">Next.js · TypeScript · Tailwind CSS · deployed on Vercel</p>
        </div>
      </div>
    </footer>
  );
}

/** Cached so the footer stays part of the static shell under Cache Components. */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
