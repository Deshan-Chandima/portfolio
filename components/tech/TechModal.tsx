"use client";

import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectItem, type TechItem } from "@/data/portfolio";
import { Modal } from "../ui/Modal";

interface TechModalProps {
  tech: TechItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function TechModal({ tech, onClose, onSelectProject }: TechModalProps) {
  if (!tech) {
    return (
      <Modal open={false} onClose={onClose} ariaLabel="Technology details">
        <div />
      </Modal>
    );
  }

  const linkedProjects = PROJECTS.filter((p) => tech.projectIds.includes(p.id));

  return (
    <Modal
      open={Boolean(tech)}
      onClose={onClose}
      maxWidth="max-w-2xl"
      ariaLabel={`${tech.name} details`}
    >
      <div className="p-6 md:p-9">
        <div className="flex items-center gap-3 mb-4 pr-10">
          <div className="w-11 h-11 rounded-xl border border-[var(--border-strong)] bg-[var(--pill-bg)] text-[var(--pill-fg)] flex items-center justify-center font-mono-label text-xs font-medium">
            {tech.shortLabel}
          </div>
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)]">
              {tech.category}
            </p>
            <p className="text-xs text-[var(--fg-muted)]">{tech.subtitle}</p>
          </div>
        </div>

        <h3 className="font-serif-display italic text-5xl text-[var(--fg)] tracking-tight leading-none">
          {tech.name}
        </h3>
        <p className="mt-4 text-sm md:text-base text-[var(--fg-muted)] leading-relaxed">
          {tech.description}
        </p>

        <div className="mt-5 font-mono-label text-[10px] text-[var(--fg-dim)] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2">
          $ {tech.command}
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border)]">
          <p className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-4">
            Linked projects ({linkedProjects.length})
          </p>

          {linkedProjects.length === 0 ? (
            <p className="text-sm text-[var(--fg-muted)]">
              Used in coursework, internal experiments, and upcoming builds.
            </p>
          ) : (
            <div className="space-y-3">
              {linkedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProject(proj);
                  }}
                  className="group w-full flex items-center gap-4 p-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] transition-all text-left cursor-pointer"
                >
                  <div className="w-20 h-14 rounded-lg overflow-hidden shrink-0 border border-[var(--border)] bg-zinc-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)]">
                      {proj.index} · {proj.category}
                    </div>
                    <div className="font-serif-display italic text-2xl text-[var(--fg)] truncate">
                      {proj.title}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[var(--fg-dim)] group-hover:text-[var(--fg)] transition-colors shrink-0 mr-1" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}
