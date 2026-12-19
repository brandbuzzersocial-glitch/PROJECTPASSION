import type { Metadata } from "next";
import { PageHeader } from "@/components/common/PageHeader";
import { SupplierDirectory } from "@/components/hospitality/SupplierDirectory";
import { ListCompanyForm } from "@/components/hospitality/ListCompanyForm";
import { getSuppliers } from "@/lib/hospitality/service";
import { requireHospitality } from "@/lib/hospitality/guard";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Hotel Suppliers Guide",
  description: "Find hospitality suppliers for technology, FF&E, linen, F&B equipment, energy, amenities, design and consulting.",
  path: "/suppliers",
});

export default async function SuppliersPage() {
  requireHospitality();
  const suppliers = await getSuppliers();
  return (
    <div className="container-page">
      <PageHeader
        title="Hotel Suppliers Guide"
        kicker="Directory"
        description="Companies that help hotels run, from technology and furniture to energy, amenities and design."
        breadcrumbs={[{ name: "Suppliers Guide", href: "/suppliers" }]}
      />
      <div className="mt-8">
        <SupplierDirectory suppliers={suppliers} />
      </div>
      <p className="mt-6 text-sm text-muted">Sample directory: all companies listed are fictional and use example.com addresses.</p>

      <section aria-labelledby="list-company" className="mt-14 grid gap-8 bg-paper-warm p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div>
          <p className="kicker text-accent">For suppliers</p>
          <h2 id="list-company" className="headline mt-2 text-3xl text-navy">
            List your company
          </h2>
          <p className="mt-3 text-ink-soft">
            Reach hotel owners, operators and general managers. Tell us about your company and our team will be in touch about listing options.
          </p>
        </div>
        <ListCompanyForm />
      </section>
    </div>
  );
}
