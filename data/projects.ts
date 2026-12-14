export type MetricType = "velocity" | "traffic" | "none";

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
  /** Position in "Selected work" on the home page (1 = first). Projects without it are not shown there */
  featured?: number;
  /** Small label above the name, e.g. "AI product · open source" */
  kind?: string;
  /** One or two sentences for the home page card; falls back to `description` */
  summary?: string;
  /** Short tech tags shown on the card */
  tags?: string[];
  link?: string;
  /** Short one-line description */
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

export const projects: Project[] = [
  {
    name: "Bagheera",
    description:
      "Browser control room for PANTHER, a computational-pathology model: from raw whole-slide images to trained models and inference, no terminal needed. Built with Sheba Medical Center, where researchers use it today.",
    tagline: "Pathology ML, no terminal required",
    status: "Live",
    section: "ML & Research",
    featured: 3,
    kind: "ML research · Sheba Medical Center",
    summary: "Browser control room for PANTHER, a pathology model: slides to trained models, no terminal.",
    tags: ["FastAPI", "React", "PyTorch"],
    link: "https://github.com/shaharishay14/Bagheera",
    icon: "projects/bagheera.png",
    colors: ["#3A3D46", "#16171B"],
  },
  {
    name: "Stock Prediction",
    description:
      "XGBoost and LSTM models forecasting price direction at four horizons, from one day to six months, combining technical indicators with live news sentiment.",
    tagline: "ML price forecasting",
    status: "Live",
    section: "ML & Research",
    kind: "ML",
    link: "https://github.com/shaharishay14/Stock-Prediction",
    colors: ["#4C82FF", "#1E3FA8"],
    metrics: {
      type: "velocity",
      data: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24],
      label: "26 Features",
      subtitle: "Technicals + news sentiment",
    },
  },
  {
    name: "wraithd",
    description:
      "Self-hosted AI agent harness on OpenAI, Anthropic or local Ollama models, connected to apps over MCP. Six safety guards live in code, not prompts, and a 16-task eval suite with cross-vendor LLM judges benchmarks every model.",
    tagline: "Open-source AI agent harness",
    status: "Open Source",
    section: "AI Products",
    featured: 1,
    kind: "AI product · open source",
    summary: "Self-hosted agent harness over MCP, with six safety guards in code and a 16-task eval suite.",
    tags: ["Python", "MCP", "Evals"],
    link: "https://github.com/shaharishay14/wraithd",
    icon: "projects/wraithd.png",
    iconStyle: "tint",
    colors: ["#2B2F3A", "#0B0D12"],
  },
  {
    name: "Seiton",
    description:
      "An AI assistant for every project. Tell it what you need in your own words; it adds tasks, moves deadlines and turns meetings into action items.",
    tagline: "Your AI assistant for every project",
    status: "Coming Soon",
    section: "AI Products",
    featured: 6,
    kind: "AI product · coming soon",
    summary: "An AI assistant for every project: tasks, deadlines and meeting action items in plain words.",
    tags: ["Next.js", "LLM"],
    link: "https://useseiton.com",
    icon: "projects/seiton.png",
    colors: ["#C9B8FF", "#8FD8EC"],
  },
  {
    name: "Agent Studio",
    description:
      "Create AI agents in plain language, connect them to 30+ apps like Gmail, Slack and GitHub, chat with them in real time, and automate them with scheduled or event-based workflows.",
    tagline: "Build and automate AI agents",
    status: "Open Source",
    section: "AI Products",
    kind: "AI product · open source",
    summary: "Create agents in plain language, connect 30+ apps and automate them with workflows.",
    tags: ["Python", "Workflows"],
    link: "https://github.com/shaharishay14/agent-studio",
    icon: "projects/agent-studio.svg",
    iconStyle: "tint",
    colors: ["#8B5CF6", "#4C1D95"],
  },
  {
    name: "Agent Fleet",
    description:
      "Coordinator, managers and parallel Claude Code workers, each in its own git worktree, running 22 projects. The manager layer cuts tokens ~21% at the same pass rate; 94% of tasks pass checks first try.",
    tagline: "Multi-agent orchestration for Claude Code",
    status: "Open Source",
    section: "AI Products",
    featured: 4,
    kind: "AI tooling · open source",
    summary: "Coordinator, managers and parallel Claude Code workers running 22 projects. 21% fewer tokens.",
    tags: ["Claude Code", "Git worktrees"],
    link: "https://github.com/shaharishay14/agent-kit",
    icon: "projects/agent-kit.svg",
    iconStyle: "tint",
    colors: ["#F2A65A", "#C2410C"],
  },
  {
    name: "MCP Switcher",
    description:
      "MCP Account Switcher is a TypeScript MCP gateway that holds many accounts per tool and routes each agent call to the right one, with a per-tool active account plus per-call overrides, namespaced tools, OAuth PKCE login and tokens kept in the OS keychain. Write tools require a named account. 79 tests run in CI, and it switches live between three Supabase orgs with no reconnect.",
    tagline: "Many accounts per tool, one MCP gateway",
    status: "Development",
    section: "AI Products",
    featured: 5,
    kind: "AI tooling · in development",
    summary: "MCP gateway that holds many accounts per tool and routes each agent call to the right one.",
    tags: ["TypeScript", "MCP", "OAuth"],
    link: "https://github.com/shaharishay14/mcp-account-switcher",
  },
  {
    name: "SuperSave",
    description:
      "Build a shopping list and SuperSave shows which of Israel's major grocery chains has your whole basket cheapest, in stores and online. An LLM assistant and receipt parsing track spending and surface deals that fit you.",
    tagline: "Find where your basket is cheapest",
    status: "Live",
    section: "Apps & Products",
    featured: 2,
    kind: "Product · live",
    summary: "Shows which Israeli grocery chain has your whole basket cheapest, with an LLM assistant.",
    tags: ["React Native", "LLM"],
    link: "https://supersave-ai.com",
    icon: "projects/supersave.png",
    iconStyle: "tint",
    colors: ["#22C46E", "#0B8A4A"],
    metrics: {
      type: "traffic",
      data: [120, 190, 150, 100, 300, 380, 450, 380, 600, 900, 750, 1200],
      label: "1.2k API Req/day",
      subtitle: "Growing",
    },
  },
  {
    name: "SlabbedMRR",
    description:
      "Turns a startup's verified revenue into a collectible graded card, with a new themed edition every month. Connect a payment provider with a read-only key and mint your card.",
    tagline: "Verified MRR, slabbed",
    status: "Live",
    section: "Apps & Products",
    kind: "Product",
    link: "https://slabbedmrr.com",
    icon: "projects/slabbedmrr.png",
    colors: ["#3BA8FF", "#0B5ED7"],
  },
  {
    name: "Nonchalife",
    description:
      "A habit tracker for iPhone. Tap the card when it's done and get on with your day.",
    tagline: "Habits, done nonchalantly",
    status: "Live",
    section: "Apps & Products",
    kind: "iOS app",
    link: "https://nonchalife.com",
    icon: "projects/nonchalife.png",
    iconStyle: "app",
    colors: ["#E3F59A", "#B9D84A"],
  },
  {
    name: "Bloom",
    description: "A Zen step tracker. Watch your plant bloom as you walk",
    tagline: "A zen step tracker",
    status: "Beta",
    section: "Apps & Products",
    kind: "App",
    link: "https://github.com/shaharishay14/Bloom",
    icon: "projects/bloom.png",
    iconStyle: "app",
    colors: ["#FFC2D1", "#F27A9B"],
    metrics: {
      type: "velocity",
      data: [
        0, 10000, 60000, 30000, 40000, 20000, 60000, 30000, 80000, 90000,
        100000, 110000,
      ],
      label: "100K+ Steps Counted",
      subtitle: "And Going Strong.",
    },
  },
  {
    name: "NEXT Production",
    description:
      "Website for NEXT, a music festival production company behind shows with international DJs: events, artists, news and an admin panel to manage it all.",
    tagline: "Festival production website",
    status: "Live",
    section: "Client Work",
    kind: "Client work",
    link: "https://next-prod.com",
    icon: "projects/next-production.svg",
    iconStyle: "app",
    colors: ["#5B5B66", "#111114"],
  },
  {
    name: "Fishi HaGadol",
    description:
      "Official website for Fishi HaGadol, a pioneer of Israeli hip-hop and dancehall: upcoming shows, booking, merch shop and videos, in Hebrew.",
    tagline: "Artist website",
    status: "Live",
    section: "Client Work",
    kind: "Client work",
    link: "https://fishihagdol.com",
    icon: "projects/fishi-hagadol.svg",
    iconStyle: "app",
    colors: ["#3A2E1E", "#0E0C09"],
  },
];
