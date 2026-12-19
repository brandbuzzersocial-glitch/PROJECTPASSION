import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SearchDialog } from "@/components/common/SearchDialog";
import { SocialLinks } from "@/components/common/SocialLinks";
import { MobileNavigation } from "./MobileNavigation";
import { Navigation } from "./Navigation";
import { UtilityBar } from "./UtilityBar";
import { getSectionCategories } from "@/lib/content/category-service";
import { getTrendingArticles } from "@/lib/content/article-service";
import { categoryPath } from "@/lib/content/paths";
import { buildMainMenu, footerNav, isMenuGroup, labels } from "@/config/site";

/** Popular topics = most common tags across trending stories. */
async function getTrendingTopics(limit = 4) {
  const trending = await getTrendingArticles(12);
  const counts = new Map<string, { name: string; count: number }>();
  for (const a of trending) {
    for (const t of a.tagList) {
      if (t.slug === "guides" || t.slug === "interviews") continue;
      counts.set(t.slug, { name: t.name, count: (counts.get(t.slug)?.count ?? 0) + 1 });
    }
  }
  return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, limit);
}

export async function Header() {
  const [sections, topics] = await Promise.all([getSectionCategories(), getTrendingTopics()]);
  const menu = buildMainMenu(sections.map((c) => ({ name: c.name, href: categoryPath(c) })));
  const mobileLinks = [
    { label: "Home", href: "/" },
    { label: labels.latest, href: "/latest" },
    { label: labels.trending, href: "/trending" },
    ...sections.map((c) => ({ label: c.name, href: categoryPath(c) })),
    { label: labels.blueprint, href: "/blueprint" },
    { label: labels.newsletter, href: "/newsletter" },
  ];

  return (
    <>
    <header className="bg-paper">
      <UtilityBar topics={topics.map((t) => t.name)} />

      {/* Masthead */}
      <div className="container-page grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-4 sm:py-6">
        <div className="flex items-center gap-1">
          <MobileNavigation>
            <nav aria-label="Mobile" className="px-6 pb-10">
              <Logo width={170} className="-ml-1 mb-8" />
              <ul className="space-y-1 border-b border-line pb-6">
                {menu.map((item) =>
                  isMenuGroup(item) ? (
                    <li key={item.label}>
                      <details className="group" open={item.label === labels.whatsUp}>
                        <summary className="headline flex cursor-pointer list-none items-center justify-between py-1.5 text-2xl [&::-webkit-details-marker]:hidden">
                          {item.label}
                          <ChevronDown className="size-5 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                        </summary>
                        <ul className="mb-3 ml-1 space-y-0.5 border-l-2 border-line pl-4">
                          {item.items.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="block py-1.5 text-[1.0625rem] text-ink-soft hover:text-ink">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </details>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link href={item.href} className="headline block py-1.5 text-2xl">
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
              <ul className="space-y-2 py-6 text-[0.95rem] text-ink-soft">
                {[...footerNav.publication.filter((l) => l.href === "/search"), ...footerNav.policies].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/newsletter"
                className="kicker inline-flex w-full items-center justify-center rounded-xs bg-ink px-4 py-3.5 text-paper"
              >
                Get the newsletter
              </Link>
              <SocialLinks className="mt-6 -ml-2" size="md" />
            </nav>
          </MobileNavigation>
        </div>

        <Logo priority width={260} className="w-[150px] sm:w-[210px] lg:w-[260px]" />

        <div className="flex items-center justify-end gap-2">
          <SearchDialog suggestions={topics.map((t) => ({ label: t.name, query: t.name }))} />
          <Link
            href="/newsletter"
            className="kicker hidden rounded-xs bg-ink px-4 py-3 text-paper transition-colors hover:bg-accent sm:inline-flex"
          >
            Subscribe
          </Link>
        </div>
      </div>
    </header>
    {/* Outside <header> so it can stick to the viewport while the page scrolls */}
    <Navigation menu={menu} mobileLinks={mobileLinks} />
    </>
  );
}
