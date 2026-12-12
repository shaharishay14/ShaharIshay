"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { AddProjectModal } from "@/components/AddProjectModal";
import { EditProjectModal } from "@/components/EditProjectModal";
import { projects, type Project } from "@/data/projects";
import { projectsFileSource } from "@/lib/projects-code";

const iconButton =
  "flex h-9 w-9 items-center justify-center border border-line bg-bg text-ink transition-colors hover:border-ink disabled:opacity-40";

/** Add, edit and delete projects. Only shows when ?mode= matches NEXT_PUBLIC_MODE_URL */
export function AdminBar() {
  const searchParams = useSearchParams();
  const adminSecret = process.env.NEXT_PUBLIC_MODE_URL;
  const isAdmin = !!adminSecret && searchParams.get("mode") === adminSecret;

  const [selected, setSelected] = useState(projects[0]?.name ?? "");
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);

  if (!isAdmin) return null;
  const current = projects.find((p) => p.name === selected);

  const handleDelete = (name: string) => {
    if (!confirm(`Delete project "${name}"? This will generate the updated projects file for you to copy.`)) return;
    const code = projectsFileSource(projects.filter((p) => p.name !== name));
    navigator.clipboard
      .writeText(code)
      .then(() => alert("The updated projects file is on your clipboard. Replace the whole of data/projects.ts with it."))
      .catch(() => {
        console.log(code);
        alert("Couldn't copy. The updated projects file is in the console.");
      });
  };

  return (
    <>
      <span className="flex items-center gap-2 text-sm">
        <button type="button" onClick={() => setAdding(true)} className="flex h-9 items-center gap-1.5 border border-line px-3 hover:border-ink">
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
        <select
          value={selected}
          onChange={(e) => setSelected(e.target.value)}
          aria-label="Project to edit"
          className="h-9 border border-line bg-bg px-2 font-mono text-xs"
        >
          {projects.map((p) => (
            <option key={p.name}>{p.name}</option>
          ))}
        </select>
        <button type="button" disabled={!current} onClick={() => current && setEditing(current)} aria-label={`Edit ${selected}`} className={iconButton}>
          <Pencil className="h-3.5 w-3.5" />
        </button>
        <button type="button" disabled={!current} onClick={() => handleDelete(selected)} aria-label={`Delete ${selected}`} className={iconButton}>
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </span>
      <AddProjectModal isOpen={adding} onClose={() => setAdding(false)} />
      {editing && <EditProjectModal isOpen={!!editing} onClose={() => setEditing(null)} project={editing} allProjects={projects} />}
    </>
  );
}
