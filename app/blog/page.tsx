import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PostCard } from "@/components/PostCard";
import { getAllPosts } from "@/lib/blog";
import { SOCIALS } from "@/lib/site";

const description = "Notes on what I learn and build: agents, ML and shipping products, with demo videos.";
const x = SOCIALS.find((s) => s.name === "X")!;

export const metadata: Metadata = {
  title: "Writing",
  description,
  openGraph: { title: "Writing · Shahar Ishay", description, type: "website" },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <div className="min-h-[100dvh] bg-bg text-ink">
      <SiteHeader />
      <main className="mx-auto max-w-page px-6 pt-16 sm:px-10">
        <p className="eyebrow">Writing</p>
        <h1 className="mt-5 max-w-[820px] font-display text-[clamp(40px,5vw,68px)] font-medium leading-[1] tracking-[-0.04em]">
          What I learn while building.
        </h1>
        <p className="mt-5 max-w-[620px] text-lg leading-relaxed text-soft">{description}</p>

        {posts.length === 0 ? (
          <div className="mt-14 border border-dashed border-[#BDBDBD] px-6 py-10 text-soft">
            The first posts are on the way.{" "}
            <a href={x.url} target="_blank" rel="noopener noreferrer" className="text-ink underline underline-offset-4">
              Follow on X
            </a>{" "}
            to catch them.
          </div>
        ) : (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}
