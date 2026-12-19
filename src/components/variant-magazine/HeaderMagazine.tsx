import Link from "next/link";
import { Mail } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SearchDialog } from "@/components/common/SearchDialog";
import { SocialLinks } from "@/components/common/SocialLinks";
import { TodayDate } from "@/components/common/TodayDate";
import { MobileNavigation } from "@/components/layout/MobileNavigation";
import { NavLink } from "@/components/layout/NavLink";
import { AdSlot } from "./AdSlot";
import { getActiveCategories } from "@/lib/content/category-service";
import { footerNav, hospitalityNav } from "@/config/site";
import { categoryPath } from "@/lib/content/paths";

const SUGGESTIONS = ["Openings", "Revenue Management", "Design", "Sustainability"];

/** Short labels keep the section bar on one line. */
const SHORT: Record<string, string> = {
  "openings-development": "Openings",
  "design-architecture": "Design",
  "hotel-technology": "Technology",
  "operations-revenue": "Operations",
  "food-beverage": "F&B",
  leadership: "Leadership",
};

/**
 * Variation 2 header: logo left with a leaderboard ad, then a full-width,
 * divided navigation bar (sticky), in the style of a trade magazine.
 */
export async function HeaderMagazine() {
  const categories = await getActiveCategories();
  const items = [
    { label: "Latest", href: "/latest" },
    ...categories.map((c) => ({ label: SHORT[c.slug] ?? c.name, href: categoryPath(c) })),
    { label: "People", href: "/people" },
  ];

  return (
    <>
      <header className="bg-paper">
        {/* Slim navy utility strip */}
        <div className="bg-navy text-[0.8125rem] text-white/85">
          <div className="container-page flex h-9 items-center justify-between gap-4">
            <TodayDate className="hidden whitespace-nowrap xl:inline" />
            <nav aria-label="Resources" className="hidden lg:block">
              <ul className="flex items-center gap-5">
                {hospitalityNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="whitespace-nowrap font-medium text-white/90 hover:text-white hover:underline underline-offset-4">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="ml-auto flex items-center gap-3">
              <SocialLinks className="hidden text-white md:flex" />
              <Link href="/newsletter" className="inline-flex items-center gap-1.5 font-medium text-white hover:underline">
                <Mail className="size-3.5" aria-hidden="true" /> Newsletter
              </Link>
            </div>
          </div>
        </div>

        <div className="container-page flex items-center justify-between gap-6 py-4 lg:py-5">
          <Logo priority width={210} className="w-[150px] sm:w-[190px] lg:w-[210px]" />
          <AdSlot size="leaderboard" className="hidden max-w-[728px] flex-1 xl:block" />
          <div className="flex items-center gap-1 sm:gap-2">
            <Link href="/about" className="hidden px-2 text-[0.9375rem] font-semibold text-ink hover:text-accent lg:inline">
              About
            </Link>
            <span aria-hidden="true" className="hidden text-line lg:inline">
              |
            </span>
            <SearchDialog suggestions={SUGGESTIONS.map((s) => ({ label: s, query: s }))} />
            <Link
              href="/newsletter"
              className="kicker hidden rounded-xs bg-accent px-4 py-3 text-white transition-colors hover:bg-accent-ink sm:inline-flex"
            >
              Subscribe
            </Link>
            <MobileNavigation>
              <nav aria-label="Mobile" className="px-6 pb-10">
                <Logo width={170} className="-ml-1 mb-8" />
                <ul className="divide-y divide-line border-y border-line">
                  {[{ label: "Home", href: "/" }, ...items].map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="headline block py-3 text-lg text-navy">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="kicker mb-2 mt-6 text-accent">Resources</p>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[0.95rem] font-semibold text-navy">
                  {hospitalityNav.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="hover:underline">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <ul className="space-y-2 py-6 text-[0.95rem] text-ink-soft">
                  {footerNav.publication.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className="hover:underline">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href="/newsletter" className="kicker flex w-full items-center justify-center rounded-xs bg-accent px-4 py-3.5 text-white">
                  Subscribe to the newsletter
                </Link>
                <SocialLinks className="mt-6 -ml-2 text-navy" size="md" />
              </nav>
            </MobileNavigation>
          </div>
        </div>
      </header>

      {/* Divided section bar — sticky while scrolling */}
      <nav aria-label="Sections" className="sticky top-0 z-40 border-y border-line bg-paper/95 shadow-[0_1px_0_rgb(11_42_94/0.04)] backdrop-blur">
        <div className="container-page">
          <ul className="scrollbar-none flex items-center overflow-x-auto font-[family-name:var(--font-display)] [&>li+li]:border-l [&>li+li]:border-line">
            <li>
              <NavLink href="/" exact>
                Home
              </NavLink>
            </li>
            {items.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
