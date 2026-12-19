"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
        document.getElementById("main-content")?.focus({ preventScroll: true });
      }}
      className="kicker inline-flex items-center gap-2 text-ink-soft hover:text-ink"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
      Back to top
    </button>
  );
}
