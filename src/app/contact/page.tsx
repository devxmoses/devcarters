import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { Availability, PageHeader } from "@/components/ui";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} about software engineering, technical support or AI engineering roles.`,
  path: "/contact",
});

export default function ContactPage() {
  const channels = [
    { label: "GitHub", value: `github.com/${site.handle}`, href: site.github, icon: GithubIcon },
    ...(site.linkedin
      ? [
          {
            label: "LinkedIn",
            value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
            href: site.linkedin,
            icon: LinkedinIcon,
          },
        ]
      : []),
  ];

  return (
    <>
      <PageHeader
        index="07"
        eyebrow="Contact"
        title={
          <>
            Let&rsquo;s talk about <em className="text-accent-ink">what you&rsquo;re building.</em>
          </>
        }
        lede="Hiring for an engineering, support or AI role, or have a problem that needs solving? Send a message and it comes straight to my inbox."
      >
        <Availability />
      </PageHeader>

      <div className="container-page">
        <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="sr-only">Send a message</h2>
            <ContactForm fallbackEmail={site.email} />
          </div>

          <aside aria-label="Other ways to reach me" className="lg:col-span-5">
            <div className="rounded-lg border border-line bg-bg-elevated p-6 md:p-7">
              <p className="label">Email</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${site.email}`}
                  className="link-underline inline-flex items-center gap-2 text-lg font-medium break-all"
                >
                  <Mail aria-hidden className="size-4 shrink-0" strokeWidth={1.75} />
                  {site.email}
                </a>
                <CopyEmail email={site.email} />
              </div>

              <ul className="mt-7 divide-y divide-line border-y border-line">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex items-center gap-3">
                        <c.icon className="size-4 text-fg-muted" />
                        <span>
                          <span className="block text-sm font-medium">{c.label}</span>
                          <span className="block text-sm text-fg-muted">{c.value}</span>
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 text-fg-muted transition-transform group-hover:translate-x-px group-hover:-translate-y-px"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </li>
                ))}
                <li>
                  <Link href={site.resume.page} className="group flex items-center justify-between gap-4 py-4">
                    <span className="flex items-center gap-3">
                      <FileText aria-hidden className="size-4 text-fg-muted" />
                      <span>
                        <span className="block text-sm font-medium">Resume</span>
                        <span className="block text-sm text-fg-muted">Software, AI or technical support (PDF)</span>
                      </span>
                    </span>
                  </Link>
                </li>
              </ul>

              <dl className="mt-7 grid gap-4 text-sm">
                <div>
                  <dt className="label">Open to</dt>
                  <dd className="mt-1.5 leading-relaxed text-fg-muted">{site.availability.detail}</dd>
                </div>
                <div>
                  <dt className="label">Working arrangement</dt>
                  <dd className="mt-1.5 text-fg-muted">{site.workPreference}</dd>
                </div>
                {site.location && (
                  <div>
                    <dt className="label">Location</dt>
                    <dd className="mt-1.5 text-fg-muted">
                      {site.location}
                      {site.timezone ? ` · ${site.timezone}` : ""}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
