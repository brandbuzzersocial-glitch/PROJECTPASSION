"use client";

import { useMemo, useState } from "react";
import { Mail, MapPin, Star } from "lucide-react";
import type { Supplier } from "@/lib/hospitality/types";
import { FilterBar, matches } from "./FilterBar";

const CATEGORIES = [
  "Technology & PMS",
  "Furniture & FF&E",
  "Linen & Textiles",
  "F&B Equipment",
  "Energy & Sustainability",
  "Guest Amenities",
  "Design & Architecture",
  "Consulting & Services",
];

/** Searchable suppliers guide with category filters. */
export function SupplierDirectory({ suppliers }: { suppliers: Supplier[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const rows = useMemo(
    () =>
      suppliers.filter(
        (s) => (category === "All" || s.category === category) && matches([s.name, s.summary, s.headquarters, ...s.services], query),
      ),
    [suppliers, query, category],
  );

  return (
    <div>
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search suppliers, products or services"
        groups={[{ label: "Category", options: CATEGORIES, value: category, onChange: setCategory }]}
        resultLabel={`${rows.length} ${rows.length === 1 ? "supplier" : "suppliers"}`}
        onReset={() => {
          setQuery("");
          setCategory("All");
        }}
      />
      {rows.length === 0 ? (
        <p className="py-12 text-center text-muted">No suppliers match those filters.</p>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((s) => (
            <li key={s.id} className="flex flex-col rounded-xs border border-line p-5 transition-colors hover:border-navy">
              <div className="flex items-start justify-between gap-3">
                <p className="kicker text-[0.6875rem] text-accent">{s.category}</p>
                {s.is_featured && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2 py-0.5 text-[0.6875rem] font-semibold text-white">
                    <Star className="size-3 fill-current" aria-hidden="true" /> Featured
                  </span>
                )}
              </div>
              <h3 className="headline mt-2 text-lg text-ink">{s.name}</h3>
              <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink-soft">{s.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {s.services.map((sv) => (
                  <li key={sv} className="rounded-full bg-paper-warm px-2.5 py-0.5 text-xs text-ink-soft">
                    {sv}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm">
                <span className="inline-flex items-center gap-1 text-muted">
                  <MapPin className="size-3.5" aria-hidden="true" /> {s.headquarters}
                </span>
                <a
                  href={`mailto:${s.contact_email}?subject=${encodeURIComponent("Enquiry via the Project Passion Suppliers Guide")}`}
                  className="inline-flex items-center gap-1.5 font-semibold text-navy hover:text-accent"
                >
                  <Mail className="size-4" aria-hidden="true" /> Contact
                  <span className="sr-only"> {s.name}</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
