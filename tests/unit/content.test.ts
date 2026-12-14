import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { capabilityGroups } from "@/content/capabilities";
import { independentWork, roles } from "@/content/experience";
import { getProject, projects } from "@/content/projects";
import { navigation, site, tracks } from "@/content/site";
import { incident, supportCase } from "@/content/support";

const routes = new Set([
  "/",
  "/contact",
  "/resume",
  ...navigation.map((n) => n.href),
  ...projects.map((p) => `/works/${p.slug}`),
]);

describe("content integrity", () => {
  it("has unique project slugs", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("links every project to a public GitHub repository, or ships its report", () => {
    for (const p of projects) {
      if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\/(devxmoses|rxworkx)\/[\w.-]+$/);
      else
        expect(
          (p.report && existsSync(join(process.cwd(), "public", p.report.href))) || !!p.sourceNote,
          `${p.slug} needs a repo, a report or a source note`,
        ).toBe(true);
    }
  });

  it("ships every referenced screenshot", () => {
    for (const p of projects)
      for (const s of p.screenshots) {
        expect(existsSync(join(process.cwd(), "public", s.src)), s.src).toBe(true);
        expect(s.alt.length, `alt text for ${s.src}`).toBeGreaterThan(20);
      }
  });

  it("only cites evidence that exists", () => {
    for (const g of capabilityGroups)
      for (const c of g.items)
        for (const slug of c.evidence ?? []) expect(getProject(slug), `${c.name} → ${slug}`).toBeDefined();
  });

  it("does not claim 'demonstrated' without evidence, unless it is this site", () => {
    for (const g of capabilityGroups)
      for (const c of g.items)
        if (c.level === "demonstrated") expect(c.evidence?.length ?? 0, `${c.name} needs evidence`).toBeGreaterThan(0);
  });

  it("uses internal links that resolve to real routes", () => {
    const hrefs = [
      ...tracks.map((t) => t.href),
      incident.source.href,
      ...[...roles, ...independentWork].map((e) => e.href).filter((h): h is string => !!h),
    ];
    for (const h of hrefs) expect(routes.has(h.split("#")[0]), h).toBe(true);
  });

  it("gives every support-case row an issue title", () => {
    const issues = getProject(supportCase.href.split("/").pop()!)?.issues ?? [];
    for (const c of supportCase.cases)
      expect(c.title ?? issues.find((i) => i.id === c.issue)?.title, c.issue).toBeTruthy();
  });

  it("has resume PDFs that exist in public/", () => {
    expect(site.resume.versions.length).toBeGreaterThan(0);
    for (const v of site.resume.versions) {
      expect(v.pdf).toMatch(/^\/[\w-]+\.pdf$/);
      expect(existsSync(join(process.cwd(), "public", v.pdf)), v.pdf).toBe(true);
    }
  });
});
