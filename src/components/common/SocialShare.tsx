"use client";

import { useState } from "react";
import { Check, Link2, Mail, Share2 } from "lucide-react";
import { BrandIcon, type BrandIconName } from "./BrandIcon";
import { cn } from "@/lib/utils";

interface SocialShareProps {
  url: string;
  title: string;
  layout?: "row" | "column";
  className?: string;
}

/** Share via WhatsApp, LinkedIn, Facebook, X, email, native share sheet, or copy the link. */
export function SocialShare({ url, title, layout = "row", className }: SocialShareProps) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  const targets: { name: BrandIconName; label: string; href: string }[] = [
    { name: "whatsapp", label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}` },
    { name: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { name: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
    { name: "x", label: "X", href: `https://x.com/intent/post?url=${u}&text=${t}` },
  ];

  const button =
    "inline-flex size-10 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-ink hover:text-ink";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-2", layout === "column" && "flex-col", className)}>
      <span className={cn("kicker text-muted", layout === "column" ? "mb-1" : "mr-1")}>Share</span>
      <ul className={cn("flex flex-wrap gap-2", layout === "column" && "flex-col")}>
        {targets.map((s) => (
          <li key={s.name}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className={button} aria-label={`Share on ${s.label} (opens in a new tab)`}>
              <BrandIcon name={s.name} className="size-4" />
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:?subject=${t}&body=${u}`} className={button} aria-label="Share by email">
            <Mail className="size-4" aria-hidden="true" />
          </a>
        </li>
        <li>
          <button type="button" onClick={copy} className={button} aria-label={copied ? "Link copied" : "Copy link"}>
            {copied ? <Check className="size-4 text-success" aria-hidden="true" /> : <Link2 className="size-4" aria-hidden="true" />}
          </button>
        </li>
        <li className="sm:hidden">
          <button
            type="button"
            className={button}
            aria-label="More sharing options"
            onClick={() => {
              if (navigator.share) navigator.share({ title, url }).catch(() => {});
              else void copy();
            }}
          >
            <Share2 className="size-4" aria-hidden="true" />
          </button>
        </li>
      </ul>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Link copied to clipboard" : ""}
      </span>
    </div>
  );
}
