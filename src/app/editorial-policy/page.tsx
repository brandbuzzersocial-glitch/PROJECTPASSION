import type { Metadata } from "next";
import Link from "next/link";
import { ProsePage } from "@/components/common/ProsePage";
import { buildMetadata } from "@/lib/seo/metadata";
import { singleAuthor } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Editorial policy",
  description: "How Project Passion reports, sources, labels and corrects its journalism.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return singleAuthor ? <SingleAuthorPolicy /> : <NewsroomPolicy />;
}

function NewsroomPolicy() {
  return (
    <ProsePage
      title="Editorial policy"
      kicker="Standards"
      description="The principles that guide how we report, write, label and correct our work."
      path="/editorial-policy"
      lastUpdated="To be confirmed before launch"
      placeholderNotice="Template policy: review and adapt it to Project Passion's actual practices before launch. Publishing clear editorial, correction and ownership information also supports eligibility for news surfaces such as Google News."
    >
      <h2 id="accuracy">Accuracy and verification</h2>
      <p>
        We aim to get the facts right first time. Reporters verify information with primary sources wherever possible, and we
        distinguish clearly between what we know, what we have been told and what remains unconfirmed.
      </p>

      <h2 id="sourcing">Sources</h2>
      <p>
        We identify sources by name wherever we can. Anonymous sourcing is used only when there is a clear public interest and no other
        way to obtain the information, and it must be approved by an editor.
      </p>

      <h2 id="labelling">Labelling and transparency</h2>
      <ul>
        <li>Every article shows a named author, publication date and, where relevant, the date it was last updated.</li>
        <li>
          Opinion pieces are labelled <strong>Opinion</strong> and reflect the views of their authors.
        </li>
        <li>Sponsored or partner content, if we ever publish it, will be clearly labelled as such and kept separate from journalism.</li>
        <li>Images carry captions and credits.</li>
      </ul>

      <h2 id="independence">Independence</h2>
      <p>Editorial decisions are made by our editors. Advertisers, sponsors and partners have no say over what we cover or how.</p>

      <h2 id="corrections">Corrections and updates</h2>
      <p>
        When we make a mistake, we correct it promptly and transparently. Significant corrections are noted at the end of the article,
        with the date and a short explanation. To report an error, use our <Link href="/contact">contact form</Link> and choose
        “Correction request”.
      </p>

      <h2 id="ai">Use of automated tools</h2>
      <p>
        Any use of automated or AI tools in our reporting or production is reviewed by an editor, and our journalists remain
        responsible for everything we publish.
      </p>

      <h2 id="ownership">Ownership and funding</h2>
      <p>Details of Project Passion&apos;s ownership and funding will be published here.</p>
    </ProsePage>
  );
}

/** Variation 1: the same standards, written in the first person for a one-writer publication. */
function SingleAuthorPolicy() {
  return (
    <ProsePage
      title="Editorial policy"
      kicker="Standards"
      description="The principles that guide how I research, write, label and correct my work."
      path="/editorial-policy"
      lastUpdated="To be confirmed before launch"
      placeholderNotice="Template policy: review and adapt it to your actual practices before launch."
    >
      <h2 id="accuracy">Accuracy and verification</h2>
      <p>
        I aim to get the facts right first time. I check information with primary sources wherever possible, and I make clear what I
        know, what I have been told and what remains unconfirmed.
      </p>

      <h2 id="sourcing">Sources and interviews</h2>
      <p>
        I name sources wherever I can. Interviews, including those in The Blueprint, are edited for length and clarity, and the people
        I interview can check their quotes for accuracy before publication.
      </p>

      <h2 id="labelling">Labelling and transparency</h2>
      <ul>
        <li>Every story shows its publication date and, where relevant, the date it was last updated.</li>
        <li>
          Opinion pieces are labelled <strong>Opinion</strong>.
        </li>
        <li>Sponsored or partner content, if I ever publish it, will be clearly labelled and kept separate from my own stories.</li>
        <li>Images carry captions and credits.</li>
      </ul>

      <h2 id="independence">Independence</h2>
      <p>I decide what to write about. Advertisers, sponsors, studios and partners have no say over what I cover or how.</p>

      <h2 id="corrections">Corrections and updates</h2>
      <p>
        When I make a mistake, I correct it promptly and openly. Significant corrections are noted at the end of the story, with the date
        and a short explanation. To report an error, use the <Link href="/contact">contact form</Link> and choose “Correction request”.
      </p>

      <h2 id="ai">Use of automated tools</h2>
      <p>Any automated or AI tool I use is checked by me, and I remain responsible for everything I publish.</p>

      <h2 id="ownership">Ownership and funding</h2>
      <p>Details of Project Passion&apos;s ownership and funding will be published here.</p>
    </ProsePage>
  );
}
