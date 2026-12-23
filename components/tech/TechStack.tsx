"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import {
  SKILL_CATEGORIES,
  TECH_STACK,
  type SkillCategoryKey,
  type TechItem,
} from "@/data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { cn } from "@/lib/utils";

type Tab = "All" | SkillCategoryKey;

interface TechStackProps {
  onSelectTech: (tech: TechItem) => void;
}

export function TechStack({ onSelectTech }: TechStackProps) {
  const [activeTab, setActiveTab] = useState<Tab>("Frontend");

  const tabs: Tab[] = ["All", ...SKILL_CATEGORIES];

  const filtered = useMemo(() => {
    if (activeTab === "All") return TECH_STACK;
    return TECH_STACK.filter((t) => t.category === activeTab);
  }, [activeTab]);

  const countFor = (tab: Tab) => {
    if (tab === "All") return TECH_STACK.length;
    return TECH_STACK.filter((t) => t.category === tab).length;
  };

  const activeCommand =
    activeTab === "All"
      ? "./skills --interactive --display-all"
      : filtered[0]?.command;

  const marqueeItems = [...TECH_STACK.slice(0, 14), ...TECH_STACK.slice(0, 14)];

  return (
    <section
      id="tech"
      className="relative py-24 md:py-32 border-t border-[var(--border)] overflow-hidden"
    >
      {/* Infinite icon marquee strip */}
      <div className="marquee-pause relative w-full border-y border-[var(--border)] py-5 mb-20 overflow-hidden bg-[var(--surface)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-[var(--bg)] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-[var(--bg)] to-transparent"
        />
        <div className="flex w-max animate-marquee-slow gap-10 pr-10">
          {marqueeItems.map((tech, idx) => (
            <button
              key={`${tech.key}-${idx}`}
              type="button"
              onClick={() => onSelectTech(tech)}
              className="group flex items-center gap-3 text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="w-9 h-9 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] group-hover:border-[var(--border-strong)] flex items-center justify-center font-mono-label text-[10px] font-medium transition-colors">
                {tech.shortLabel}
              </span>
              <span className="font-serif-display italic text-2xl tracking-tight">
                {tech.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 lg:px-16">
        <SectionHeader
          eyebrow="02 / Tech Stack & Ecosystem"
          lead="Tools &"
          italic="technologies"
          tail="I build with"
          description="Browse all 7 disciplines and click any card to see how the technology is applied across real projects."
          rightSlot={
            activeCommand && (
              <div className="font-mono-label text-[10px] text-[var(--fg-dim)] px-3.5 py-2 rounded-full border border-[var(--border)] bg-[var(--surface)]">
                $ {activeCommand}
              </div>
            )
          }
        />

        {/* Category tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {tabs.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative px-4 py-1.5 rounded-full text-xs font-mono-label uppercase tracking-wider border transition-colors cursor-pointer flex items-center gap-2",
                  active
                    ? "text-[var(--pill-fg)] border-transparent"
                    : "text-[var(--fg-muted)] border-[var(--border)] bg-[var(--surface)] hover:text-[var(--fg)] hover:border-[var(--border-strong)]"
                )}
              >
                {active && (
                  <motion.span
                    layoutId="tech-tab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--pill-bg)] -z-10"
                  />
                )}
                <span>{tab}</span>
                <span className={cn("opacity-60", active && "opacity-75")}>
                  {countFor(tab)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tech cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tech, idx) => (
              <motion.button
                layout
                key={tech.key}
                type="button"
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx, 6) * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => onSelectTech(tech)}
                className="group text-left flex flex-col justify-between p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] hover:bg-[var(--surface-hover)] hover:border-[var(--border-strong)] transition-all duration-300 cursor-pointer min-h-[200px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center font-mono-label text-[11px] font-medium text-[var(--fg)] group-hover:bg-[var(--pill-bg)] group-hover:text-[var(--pill-fg)] transition-colors">
                      {tech.shortLabel}
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono-label text-[10px] uppercase tracking-[0.18em] text-[var(--fg-dim)] group-hover:text-[var(--fg)] transition-colors">
                      <span>Inspect</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>

                  <p className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-1">
                    {tech.category}
                  </p>
                  <h3 className="font-serif-display italic text-3xl text-[var(--fg)] tracking-tight leading-none mb-2.5">
                    {tech.name}
                  </h3>
                  <p className="text-xs md:text-sm text-[var(--fg-muted)] leading-relaxed">
                    {tech.description}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-[var(--border)] flex items-center justify-between font-mono-label text-[10px] uppercase tracking-[0.18em] text-[var(--fg-dim)]">
                  <span>{tech.subtitle}</span>
                  <span>
                    {tech.projectIds.length}{" "}
                    {tech.projectIds.length === 1 ? "project" : "projects"}
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
