/**
 * A small, dependency-free parser for the Markdown subset used in article bodies.
 * It produces typed blocks that are rendered by <ArticleBody>, so no raw HTML is
 * ever injected into the page (safe for CMS-authored content).
 *
 * Supported syntax
 *   ## Heading 2 / ### Heading 3
 *   Paragraphs (blank-line separated) with **bold**, *italic* and [links](https://…)
 *   - unordered and 1. ordered lists
 *   > blockquote
 *   ![Alt text](/path.webp "Caption||Credit")
 *   @[youtube](VIDEO_ID "Title||Credit")
 *   ::: pullquote            ::: callout Optional title
 *   Quote text               Body text (inline markup allowed)
 *   — Attribution            :::
 *   :::
 */

export type Inline =
  | { type: "text"; value: string }
  | { type: "strong"; children: Inline[] }
  | { type: "em"; children: Inline[] }
  | { type: "link"; href: string; children: Inline[] };

export type Block =
  | { type: "paragraph"; children: Inline[] }
  | { type: "heading"; level: 2 | 3; id: string; text: string; children: Inline[] }
  | { type: "list"; ordered: boolean; items: Inline[][] }
  | { type: "blockquote"; children: Inline[] }
  | { type: "pullquote"; text: string; attribution: string | null }
  | { type: "callout"; title: string | null; children: Inline[][] }
  | { type: "image"; src: string; alt: string; caption: string | null; credit: string | null }
  | { type: "video"; provider: "youtube"; id: string; title: string; credit: string | null };

export interface TocEntry {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const INLINE_PATTERN = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(\[([^\]]+)\]\(([^)\s]+)\))/;

export function parseInline(source: string): Inline[] {
  const out: Inline[] = [];
  let rest = source;
  while (rest.length > 0) {
    const match = INLINE_PATTERN.exec(rest);
    if (!match) {
      out.push({ type: "text", value: rest });
      break;
    }
    if (match.index > 0) out.push({ type: "text", value: rest.slice(0, match.index) });
    if (match[1]) out.push({ type: "strong", children: parseInline(match[2]) });
    else if (match[3]) out.push({ type: "em", children: parseInline(match[4]) });
    else if (match[5]) out.push({ type: "link", href: match[7], children: parseInline(match[6]) });
    rest = rest.slice(match.index + match[0].length);
  }
  return out;
}

export function inlineToText(nodes: Inline[]): string {
  return nodes.map((n) => (n.type === "text" ? n.value : inlineToText(n.children))).join("");
}

function splitMeta(meta: string | undefined): [string | null, string | null] {
  if (!meta) return [null, null];
  const [a, b] = meta.split("||");
  return [a?.trim() || null, b?.trim() || null];
}

export function parseMarkdown(source: string): Block[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  const usedIds = new Map<string, number>();
  let i = 0;

  const uniqueId = (text: string) => {
    const base = slugify(text) || "section";
    const n = usedIds.get(base) ?? 0;
    usedIds.set(base, n + 1);
    return n === 0 ? base : `${base}-${n + 1}`;
  };

  while (i < lines.length) {
    const line = lines[i].trim();

    if (!line) {
      i++;
      continue;
    }

    // Fenced directives
    const directive = /^:::\s*(pullquote|callout)\s*(.*)$/.exec(line);
    if (directive) {
      const body: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") {
        body.push(lines[i]);
        i++;
      }
      i++; // closing fence
      if (directive[1] === "pullquote") {
        const textLines = body.map((l) => l.trim()).filter(Boolean);
        const last = textLines[textLines.length - 1];
        const hasAttribution = last?.startsWith("—") || last?.startsWith("--");
        blocks.push({
          type: "pullquote",
          text: (hasAttribution ? textLines.slice(0, -1) : textLines).join(" "),
          attribution: hasAttribution ? last.replace(/^(—|--)\s*/, "") : null,
        });
      } else {
        const paragraphs = body
          .join("\n")
          .split(/\n\s*\n/)
          .map((p) => p.replace(/\s*\n\s*/g, " ").trim())
          .filter(Boolean)
          .map(parseInline);
        blocks.push({ type: "callout", title: directive[2]?.trim() || null, children: paragraphs });
      }
      continue;
    }

    const heading = /^(#{2,3})\s+(.+)$/.exec(line);
    if (heading) {
      const children = parseInline(heading[2]);
      const text = inlineToText(children);
      blocks.push({ type: "heading", level: heading[1].length as 2 | 3, id: uniqueId(text), text, children });
      i++;
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^\s)]+)(?:\s+"([^"]*)")?\)$/.exec(line);
    if (image) {
      const [caption, credit] = splitMeta(image[3]);
      blocks.push({ type: "image", alt: image[1], src: image[2], caption, credit });
      i++;
      continue;
    }

    const video = /^@\[youtube\]\(([\w-]{6,20})(?:\s+"([^"]*)")?\)$/.exec(line);
    if (video) {
      const [title, credit] = splitMeta(video[2]);
      blocks.push({ type: "video", provider: "youtube", id: video[1], title: title ?? "Embedded video", credit });
      i++;
      continue;
    }

    if (/^[-*]\s+/.test(line) || /^\d+\.\s+/.test(line)) {
      const ordered = /^\d+\./.test(line);
      const marker = ordered ? /^\d+\.\s+/ : /^[-*]\s+/;
      const items: Inline[][] = [];
      while (i < lines.length && marker.test(lines[i].trim())) {
        items.push(parseInline(lines[i].trim().replace(marker, "")));
        i++;
      }
      blocks.push({ type: "list", ordered, items });
      continue;
    }

    if (line.startsWith(">")) {
      const quote: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quote.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push({ type: "blockquote", children: parseInline(quote.join(" ")) });
      continue;
    }

    // Paragraph: consume until blank line or a block-level marker
    const para: string[] = [];
    while (i < lines.length) {
      const l = lines[i].trim();
      if (!l || /^(#{2,3}\s|:::|!\[|@\[|>|[-*]\s|\d+\.\s)/.test(l)) break;
      para.push(l);
      i++;
    }
    blocks.push({ type: "paragraph", children: parseInline(para.join(" ")) });
  }

  return blocks;
}

export function getTableOfContents(blocks: Block[]): TocEntry[] {
  return blocks.flatMap((b) => (b.type === "heading" ? [{ id: b.id, text: b.text, level: b.level }] : []));
}

/** Plain text for search indexing and reading-time estimates. */
export function markdownToPlainText(source: string): string {
  return parseMarkdown(source)
    .map((b) => {
      switch (b.type) {
        case "paragraph":
        case "blockquote":
          return inlineToText(b.children);
        case "heading":
          return b.text;
        case "list":
          return b.items.map(inlineToText).join(" ");
        case "pullquote":
          return b.text;
        case "callout":
          return [b.title ?? "", ...b.children.map(inlineToText)].join(" ");
        case "image":
          return b.caption ?? "";
        case "video":
          return b.title;
      }
    })
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

export function estimateReadingTime(source: string, wordsPerMinute = 230): number {
  const words = markdownToPlainText(source).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / wordsPerMinute));
}
