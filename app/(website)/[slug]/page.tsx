
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  FileText,
  ShieldCheck,
} from "lucide-react";

import {
  getPageBlocks,
  getPostBySlug,
  getPublishedPosts,
  notionBlocksToMarkdown,
  type BlogBlock,
} from "@/lib/notion";

export const revalidate = 300;

const SITE_URL = "https://www.aaryaloans.com";

type PageProps = {
  params: Promise<{ slug: string }>;
};

type Section = {
  id: string;
  title: string;
  level: number;
};

type ListItem = {
  id: string;
  text: ReactNode;
  children?: BlogBlock[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function getPlainText(items: any[] = []): string {
  return items
    .map((item) => item.plain_text ?? item.text?.content ?? "")
    .join("");
}

function getBlockText(block: BlogBlock): string {
  const data = block[block.type] ?? {};
  return getPlainText(data.rich_text ?? data.title ?? []);
}

function getSectionsFromBlocks(blocks: BlogBlock[]): Section[] {
  const counts = new Map<string, number>();

  return blocks
    .filter((block) =>
      ["heading_1", "heading_2", "heading_3"].includes(block.type)
    )
    .map((block) => {
      const title = getBlockText(block).trim();
      const base = slugify(title);
      const count = counts.get(base) ?? 0;
      counts.set(base, count + 1);

      return {
        id: count === 0 ? base : `${base}-${count + 1}`,
        title,
        level: Number(block.type.slice(-1)),
      };
    })
    .filter((section) => Boolean(section.title));
}

export async function generateStaticParams() {
  try {
    const posts = await getPublishedPosts();
    return posts.map((post) => ({ slug: post.slug }));
  } catch (error) {
    console.error("Could not generate blog paths:", error);
    return [];
  }
}


export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonical = `${SITE_URL}/${post.slug}`;
  const title = post.seoTitle || post.title;
  const description =
    post.seoDescription ||
    post.excerpt ||
    `Read our financial guide: ${post.title}.`;

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      locale: "en_IN",
      siteName: "Aarya Loans Solution",
      url: canonical,
      title,
      description,
      ...(post.publishedDate
        ? {
            publishedTime: post.publishedDate,
          }
        : {}),
      authors: [
        post.author || "Aarya Loans Editorial Team",
      ],
      ...(post.image
        ? {
            images: [
              {
                url: post.image,
                alt: post.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(post.image
        ? {
            images: [post.image],
          }
        : {}),
    },
  };
}


/* ---------------------------------------
   Inline rich text
--------------------------------------- */

function RichText({ items = [] }: { items: any[] }) {
  return (
    <>
      {items.map((item, index) => {
        const annotations = item.annotations ?? {};
        const href = item.href ?? item.text?.link?.url;
        let content: ReactNode =
          item.plain_text ?? item.text?.content ?? "";

        if (annotations.code) {
          content = (
            <code className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-rose-700">
              {content}
            </code>
          );
        }

        if (annotations.bold) {
          content = (
            <strong className="font-bold text-[#10233f]">
              {content}
            </strong>
          );
        }

        if (annotations.italic) content = <em>{content}</em>;
        if (annotations.strikethrough) content = <del>{content}</del>;
        if (annotations.underline) content = <u>{content}</u>;

        if (href) {
          const external = /^https?:\/\//i.test(href);
          content = (
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 transition hover:text-[#f1592c]"
            >
              {content}
            </a>
          );
        }

        return <span key={item.id ?? index}>{content}</span>;
      })}
    </>
  );
}

/* ---------------------------------------
   Native Notion block renderer
--------------------------------------- */

function NotionBlocks({ blocks }: { blocks: BlogBlock[] }) {
  const output: ReactNode[] = [];
  const headingCounts = new Map<string, number>();

  function headingId(title: string) {
    const base = slugify(title);
    const count = headingCounts.get(base) ?? 0;
    headingCounts.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  }

  function renderBlock(block: BlogBlock, index: number): ReactNode {
    const type = block.type;
    const data = block[type] ?? {};
    const children: BlogBlock[] = data.__children ?? [];
    const key = block.id ?? `${type}-${index}`;
    const text = getBlockText(block);

    switch (type) {
      case "paragraph":
        if (!data.rich_text?.length) return null;
        return (
          <p
            key={key}
            className="my-5 text-[16px] leading-[1.95] text-slate-600 sm:text-[17px]"
          >
            <RichText items={data.rich_text} />
          </p>
        );

      case "heading_1": {
        const id = headingId(text);
        return (
          <h2
            key={key}
            id={id}
            className="mb-5 mt-12 scroll-mt-28 border-b border-slate-200 pb-4 text-3xl font-bold leading-tight tracking-tight text-[#10233f] sm:text-4xl"
          >
            <RichText items={data.rich_text ?? []} />
          </h2>
        );
      }

      case "heading_2": {
        const id = headingId(text);
        return (
          <h2
            key={key}
            id={id}
            className="mb-4 mt-10 scroll-mt-28 text-2xl font-bold leading-tight tracking-tight text-[#10233f] sm:text-3xl"
          >
            <RichText items={data.rich_text ?? []} />
          </h2>
        );
      }

      case "heading_3": {
        const id = headingId(text);
        return (
          <h3
            key={key}
            id={id}
            className="mb-3 mt-8 scroll-mt-28 text-xl font-bold leading-snug text-[#10233f] sm:text-2xl"
          >
            <RichText items={data.rich_text ?? []} />
          </h3>
        );
      }

      case "bulleted_list_item":
        return (
          <li key={key} className="py-1.5 pl-1 leading-8 text-slate-600">
            <RichText items={data.rich_text ?? []} />
            {children.length > 0 && (
              <NotionBlocks blocks={children} />
            )}
          </li>
        );

      case "numbered_list_item":
        // The parent renderer groups numbered items into one <ol>.
        // Never insert index + 1 here; that caused incorrect numbering.
        return (
          <li key={key} className="py-1.5 pl-1 leading-8 text-slate-600 marker:font-bold">
            <RichText items={data.rich_text ?? []} />
            {children.length > 0 && (
              <NotionBlocks blocks={children} />
            )}
          </li>
        );

      case "quote":
        return (
          <blockquote
            key={key}
            className="my-8 rounded-r-2xl border-l-4 border-[#f1592c] bg-orange-50/70 px-6 py-5 text-lg leading-8 text-slate-700 sm:px-8"
          >
            <RichText items={data.rich_text ?? []} />
          </blockquote>
        );

      case "callout":
        return (
          <aside
            key={key}
            className="my-8 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:p-6"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                size={21}
                className="mt-1 shrink-0 text-blue-700"
              />
              <div className="min-w-0 leading-8 text-slate-700">
                <RichText items={data.rich_text ?? []} />
                {children.length > 0 && (
                  <NotionBlocks blocks={children} />
                )}
              </div>
            </div>
          </aside>
        );

      case "divider":
        return <hr key={key} className="my-10 border-slate-200" />;

      case "image": {
        const imageUrl =
          data.external?.url ?? data.file?.url ?? "";
        const caption = getPlainText(data.caption ?? []);

        if (!imageUrl) return null;

        return (
          <figure
            key={key}
            className="my-9 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={caption || "Article illustration"}
              loading="lazy"
              className="h-auto max-h-[560px] w-full object-contain"
            />
            {caption && (
              <figcaption className="px-4 py-3 text-center text-sm leading-6 text-slate-500">
                {caption}
              </figcaption>
            )}
          </figure>
        );
      }

      case "code":
        return (
          <pre
            key={key}
            className="my-8 overflow-x-auto rounded-2xl bg-[#07182d] p-5 text-sm leading-7 text-slate-100"
          >
            <code>{text}</code>
          </pre>
        );

      case "bookmark":
        if (!data.url) return null;
        return (
          <a
            key={key}
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            className="my-5 block break-all rounded-xl border border-slate-200 p-4 text-sm font-semibold text-blue-700 hover:bg-blue-50"
          >
            {data.url}
          </a>
        );

      case "table":
        if (!children.length) return null;
        return (
          <div
            key={key}
            className="my-8 overflow-x-auto rounded-xl border border-slate-200"
          >
            <table className="w-full border-collapse text-left text-sm">
              <tbody>
                {children.map((row, rowIndex) => (
                  <tr
                    key={row.id ?? rowIndex}
                    className={
                      rowIndex === 0
                        ? "bg-[#10233f] text-white"
                        : "border-t border-slate-200 even:bg-slate-50"
                    }
                  >
                    {(row.table_row?.cells ?? []).map(
                      (cell: any[], cellIndex: number) => (
                        <td
                          key={cellIndex}
                          className="min-w-32 px-4 py-3.5 leading-6"
                        >
                          <RichText items={cell} />
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "table_row":
        return null;

      default:
        return text ? (
          <p
            key={key}
            className="my-5 text-[16px] leading-[1.95] text-slate-600 sm:text-[17px]"
          >
            {text}
          </p>
        ) : null;
    }
  }

  // Group consecutive list blocks so list numbering starts at 1
  // for each list and increases correctly.
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];

    if (
      block.type === "bulleted_list_item" ||
      block.type === "numbered_list_item"
    ) {
      const listType = block.type;
      const items: BlogBlock[] = [];

      while (
        index < blocks.length &&
        blocks[index].type === listType
      ) {
        items.push(blocks[index]);
        index++;
      }

      index--;

      if (listType === "numbered_list_item") {
        output.push(
          <ol
            key={block.id ?? `ordered-${index}`}
            className="my-6 list-decimal space-y-2 rounded-2xl border border-slate-200 bg-white py-4 pl-11 pr-5 text-[16px] leading-8 marker:font-bold sm:pl-12 sm:pr-8 sm:text-[17px]"
          >
            {items.map((item, itemIndex) =>
              renderBlock(item, itemIndex)
            )}
          </ol>
        );
      } else {
        output.push(
          <ul
            key={block.id ?? `bulleted-${index}`}
            className="my-6 list-disc space-y-2 rounded-2xl bg-slate-50 py-4 pl-11 pr-5 text-[16px] leading-8 marker:text-[#f1592c] sm:pl-12 sm:pr-8 sm:text-[17px]"
          >
            {items.map((item, itemIndex) =>
              renderBlock(item, itemIndex)
            )}
          </ul>
        );
      }

      continue;
    }

    output.push(renderBlock(block, index));
  }

  return <>{output}</>;
}

/* ---------------------------------------
   Markdown fallback for Description/body
--------------------------------------- */

function renderInlineMarkdown(text: string): ReactNode[] {
  const pattern =
    /(\[([^\]]+)\]\((https?:\/\/[^)]+|\/[^)]+)\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*]+)\*|_([^_]+)_|`([^`]+)`)/g;

  const result: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      result.push(text.slice(lastIndex, match.index));
    }

    if (match[2] && match[3]) {
      const href = match[3];
      const external = /^https?:\/\//i.test(href);

      result.push(
        <a
          key={key++}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="font-semibold text-blue-700 underline decoration-blue-200 underline-offset-4 hover:text-[#f1592c]"
        >
          {match[2]}
        </a>
      );
    } else if (match[4] || match[5]) {
      result.push(
        <strong key={key++} className="font-bold text-[#10233f]">
          {match[4] || match[5]}
        </strong>
      );
    } else if (match[6] || match[7]) {
      result.push(
        <em key={key++}>{match[6] || match[7]}</em>
      );
    } else if (match[8]) {
      result.push(
        <code
          key={key++}
          className="rounded-md bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-rose-700"
        >
          {match[8]}
        </code>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    result.push(text.slice(lastIndex));
  }

  return result;
}

function MarkdownContent({ body }: { body: string }) {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const output: ReactNode[] = [];
  const headingCounts = new Map<string, number>();

  let paragraph: string[] = [];
  let list: { text: string; ordered: boolean }[] = [];
  let key = 0;

  function flushParagraph() {
    const text = paragraph.join(" ").trim();
    if (text) {
      output.push(
        <p
          key={`paragraph-${key++}`}
          className="my-5 text-[16px] leading-[1.95] text-slate-600 sm:text-[17px]"
        >
          {renderInlineMarkdown(text)}
        </p>
      );
    }
    paragraph = [];
  }

  function flushList() {
    if (!list.length) return;

    const ordered = list[0].ordered;
    const items = list;
    const listKey = key++;

    if (ordered) {
      output.push(
        <ol
          key={`ordered-${listKey}`}
          className="my-6 space-y-2 font-bold rounded-2xl border border-slate-200 py-3 pl-4 pr-5 text-[15px] leading-7 marker:font-bold  sm:pl-4 sm:pr-8 sm:text-[17px]"
        >
          {items.map((item, index) => (
            <li key={index} className="pl-1">
              {renderInlineMarkdown(item.text)}
            </li>
          ))}
        </ol>
      );
    } else {
      output.push(
        <ul
          key={`bulleted-${listKey}`}
          className="my-6 list-disc space-y-2 rounded-2xl bg-slate-50 py-4 pl-11 pr-5 text-[16px] leading-8 marker:text-[#f1592c] sm:pl-12 sm:pr-8 sm:text-[17px]"
        >
          {items.map((item, index) => (
            <li key={index} className="pl-1">
              {renderInlineMarkdown(item.text)}
            </li>
          ))}
        </ul>
      );
    }

    list = [];
  }

  function addHeading(level: number, title: string) {
    const base = slugify(title);
    const count = headingCounts.get(base) ?? 0;
    headingCounts.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count + 1}`;
    const content = renderInlineMarkdown(title);

    if (level === 1 || level === 2) {
      output.push(
        <h2
          key={`heading-${key++}`}
          id={id}
          className={
            level === 1
              ? "mb-5 mt-12 scroll-mt-28 border-b border-slate-200 pb-4 text-3xl font-bold leading-tight tracking-tight text-[#10233f] sm:text-4xl"
              : "mb-4 mt-10 scroll-mt-28 text-2xl font-bold leading-tight tracking-tight text-[#10233f] sm:text-3xl"
          }
        >
          {content}
        </h2>
      );
    } else {
      output.push(
        <h3
          key={`heading-${key++}`}
          id={id}
          className="mb-3 mt-8 scroll-mt-28 text-xl font-bold leading-snug text-[#10233f] sm:text-2xl"
        >
          {content}
        </h3>
      );
    }
  }

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    if (/^(-{3,}|\*{3,}|_{3,})$/.test(line)) {
      flushParagraph();
      flushList();
      output.push(
        <hr key={`divider-${key++}`} className="my-10 border-slate-200" />
      );
      continue;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushParagraph();
      flushList();
      addHeading(heading[1].length, heading[2].trim());
      continue;
    }

    if (line.startsWith(">")) {
      flushParagraph();
      flushList();
      output.push(
        <blockquote
          key={`quote-${key++}`}
          className="my-8 rounded-r-2xl border-l-4 border-[#f1592c] bg-orange-50/70 px-6 py-5 text-lg leading-8 text-slate-700 sm:px-8"
        >
          {renderInlineMarkdown(line.replace(/^>\s?/, ""))}
        </blockquote>
      );
      continue;
    }

    const bullet = line.match(/^[-*+]\s+(.+)$/);
    const numbered = line.match(/^\d+[.)]\s+(.+)$/);

    if (bullet || numbered) {
      flushParagraph();

      const ordered = Boolean(numbered);
      const itemText = (bullet ?? numbered)![1];

      if (list.length && list[0].ordered !== ordered) {
        flushList();
      }

      list.push({ text: itemText, ordered });
      continue;
    }

    flushList();
    paragraph.push(line);
  }

  flushParagraph();
  flushList();

  return <>{output}</>;
}

/* ---------------------------------------
   Article page
--------------------------------------- */

export default async function BlogArticlePage({
  params,
}: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  let blocks: BlogBlock[] = [];

  try {
    blocks = await getPageBlocks(post.id);
  } catch (error) {
    console.error("Could not fetch Notion article blocks:", error);
  }

  const markdownFromBlocks = blocks.length
    ? notionBlocksToMarkdown(blocks)
    : "";

  const body = markdownFromBlocks || post.body || "";
  const sections = blocks.length
    ? getSectionsFromBlocks(blocks)
    : body
        .split(/\r?\n/)
        .map((line) => {
          const match = line.trim().match(/^(#{1,3})\s+(.+)$/);
          if (!match) return null;
          return {
            id: slugify(match[2]),
            title: match[2].replace(/[*_`]/g, "").trim(),
            level: match[1].length,
          };
        })
        .filter((section): section is Section => section !== null);

  const wordCount = body.split(/\s+/).filter(Boolean).length;
  const readingMinutes = Math.max(1, Math.ceil(wordCount / 220));

  const parsedDate = post.publishedDate
    ? new Date(`${post.publishedDate.slice(0, 10)}T00:00:00`)
    : null;

  const formattedDate =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : null;

  const canonical = `${SITE_URL}/${post.slug}`;

 
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${canonical}#article`,
  headline: post.title,
  description: post.seoDescription || post.excerpt || "",
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": canonical,
  },
  inLanguage: "en-IN",
  ...(post.publishedDate
    ? {
        datePublished: post.publishedDate,
      }
    : {}),
  ...(post.updatedDate
    ? {
        dateModified: post.updatedDate,
      }
    : post.publishedDate
      ? {
          dateModified: post.publishedDate,
        }
      : {}),
  author: {
    "@type": "Organization",
    name: post.author || "Aarya Loans Editorial Team",
  },
  publisher: {
    "@type": "Organization",
    name: "Aarya Loans Solution Pvt. Ltd.",
    url: SITE_URL,
  },
  ...(post.image
    ? {
        image: [post.image],
      }
    : {}),
};


  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Resources",
        item: `${SITE_URL}/resources`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonical,
      },
    ],
  };

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#10233f]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Article hero */}
      <section className="relative isolate overflow-hidden bg-[#07182d] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(37,99,235,0.32),transparent_38%),radial-gradient(ellipse_at_5%_100%,rgba(241,89,44,0.14),transparent_35%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(255,255,255,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.5)_1px,transparent_1px)] [background-size:56px_56px]" />

        <div className="relative mx-auto container px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-14 lg:pb-24">
          <Link
            href="/resources"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-medium text-blue-100 transition hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft size={16} />
            All resources
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="mt-8 flex flex-wrap items-center gap-2 text-sm text-slate-400"
          >
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight size={14} />
            <Link href="/resources" className="hover:text-white">
              Resources
            </Link>
            <ChevronRight size={14} />
            <span className="text-slate-200">
              {post.category || "Financial Guide"}
            </span>
          </nav>

          <div className="mt-8 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-400/10 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
              <BookOpen size={14} />
              {post.category || "Financial Guide"}
            </div>

            <h1 className="mt-6 text-3xl font-bold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-[52px]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300 sm:text-lg sm:leading-9">
                {post.excerpt}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-slate-300">
              {formattedDate && (
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={16} className="text-blue-300" />
                  {formattedDate}
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <Clock3 size={16} className="text-blue-300" />
                {readingMinutes} min read
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck size={16} className="text-blue-300" />
                Informational guide
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured image */}
      {post.image && (
        <section className="relative z-10 mx-auto -mt-5 max-w-6xl px-5 sm:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-[0_24px_70px_-35px_rgba(7,24,45,0.35)] sm:rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              className="max-h-[540px] w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </section>
      )}

      {/* Article and sidebar */}
      <section className="mx-auto grid container grid-cols-1 gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,780px)_300px] lg:gap-16 lg:py-20">
        <article className="min-w-0">
          <div className="mb-9 flex flex-wrap items-center gap-3 border-b border-slate-200 pb-6">
            <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <FileText size={21} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#10233f]">
                {post.author || "Aarya Loans Editorial Team"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Practical information to help you understand your options
              </p>
            </div>
          </div>

          {sections.length > 2 && (
            <nav
              aria-label="Table of contents"
              className="mb-10 rounded-2xl border border-slate-200 bg-slate-50/80 p-5 sm:p-7"
            >
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                  <BookOpen size={19} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#10233f]">
                    In this guide
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Jump to the section you need
                  </p>
                </div>
              </div>

              <ol className="mt-5 space-y-3 border-l border-slate-200 pl-4">
                {sections.map((section, index) => (
                  <li
                    key={`${section.id}-${index}`}
                    className={section.level === 3 ? "pl-3" : ""}
                  >
                    <a
                      href={`#${section.id}`}
                      className="group flex items-start gap-3 text-sm leading-6 text-slate-600 transition hover:text-blue-700"
                    >
                      <span className="mt-0.5 text-xs font-semibold tabular-nums text-slate-400 group-hover:text-[#f1592c]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="min-w-0">
            {blocks.length > 0 ? (
              <NotionBlocks blocks={blocks} />
            ) : body ? (
              <MarkdownContent body={body} />
            ) : (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#10233f]">
                  Article content is not available
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Add the full article to the Notion page body or the
                  Description property. Make sure the integration has
                  access to the database and page.
                </p>
              </div>
            )}
          </div>

          {/* Contact CTA */}
          <div className="mt-14 overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-orange-50/60 p-6 sm:p-9">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm">
              <CheckCircle2 size={24} />
            </div>
            <h2 className="mt-5 text-2xl font-bold tracking-tight text-[#10233f]">
              Exploring your financing options?
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-7 text-slate-600">
              Share your requirements with Aarya Loans Solution to
              discuss potentially suitable financing options.
              Eligibility, approval, interest rates and final terms
              are determined by the relevant lender.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d94820]"
              >
                Contact our team
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/eligibility"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#10233f] transition hover:border-blue-300 hover:bg-blue-50"
              >
                Explore eligibility
              </Link>
            </div>
          </div>

          <aside className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <ShieldCheck size={23} className="mt-1 shrink-0 text-blue-700" />
              <div>
                <h2 className="font-bold text-[#10233f]">
                  Important information
                </h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  This article is for general informational purposes only
                  and does not constitute a loan offer or financial advice.
                  Eligibility criteria, interest rates, fees, documentation
                  and repayment terms vary by lender and applicant. Loan
                  approval and disbursement are not guaranteed. Confirm
                  current terms with the relevant lender before making a
                  financial decision.
                </p>
              </div>
            </div>
          </aside>

          <Link
            href="/resources"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-[#f1592c]"
          >
            <ArrowLeft size={17} />
            Back to all resources
          </Link>
        </article>

        {/* Sidebar */}
        <aside className="h-fit space-y-5 lg:sticky lg:top-28">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_40px_-30px_rgba(7,24,45,0.35)]">
            <div className="h-1.5 bg-gradient-to-r from-blue-700 via-blue-500 to-[#f1592c]" />
            <div className="p-6">
              <span className="text-xs font-bold uppercase tracking-[0.17em] text-blue-700">
                Need guidance?
              </span>
              <h2 className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#10233f]">
                Let&apos;s explore your options.
              </h2>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Tell us what you are looking to finance. Our team can
                discuss potential options based on your requirements
                and applicable lender criteria.
              </p>
              <Link
                href="/contact-us"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f1592c] px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-[#d94820]"
              >
                Contact Aarya Loans
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/emi-calculator"
                className="mt-3 inline-flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-semibold text-[#10233f] transition hover:border-blue-300 hover:bg-blue-50"
              >
                Calculate your EMI
              </Link>
            </div>
          </div>

          {sections.length > 0 && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-sm font-bold text-[#10233f]">
                Quick navigation
              </h2>
              <nav className="mt-4 space-y-3">
                {sections.slice(0, 6).map((section, index) => (
                  <a
                    key={`${section.id}-${index}`}
                    href={`#${section.id}`}
                    className="flex items-start gap-2 text-sm leading-6 text-slate-600 transition hover:text-blue-700"
                  >
                    <ChevronRight
                      size={15}
                      className="mt-1 shrink-0 text-[#f1592c]"
                    />
                    <span>{section.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          )}

          <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
            <div className="flex items-center gap-2 text-sm font-bold text-[#10233f]">
              <BookOpen size={17} className="text-blue-700" />
              More financial guides
            </div>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Explore educational resources about loan products,
              eligibility and application requirements.
            </p>
            <Link
              href="/resources"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition hover:text-[#f1592c]"
            >
              Explore all resources
              <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </section>
    </main>
  );
}
