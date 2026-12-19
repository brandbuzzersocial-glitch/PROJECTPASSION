import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  kicker?: string;
  description?: ReactNode;
  breadcrumbs?: Crumb[];
  className?: string;
  children?: ReactNode;
}

export function PageHeader({ title, kicker, description, breadcrumbs, className, children }: PageHeaderProps) {
  return (
    <header className={cn("border-b border-line pb-10 pt-8 sm:pt-12", className)}>
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} className="mb-8" />}
      {kicker && <p className="kicker mb-3 text-accent">{kicker}</p>}
      <h1 className="headline text-[2.5rem] leading-[1.05] text-ink sm:text-6xl" style={{ fontVariationSettings: '"opsz" 72' }}>
        {title}
      </h1>
      {description && <div className="mt-4 max-w-2xl font-serif text-[1.1875rem] leading-relaxed text-ink-soft sm:text-xl">{description}</div>}
      {children}
    </header>
  );
}
