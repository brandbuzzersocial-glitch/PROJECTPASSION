"use client";

import { useActionState, useId, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";
import { subscribeToNewsletter, type NewsletterState } from "@/app/actions/newsletter";
import { validateNewsletter } from "@/lib/validation";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  tone?: "light" | "dark";
  source?: string;
  className?: string;
}

const initialState: NewsletterState = { status: "idle" };

export function NewsletterForm({ tone = "light", source = "website", className }: NewsletterFormProps) {
  const [state, formAction, pending] = useActionState(subscribeToNewsletter, initialState);
  const [clientErrors, setClientErrors] = useState<Record<string, string | undefined>>({});
  const id = useId();
  const errors = { ...(state.status === "invalid" ? state.errors : {}), ...clientErrors };
  const dark = tone === "dark";

  if (state.status === "success" || state.status === "demo") {
    const demo = state.status === "demo";
    return (
      <div
        role="status"
        className={cn(
          "flex gap-3 rounded-xs border p-5",
          dark ? "border-paper/25 text-paper" : "border-line bg-paper text-ink",
          className,
        )}
      >
        {demo ? <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" /> : <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-success" aria-hidden="true" />}
        <div>
          <p className="font-semibold">{demo ? "Demo mode: your details were not saved" : "Thanks — please check your inbox"}</p>
          <p className={cn("mt-1 text-sm", dark ? "text-paper/75" : "text-muted")}>
            {demo
              ? "Your entry passed validation, but newsletter storage isn't connected yet. Nothing has been stored and no email will be sent."
              : `We've received your sign-up for ${state.email}. Confirm your subscription using the link we send you.`}
          </p>
        </div>
      </div>
    );
  }

  const field = cn(
    "h-12 w-full rounded-xs border px-4 text-base outline-none transition-colors",
    dark
      ? "border-paper/30 bg-paper/5 text-paper placeholder:text-paper/50 focus:border-paper"
      : "border-line bg-paper text-ink placeholder:text-subtle focus:border-ink",
  );
  const errorText = cn("mt-1.5 flex items-center gap-1.5 text-sm", dark ? "text-[#ffb4ab]" : "text-danger");

  return (
    <form
      action={formAction}
      noValidate
      className={cn("space-y-4", className)}
      onSubmit={(e) => {
        const fd = new FormData(e.currentTarget);
        const { errors: found } = validateNewsletter({
          name: String(fd.get("name") ?? ""),
          email: String(fd.get("email") ?? ""),
          consent: fd.get("consent") === "on",
        });
        setClientErrors(found);
        if (Object.keys(found).length > 0) {
          e.preventDefault();
          const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`);
          first?.focus();
        }
      }}
    >
      <input type="hidden" name="source" value={source} />
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${id}-company`}>Company</label>
        <input id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${id}-name`} className={cn("mb-1.5 block text-sm font-medium", dark ? "text-paper" : "text-ink")}>
            Name <span className={dark ? "text-paper/60" : "text-muted"}>(optional)</span>
          </label>
          <input
            id={`${id}-name`}
            name="name"
            autoComplete="given-name"
            className={field}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${id}-name-error` : undefined}
            onChange={() => setClientErrors((e) => ({ ...e, name: undefined }))}
          />
          {errors.name && (
            <p id={`${id}-name-error`} className={errorText}>
              <AlertCircle className="size-4" aria-hidden="true" /> {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor={`${id}-email`} className={cn("mb-1.5 block text-sm font-medium", dark ? "text-paper" : "text-ink")}>
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            className={field}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${id}-email-error` : undefined}
            onChange={() => setClientErrors((e) => ({ ...e, email: undefined }))}
          />
          {errors.email && (
            <p id={`${id}-email-error`} className={errorText}>
              <AlertCircle className="size-4" aria-hidden="true" /> {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label className={cn("flex cursor-pointer items-start gap-3 text-sm leading-relaxed", dark ? "text-paper/80" : "text-ink-soft")}>
          <input
            type="checkbox"
            name="consent"
            className="mt-1 size-4 shrink-0 accent-[var(--color-accent)]"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            onChange={() => setClientErrors((e) => ({ ...e, consent: undefined }))}
          />
          <span>
            I&apos;d like to receive the Project Passion newsletter. I can unsubscribe at any time. See our{" "}
            <a href="/privacy-policy" className="underline underline-offset-2">
              privacy policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id={`${id}-consent-error`} className={errorText}>
            <AlertCircle className="size-4" aria-hidden="true" /> {errors.consent}
          </p>
        )}
      </div>

      {state.status === "error" && (
        <p role="alert" className={errorText}>
          <AlertCircle className="size-4" aria-hidden="true" /> {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className={cn(
          "kicker inline-flex h-12 w-full items-center justify-center gap-2 rounded-xs px-6 transition-colors disabled:opacity-70 sm:w-auto",
          dark ? "bg-paper text-ink hover:bg-accent hover:text-paper" : "bg-ink text-paper hover:bg-accent",
        )}
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
        {pending ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
