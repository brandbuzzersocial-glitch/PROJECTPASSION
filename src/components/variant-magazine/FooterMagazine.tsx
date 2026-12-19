import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialLinks";
import { getActiveCategories } from "@/lib/content/category-service";
import { footerNav, hospitalityNav, siteConfig } from "@/config/site";
import { categoryPath } from "@/lib/content/paths";

/** Variation 2 footer: newsletter banner, then a deep-navy footer with link columns. */
export async function FooterMagazine() {
  "use cache";
  const categories = await getActiveCategories();
  const linkClass = "text-white/80 hover:text-white hover:underline underline-offset-4";

  return (
    <footer className="mt-20">
      <div className="border-y border-accent/20 bg-accent-soft">
        <div className="container-page flex flex-col items-start justify-between gap-5 py-8 md:flex-row md:items-center">
          <div>
            <p className="headline text-2xl text-navy">Subscribe to the Project Passion newsletter</p>
            <p className="mt-1 text-ink-soft">The business of hospitality, delivered once a week.</p>
          </div>
          <Link
            href="/newsletter"
            className="group kicker inline-flex items-center gap-2 rounded-xs bg-navy px-6 py-3.5 text-white transition-colors hover:bg-accent"
          >
            Subscribe now
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="bg-navy text-white/80">
        <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" width={190} className="-ml-1" />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-white/70">{siteConfig.description}</p>
          </div>
          {[
            { id: "fm-sections", title: "Sections", links: categories.map((c) => ({ label: c.name, href: categoryPath(c) })) },
            { id: "fm-resources", title: "Resources", links: hospitalityNav },
            { id: "fm-about", title: "About us", links: footerNav.publication },
            { id: "fm-policies", title: "Policies", links: footerNav.policies },
          ].map((col) => (
            <nav key={col.id} aria-labelledby={col.id}>
              <h2 id={col.id} className="kicker mb-4 text-white">
                {col.title}
              </h2>
              <ul className="space-y-2.5 text-[0.95rem]">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={linkClass}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="border-t border-white/15">
          <div className="container-page flex flex-col items-start justify-between gap-3 py-6 text-[0.8125rem] text-white/65 sm:flex-row sm:items-center">
            <p>
              Copyright © <Year /> {siteConfig.name}. All rights reserved.
              {siteConfig.demoContent && " Articles, people and places shown are fictional sample content."}
            </p>
            <SocialLinks className="-mr-2 text-white" size="md" />
          </div>
        </div>
      </div>
    </footer>
  );
}

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
