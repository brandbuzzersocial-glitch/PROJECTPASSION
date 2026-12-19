import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { PageHeader } from "./PageHeader";

interface ProsePageProps {
  title: string;
  kicker?: string;
  description?: string;
  path: string;
  lastUpdated?: string;
  placeholderNotice?: string;
  children: ReactNode;
}

/** Layout for text-led pages (about, policies). */
export function ProsePage({ title, kicker, description, path, lastUpdated, placeholderNotice, children }: ProsePageProps) {
  return (
    <div className="container-page">
      <div className="mx-auto max-w-3xl">
        <PageHeader title={title} kicker={kicker} description={description} breadcrumbs={[{ name: title, href: path }]}>
          {lastUpdated && <p className="mt-6 text-sm text-muted">Last updated: {lastUpdated}</p>}
        </PageHeader>
        {placeholderNotice && (
          <p className="mt-8 flex gap-3 rounded-xs border border-line bg-paper-warm p-4 text-sm leading-relaxed text-ink-soft">
            <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            <span>{placeholderNotice}</span>
          </p>
        )}
        <div className="prose-article mt-10">{children}</div>
      </div>
    </div>
  );
}
