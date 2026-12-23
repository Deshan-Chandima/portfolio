"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "@/lib/utils";

interface WorkProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Work({ onSelectProject }: WorkProps) {
  const [filter, setFilter] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(
    () =>
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === filter),
    [filter]
  );

  return (
    <section
      id="work"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="01 / Selected Work"
          lead="Featured"
          italic="case studies"
          description="Click any project to inspect its architecture, problem statement, live link, and source repository."
          rightSlot={
            <div className="inline-flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--fg-dim)] px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)]">
              <Sparkles className="w-3 h-3" />
              <span>{PROJECTS.length} Projects</span>
            </div>
          }
        />

        {/* SynTechCraft attribution note */}
        <div className="mb-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 text-xs md:text-sm text-[var(--fg-muted)] leading-relaxed">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--fg)] mr-2">
            Note:
          </span>
          {PROFILE.startupNoteLead}{" "}
          <a
            href={PROFILE.startupUrl}
            target="_blank"
            rel="noreferrer"
            className="text-[var(--fg)] underline underline-offset-4 hover:opacity-80 transition-opacity"
          >
            {PROFILE.startupName}
          </a>
          . {PROFILE.startupNoteTail}
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap items-center gap-2 mb-10 md:mb-12">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "relative px-4 py-1.5 rounded-full text-xs font-mono-label uppercase tracking-wider border transition-colors cursor-pointer",
                  active
                    ? "text-[var(--pill-fg)] border-transparent"
                    : "text-[var(--fg-muted)] border-[var(--border)] bg-[var(--surface)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--pill-bg)] -z-10"
                  />
                )}
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const hasLive = project.liveUrl && project.liveUrl !== "#";
              const hasGithub = project.githubUrl && project.githubUrl !== "#";

              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 30, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: (idx % 4) * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelectProject(project);
                    }
                  }}
                  className="group relative flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden hover:border-[var(--border-strong)] transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950 border-b border-[var(--border)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className={cn(
                        "w-full h-full transition-transform duration-700 ease-out group-hover:scale-105",
                        project.id === "amy-bot"
                          ? "object-contain p-10 bg-[#101116]"
                          : "object-cover object-top"
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />

                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full bg-black/60 text-white/90 backdrop-blur-md border border-white/15">
                        {project.index} — {project.category}
                      </span>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-black/60 text-emerald-300 backdrop-blur-md border border-white/15 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {project.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col flex-1 p-6 md:p-7">
                    <div className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[var(--fg-dim)] mb-2.5">
                      {project.role}
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif-display italic text-3xl md:text-[2.15rem] text-[var(--fg)] tracking-tight leading-tight">
                        {project.title}
                      </h3>
                      <span className="shrink-0 mt-1 w-9 h-9 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--fg-muted)] group-hover:bg-[var(--pill-bg)] group-hover:text-[var(--pill-fg)] group-hover:border-transparent transition-all">
                        <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>

                    <p className="mt-3 text-sm text-[var(--fg-muted)] leading-relaxed flex-1">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-3"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {hasLive && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg)] hover:opacity-75 transition-opacity"
                          >
                            <Globe className="w-3 h-3" />
                            <span>Live</span>
                          </a>
                        )}
                        {hasGithub && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
                          >
                            <Github className="w-3 h-3" />
                            <span>Code</span>
                          </a>
                        )}
                      </div>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--fg-dim)] group-hover:text-[var(--fg)] transition-colors">
                        Case Study →
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
