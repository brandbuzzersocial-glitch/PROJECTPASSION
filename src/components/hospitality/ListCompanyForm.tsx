"use client";

import { useId, useState } from "react";
import { AlertCircle, Info } from "lucide-react";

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

type Errors = Partial<Record<"company" | "email" | "category" | "summary", string>>;

/**
 * "List your company" request for the Suppliers Guide. Validates in the browser;
 * until the supplier_listing_requests table is connected it says plainly that
 * nothing was sent and offers a pre-filled email instead.
 */
export function ListCompanyForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [ready, setReady] = useState<string | null>(null);
  const field =
    "w-full rounded-xs border border-line bg-paper px-4 text-base outline-none focus:border-navy aria-[invalid=true]:border-danger";
  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-e`} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
        <AlertCircle className="size-4" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const v = {
          company: String(fd.get("company") ?? "").trim(),
          email: String(fd.get("email") ?? "").trim(),
          category: String(fd.get("category") ?? ""),
          summary: String(fd.get("summary") ?? "").trim(),
        };
        const found: Errors = {};
        if (!v.company) found.company = "Please enter your company name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) found.email = "Please enter a valid email address.";
        if (!v.category) found.category = "Please choose a category.";
        if (v.summary.length < 20) found.summary = "Please describe what you offer in at least 20 characters.";
        setErrors(found);
        if (Object.keys(found).length) {
          setReady(null);
          e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
          return;
        }
        setReady(
          `mailto:advertising@example.com?subject=${encodeURIComponent(`Suppliers Guide listing: ${v.company}`)}&body=${encodeURIComponent(
            `Company: ${v.company}\nCategory: ${v.category}\nContact: ${v.email}\n\n${v.summary}`,
          )}`,
        );
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-company`} className="mb-1.5 block text-sm font-medium">Company name *</label>
          <input id={`${id}-company`} name="company" className={`${field} h-11`} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? `${id}-company-e` : undefined} />
          {err("company")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium">Work email *</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" className={`${field} h-11`} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id}-email-e` : undefined} />
          {err("email")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-category`} className="mb-1.5 block text-sm font-medium">Category *</label>
        <select id={`${id}-category`} name="category" defaultValue="" className={`${field} h-11`} aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? `${id}-category-e` : undefined}>
          <option value="" disabled>Choose a category</option>
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        {err("category")}
      </div>
      <div>
        <label htmlFor={`${id}-summary`} className="mb-1.5 block text-sm font-medium">What do you offer hotels? *</label>
        <textarea id={`${id}-summary`} name="summary" rows={4} className={`${field} py-3`} aria-invalid={Boolean(errors.summary)} aria-describedby={errors.summary ? `${id}-summary-e` : undefined} />
        {err("summary")}
      </div>
      <button type="submit" className="kicker inline-flex h-11 items-center rounded-xs bg-navy px-6 text-white hover:bg-accent">
        Request a listing
      </button>
      {ready && (
        <div role="status" className="flex gap-3 rounded-xs border border-line bg-paper p-4 text-sm">
          <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-ink">Looks good — online submissions aren&apos;t connected yet.</p>
            <p className="mt-1 text-muted">Nothing has been sent. You can email your request to our team instead:</p>
            <a href={ready} className="kicker mt-3 inline-flex rounded-xs bg-accent px-4 py-2.5 text-white hover:bg-accent-ink">
              Open in your email app
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
