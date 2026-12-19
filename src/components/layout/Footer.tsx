import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/common/Logo";
import { SocialLinks } from "@/components/common/SocialLinks";
import { getSectionCategories } from "@/lib/content/category-service";
import { footerNav, labels, siteConfig } from "@/config/site";
import { categoryPath } from "@/lib/content/paths";

export async function Footer() {
  "use cache";
  const categories = await getSectionCategories();

  return (
    <footer className="mt-24 bg-ink text-paper/80">
      <div className="container-page">
        {/* Newsletter CTA */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-paper/15 py-12 md:flex-row md:items-center">
          <div>
            <p className="headline text-3xl text-paper">{labels.newsletter}</p>
            <p className="mt-2 max-w-md text-paper/70">My favourite stories of the week, in your inbox every Friday.</p>
          </div>
          <Link
            href="/newsletter"
            className="group kicker inline-flex items-center gap-2 rounded-xs bg-paper px-5 py-3.5 text-ink transition-colors hover:bg-accent hover:text-paper"
          >
            Sign up for free
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" width={200} className="-ml-1" />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-paper/70">{siteConfig.description}</p>
            <SocialLinks className="mt-5 -ml-2 text-paper" size="md" />
          </div>

          <nav aria-labelledby="footer-sections">
            <h2 id="footer-sections" className="kicker mb-4 text-paper">
              {labels.whatsUp}
            </h2>
            <ul className="space-y-2.5 text-[0.95rem]">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link href={categoryPath(c)} className="hover:text-paper hover:underline underline-offset-4">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blueprint" className="hover:text-paper hover:underline underline-offset-4">
                  {labels.blueprint}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-publication">
            <h2 id="footer-publication" className="kicker mb-4 text-paper">
              Project Passion
            </h2>
            <ul className="space-y-2.5 text-[0.95rem]">
              {footerNav.publication.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-paper hover:underline underline-offset-4">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-policies">
            <h2 id="footer-policies" className="kicker mb-4 text-paper">
              Policies
            </h2>
            <ul className="space-y-2.5 text-[0.95rem]">
              {footerNav.policies.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-paper hover:underline underline-offset-4">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href="/sitemap.xml" className="hover:text-paper hover:underline underline-offset-4">
                  Sitemap
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-paper/15 py-6 text-[0.8125rem] text-paper/60 sm:flex-row sm:justify-between">
          <p>
            © <CopyrightYear /> {siteConfig.name}. All rights reserved.
          </p>
          {siteConfig.demoContent && <p>Articles, people and places on this site are fictional sample content.</p>}
        </div>
      </div>
    </footer>
  );
}

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
