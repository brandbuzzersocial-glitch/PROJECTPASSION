"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { HotelOpening } from "@/lib/hospitality/types";
import { FilterBar, matches } from "./FilterBar";
import { cn } from "@/lib/utils";
import { statusStyle } from "@/lib/hospitality/ui";

const STATUSES = ["Opened", "Opening soon", "Under construction", "Announced"] as const;
const SEGMENTS = ["Luxury", "Upper upscale", "Upscale", "Lifestyle", "Midscale", "Resort"] as const;


/** Filterable, searchable hotel openings & development pipeline. */
export function OpeningsTable({ openings }: { openings: HotelOpening[] }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [segment, setSegment] = useState("All");

  const rows = useMemo(
    () =>
      openings.filter(
        (o) =>
          (status === "All" || o.status === status) &&
          (segment === "All" || o.segment === segment) &&
          matches([o.hotel_name, o.group_name, o.location, o.project_type], query),
      ),
    [openings, query, status, segment],
  );
  const rooms = rows.reduce((n, o) => n + o.rooms, 0);

  return (
    <div>
      <FilterBar
        query={query}
        onQuery={setQuery}
        placeholder="Search by hotel, group or location"
        groups={[
          { label: "Status", options: [...STATUSES], value: status, onChange: setStatus },
          { label: "Segment", options: [...SEGMENTS], value: segment, onChange: setSegment },
        ]}
        resultLabel={`${rows.length} ${rows.length === 1 ? "project" : "projects"} · ${rooms.toLocaleString("en-GB")} rooms`}
        onReset={() => {
          setQuery("");
          setStatus("All");
          setSegment("All");
        }}
      />

      {rows.length === 0 ? (
        <p className="py-12 text-center text-muted">No projects match those filters.</p>
      ) : (
        <>
          {/* Table on wide screens */}
          <div className="mt-6 hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-left text-[0.9375rem]">
              <caption className="sr-only">Hotel openings and development pipeline</caption>
              <thead>
                <tr className="border-b-2 border-navy text-xs uppercase tracking-wider text-muted">
                  {["Hotel", "Location", "Rooms", "Segment", "Project", "Status", "Expected"].map((h) => (
                    <th key={h} scope="col" className={cn("px-3 py-3 font-semibold", h === "Rooms" && "text-right")}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((o) => (
                  <tr key={o.id} className="border-b border-line align-top hover:bg-paper-warm">
                    <th scope="row" className="px-3 py-3.5 font-normal">
                      <span className="block font-semibold text-ink">
                        {o.article_slug ? (
                          <Link href={`/articles/${o.article_slug}`} className="hover:text-accent hover:underline">
                            {o.hotel_name}
                          </Link>
                        ) : (
                          o.hotel_name
                        )}
                      </span>
                      <span className="text-sm text-muted">{o.group_name}</span>
                    </th>
                    <td className="px-3 py-3.5">{o.location}</td>
                    <td className="px-3 py-3.5 text-right tabular-nums">{o.rooms}</td>
                    <td className="px-3 py-3.5">{o.segment}</td>
                    <td className="px-3 py-3.5">{o.project_type}</td>
                    <td className="px-3 py-3.5">
                      <span className={cn("inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", statusStyle[o.status])}>
                        {o.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3.5">{o.expected_opening}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards on small screens */}
          <ul className="mt-6 space-y-4 md:hidden">
            {rows.map((o) => (
              <li key={o.id} className="rounded-xs border border-line p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-ink">
                      {o.article_slug ? (
                        <Link href={`/articles/${o.article_slug}`} className="underline-offset-2 hover:underline">
                          {o.hotel_name}
                        </Link>
                      ) : (
                        o.hotel_name
                      )}
                    </p>
                    <p className="text-sm text-muted">{o.group_name}</p>
                  </div>
                  <span className={cn("shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold", statusStyle[o.status])}>{o.status}</span>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                  <dt className="text-muted">Location</dt>
                  <dd>{o.location}</dd>
                  <dt className="text-muted">Rooms</dt>
                  <dd>{o.rooms}</dd>
                  <dt className="text-muted">Segment</dt>
                  <dd>{o.segment}</dd>
                  <dt className="text-muted">Project</dt>
                  <dd>{o.project_type}</dd>
                  <dt className="text-muted">Expected</dt>
                  <dd>{o.expected_opening}</dd>
                </dl>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
