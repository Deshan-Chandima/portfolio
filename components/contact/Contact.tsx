"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, ArrowUp, Check, Copy } from "lucide-react";
import { useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { scrollToSection } from "../SmoothScroll";
import { BrandStar } from "../ui/BrandStar";
import { Reveal } from "../ui/Reveal";
import { Starfield } from "./Starfield";

interface ContactProps {
  onOpenContact: () => void;
}

export function Contact({ onOpenContact }: ContactProps) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 220,
    damping: 20,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[var(--border)]"
    >
      {/* Massive typographic marquee band (video frames 70–72) */}
      <div className="marquee-pause py-6 md:py-8 border-b border-[var(--border)] overflow-hidden bg-[var(--bg)]">
        <div className="flex w-max animate-marquee-banner items-center gap-10 pr-10">
          {Array.from({ length: 6 }).map((_, i) => (
            <span
              key={i}
              className="font-serif-display italic text-5xl sm:text-7xl md:text-8xl tracking-tight text-[var(--fg)] whitespace-nowrap flex items-center gap-10"
            >
              <span>BUILDING THE FUTURE</span>
              <span className="text-[var(--fg-dim)] not-italic text-3xl">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Starfield contact stage */}
      <div className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 overflow-hidden">
        <Starfield />

        {/* Subtle nebula glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(120, 140, 200, 0.12), transparent 58%)",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center text-center">
          <Reveal>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[var(--fg-dim)] mb-5">
              Ready to Collaborate?
            </p>
            <h2 className="font-serif-display text-5xl sm:text-6xl md:text-7xl leading-[0.98] tracking-tight text-[var(--fg)]">
              Let&apos;s build your next{" "}
              <span className="italic font-normal block sm:inline">
                digital product
              </span>{" "}
              together.
            </h2>
          </Reveal>

          {/* 3D Tilt translucent pass card (matches video frames 72–77) */}
          <Reveal delay={0.12} className="mt-12 perspective-1200 w-full flex justify-center">
            <motion.div
              ref={cardRef}
              onMouseMove={handleMove}
              onMouseLeave={() => {
                mx.set(0);
                my.set(0);
              }}
              onClick={onOpenContact}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpenContact();
                }
              }}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="group relative w-full max-w-[360px] aspect-[1.6/1] rounded-2xl border border-[var(--border-strong)] bg-gradient-to-br from-white/[0.08] via-white/[0.02] to-transparent backdrop-blur-xl p-6 text-left flex flex-col justify-between shadow-[0_30px_90px_rgba(0,0,0,0.45)] cursor-pointer overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white/[0.06] blur-2xl group-hover:bg-white/[0.11] transition-colors"
              />

              <div className="relative flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full border border-[var(--border-strong)] flex items-center justify-center bg-[var(--surface)]">
                    <BrandStar className="w-4 h-4 text-[var(--fg)]" />
                  </div>
                  <div className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)]">
                    <div>Direct Inquiry</div>
                    <div className="text-[var(--fg-muted)]">Click to Open</div>
                  </div>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              </div>

              <div className="relative flex items-end justify-between gap-2">
                <div>
                  <div className="font-serif-display italic text-3xl text-[var(--fg)] leading-none">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mt-1.5">
                    {PROFILE.primaryRole}
                  </div>
                </div>
                <span className="w-8 h-8 rounded-full border border-[var(--border-strong)] flex items-center justify-center text-[var(--fg)] group-hover:bg-[var(--pill-bg)] group-hover:text-[var(--pill-fg)] transition-colors shrink-0">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          </Reveal>

          {/* Action pill row */}
          <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] text-sm text-[var(--fg)] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copied Email</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[var(--fg-dim)]" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
            >
              <span>Send Interactive Message</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Reveal>
        </div>
      </div>

      {/* Bottom footer bar */}
      <div className="relative z-10 border-t border-[var(--border)] px-6 md:px-12 lg:px-16 py-6 bg-[var(--bg)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--fg-dim)]">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono-label text-[10px] uppercase tracking-[0.18em]">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noreferrer" : undefined}
                className="hover:text-[var(--fg)] transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.16em]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.16em]">
              © {new Date().getFullYear()} {PROFILE.name}
            </span>
            <button
              type="button"
              onClick={() => scrollToSection("home")}
              aria-label="Back to top"
              className="w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
