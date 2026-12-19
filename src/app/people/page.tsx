import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { getAppointments } from "@/lib/hospitality/service";
import { requireHospitality } from "@/lib/hospitality/guard";
import { buildMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = buildMetadata({
  title: "People Moves",
  description: "Executive appointments and promotions across hotel groups, hotels and hospitality suppliers.",
  path: "/people",
});

const initials = (name: string) => name.split(" ").map((p) => p[0]).slice(0, 2).join("");

export default async function PeoplePage() {
  requireHospitality();
  const people = await getAppointments();
  return (
    <div className="container-page">
      <PageHeader
        title="People Moves"
        kicker="Appointments"
        description="Who's moving where in hospitality: new general managers, executives and leadership appointments."
        breadcrumbs={[{ name: "People Moves", href: "/people" }]}
      />
      <ul className="mt-8 grid gap-5 md:grid-cols-2">
        {people.map((p) => (
          <li key={p.id} className="flex gap-4 rounded-xs border border-line p-5">
            <span aria-hidden="true" className="headline flex size-14 shrink-0 items-center justify-center rounded-full bg-navy text-lg text-white">
              {initials(p.person_name)}
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted">
                <time dateTime={p.announced_at}>{formatDate(p.announced_at, "short")}</time> · {p.location}
              </p>
              <h2 className="headline mt-1 text-lg text-ink">{p.person_name}</h2>
              <p className="font-semibold text-accent">{p.new_role}</p>
              <p className="text-ink-soft">{p.company}</p>
              <p className="mt-2 text-sm text-muted">Previously: {p.previous_role}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-10 flex flex-col items-start justify-between gap-4 bg-paper-warm p-6 sm:flex-row sm:items-center">
        <p className="text-ink-soft">
          Announcing an appointment? Send us the details and a high-resolution photo. <span className="text-muted">(Sample data: all people listed are fictional.)</span>
        </p>
        <Link href="/contact" className="kicker inline-flex shrink-0 items-center gap-2 rounded-xs bg-navy px-5 py-3 text-white hover:bg-accent">
          Submit news <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
