
import "server-only";

const NOTION_API = "https://api.notion.com/v1";
const NOTION_VERSION = "2025-09-03";

type NotionRecord = Record<string, any>;

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: string;
  category: string;
  image: string;
  seoTitle: string;
  seoDescription: string;
  publishedDate: string;
  author: string;
  url: string;
};

export type BlogBlock = NotionRecord;

type NotionPageResponse = {
  results: NotionRecord[];
  has_more: boolean;
  next_cursor: string | null;
};

function getRichText(value: any): string {
  if (!Array.isArray(value)) return "";

  return value
    .map((item) => item?.plain_text ?? item?.text?.content ?? "")
    .join("");
}

function getProperty(
  page: NotionRecord,
  name: string
): NotionRecord | undefined {
  return page?.properties?.[name];
}

function getPropertyText(
  page: NotionRecord,
  name: string
): string {
  const property = getProperty(page, name);

  if (!property) return "";

  switch (property.type) {
    case "title":
      return getRichText(property.title);

    case "rich_text":
      return getRichText(property.rich_text);

    case "url":
      return property.url ?? "";

    case "select":
      return property.select?.name ?? "";

    case "status":
      return property.status?.name ?? "";

    case "multi_select":
      return (property.multi_select ?? [])
        .map((item: NotionRecord) => item.name)
        .filter(Boolean)
        .join(", ");

    case "date":
      return property.date?.start ?? "";

    case "email":
      return property.email ?? "";

    case "phone_number":
      return property.phone_number ?? "";

    case "number":
      return property.number == null
        ? ""
        : String(property.number);

    case "checkbox":
      return property.checkbox ? "true" : "false";

    default:
      return "";
  }
}

function getImage(page: NotionRecord): string {
  const property = getProperty(page, "Image");

  if (property?.type === "url") {
    return property.url ?? "";
  }

  if (property?.type === "files") {
    const file = property.files?.[0];

    return (
      file?.external?.url ??
      file?.file?.url ??
      page.cover?.external?.url ??
      page.cover?.file?.url ??
      ""
    );
  }

  return (
    page.cover?.external?.url ??
    page.cover?.file?.url ??
    ""
  );
}

function makeSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getPost(page: NotionRecord): BlogPost {
  const title =
    getPropertyText(page, "Title") ||
    getPropertyText(page, "Name") ||
    "Untitled article";

  const slug =
    getPropertyText(page, "Slug").trim() ||
    makeSlug(title);

  const excerpt = getPropertyText(page, "Excerpt");

  return {
    id: page.id,
    title,
    slug,
    excerpt,
    // Full article content is fetched from the Notion page blocks.
    body: getPropertyText(page, "Description"),
    category:
      getPropertyText(page, "Category") || "Financial Guides",
    image: getImage(page),
    seoTitle: getPropertyText(page, "SEO Title") || title,
    seoDescription:
      getPropertyText(page, "SEO Description") || excerpt || "",
    publishedDate:
      getPropertyText(page, "Published Date") ||
      page.created_time?.slice(0, 10) ||
      "",
    author:
      getPropertyText(page, "Author") ||
      "Aarya Loans Editorial Team",
    url: page.url ?? "",
  };
}

