import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/common/ProsePage";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Terms & conditions",
  description: "The terms that apply when you use the Project Passion website.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <ProsePage
      title="Terms & conditions"
      kicker="Legal"
      description="The terms that apply when you use this website."
      path="/terms-and-conditions"
      lastUpdated="To be confirmed before launch"
      placeholderNotice="Template only, not legal advice. Have these terms reviewed by a qualified professional before launch."
    >
      <h2 id="acceptance">Using this website</h2>
      <p>By using the Project Passion website you agree to these terms. If you do not agree, please do not use the site.</p>

      <h2 id="content">Our content</h2>
      <p>
        Unless stated otherwise, the articles, images and design on this site belong to Project Passion or its contributors and
        licensors. You may share links to our articles and quote short extracts with attribution. Please{" "}
        <Link href="/contact">contact us</Link> for permission to republish anything else.
      </p>

      <h2 id="accuracy">Accuracy</h2>
      <p>
        We work hard to make our journalism accurate, but content is provided for general information and is not professional,
        financial, legal or medical advice.
      </p>

      <h2 id="links">Links to other websites</h2>
      <p>We link to other sites for context. We are not responsible for their content or practices.</p>

      <h2 id="conduct">Acceptable use</h2>
      <p>Please don&apos;t misuse the site, attempt to disrupt it, or use automated tools to copy content at scale without permission.</p>

      <h2 id="changes">Changes</h2>
      <p>We may update these terms from time to time. The date of the latest revision is shown above.</p>
    </ProsePage>
  );
}
