import Link from "next/link";
import { ButtonLink } from "@/components/ui";
import { navigation } from "@/content/site";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-page page-enter py-20 md:py-28">
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="label">
            <span className="text-accent-ink">404</span> · Not found
          </p>
          <h1 className="display mt-6 text-6xl md:text-8xl">
            This page didn&rsquo;t <em className="text-accent-ink">reproduce.</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg-muted">
            The link may be out of date, or the address mistyped. Following my own method, here&rsquo;s where I&rsquo;d
            check next.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/contact" variant="secondary" icon="none">
              Report a broken link
            </ButtonLink>
          </div>
        </div>
        <div className="md:col-span-5">
          <div className="rounded-lg border border-line bg-surface p-5 font-mono text-xs">
            <p className="text-fg-muted">$ diagnose --route</p>
            <ul className="mt-3 space-y-2">
              <li>
                <span className="text-ok">✓</span> server reachable
              </li>
              <li>
                <span className="text-ok">✓</span> DNS resolves
              </li>
              <li>
                <span className="text-accent-ink">✗</span> route not found
              </li>
            </ul>
            <p className="mt-5 text-fg-muted">suggested routes:</p>
            <ul className="mt-2 space-y-1.5">
              {navigation.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline">
                    {n.href}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
