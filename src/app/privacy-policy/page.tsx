import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/common/ProsePage";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Privacy policy",
  description: "How Project Passion collects, uses and protects personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <ProsePage
      title="Privacy policy"
      kicker="Legal"
      description="How we collect, use and protect your personal information."
      path="/privacy-policy"
      lastUpdated="To be confirmed before launch"
      placeholderNotice="Template only, not legal advice. Have this policy reviewed by a qualified professional for every jurisdiction you operate in (for example the GDPR, the UK GDPR or India's Digital Personal Data Protection Act) before launch."
    >
      <h2 id="who-we-are">Who we are</h2>
      <p>
        This website is operated by Project Passion. Contact details for privacy questions are available on our{" "}
        <Link href="/contact">contact page</Link>.
      </p>

      <h2 id="what-we-collect">Information we collect</h2>
      <ul>
        <li>
          <strong>Newsletter sign-ups:</strong> your email address, optional first name, and the time you gave consent.
        </li>
        <li>
          <strong>Contact messages:</strong> your name, email address and the content of your message.
        </li>
        <li>
          <strong>Analytics:</strong> if enabled, aggregated usage information such as pages viewed and approximate location, collected
          via Google Analytics only after you consent.
        </li>
      </ul>

      <h2 id="how-we-use">How we use it</h2>
      <p>
        We use your information only to send the newsletter you asked for, respond to your messages, and understand how our journalism
        is read so we can improve it. We do not sell personal information.
      </p>

      <h2 id="storage">Storage and security</h2>
      <p>
        Data is stored with our infrastructure providers, which may include Supabase (database) and Vercel (hosting), under appropriate
        safeguards. Access is limited to people who need it.
      </p>

      <h2 id="your-rights">Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct, delete or export your personal information, and to
        withdraw consent at any time. Every newsletter includes an unsubscribe link.
      </p>

      <h2 id="cookies">Cookies</h2>
      <p>
        We use only the cookies needed for the site to work. Analytics cookies are set only with your consent. Embedded videos load
        from YouTube&apos;s privacy-enhanced domain and only when you press play.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>We will update this page if our practices change and show the date of the latest revision above.</p>
    </ProsePage>
  );
}
