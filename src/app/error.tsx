"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-page py-24 text-center">
      <p className="kicker text-accent">Something went wrong</p>
      <h1 className="headline mt-4 text-4xl text-ink sm:text-5xl">We couldn&apos;t load this page</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-soft">This is usually temporary. Please try again, or return to the homepage.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="kicker rounded-xs bg-ink px-5 py-3.5 text-paper hover:bg-accent">
          Try again
        </button>
        <Link href="/" className="kicker rounded-xs border border-ink px-5 py-3.5 text-ink hover:bg-paper-deep">
          Homepage
        </Link>
      </div>
    </div>
  );
}
