import {
  siClaude,
  siDjango,
  siDocker,
  siFastapi,
  siFigma,
  siGithub,
  siMake,
  siModelcontextprotocol,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siOllama,
  siPandas,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siSupabase,
  siTensorflow,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";

/** Platforms, languages and agent tooling, in display order. Logos from simple-icons */
const TOOLS: { icon: SimpleIcon; name?: string }[] = [
  { icon: siClaude, name: "Claude Code" },
  { icon: siModelcontextprotocol, name: "MCP" },
  { icon: siOllama },
  { icon: siN8n },
  { icon: siMake },
  { icon: siPython },
  { icon: siTypescript },
  { icon: siReact },
  { icon: siNextdotjs },
  { icon: siNodedotjs },
  { icon: siFastapi },
  { icon: siDjango },
  { icon: siPostgresql },
  { icon: siSupabase },
  { icon: siDocker },
  { icon: siVercel },
  { icon: siGithub },
  { icon: siFigma },
  { icon: siPytorch },
  { icon: siTensorflow },
  { icon: siScikitlearn },
  { icon: siPandas },
];

export function ToolLogos() {
  return (
    <ul className="flex flex-wrap items-center gap-x-8 gap-y-5">
      {TOOLS.map(({ icon, name }) => (
        <li
          key={icon.slug}
          className="flex items-center gap-2 text-ink opacity-50 transition-opacity duration-200 hover:opacity-100"
        >
          <svg role="img" viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
            <path d={icon.path} />
          </svg>
          <span className="font-display text-[15px] font-medium tracking-[-0.01em]">{name ?? icon.title}</span>
        </li>
      ))}
    </ul>
  );
}
