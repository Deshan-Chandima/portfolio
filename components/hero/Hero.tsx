"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, FileText } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { scrollToSection } from "../SmoothScroll";
import { MatrixRain } from "./MatrixRain";
import { PortraitCard } from "./PortraitCard";
import { RotatingRole } from "./RotatingRole";

interface HeroProps {
  ready: boolean;
  onOpenContact: () => void;
}

export function Hero({ ready, onOpenContact }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 px-6 md:px-12 lg:px-16"
    >
      <MatrixRain />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 60% at 50% 45%, transparent 0%, var(--bg) 92%)",
        }}
      />

      <div className="relative z-10 max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <div className="inline-flex items-center gap-2.5 font-mono-label text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-[var(--fg-dim)] mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>{PROFILE.editionLabel}</span>
          </div>

          <h1 className="font-serif-display text-6xl sm:text-7xl md:text-8xl xl:text-[6.2rem] leading-[0.94] tracking-[-0.025em] text-[var(--fg)]">
            {PROFILE.name}
          </h1>

          <p className="mt-4 text-xl sm:text-2xl md:text-3xl text-[var(--fg-muted)] font-light tracking-tight leading-snug">
            A <RotatingRole roles={PROFILE.rotatingRoles} />{" "}
            <span className="text-[var(--fg-dim)]">
              based in {PROFILE.location}.
            </span>
          </p>

          <p className="mt-6 text-sm md:text-base text-[var(--fg-muted)] leading-relaxed max-w-xl">
            {PROFILE.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("work")}
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] text-sm font-medium hover:opacity-90 transition-all cursor-pointer"
            >
              <span>See Works</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("tech")}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-[var(--fg)] text-sm transition-colors cursor-pointer"
            >
              Explore Tech Stack
            </button>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] text-sm transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Read CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-label text-[11px] uppercase tracking-[0.18em] text-[var(--fg-dim)]">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-1 hover:text-[var(--fg)] transition-colors cursor-pointer"
            >
              <span>Say Hi</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>
        </motion.div>

        <div className="lg:col-span-5">
          <PortraitCard />
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("work")}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="relative z-10 mt-14 mx-auto hidden md:flex flex-col items-center gap-2 text-[var(--fg-dim)] hover:text-[var(--fg)] transition-colors cursor-pointer"
      >
        <span className="font-mono-label text-[9px] uppercase tracking-[0.28em]">
          Scroll
        </span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.span>
      </motion.button>
    </section>
  );
}
