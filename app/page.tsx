import { Suspense } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ProjectCard } from "@/components/ProjectCard";
import { PostCard } from "@/components/PostCard";
import { ContactButton } from "@/components/ContactButton";
import { AdminBar } from "@/components/AdminBar";
import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { CV_PATH, hasCv } from "@/lib/site";

const EXPERIENCE = ["Sheba Medical Center", "WeSales", "PortfolioIQ", "test.io", "Afeka"];

export default function Home() {
  const featured = projects
    .filter((p) => p.featured != null)
    .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
  const more = projects.filter((p) => p.featured == null);
  const posts = getAllPosts().slice(0, 3);
  const cv = hasCv();

  return (
    <div className="min-h-[100dvh] bg-bg text-ink">
      <SiteHeader>
        <Suspense fallback={null}>
          <AdminBar />
        </Suspense>
      </SiteHeader>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-page items-center gap-12 px-6 pb-16 pt-14 sm:px-10 lg:grid-cols-[1fr_1.05fr] lg:pb-24 lg:pt-20">
          <div>
            <p className="eyebrow">AI engineer · Full stack · Tel Aviv</p>
            <h1 className="mt-6 font-display text-[clamp(44px,6vw,84px)] font-medium leading-[0.98] tracking-[-0.04em]">
              I build AI systems people actually use.
            </h1>
            <p className="mt-7 max-w-[520px] text-lg leading-relaxed text-soft">
              Agent tooling, ML research platforms and the full stack products around them. I write about what I learn
              while building.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#work" className="btn-dark">
                See the work <span aria-hidden="true">⟶</span>
              </Link>
              {posts.length > 0 ? (
                <Link href="/blog" className="btn-light">
                  Read the blog
                </Link>
              ) : (
                <ContactButton className="btn-light">Get in touch</ContactButton>
              )}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/hero.webp"
            width={1152}
            height={864}
            alt="Isometric line drawing of browser windows and panels connected to a central agent node"
            className="mx-auto h-auto w-full max-w-[720px]"
          />
        </section>

        {/* Where I've worked */}
        <section className="dash-t dash-b">
          <div className="mx-auto flex max-w-page flex-col gap-5 px-6 py-8 sm:px-10 lg:flex-row lg:items-center lg:gap-12">
            <p className="max-w-[260px] shrink-0 text-sm leading-snug text-muted">
              Built with and for teams at research labs and startups.
            </p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
              {EXPERIENCE.map((name) => (
                <li key={name} className="font-display text-xl font-semibold tracking-[-0.02em] text-[#9E9E9E]">
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Selected work */}
        <section id="work" className="mx-auto max-w-page scroll-mt-8 px-6 pt-24 sm:px-10">
          <div className="mx-auto max-w-[680px] text-center">
            <h2 className="font-display text-[clamp(36px,4.2vw,56px)] font-medium leading-[1.02] tracking-[-0.04em]">Selected work</h2>
            <p className="mt-4 text-lg text-soft">AI products, ML research and apps I designed, built and shipped end to end.</p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>

          {more.length > 0 && (
            <div className="mt-10 border border-dashed border-[#BDBDBD]">
              <p className="eyebrow px-6 pt-6">More projects</p>
              <ul className="mt-3">
                {more.map((p) => {
                  const row = (
                    <span className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-6 py-4">
                      <span className="flex flex-wrap items-baseline gap-x-4">
                        <span className="font-display text-lg font-medium tracking-[-0.02em]">{p.name}</span>
                        <span className="text-[15px] text-soft">{p.tagline}</span>
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {p.kind}
                        {p.link && <span aria-hidden="true"> ⟶</span>}
                      </span>
                    </span>
                  );
                  return (
                    <li key={p.name} className="border-t border-line">
                      {p.link ? (
                        <a href={p.link} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:bg-surface">
                          {row}
                        </a>
                      ) : (
                        row
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </section>

        {/* Writing */}
        {posts.length > 0 && (
          <section id="writing" className="mx-auto max-w-page px-6 pt-24 sm:px-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-[clamp(36px,4.2vw,56px)] font-medium leading-[1.02] tracking-[-0.04em]">Writing</h2>
                <p className="mt-4 text-lg text-soft">Notes on what I learn and build, with demos.</p>
              </div>
              <Link href="/blog" className="btn-light">
                All posts <span aria-hidden="true">⟶</span>
              </Link>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}

        {/* Open to roles */}
        <section id="about" className="mx-auto max-w-page scroll-mt-8 px-6 pt-24 sm:px-10">
          <div className="flex flex-col gap-8 bg-ink px-8 py-12 text-white sm:px-12 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[640px]">
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-white/60">Open to roles</p>
              <h2 className="mt-4 font-display text-[clamp(30px,3.4vw,44px)] font-medium leading-[1.05] tracking-[-0.035em]">
                AI Engineer, Full Stack Engineer or Researcher, in Israel.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <ContactButton className="btn bg-white text-ink hover:bg-[#EDEDED]">Get in touch</ContactButton>
              {cv && (
                <a href={CV_PATH} target="_blank" rel="noopener" className="btn-outline-light">
                  Download CV
                </a>
              )}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
