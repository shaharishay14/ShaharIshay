import { SOCIALS } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:px-10">
        <span>© {new Date().getFullYear()} Shahar Ishay</span>
        <div className="flex items-center gap-6">
          {SOCIALS.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              {s.name}
            </a>
          ))}
          <a href="/rss.xml" className="transition-colors hover:text-ink">
            RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
