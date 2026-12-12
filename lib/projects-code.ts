import type { Project } from "@/data/projects";

/** Full contents of data/projects.ts for the given projects (used by admin mode). Keep the header in step with that file. */
export function projectsFileSource(projects: Project[]) {
  return `export type MetricType = "velocity" | "traffic" | "none";

export interface ProjectMetrics {
  type: MetricType;
  data: number[];
  label?: string;
  subtitle?: string;
}

/** Project groups, in display order */
export const SECTIONS = ["AI Products", "ML & Research", "Apps & Products", "Client Work"] as const;
export type Section = (typeof SECTIONS)[number];

export interface Project {
  name: string;
  description: string;
  status: "Live" | "Beta" | "Coming Soon" | "Development" | "Open Source";
  /** Which group the project belongs to */
  section: Section;
  /** Position in "Selected work" on the home page (1 = first). Projects without it go in the "More projects" list */
  featured?: number;
  /** Small label above the name, e.g. "AI product · open source" */
  kind?: string;
  /** One or two sentences for the home page card; falls back to \`description\` */
  summary?: string;
  /** Short tech tags shown on the card */
  tags?: string[];
  /** Card illustration (path under public/, no leading slash), e.g. "illustrations/wraithd.png" */
  illustration?: string;
  link?: string;
  /** Short line shown in the "More projects" list */
  tagline?: string;
  /** Project icon or logo (path under public/, no leading slash). Not shown by the current design */
  icon?: string;
  /** Legacy, not shown by the current design */
  iconStyle?: "app" | "tint";
  /** Legacy, not shown by the current design */
  colors?: [string, string];
  /** Legacy, not shown by the current design */
  image?: string;
  metrics?: ProjectMetrics;
}

export const projects: Project[] = ${JSON.stringify(projects, null, 2)};
`;
}
