"use client";

import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterBarProps {
  query: string;
  onQuery: (v: string) => void;
  placeholder: string;
  groups: { label: string; options: string[]; value: string; onChange: (v: string) => void }[];
  resultLabel: string;
  onReset: () => void;
}

/** Search box + chip filters shared by the openings tracker, suppliers guide and careers board. */
export function FilterBar({ query, onQuery, placeholder, groups, resultLabel, onReset }: FilterBarProps) {
  const active = query !== "" || groups.some((g) => g.value !== "All");
  return (
    <div className="space-y-4 border-b border-line pb-5">
      <label className="flex items-center gap-3 rounded-xs border border-line bg-paper px-4 focus-within:border-navy">
        <Search className="size-5 shrink-0 text-muted" aria-hidden="true" />
        <span className="sr-only">{placeholder}</span>
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          className="h-12 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-subtle"
        />
      </label>
      {groups.map((g) => (
        <div key={g.label} className="flex flex-wrap items-center gap-2" role="group" aria-label={g.label}>
          <span className="kicker mr-1 text-[0.6875rem] text-muted">{g.label}</span>
          {["All", ...g.options].map((o) => (
            <button
              key={o}
              type="button"
              aria-pressed={g.value === o}
              onClick={() => g.onChange(o)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                g.value === o ? "border-navy bg-navy text-white" : "border-line text-ink-soft hover:border-navy",
              )}
            >
              {o}
            </button>
          ))}
        </div>
      ))}
      <div className="flex items-center justify-between text-sm text-muted">
        <p aria-live="polite">{resultLabel}</p>
        {active && (
          <button type="button" onClick={onReset} className="inline-flex items-center gap-1 font-medium text-navy hover:text-accent">
            <X className="size-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>
    </div>
  );
}

export function matches(haystack: (string | number)[], query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const text = haystack.join(" ").toLowerCase();
  return q.split(/\s+/).every((t) => text.includes(t));
}
