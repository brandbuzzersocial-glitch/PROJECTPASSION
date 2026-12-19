import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProsePage } from "@/components/common/ProsePage";
import Image from "next/image";
import { buildMetadata } from "@/lib/seo/metadata";
import { labels, singleAuthor } from "@/config/site";
import { getAuthors } from "@/lib/content/author-service";
import { getSectionCategories } from "@/lib/content/category-service";
import { categoryPath } from "@/lib/content/paths";

export const metadata: Metadata = singleAuthor
  ? buildMetadata({
      title: "About me",
      description: "Who writes Project Passion, why it exists, and what you'll find here.",
      path: "/about",
    })
  : buildMetadata({
      title: "About us",
      description: "What Project Passion is, why it exists, and what readers can expect from our journalism.",
      path: "/about",
    });

export default function AboutPage() {
  return singleAuthor ? <AboutMe /> : <AboutUs />;
}

async function AboutMe() {
  const [[author], sections] = await Promise.all([getAuthors(), getSectionCategories()]);
  return (
    <ProsePage
      title="About me"
      kicker={labels.meGroup}
      description="One writer, a lot of curiosity, and stories worth caring about."
      path="/about"
      placeholderNotice="Placeholder copy: edit this page to introduce yourself in your own words. The name and portrait come from the author profile."
    >
      {author && (
        <div className="not-prose mb-10 flex items-center gap-5 font-sans">
          {author.profile_image && (
            <Image src={author.profile_image} alt="" width={96} height={96} className="size-24 rounded-full object-cover" />
          )}
          <div>
            <p className="headline text-2xl text-ink">{author.name}</p>
            <p className="text-muted">{author.designation}</p>
            <Link href={`/author/${author.slug}`} className="kicker mt-2 inline-flex items-center gap-1.5 text-accent hover:underline">
              All my stories <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}

      <h2 id="introduction">Hello</h2>
      <p>
        I&apos;m the person behind Project Passion. I write every story here: long reads about people doing things differently,
        practical ideas for everyday life, culture, travel and technology, and conversations with the architects and interior
        designers who shape the places we eat and stay.
      </p>

      <h2 id="mission">Why I started Project Passion</h2>
      <p>
        To write the kind of stories I want to read myself: clear, careful and genuinely useful, with room for depth and no
        shouting.
      </p>

      <h2 id="editorial-philosophy">What I believe</h2>
      <ul>
        <li>
          <strong>Accuracy first.</strong> I check facts before I publish and correct mistakes openly.
        </li>
        <li>
          <strong>Clarity over noise.</strong> Plain words, real context, no sensational headlines.
        </li>
        <li>
          <strong>Independence.</strong> No advertiser or sponsor decides what I write about.
        </li>
        <li>
          <strong>Transparency.</strong> Every story carries a date, and opinion is always labelled.
        </li>
      </ul>
      <p>
        My full <Link href="/editorial-policy">editorial policy</Link> explains how I research, source and correct my work.
      </p>

      <h2 id="what-to-expect">What you&apos;ll find here</h2>
      <ul>
        {sections.map((c) => (
          <li key={c.id}>
            <Link href={categoryPath(c)}>
              <strong>{c.name}</strong>
            </Link>{" "}
            — {c.description}
          </li>
        ))}
        <li>
          <Link href="/blueprint">
            <strong>{labels.blueprint}</strong>
          </Link>{" "}
          — interviews with the architects and interior designers behind restaurant and hotel projects.
        </li>
        <li>
          <Link href="/newsletter">
            <strong>{labels.newsletter}</strong>
          </Link>{" "}
          — my favourite stories of the week, in your inbox every Friday.
        </li>
      </ul>

      <div className="mt-12 rounded-xs bg-ink p-8 font-sans text-paper">
        <p className="headline text-2xl">Say hello</p>
        <p className="mt-2 text-paper/75">Story ideas, corrections, partnerships or questions — I read every message.</p>
        <Link href="/contact" className="group kicker mt-5 inline-flex items-center gap-2 rounded-xs bg-paper px-5 py-3 !text-ink !no-underline hover:bg-accent hover:!text-paper">
          Contact me <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </ProsePage>
  );
}

function AboutUs() {
  return (
    <ProsePage
      title="About Project Passion"
      kicker="Who we are"
      description="An independent digital publication for curious readers who care about getting the story right."
      path="/about"
      placeholderNotice="Placeholder copy: edit this page to describe Project Passion in your own words. It deliberately makes no factual claims about the organisation, its founding or its team."
    >
      <h2 id="introduction">Introduction</h2>
      <p>
        Project Passion publishes reporting, features, guides and opinion across news, business, culture, technology, lifestyle and
        travel. We focus on stories with lasting value: the decisions that shape communities, the people doing interesting work, and
        practical knowledge that makes everyday life a little better.
      </p>

      <h2 id="mission">Our mission</h2>
      <p>
        To publish clear, careful and genuinely useful journalism — stories that inform without overwhelming, and that respect the
        reader&apos;s time and intelligence.
      </p>

      <h2 id="vision">Our vision</h2>
      <p>
        A publication readers trust and return to: one that explains rather than shouts, and that treats depth as a feature, not a
        luxury.
      </p>

      <h2 id="editorial-philosophy">Editorial philosophy</h2>
      <ul>
        <li>
          <strong>Accuracy first.</strong> We check facts before we publish and correct mistakes openly.
        </li>
        <li>
          <strong>Clarity over noise.</strong> We write plainly, explain context and avoid sensational headlines.
        </li>
        <li>
          <strong>Independence.</strong> Editorial decisions are made by editors, not advertisers or sponsors.
        </li>
        <li>
          <strong>Transparency.</strong> Every story carries a named author and publication date, and opinion is clearly labelled.
        </li>
      </ul>
      <p>
        Read our full <Link href="/editorial-policy">editorial policy</Link> for how we report, source and correct our work.
      </p>

      <h2 id="what-to-expect">What readers can expect</h2>
      <ul>
        <li>Reporting on the decisions and developments that matter, explained clearly.</li>
        <li>Features and interviews about people and places doing things differently.</li>
        <li>Evergreen guides you can come back to.</li>
        <li>Opinion pieces that argue in good faith and are labelled as opinion.</li>
        <li>A weekly newsletter with our editors&apos; picks.</li>
      </ul>

      <div className="mt-12 rounded-xs bg-ink p-8 font-sans text-paper">
        <p className="headline text-2xl">Get in touch</p>
        <p className="mt-2 text-paper/75">Story tips, corrections, partnerships or questions — we read everything.</p>
        <Link href="/contact" className="group kicker mt-5 inline-flex items-center gap-2 rounded-xs bg-paper px-5 py-3 !text-ink !no-underline hover:bg-accent hover:!text-paper">
          Contact us <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </ProsePage>
  );
}
