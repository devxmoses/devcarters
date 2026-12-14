import { Timeline } from "@/components/timeline";
import { ButtonLink, PageHeader, ResumeLink, Section } from "@/components/ui";
import { certifications, education, independentWork, roles } from "@/content/experience";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Experience",
  description: `Experience timeline for ${site.name}: engineering work across backend, full-stack and AI projects.`,
  path: "/experience",
});

export default function ExperiencePage() {
  let n = 0;
  const idx = () => String(++n).padStart(2, "0");

  return (
    <>
      <PageHeader
        index="05"
        eyebrow="Experience"
        title={
          <>
            The record, <em className="text-fg-muted">without embellishment.</em>
          </>
        }
        lede="Everything here can be verified. Independent projects link to their public source code and full case studies."
      >
        <div className="flex flex-wrap gap-3">
          <ResumeLink variant="primary" />
          <ButtonLink href="/contact" variant="secondary" icon="none">
            Ask for references
          </ButtonLink>
        </div>
      </PageHeader>

      {roles.length > 0 && (
        <Section id="roles" label={`${idx()} · Employment & freelance`} title="Roles">
          <Timeline entries={roles} />
        </Section>
      )}

      <Section
        id="independent"
        label={`${idx()} · Independent engineering`}
        title="Projects built end to end"
        intro="Designed, built, tested and documented by me. Every line is in a public repository."
      >
        <Timeline entries={independentWork} />
      </Section>

      {certifications.length > 0 && (
        <Section id="certifications" label={`${idx()} · Certifications`} title="Certifications">
          <ul>
            {certifications.map((c) => (
              <li
                key={c.name}
                className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line py-4"
              >
                <span className="font-medium">
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noreferrer" className="link-underline">
                      {c.name}
                    </a>
                  ) : (
                    c.name
                  )}
                </span>
                <span className="text-sm text-fg-muted">
                  {c.issuer} · {c.year}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {education.length > 0 && (
        <Section id="education" label={`${idx()} · Education`} title="Education">
          <ul>
            {education.map((e) => (
              <li
                key={e.qualification}
                className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line py-4"
              >
                <span className="font-medium">{e.qualification}</span>
                <span className="text-sm text-fg-muted">
                  {e.institution} · {e.period}
                </span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="looking" label={`${idx()} · What I'm looking for`}>
        <div className="grid gap-8 md:grid-cols-2">
          <p className="display text-3xl leading-tight md:text-4xl">
            A team where building software and supporting the people who use it are treated as one job.
          </p>
          <dl className="space-y-5 text-sm">
            <div className="border-t border-line pt-3">
              <dt className="label">Roles</dt>
              <dd className="mt-1.5 leading-relaxed text-fg-muted">{site.availability.detail}</dd>
            </div>
            <div className="border-t border-line pt-3">
              <dt className="label">Working arrangement</dt>
              <dd className="mt-1.5 text-fg-muted">{site.workPreference}</dd>
            </div>
            {site.location && (
              <div className="border-t border-line pt-3">
                <dt className="label">Based in</dt>
                <dd className="mt-1.5 text-fg-muted">
                  {site.location}
                  {site.timezone ? ` · ${site.timezone}` : ""}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </Section>
    </>
  );
}
