import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/common/PageHeader";
import { JobBoard } from "@/components/hospitality/JobBoard";
import { getJobs } from "@/lib/hospitality/service";
import { requireHospitality } from "@/lib/hospitality/guard";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Hospitality Careers",
  description: "Hotel and hospitality jobs: front office, food and beverage, housekeeping, revenue, sales and management roles.",
  path: "/careers",
});

export default async function CareersPage() {
  requireHospitality();
  const jobs = await getJobs();
  return (
    <div className="container-page">
      <PageHeader
        title="Hospitality Careers"
        kicker="Jobs board"
        description="Roles at hotels, resorts and hospitality companies — from the front desk to the general manager's office."
        breadcrumbs={[{ name: "Careers", href: "/careers" }]}
      >
        <Link href="/contact" className="kicker mt-6 inline-flex rounded-xs bg-accent px-5 py-3 text-white hover:bg-accent-ink">
          Post a job
        </Link>
      </PageHeader>
      <div className="mt-8">
        <JobBoard jobs={jobs} />
      </div>
      <p className="mt-6 text-sm text-muted">Sample listings: all employers and roles are fictional. Applications go to an example.com address.</p>
    </div>
  );
}
