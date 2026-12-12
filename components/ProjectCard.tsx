import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Home page card: number, kind, name, summary and tags */
export function ProjectCard({ project, index, className }: { project: Project; index: number; className?: string }) {
  const body = (
    <div className="flex h-full flex-col gap-3 p-7">
      <span className="flex items-center justify-between font-mono text-xs text-muted">
        <span>{String(index).padStart(2, "0")}</span>
        {project.kind && <span>{project.kind}</span>}
      </span>
      <span className="mt-6 flex items-center justify-between gap-3">
        <span className="font-display text-[30px] font-medium leading-tight tracking-[-0.03em]">{project.name}</span>
        {project.link && (
          <span aria-hidden="true" className="text-xl text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink">
            ⟶
          </span>
        )}
      </span>
      <span className="text-base leading-normal text-soft">{project.summary ?? project.description}</span>
      {project.tags && project.tags.length > 0 && (
        <span className="mt-auto flex flex-wrap gap-2 pt-3">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </span>
      )}
    </div>
  );

  const classes = cn("group block border border-line bg-bg transition-colors hover:border-ink", className);
  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className={classes}>
      {body}
    </a>
  ) : (
    <div className={classes}>{body}</div>
  );
}
