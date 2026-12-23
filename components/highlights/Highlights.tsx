"use client";

import { ArrowDown, Mail } from "lucide-react";
import { HIGHLIGHTS, PROFILE } from "@/data/portfolio";
import { scrollToSection } from "../SmoothScroll";
import { Reveal } from "../ui/Reveal";
import { CountUp } from "./CountUp";
import { IdBadge } from "./IdBadge";

interface HighlightsProps {
  onOpenContact: () => void;
}

export function Highlights({ onOpenContact }: HighlightsProps) {
  return (
    <section
      id="highlights"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <p className="font-mono-label text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-[var(--fg-dim)] mb-8">
            04 / About & Career Highlights
          </p>
        </Reveal>

        {/* 4 Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 mb-20 md:mb-24">
          {HIGHLIGHTS.map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.07}>
              <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:p-7 hover:border-[var(--border-strong)] transition-colors">
                <div className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-6">
                  0{idx + 1}
                </div>
                <div className="font-serif-display text-5xl sm:text-6xl leading-none tracking-tight text-[var(--fg)]">
                  <CountUp
                    value={stat.value}
                    suffix={stat.suffix}
                    pad={stat.pad}
                  />
                </div>
                <div className="mt-4 text-sm font-medium text-[var(--fg)]">
                  {stat.label}
                </div>
                <p className="mt-1.5 text-xs text-[var(--fg-muted)] leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Split About + Hanging ID Badge */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <Reveal className="lg:col-span-7">
            <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[var(--fg-dim)] mb-4">
              Philosophy & Craft
            </p>
            <h2 className="font-serif-display text-5xl sm:text-6xl md:text-7xl leading-[0.96] tracking-tight text-[var(--fg)]">
              {PROFILE.aboutHeadingLead}{" "}
              <span className="italic font-normal block sm:inline">
                {PROFILE.aboutHeadingItalic}
              </span>
            </h2>

            <div className="mt-7 space-y-4 max-w-xl">
              {PROFILE.aboutBody.map((para, i) => (
                <p
                  key={i}
                  className="text-sm md:text-base text-[var(--fg-muted)] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToSection("timeline")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Career Timeline</span>
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-sm text-[var(--fg)] transition-colors cursor-pointer"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{PROFILE.email}</span>
              </button>
            </div>
          </Reveal>

          <div className="lg:col-span-5 flex justify-center">
            <IdBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
