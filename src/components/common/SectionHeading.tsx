import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  id?: string;
  href?: string;
  linkLabel?: string;
  description?: string;
  as?: "h2" | "h3";
  className?: string;
}

/** Ruled section header: heavy top rule, title left, "view all" link right. */
export function SectionHeading({ title, id, href, linkLabel = "View all", description, as: Tag = "h2", className }: SectionHeadingProps) {
  return (
    <div className={cn("section-heading mb-6 border-t-2 border-line-strong pt-3", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <Tag id={id} className="section-heading-title headline text-2xl text-ink sm:text-[1.75rem]">
          {title}
        </Tag>
        {href && (
          <Link
            href={href}
            className="group kicker inline-flex shrink-0 items-center gap-1.5 text-ink hover:text-accent"
          >
            <span className="link-underline">{linkLabel}</span>
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            <span className="sr-only">: {title}</span>
          </Link>
        )}
      </div>
      {description && <p className="mt-2 max-w-2xl text-[0.95rem] text-muted">{description}</p>}
    </div>
  );
}
