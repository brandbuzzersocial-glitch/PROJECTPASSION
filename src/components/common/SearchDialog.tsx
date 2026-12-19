"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Drawer } from "@/components/layout/Drawer";

interface SearchDialogProps {
  suggestions?: { label: string; query: string }[];
}

/**
 * Header search. The trigger is a real link to /search (works without JS);
 * with JS it opens a dialog and navigates to /search?q=… on submit.
 */
export function SearchDialog({ suggestions = [] }: SearchDialogProps) {
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const go = (q: string) => {
    const query = q.trim();
    setOpen(false);
    router.push(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  };

  return (
    <>
      <a
        href="/search"
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
          requestAnimationFrame(() => inputRef.current?.focus());
        }}
        className="inline-flex size-11 items-center justify-center rounded-full hover:bg-paper-deep"
        aria-label="Search"
        aria-haspopup="dialog"
      >
        <Search className="size-5" aria-hidden="true" />
      </a>
      <Drawer open={open} onClose={() => setOpen(false)} label="Search Project Passion" side="top">
        <form
          role="search"
          className="px-5 pb-6 sm:px-8 sm:pb-8"
          onSubmit={(e) => {
            e.preventDefault();
            go(inputRef.current?.value ?? "");
          }}
        >
          <label htmlFor="site-search" className="kicker text-muted">
            Search stories, topics and authors
          </label>
          <div className="mt-3 flex items-center gap-3 border-b-2 border-ink pb-2">
            <Search className="size-6 shrink-0 text-muted" aria-hidden="true" />
            <input
              ref={inputRef}
              id="site-search"
              name="q"
              type="search"
              autoComplete="off"
              enterKeyHint="search"
              placeholder="Try “passkeys” or “slow travel”"
              className="min-w-0 flex-1 bg-transparent font-serif text-2xl text-ink outline-none placeholder:text-subtle sm:text-3xl"
            />
            <button type="submit" className="kicker shrink-0 rounded-xs bg-ink px-4 py-2.5 text-paper hover:bg-ink-soft">
              Search
            </button>
          </div>
          {suggestions.length > 0 && (
            <div className="mt-5">
              <p className="kicker text-muted">Popular topics</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {suggestions.map((s) => (
                  <li key={s.query}>
                    <button
                      type="button"
                      onClick={() => go(s.query)}
                      className="rounded-full border border-line px-3.5 py-1.5 text-sm hover:border-ink"
                    >
                      {s.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </Drawer>
    </>
  );
}
