import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ShareOnX } from "@/components/ShareOnX";
import { PostVideo } from "@/components/PostVideo";
import { formatPostDate, getAllPosts, getOlderPost, getPost, videoSource } from "@/lib/blog";

// Posts are built at deploy time; unknown slugs 404
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      title: post.title,
      description: post.summary,
      type: "article",
      publishedTime: post.date,
      ...(post.cover ? { images: [{ url: post.cover, alt: post.coverAlt }] } : {}),
    },
  };
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug);
  if (!post) notFound();
  const video = videoSource(post.video);
  const older = getOlderPost(post.slug);

  return (
    <div className="min-h-[100dvh] bg-bg text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-[880px] px-6 pt-14 sm:px-10">
        <Link href="/blog" className="font-mono text-xs uppercase tracking-[0.08em] text-muted hover:text-ink">
          ⟵ All writing
        </Link>

        <article className="mt-10">
          <header>
            <div className="flex flex-wrap items-center gap-2">
              {post.tags.map((t) => (
                <span key={t} className="tag uppercase tracking-[0.06em]">
                  {t}
                </span>
              ))}
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-muted">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read
              </span>
            </div>
            <h1 className="mt-6 font-display text-[clamp(38px,5vw,64px)] font-medium leading-[1.02] tracking-[-0.04em]">
              {post.title}
            </h1>
            {post.summary && <p className="mt-6 text-xl leading-relaxed text-soft">{post.summary}</p>}
          </header>

          {(video || post.cover) && (
            <figure className="mt-10 border border-line bg-surface">
              {video?.kind === "file" ? (
                <PostVideo src={video.src} fallback={videoSource(post.videoFallback)?.kind === "file" ? post.videoFallback : undefined} poster={post.cover} />
              ) : video?.kind === "embed" ? (
                <iframe
                  src={video.src}
                  title={`Demo: ${post.title}`}
                  allow="encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={post.cover} alt={post.coverAlt ?? ""} className="w-full" />
              )}
            </figure>
          )}

          <div className="post-body mt-12" dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#BDBDBD] pt-8">
          {older ? (
            <Link href={`/blog/${older.slug}`} className="group max-w-[460px]">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-muted">Next post</span>
              <span className="mt-1 block font-display text-xl font-medium tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4">
                {older.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          <div className="flex gap-3">
            <ShareOnX title={post.title} className="btn-dark" />
            <Link href="/blog" className="btn-light">
              More writing
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
