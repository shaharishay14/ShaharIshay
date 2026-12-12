import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { NavLinks } from "@/components/NavLinks";
import { ContactButton } from "@/components/ContactButton";
import { CV_PATH, SOCIALS, hasCv } from "@/lib/site";

const github = SOCIALS.find((s) => s.name === "GitHub")!;

/** Logo, page links, GitHub, contact and CV. `children` are extra items (admin controls on the home page) */
export function SiteHeader({ children }: { children?: React.ReactNode }) {
  const cv = hasCv();
  return (
    <header className="border-b border-line bg-bg">
      <div className="mx-auto flex max-w-page flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5 sm:px-10">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Shahar Ishay, home">
            <LogoMark />
            <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">Shahar Ishay</span>
          </Link>
          <div className="hidden md:block">
            <NavLinks />
          </div>
        </div>
        <div className="flex items-center gap-5 text-[15px]">
          {children}
          <a
            href={github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden text-muted transition-colors hover:text-ink sm:inline"
          >
            GitHub
          </a>
          <ContactButton className="text-muted transition-colors hover:text-ink">Contact</ContactButton>
          {cv && (
            <a href={CV_PATH} target="_blank" rel="noopener" className="btn-light h-10 px-4 text-sm">
              Download CV
            </a>
          )}
        </div>
        <div className="w-full md:hidden">
          <NavLinks />
        </div>
      </div>
    </header>
  );
}
