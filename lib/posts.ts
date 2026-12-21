import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Accent, PostMeta } from "./content";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type Post = PostMeta & {
  content: string;
};

type Frontmatter = {
  title?: string;
  description?: string;
  date?: string | Date;
  category?: string;
  accent?: string;
  readingTime?: string;
  draft?: boolean;
};

const validAccents: Accent[] = ["teal", "blue", "plum", "outline"];

function normalizeAccent(value: string | undefined): Accent {
  return validAccents.includes(value as Accent) ? (value as Accent) : "outline";
}

function formatDate(value: string | Date): { iso: string; label: string } {
  const date = value instanceof Date ? value : new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    const fallback = typeof value === "string" ? value : "";
    return { iso: fallback, label: fallback };
  }

  const iso = date.toISOString().slice(0, 10);
  const label = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  }).format(date);

  return { iso, label };
}

function stripInlineMarkdown(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractExcerpt(content: string, maxParagraphs = 2): string[] {
  const blocks = content
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  const paragraphs: string[] = [];

  for (const block of blocks) {
    if (block.startsWith("```")) continue;
    if (block.startsWith("#")) continue;
    if (block.startsWith("<")) continue;
    if (block.startsWith("![")) continue;
    if (block.startsWith("- ") || block.startsWith("* ")) continue;
    if (/^\d+\.\s/.test(block)) continue;
    if (block.startsWith(">")) continue;
    if (block.startsWith("|")) continue;
    if (/^---+$/.test(block)) continue;

    const text = stripInlineMarkdown(block);
    if (text.length > 0) {
      paragraphs.push(text);
    }

    if (paragraphs.length >= maxParagraphs) break;
  }

  return paragraphs;
}

function estimateReadingTime(content: string): string {
  const words = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

function parsePost(fileName: string): Post | null {
  const slug = fileName.replace(/\.mdx?$/, "");
  const filePath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = data as Frontmatter;

  if (frontmatter.draft) {
    return null;
  }

  if (!frontmatter.title) {
    return null;
  }

  const { iso, label } = formatDate(
    frontmatter.date ?? new Date().toISOString().slice(0, 10)
  );

  return {
    slug,
    title: frontmatter.title,
    description: frontmatter.description ?? "",
    date: iso,
    dateLabel: label,
    category: frontmatter.category ?? "Writing",
    accent: normalizeAccent(frontmatter.accent),
    readingTime: frontmatter.readingTime ?? estimateReadingTime(content),
    excerpt: extractExcerpt(content),
    content,
  };
}

function getBlogFileNames(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => /\.mdx?$/.test(file))
    .sort();
}

export function getAllPosts(): PostMeta[] {
  const posts = getBlogFileNames()
    .map(parsePost)
    .filter((post): post is Post => post !== null)
    .map(({ content: _content, ...meta }) => meta);

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((post) => post.slug);
}

export function getPostBySlug(slug: string): Post | null {
  const fileName = getBlogFileNames().find(
    (file) => file.replace(/\.mdx?$/, "") === slug
  );

  if (!fileName) return null;
  return parsePost(fileName);
}
