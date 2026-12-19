"use client";

import { useMemo, useState } from "react";
import { Briefcase, Clock, MapPin } from "lucide-react";
import type { JobListing } from "@/lib/hospitality/types";
import { FilterBar, matches } from "./FilterBar";
import { formatDate } from "@/lib/utils";

const DEPARTMENTS = ["Front Office", "Food & Beverage", "Housekeeping", "Sales & Marketing", "Revenue", "Management", "Engineering"];
const CONTRACTS = ["Full-time", "Part-time", "Seasonal"];

/** Hospitality careers board with department/contract filters and apply-by-email. */
export function JobBoard({ jobs }: { jobs: JobListing[] }) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("All");
  const [contract, setContract] = useState("All");
  const rows = useMemo(
    () =>
      jobs.filter(
        (j) =>
          (dept === "All" || j.department === dept) &&
          (contract === "All" || j.contract === contract) &&
          matches([j.title, j.employer, j.location, j.summary], query),
      ),
    [jobs, query, dept, contract],
  );

  return (
    <div>
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search by role, hotel or location"
        groups={[
          { label: "Department", options: DEPARTMENTS, value: dept, onChange: setDept },
          { label: "Contract", options: CONTRACTS, value: contract, onChange: setContract },
        ]}
        resultLabel={`${rows.length} ${rows.length === 1 ? "role" : "roles"}`}
        onReset={() => {
          setQuery("");
          setDept("All");
          setContract("All");
        }}
      />
      {rows.length === 0 ? (
        <p className="py-12 text-center text-muted">No roles match those filters.</p>
      ) : (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {rows.map((j) => (
            <li key={j.id} className="grid gap-4 py-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
              <div>
                <p className="kicker text-[0.6875rem] text-accent">{j.department}</p>
                <h3 className="headline mt-1 text-lg text-ink">{j.title}</h3>
                <p className="font-medium text-ink-soft">{j.employer}</p>
                <p className="mt-2 max-w-2xl text-[0.9375rem] text-muted">{j.summary}</p>
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                  <li className="inline-flex items-center gap-1"><MapPin className="size-3.5" aria-hidden="true" />{j.location}</li>
                  <li className="inline-flex items-center gap-1"><Briefcase className="size-3.5" aria-hidden="true" />{j.contract}</li>
                  <li className="inline-flex items-center gap-1"><Clock className="size-3.5" aria-hidden="true" />Posted {formatDate(j.posted_at, "short")}</li>
                </ul>
              </div>
              <a
                href={`mailto:${j.apply_email}?subject=${encodeURIComponent(`Application: ${j.title} — ${j.employer}`)}`}
                className="kicker inline-flex justify-center rounded-xs bg-navy px-5 py-3 text-white hover:bg-accent"
              >
                Apply by email<span className="sr-only">: {j.title}, {j.employer}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
