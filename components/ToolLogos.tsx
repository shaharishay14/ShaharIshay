import {
  siClaude,
  siDocker,
  siFastapi,
  siModelcontextprotocol,
  siDocker,
  siNextdotjs,
  siPython,
  siPytorch,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** The tools that matter most, in display order. Kept to one row; logos from simple-icons */
const TOOLS: { icon: SimpleIcon; name?: string }[] = [
  { icon: siClaude, name: "Claude Code" },
  { icon: siModelcontextprotocol, name: "MCP" },
  { icon: siPython },
  { icon: siTypescript },
  { icon: siNextdotjs },
  { icon: siFastapi },
  { icon: siPytorch },
  { icon: siDocker },
]

export function ToolLogos() {
  return (
    <ul className="flex min-w-0 flex-nowrap items-center gap-8 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {TOOLS.map(({ icon, name }) => (
        <li
          key={icon.slug}
          className="flex shrink-0 items-center gap-2 text-ink opacity-50 transition-opacity duration-200 hover:opacity-100"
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
