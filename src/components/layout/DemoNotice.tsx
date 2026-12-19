import { Info } from "lucide-react";
import { siteConfig } from "@/config/site";

/** Honest labelling while the site runs on sample content. Toggle via siteConfig.demoContent. */
export function DemoNotice() {
  if (!siteConfig.demoContent) return null;
  return (
    <div className="bg-ink text-paper">
      <p className="container-page flex items-center justify-center gap-2 py-2 text-center text-[0.8125rem]">
        <Info className="size-3.5 shrink-0" aria-hidden="true" />
        <span>
          Preview build: all articles, authors, places and organisations shown are fictional sample content.
        </span>
      </p>
    </div>
  );
}
