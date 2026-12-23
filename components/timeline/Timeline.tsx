"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { EXPERIENCES, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { scrollToSection } from "../SmoothScroll";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "@/lib/utils";

interface TimelineProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Timeline({ onSelectProject }: TimelineProps) {
  const [activeIndex, setActiveIndex] = useState("01");

  const jumpTo = (index: string, id: string) => {
    setActiveIndex(index);
    scrollToSection(`exp-${id}`);
  };

  return (
    <section
      id="timeline"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-[var(--border)]"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="05 / Experience & Career Timeline"
          lead="Career"
          italic="timeline"
          description="Roles spanning startup co-founding at Syntechcraft and software engineering internship at the Department of Examination Sri Lanka."
          rightSlot={
            <div className="flex items-center gap-1.5">
              {EXPERIENCES.map((exp) => (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => jumpTo(exp.index, exp.id)}
                  className={cn(
                    "w-9 h-9 rounded-full font-mono-label text-[11px] border transition-all cursor-pointer",
                    activeIndex === exp.index
                      ? "bg-[var(--pill-bg)] text-[var(--pill-fg)] border-transparent"
                      : "border-[var(--border)] text-[var(--fg-muted)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  )}
                >
                  {exp.index}
                </button>
              ))}
            </div>
          }
        />

        <div className="space-y-8 md:space-y-12 pb-10">
          {EXPERIENCES.map((exp, idx) => {
            const linkedProjects = PROJECTS.filter((p) =>
              exp.linkedProjectIds.includes(p.id)
            );
            const stickyTop = 104 + idx * 24;

            return (
              <motion.article
                key={exp.id}
                id={`exp-${exp.id}`}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                onViewportEnter={() => setActiveIndex(exp.index)}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ top: `${stickyTop}px` }}
                className="md:sticky rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-7 sm:p-9 md:p-11 shadow-[0_-10px_40px_rgba(0,0,0,0.28)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)]">
                    {exp.index} /{" "}
                    {EXPERIENCES.length.toString().padStart(2, "0")} ·{" "}
                    {exp.employmentType}
                  </span>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)]">
                    {exp.period} · {exp.duration}
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline gap-3">
                  <h3 className="font-serif-display italic text-4xl sm:text-5xl text-[var(--fg)] tracking-tight leading-[1.02]">
                    {exp.company}
                  </h3>
                  {exp.companyUrl && (
                    <a
                      href={exp.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-label text-[10px] uppercase tracking-wider text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors"
                    >
                      <span>Website</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <p className="mt-2 text-base md:text-lg text-[var(--fg-muted)] font-light">
                  {exp.role}{" "}
                  <span className="text-[var(--fg-dim)]">
                    · {exp.location}
                  </span>
                </p>

                <ul className="mt-6 space-y-2.5 max-w-2xl">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm md:text-[15px] text-[var(--fg-muted)] leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {exp.focus.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-label text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {linkedProjects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3">
                      {linkedProjects.slice(0, 2).map((p) => (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => onSelectProject(p)}
                          className="inline-flex items-center gap-1 font-mono-label text-[10px] uppercase tracking-wider text-[var(--fg)] hover:underline cursor-pointer"
                        >
                          <span>{p.title.split(" ")[0]}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
