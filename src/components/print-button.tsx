"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-10 items-center gap-2 rounded-md border border-line-strong px-4 text-sm font-medium transition-colors hover:border-fg/40"
    >
      <Printer aria-hidden className="size-4" /> Print
    </button>
  );
}
