import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { OpeningsTable } from "@/components/hospitality/OpeningsTable";
import { getOpenings } from "@/lib/hospitality/service";
import { requireHospitality } from "@/lib/hospitality/guard";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Openings Tracker",
  description: "Track new hotel openings, conversions and development projects by status, segment and location.",
  path: "/openings",
});

export default async function OpeningsPage() {
  requireHospitality();
  const openings = await getOpenings();
  const count = (s: string) => openings.filter((o) => o.status === s).length;
  const pipelineRooms = openings.filter((o) => o.status !== "Opened").reduce((n, o) => n + o.rooms, 0);
  const stats = [
    { label: "Opened recently", value: count("Opened") },
    { label: "Opening soon", value: count("Opening soon") },
    { label: "Under construction", value: count("Under construction") },
    { label: "Rooms in the pipeline", value: pipelineRooms.toLocaleString("en-GB") },
  ];

  return (
    <div className="container-page">
      <PageHeader
        title="Hotel Openings Tracker"
        kicker="Development pipeline"
        description="New hotels, conversions and renovations — from first announcement to opening day."
        breadcrumbs={[{ name: "Openings Tracker", href: "/openings" }]}
      />
      <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-l-4 border-accent bg-paper-warm px-5 py-4">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="headline mt-1 text-3xl text-navy">{s.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-8">
        <OpeningsTable openings={openings} />
      </div>
      <p className="mt-8 text-sm text-muted">
        Sample data: all hotels and groups listed are fictional. Have an opening to announce?{" "}
        <Link href="/contact" className="font-semibold text-navy underline underline-offset-2 hover:text-accent">
          Send us the details
        </Link>
        .
      </p>
    </div>
  );
}
