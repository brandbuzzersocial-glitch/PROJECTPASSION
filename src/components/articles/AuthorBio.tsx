import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Author } from "@/lib/content/types";

export function AuthorBio({ author }: { author: Author }) {
  return (
    <section aria-labelledby="author-bio-heading" className="flex gap-5 rounded-xs border border-line p-6">
      {author.profile_image && (
        <Image src={author.profile_image} alt="" width={72} height={72} className="size-16 shrink-0 rounded-full bg-paper-deep object-cover sm:size-[72px]" />
      )}
      <div>
        <p className="kicker text-muted">About the author</p>
        <h2 id="author-bio-heading" className="headline mt-1 text-xl text-ink">
          {author.name}
        </h2>
        <p className="text-sm text-muted">{author.designation}</p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{author.biography}</p>
        <Link href={`/author/${author.slug}`} className="group kicker mt-4 inline-flex items-center gap-1.5 text-ink hover:text-accent">
          More from {author.name.split(" ")[0]}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
