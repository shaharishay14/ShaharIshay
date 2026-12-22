import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

// One Markdown file per post; the file name (minus .md) is the URL slug
const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  summary: string;
  /** Short labels such as "Deep dive" or "agent-kit" */
  tags: string[];
  /** Cover image, path under public/ starting with "/" */
  cover?: string;
  /** What the cover shows, for screen readers and link previews */
  coverAlt?: string;
  /** Demo video: a file under public/ ("/videos/demo.mp4"), a YouTube link or a Loom share link */
  video?: string;
  /** MP4 copy of a WebM `video` file, for browsers without WebM */
  videoFallback?: string;
  /** Length shown on the card, e.g. "2:14" */
  videoLength?: string;
  readingMinutes: number;
}

export interface Post extends PostMeta {
  html: string;
}

export type VideoSource = { kind: "file"; src: string } | { kind: "embed"; src: string };

// YAML turns an unquoted 2026-10-18 into a Date; keep dates as plain strings
function toDateString(value: unknown) {
  return value instanceof Date ? value.toISOString().slice(0, 10) : String(value ?? "");
}

function optionalString(value: unknown) {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function readPost(slug: string) {
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, `${slug}.md`), "utf8"));
  const words = content.split(/\s+/).filter(Boolean).length;
  const meta: PostMeta = {
    slug,
    title: String(data.title ?? slug),
    date: toDateString(data.date),
    summary: String(data.summary ?? ""),
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    cover: optionalString(data.cover),
    coverAlt: optionalString(data.coverAlt),
    video: optionalString(data.video),
    videoFallback: optionalString(data.videoFallback),
    videoLength: data.videoLength != null ? String(data.videoLength) : undefined,
    readingMinutes: Math.max(1, Math.round(words / 230)),
  };
  return { meta, content };
}

/** All posts, newest first. Files whose name starts with "_" are drafts and stay hidden */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith(".md") && !file.startsWith("_"))
    .map((file) => readPost(file.replace(/\.md$/, "")).meta)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
  // Only known slugs, so a crafted URL can't read outside the posts folder
  if (!getAllPosts().some((p) => p.slug === slug)) return null;
  const { meta, content } = readPost(slug);
  return { ...meta, html: await marked.parse(content) };
}

/** The post published just before this one, for the "Next" link at the end of a post */
export function getOlderPost(slug: string): PostMeta | undefined {
  const posts = getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  return i >= 0 ? posts[i + 1] : undefined;
}

/** Turns the `video` field into something the page can play. Unknown hosts are ignored */
export function videoSource(video?: string): VideoSource | undefined {
  if (!video) return undefined;
  if (/^\/[\w\-./]+\.(mp4|webm|mov)$/i.test(video)) return { kind: "file", src: video };
  let url: URL;
  try {
    url = new URL(video);
  } catch {
    return undefined;
  }
  const host = url.hostname.replace(/^www\./, "");
  const id = (s: string | null | undefined) => (s && /^[\w-]+$/.test(s) ? s : undefined);
  if (host === "youtube.com" || host === "m.youtube.com") {
    const v = id(url.searchParams.get("v")) ?? id(url.pathname.match(/^\/(?:embed|shorts)\/([\w-]+)/)?.[1]);
    return v ? { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${v}` } : undefined;
  }
  if (host === "youtu.be") {
    const v = id(url.pathname.slice(1));
    return v ? { kind: "embed", src: `https://www.youtube-nocookie.com/embed/${v}` } : undefined;
  }
  if (host === "loom.com") {
    const v = id(url.pathname.match(/^\/(?:share|embed)\/([\w-]+)/)?.[1]);
    return v ? { kind: "embed", src: `https://www.loom.com/embed/${v}` } : undefined;
  }
  return undefined;
}

export function formatPostDate(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return date;
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });
}
