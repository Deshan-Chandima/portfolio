"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { EXPERTISE, PROJECTS, type ProjectItem } from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

interface ExpertiseProps {
  onOpenContact: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function Expertise({ onOpenContact, onSelectProject }: ExpertiseProps) {
  const [openIndex, setOpenIndex] = useState<string>("01");

  return (
    <section
      id="expertise"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="03 / Expertise & Capabilities"
          lead="How I bring"
          italic="ideas"
          tail="to life"
          rightSlot={
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--pill-bg)] hover:text-[var(--pill-fg)] text-xs font-mono-label uppercase tracking-wider transition-all cursor-pointer"
            >
              <span>Discuss a project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          }
        />

        <div className="border-t border-[var(--border)]">
          {EXPERTISE.map((item) => {
            const isOpen = openIndex === item.index;
            const featuredProject = PROJECTS.find(
              (p) => p.id === item.featuredProjectId
            );

            return (
              <div
                key={item.index}
                className="group relative border-b border-[var(--border)] overflow-hidden"
              >
                {/* Hover inverted marquee sweep for collapsed rows (video frames 34–35) */}
                {!isOpen && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 flex items-center overflow-hidden bg-[var(--marquee-invert-bg)] text-[var(--marquee-invert-fg)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="flex w-max animate-marquee-fast items-center gap-10 pr-10">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div
                          key={i}
                          className="flex items-center gap-6 whitespace-nowrap"
                        >
                          <span className="font-mono-label text-xs uppercase tracking-[0.2em] opacity-60">
                            {item.index}
                          </span>
                          <span className="font-serif-display text-3xl md:text-4xl tracking-tight">
                            {item.title}{" "}
                            <span className="italic">{item.italicWord}</span>
                          </span>
                          {featuredProject && (
                            <span className="w-16 h-9 rounded-md overflow-hidden border border-black/15 shrink-0 inline-block">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={featuredProject.image}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? "" : item.index)}
                  aria-expanded={isOpen}
                  className="relative w-full flex items-center justify-between gap-4 py-7 md:py-9 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 md:gap-8 min-w-0">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[var(--fg-dim)] shrink-0">
                      {item.index}
                    </span>
                    <h3 className="font-serif-display text-3xl sm:text-4xl md:text-5xl text-[var(--fg)] tracking-tight leading-none truncate">
                      {item.title}{" "}
                      <span className="italic font-normal">
                        {item.italicWord}
                      </span>
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden lg:flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-wider text-[var(--fg-dim)]">
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <span className="w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--fg)] transition-colors">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-9 pt-1 pl-0 md:pl-14">
                        <div className="md:col-span-7">
                          <p className="text-sm md:text-base text-[var(--fg-muted)] leading-relaxed max-w-2xl">
                            {item.summary}
                          </p>
                          <p className="mt-6 font-mono-label text-[10px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-3">
                            Core Deliverables
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {item.deliverables.map((d) => (
                              <div
                                key={d}
                                className="flex items-center gap-2 text-xs md:text-sm text-[var(--fg)]"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--fg-dim)] shrink-0" />
                                <span>{d}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {featuredProject && (
                          <div className="md:col-span-5 flex items-end md:justify-end">
                            <button
                              type="button"
                              onClick={() => onSelectProject(featuredProject)}
                              className="group/proof w-full max-w-sm flex items-center gap-3.5 p-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:border-[var(--border-strong)] transition-all text-left cursor-pointer"
                            >
                              <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0 border border-[var(--border)] bg-zinc-950">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={featuredProject.image}
                                  alt={featuredProject.title}
                                  className="w-full h-full object-cover group-hover/proof:scale-105 transition-transform duration-500"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)]">
                                  Featured Proof · {featuredProject.index}
                                </div>
                                <div className="font-serif-display italic text-xl text-[var(--fg)] truncate">
                                  {featuredProject.title}
                                </div>
                                <div className="inline-flex items-center gap-1 text-[10px] font-mono-label uppercase tracking-wider text-[var(--fg-muted)] mt-0.5">
                                  <span>Inspect Case Study</span>
                                  <ArrowUpRight className="w-3 h-3" />
                                </div>
                              </div>
                            </button>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
