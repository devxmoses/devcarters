"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Logged in the browser console only. Internal details are never rendered.
    console.error(error);
  }, [error]);

  return (
    <section className="container-page py-24">
      <p className="label">
        <span className="text-accent-ink">500</span> · Unexpected error
      </p>
      <h1 className="display mt-6 text-5xl md:text-7xl">Something broke on my side.</h1>
      <p className="mt-5 max-w-lg text-lg text-fg-muted">
        Sorry about that. Try again, and if it keeps happening, please let me know.
        {error.digest && <span className="mt-2 block font-mono text-xs">Reference: {error.digest}</span>}
      </p>
      <div className="mt-8 flex gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-11 items-center rounded-md bg-fg px-5 text-sm font-medium text-bg hover:bg-fg/85"
        >
          Try again
        </button>
        <Link
          href="/contact"
          className="inline-flex h-11 items-center rounded-md border border-line-strong px-5 text-sm font-medium"
        >
          Report it
        </Link>
      </div>
    </section>
  );
}
