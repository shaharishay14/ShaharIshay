import fs from "fs";
import path from "path";

export const SITE_NAME = "Shahar Ishay";
export const SITE_DESCRIPTION =
  "Shahar Ishay, AI and full stack engineer. Agent tooling, ML research platforms and the products around them, plus notes on what I learn while building.";

export const SOCIALS = [
  { name: "X", url: "https://x.com/shahar_ishay14" },
  { name: "GitHub", url: "https://github.com/shaharishay14" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/shahar-ishay-831762303/" },
] as const;

/** Public URL of the site, for RSS and social cards. Set NEXT_PUBLIC_SITE_URL in production */
export function siteUrl(): string | undefined {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : undefined;
}

/** The "Download CV" buttons only show once public/cv.pdf exists */
export const CV_PATH = "/cv.pdf";
export function hasCv() {
  return fs.existsSync(path.join(process.cwd(), "public", "cv.pdf"));
}
