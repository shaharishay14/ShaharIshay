"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const PAGES = [
  { name: "Work", href: "/#work", match: (p: string) => p === "/" },
  { name: "Writing", href: "/blog", match: (p: string) => p.startsWith("/blog") },
  { name: "About", href: "/#about", match: () => false },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Site" className="flex items-center gap-6 text-[15px] text-muted">
      {PAGES.map((page) => {
        const current = page.match(pathname);
        return (
          <Link
            key={page.name}
            href={page.href}
            aria-current={current ? "page" : undefined}
            className={cn("transition-colors hover:text-ink", current && "text-ink")}
          >
            {page.name}
          </Link>
        );
      })}
    </nav>
  );
}
