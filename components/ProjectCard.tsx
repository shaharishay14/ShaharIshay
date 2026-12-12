import type { Project } from "@/data/projects";

/** Home page card: illustration on top, then kind, name, summary and tags */
export function ProjectCard({ project }: { project: Project }) {
  const body = (
    <>
      <div className={`relative aspect-[4/3] w-full overflow-hidden border-b border-dashed border-dash ${project.illustration ? "bg-white" : "bg-surface"}`}>
        {project.illustration ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/${project.illustration}`}
            alt=""
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="font-display text-[56px] font-medium tracking-[-0.04em] text-[#D9D9D9]">{project.name}</span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        {project.kind && <span className="font-mono text-xs text-muted">{project.kind}</span>}
        <span className="flex items-center justify-between gap-3">
          <span className="font-display text-[28px] font-medium leading-tight tracking-[-0.03em]">{project.name}</span>
          {project.link && (
            <span aria-hidden="true" className="text-xl text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink">
              ⟶
            </span>
          )}
        </span>
        <span className="text-base leading-normal text-soft">{project.summary ?? project.description}</span>
        {project.tags && project.tags.length > 0 && (
          <span className="mt-1.5 flex flex-wrap gap-2">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </span>
        )}
      </div>
    </>
  );

  const className = "group flex flex-col border border-line bg-bg transition-colors hover:border-ink";
  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}
