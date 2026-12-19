import { siteConfig } from "@/config/site";
import { BrandIcon } from "./BrandIcon";
import { cn } from "@/lib/utils";

export function SocialLinks({ className, size = "sm" }: { className?: string; size?: "sm" | "md" }) {
  const links: readonly (typeof siteConfig.social)[number][] = siteConfig.social;
  if (links.length === 0) return null;
  const box = size === "sm" ? "size-8" : "size-10";
  const icon = size === "sm" ? "size-3.5" : "size-4";
  return (
    <ul className={cn("flex items-center gap-1", className)}>
      {links.map((s) => (
        <li key={s.platform}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              box,
              "inline-flex items-center justify-center rounded-full transition-colors hover:bg-current/10",
            )}
            aria-label={`${siteConfig.name} on ${s.label} (opens in a new tab)`}
          >
            <BrandIcon name={s.platform} className={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