async function notionRequest<T>(
  endpoint: string,
  body?: unknown
): Promise<T> {
  const token = process.env.NOTION_API_KEY;

  if (!token) {
    throw new Error(
      "Missing NOTION_API_KEY. Check .env.local and restart Next.js."
    );
  }

  const response = await fetch(`${NOTION_API}${endpoint}`, {
    method: body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Notion-Version": NOTION_VERSION,
      "Content-Type": "application/json",
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    const details = await response.text();

    console.error("Notion API error:", {
      status: response.status,
      endpoint,
      details,
    });

    throw new Error(
      `Notion API request failed (${response.status}).`
    );
  }

  return response.json() as Promise<T>;
}

async function queryDataSource(): Promise<NotionRecord[]> {
  const dataSourceId = process.env.NOTION_DATA_SOURCE_ID;

  if (!dataSourceId) {
    throw new Error(
      "Missing NOTION_DATA_SOURCE_ID in .env.local."
    );
  }

  const pages: NotionRecord[] = [];
  let startCursor: string | undefined;

  do {
    const data = await notionRequest<NotionPageResponse>(
      `/data_sources/${dataSourceId}/query`,
      {
        page_size: 100,
        ...(startCursor ? { start_cursor: startCursor } : {}),
      }
    );

    pages.push(...data.results);

    startCursor = data.has_more
      ? data.next_cursor ?? undefined
      : undefined;
  } while (startCursor);

  return pages;
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const pages = await queryDataSource();

  return pages
    .filter((page) => {
      const status = getPropertyText(page, "Status")
        .trim()
        .toLowerCase();

      const title =
        getPropertyText(page, "Title") ||
        getPropertyText(page, "Name");

      const slug =
        getPropertyText(page, "Slug").trim() ||
        makeSlug(title);

      return status === "published" && Boolean(slug);
    })
    .map(getPost)
    .sort((a, b) =>
      (b.publishedDate || "").localeCompare(a.publishedDate || "")
    );
}

export async function getPostBySlug(
  slug: string
): Promise<BlogPost | null> {
  const posts = await getPublishedPosts();

  return posts.find((post) => post.slug === slug) ?? null;
}

/**
 * Fetch all blocks from a Notion page, including nested blocks.
 * Each block retains its original type and rich-text annotations.
 */
export async function getPageBlocks(
  pageId: string,
  depth = 0
): Promise<BlogBlock[]> {
  if (depth > 5) return [];

  const blocks: BlogBlock[] = [];
  let startCursor: string | undefined;

  do {
    const params = new URLSearchParams({ page_size: "100" });

    if (startCursor) {
      params.set("start_cursor", startCursor);
    }

    const data = await notionRequest<NotionPageResponse>(
      `/blocks/${pageId}/children?${params.toString()}`
    );

    for (const block of data.results) {
      blocks.push(block);

      if (block.has_children) {
        const children = await getPageBlocks(block.id, depth + 1);

        // Keep nested blocks attached to their parent. This avoids
        // mixing nested list/table content into the top-level article.
        block.__children = children;
      }
    }

    startCursor = data.has_more
      ? data.next_cursor ?? undefined
      : undefined;
  } while (startCursor);

  return blocks;
}

/**
 * Convert Notion page blocks to Markdown.
 * Useful for rendering with a Markdown-aware article renderer.
 */
export function notionBlocksToMarkdown(
  blocks: BlogBlock[]
): string {
  const lines: string[] = [];

  for (const block of blocks) {
    const type = block.type;
    const data = block[type] ?? {};
    const text = getRichText(data.rich_text);
    const children: BlogBlock[] = block.__children ?? [];

    switch (type) {
      case "heading_1":
        lines.push(`# ${text}`, "");
        break;

      case "heading_2":
        lines.push(`## ${text}`, "");
        break;

      case "heading_3":
        lines.push(`### ${text}`, "");
        break;

      case "paragraph":
        if (text.trim()) lines.push(text, "");
        break;

      case "bulleted_list_item":
        lines.push(`- ${text}`);
        break;

      case "numbered_list_item":
        lines.push(`1. ${text}`);
        break;

      case "quote":
        lines.push(`> ${text}`, "");
        break;

      case "callout":
        lines.push(`> **${text}**`, "");
        break;

      case "divider":
        lines.push("---", "");
        break;

      case "code":
        lines.push(
          "```" + (data.language || ""),
          getRichText(data.rich_text),
          "```",
          ""
        );
        break;

      case "image": {
        const imageUrl =
          data.external?.url ?? data.file?.url ?? "";

        if (imageUrl) {
          const caption = getRichText(data.caption) || "Article image";
          lines.push(`![${caption}](${imageUrl})`, "");
        }
        break;
      }

      case "bookmark":
        if (data.url) {
          lines.push(`[${data.url}](${data.url})`, "");
        }
        break;

      case "child_page":
        lines.push(`## ${data.title || "Section"}`, "");
        break;

      default:
        if (text.trim()) lines.push(text, "");
        break;
    }

    if (children.length) {
      lines.push(notionBlocksToMarkdown(children), "");
    }
  }

  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
