"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  Github,
  Globe,
  Layers,
} from "lucide-react";
import { useEffect, useState } from "react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Modal } from "../ui/Modal";
import { cn } from "@/lib/utils";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [copiedClone, setCopiedClone] = useState(false);

  useEffect(() => {
    setSlideIndex(0);
    setCopiedClone(false);
  }, [project?.id]);

  if (!project) {
    return (
      <Modal open={false} onClose={onClose} ariaLabel="Project case study">
        <div />
      </Modal>
    );
  }

  const currentPos = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    PROJECTS[(currentPos - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentPos + 1) % PROJECTS.length];
  const activeSlide = project.gallery[slideIndex] ?? project.gallery[0];
  const hasLive = project.liveUrl && project.liveUrl !== "#";
  const hasGithub = project.githubUrl && project.githubUrl !== "#";
  const cloneUrl = project.githubUrl.endsWith(".git")
    ? project.githubUrl
    : `${project.githubUrl}.git`;

  const stepSlide = (delta: number) => {
    setSlideIndex(
      (prev) => (prev + delta + project.gallery.length) % project.gallery.length
    );
  };

  const copyClone = async () => {
    if (!hasGithub) return;
    try {
      await navigator.clipboard.writeText(`git clone ${cloneUrl}`);
      setCopiedClone(true);
      setTimeout(() => setCopiedClone(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <Modal
      open={Boolean(project)}
      onClose={onClose}
      maxWidth="max-w-4xl"
      ariaLabel={`${project.title} case study`}
    >
      <div className="p-6 md:p-9 clear-none">
        <div className="pr-10">
          <div className="flex flex-wrap items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-3">
            <span>
              {project.index} / {project.category}
            </span>
            <span>·</span>
            <span>{project.status}</span>
          </div>
          <h3 className="font-serif-display italic text-4xl sm:text-5xl md:text-6xl leading-[0.98] tracking-tight text-[var(--fg)]">
            {project.title}
          </h3>
          <p className="mt-2 text-sm text-[var(--fg-muted)]">{project.role}</p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-widest px-3 py-1 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)]">
              <Layers className="w-3 h-3" />
              Case Study
            </span>
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--fg)] transition-colors"
              >
                <Globe className="w-3 h-3" />
                Live Demo
              </a>
            )}
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors"
              >
                <Github className="w-3 h-3" />
                Source Code
              </a>
            )}
          </div>
        </div>

        {/* Interactive Gallery Carousel */}
        <div className="mt-7">
          <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[var(--border-strong)] bg-zinc-950">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${project.id}-${slideIndex}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full relative"
              >
                {activeSlide.mode === "architecture" ? (
                  <div className="w-full h-full flex flex-col justify-center items-center p-6 md:p-10 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_70%),#09090b] text-white">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-zinc-400 mb-6">
                      System Stack Flow
                    </span>
                    <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-2xl">
                      {project.tech.map((node, i) => (
                        <div key={node} className="flex items-center gap-2.5">
                          <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-center backdrop-blur-md">
                            <div className="font-mono-label text-[8px] uppercase tracking-[0.2em] text-zinc-400 mb-0.5">
                              0{i + 1}
                            </div>
                            <div className="font-serif-display italic text-xl">
                              {node}
                            </div>
                          </div>
                          {i < project.tech.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                          )}
                        </div>
                      ))}
                    </div>
                    <p className="mt-6 text-xs md:text-sm text-zinc-400 text-center max-w-md">
                      {activeSlide.subtitle}
                    </p>
                  </div>
                ) : (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={`${project.title} — ${activeSlide.caption}`}
                      className={cn(
                        "w-full h-full transition-transform duration-500",
                        project.id === "amy-bot"
                          ? "object-contain p-10 bg-[#101116]"
                          : "object-cover object-top",
                        activeSlide.mode === "detail-zoom" &&
                          project.id !== "amy-bot" &&
                          "scale-150 origin-[55%_40%] contrast-105"
                      )}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-3 left-4 right-14 pointer-events-none">
              <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-white/90">
                {activeSlide.caption}
              </div>
              <div className="text-xs text-white/65">{activeSlide.subtitle}</div>
            </div>

            <button
              type="button"
              onClick={() => stepSlide(-1)}
              aria-label="Previous slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => stepSlide(1)}
              aria-label="Next slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 border border-white/15 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2.5">
            {project.gallery.map((slide, idx) => (
              <button
                key={slide.caption}
                type="button"
                onClick={() => setSlideIndex(idx)}
                className={cn(
                  "text-left p-2.5 rounded-xl border transition-all cursor-pointer",
                  idx === slideIndex
                    ? "border-[var(--border-strong)] bg-[var(--surface-hover)]"
                    : "border-[var(--border)] bg-[var(--surface)] opacity-70 hover:opacity-100"
                )}
              >
                <div className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[var(--fg-dim)] truncate">
                  {slide.caption}
                </div>
                <div className="text-[11px] text-[var(--fg-muted)] truncate mt-0.5">
                  {slide.subtitle}
                </div>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-7 text-sm md:text-base text-[var(--fg-muted)] leading-relaxed">
          {project.description}
        </p>

        {/* Git clone command strip */}
        {hasGithub && (
          <button
            type="button"
            onClick={copyClone}
            className="mt-5 w-full flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] px-4 py-3 font-mono-label text-[11px] text-[var(--fg-muted)] transition-colors cursor-pointer text-left"
          >
            <span className="truncate">
              <span className="text-[var(--fg-dim)] mr-2">$</span>
              git clone {cloneUrl}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[var(--fg)] shrink-0">
              {copiedClone ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </span>
          </button>
        )}

        {/* Challenge & Solution */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h4 className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-2.5">
              The Challenge
            </h4>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              {project.challenge}
            </p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <h4 className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-2.5">
              The Solution
            </h4>
            <p className="text-sm text-[var(--fg-muted)] leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h4 className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-3">
            Key Capabilities
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-[var(--fg)]"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Prev / Next */}
        <div className="mt-8 pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{prevProject.title}</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="inline-flex items-center gap-2 text-xs font-mono-label uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer"
          >
            <span>{nextProject.title}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </Modal>
  );
}
