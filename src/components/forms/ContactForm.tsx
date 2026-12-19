"use client";

import { useId, useState } from "react";
import { AlertCircle, Info } from "lucide-react";
import { validateContact } from "@/lib/validation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

const subjects = ["General enquiry", "Story tip", "Correction request", "Partnerships", "Careers", "Other"];

type Errors = Partial<Record<"name" | "email" | "subject" | "message", string>>;

/**
 * Contact form with full client-side validation. There is no message backend yet,
 * so after validating it says so plainly and offers a pre-filled email instead of
 * pretending the message was sent. Phase 2: post to a server action that writes to
 * Supabase (contact_messages) or a transactional email provider.
 */
export function ContactForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [validated, setValidated] = useState<{ subject: string; body: string } | null>(null);

  const field =
    "w-full rounded-xs border border-line bg-paper px-4 text-base text-ink outline-none transition-colors placeholder:text-subtle focus:border-ink aria-[invalid=true]:border-danger";

  const clear = (k: keyof Errors) => () => {
    setErrors((e) => ({ ...e, [k]: undefined }));
    setValidated(null);
  };

  const fieldError = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-error`} className="mt-1.5 flex items-center gap-1.5 text-sm text-danger">
        <AlertCircle className="size-4" aria-hidden="true" /> {errors[k]}
      </p>
    ) : null;

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const { errors: found, values } = validateContact({
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          subject: String(fd.get("subject") ?? ""),
          message: String(fd.get("message") ?? ""),
        });
        setErrors(found);
        if (Object.keys(found).length > 0) {
          setValidated(null);
          e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
          return;
        }
        setValidated({
          subject: `[${values.subject}] Message from ${values.name}`,
          body: `${values.message}\n\n— ${values.name} (${values.email})`,
        });
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className="mb-1.5 block text-sm font-medium">
            Name <span aria-hidden="true">*</span>
          </label>
          <input id={`${id}-name`} name="name" autoComplete="name" required className={cn(field, "h-12")}
            aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? `${id}-name-error` : undefined} onChange={clear("name")} />
          {fieldError("name")}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className="mb-1.5 block text-sm font-medium">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input id={`${id}-email`} name="email" type="email" inputMode="email" autoComplete="email" required className={cn(field, "h-12")}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? `${id}-email-error` : undefined} onChange={clear("email")} />
          {fieldError("email")}
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-subject`} className="mb-1.5 block text-sm font-medium">
          Subject <span aria-hidden="true">*</span>
        </label>
        <select id={`${id}-subject`} name="subject" required defaultValue="" className={cn(field, "h-12 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23121212%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_1rem_center] bg-no-repeat pr-10")}
          aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? `${id}-subject-error` : undefined} onChange={clear("subject")}>
          <option value="" disabled>
            Choose a subject
          </option>
          {subjects.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {fieldError("subject")}
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="mb-1.5 block text-sm font-medium">
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea id={`${id}-message`} name="message" rows={7} required className={cn(field, "py-3 leading-relaxed")}
          aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? `${id}-message-error` : undefined} onChange={clear("message")} />
        {fieldError("message")}
      </div>

      <button type="submit" className="kicker inline-flex h-12 items-center justify-center rounded-xs bg-ink px-7 text-paper transition-colors hover:bg-accent">
        Check &amp; send
      </button>

      {validated && (
        <div role="status" className="flex gap-3 rounded-xs border border-line bg-paper-warm p-5">
          <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-ink">Your message looks good, but online sending isn&apos;t connected yet.</p>
            <p className="mt-1 text-muted">Nothing has been sent. You can email it to us directly instead:</p>
            <a
              href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(validated.subject)}&body=${encodeURIComponent(validated.body)}`}
              className="kicker mt-3 inline-flex rounded-xs bg-ink px-4 py-2.5 text-paper hover:bg-accent"
            >
              Open in your email app
            </a>
          </div>
        </div>
      )}
    </form>
  );
}
