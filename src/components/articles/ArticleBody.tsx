import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { Block, Inline } from "@/lib/content/markdown";
import { VideoEmbed } from "./VideoEmbed";

function renderInline(nodes: Inline[]): React.ReactNode {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text":
        return <Fragment key={i}>{node.value}</Fragment>;
      case "strong":
        return <strong key={i}>{renderInline(node.children)}</strong>;
      case "em":
        return <em key={i}>{renderInline(node.children)}</em>;
      case "link": {
        const internal = node.href.startsWith("/");
        if (internal) {
          return (
            <Link key={i} href={node.href}>
              {renderInline(node.children)}
            </Link>
          );
        }
        // Only allow web/mail links from CMS content.
        if (!/^(https?:|mailto:)/.test(node.href)) return <Fragment key={i}>{renderInline(node.children)}</Fragment>;
        return (
          <a key={i} href={node.href} target="_blank" rel="noopener noreferrer">
            {renderInline(node.children)}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        );
      }
    }
  });
}

/** Renders parsed article blocks. No raw HTML from content is ever injected. */
export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-article">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}>{renderInline(block.children)}</p>;
          case "heading":
            return block.level === 2 ? (
              <h2 key={i} id={block.id}>
                {renderInline(block.children)}
              </h2>
            ) : (
              <h3 key={i} id={block.id}>
                {renderInline(block.children)}
              </h3>
            );
          case "list": {
            const Tag = block.ordered ? "ol" : "ul";
            return (
              <Tag key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{renderInline(item)}</li>
                ))}
              </Tag>
            );
          }
          case "blockquote":
            return (
              <blockquote key={i}>
                <p>{renderInline(block.children)}</p>
              </blockquote>
            );
          case "pullquote":
            return (
              <figure key={i} className="not-prose my-12 border-y-2 border-ink py-8 text-center">
                <blockquote className="!border-0 !p-0 !not-italic">
                  <p className="headline text-[1.625rem] leading-snug text-ink sm:text-[2rem]">
                    <span aria-hidden="true" className="text-accent">
                      “
                    </span>
                    {block.text}
                    <span aria-hidden="true" className="text-accent">
                      ”
                    </span>
                  </p>
                </blockquote>
                {block.attribution && <figcaption className="kicker mt-4 text-muted">{block.attribution}</figcaption>}
              </figure>
            );
          case "callout":
            return (
              <aside key={i} className="rounded-xs border-l-4 border-accent bg-paper-warm px-6 py-5 font-sans text-base leading-relaxed text-ink-soft">
                {block.title && <p className="kicker mb-2 text-ink">{block.title}</p>}
                {block.children.map((p, j) => (
                  <p key={j} className={j > 0 ? "mt-3" : undefined}>
                    {renderInline(p)}
                  </p>
                ))}
              </aside>
            );
          case "image":
            return (
              <figure key={i} className="my-10">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1024px) 800px, 100vw"
                  className="h-auto w-full bg-paper-deep"
                />
                {(block.caption || block.credit) && (
                  <figcaption className="mt-3 font-sans text-sm leading-relaxed text-muted">
                    {block.caption}
                    {block.credit && <span className="text-subtle"> {block.credit}</span>}
                  </figcaption>
                )}
              </figure>
            );
          case "video":
            return <VideoEmbed key={i} id={block.id} title={block.title} credit={block.credit} />;
        }
      })}
    </div>
  );
}
