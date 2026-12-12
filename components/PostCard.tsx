import Link from "next/link";
import { formatPostDate, type PostMeta } from "@/lib/blog";

export function PostCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group flex flex-col border border-line transition-colors hover:border-ink">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-dashed border-dash bg-surface">
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt="" loading="lazy" className="h-full w-full object-cover" />
        )}
        {post.video && (
          <span className="absolute bottom-3 left-3 bg-ink px-2.5 py-1.5 font-mono text-xs text-white">
            ▶ Demo{post.videoLength ? ` ${post.videoLength}` : ""}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
          {formatPostDate(post.date)} · {post.readingMinutes} min read
        </span>
        <span className="font-display text-[22px] font-medium leading-snug tracking-[-0.02em] group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
          {post.title}
        </span>
        {post.summary && <span className="text-[15px] leading-normal text-soft">{post.summary}</span>}
      </div>
    </Link>
  );
}
