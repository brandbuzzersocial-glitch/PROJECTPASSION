import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Newspaper, PenLine } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { ContactForm } from "@/components/forms/ContactForm";
import { SocialLinks } from "@/components/common/SocialLinks";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig, singleAuthor } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: singleAuthor ? "Contact" : "Contact us",
  description: singleAuthor
    ? "Get in touch with Project Passion: story ideas, corrections, partnership enquiries or questions."
    : "Contact the Project Passion editorial team with story tips, corrections, partnership enquiries or questions.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="container-page">
      <PageHeader
        title={singleAuthor ? "Contact" : "Contact us"}
        kicker={singleAuthor ? "Hi, It's Me" : "Get in touch"}
        description={
          singleAuthor
            ? "Story ideas, corrections, partnerships or general questions. I read every message."
            : "Story tips, corrections, partnerships or general questions. We read every message."
        }
        breadcrumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <div className="grid gap-14 py-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section aria-labelledby="contact-form-heading">
          <h2 id="contact-form-heading" className="headline mb-6 text-2xl text-ink">
            {singleAuthor ? "Send me a message" : "Send us a message"}
          </h2>
          <ContactForm />
        </section>
        <aside className="space-y-8 lg:border-l lg:border-line lg:pl-12">
          <div>
            <h2 className="kicker mb-4 text-ink">Contact information</h2>
            <ul className="space-y-5 text-[0.95rem]">
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">General & editorial</p>
                  <a href={`mailto:${siteConfig.contactEmail}`} className="text-ink-soft underline underline-offset-2 hover:text-ink">
                    {siteConfig.contactEmail}
                  </a>
                  <p className="mt-1 text-sm text-muted">Placeholder address — update in src/config/site.ts.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <PenLine className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Corrections</p>
                  <p className="text-ink-soft">
                    Choose “Correction request” in the form. {singleAuthor ? "See how I handle them in my" : "See how we handle them in our"}{" "}
                    <Link href="/editorial-policy#corrections" className="underline underline-offset-2 hover:text-ink">
                      editorial policy
                    </Link>
                    .
                  </p>
                </div>
              </li>
              <li className="flex gap-3">
                <Newspaper className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-ink">Postal address</p>
                  <p className="text-ink-soft">To be added before launch.</p>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="kicker mb-3 text-ink">Follow us</h2>
            <SocialLinks size="md" className="-ml-2" />
          </div>
        </aside>
      </div>
    </div>
  );
}
