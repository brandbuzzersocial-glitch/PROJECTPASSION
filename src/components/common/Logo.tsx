import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

interface LogoProps {
  /** "dark" = black wordmark for light backgrounds; "light" = white wordmark for dark backgrounds. */
  tone?: "dark" | "light";
  className?: string;
  priority?: boolean;
  /** Rendered width in CSS pixels; height follows the logo's 4:1 aspect ratio. */
  width?: number;
}

/**
 * The supplied Project Passion wordmark, used as-is: original proportions,
 * no recolouring beyond the official black and white versions.
 */
export function Logo({ tone = "dark", className, priority, width = 200 }: LogoProps) {
  const asset = tone === "dark" ? siteConfig.logo.dark : siteConfig.logo.light;
  const height = Math.round((width * asset.height) / asset.width);
  return (
    <Link
      href="/"
      className={cn("inline-block shrink-0 p-1", className)}
      aria-label={`${siteConfig.name} — home`}
    >
      <Image
        src={asset.src}
        alt={siteConfig.name}
        width={width}
        height={height}
        preload={priority}
        sizes={`${width}px`}
        className="h-auto w-full"
        style={{ maxWidth: width }}
      />
    </Link>
  );
}
