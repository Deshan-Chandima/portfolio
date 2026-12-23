import { type ReactNode } from "react";
import { Reveal } from "./Reveal";

interface SectionHeaderProps {
  eyebrow: string;
  lead: string;
  italic?: string;
  tail?: string;
  description?: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  lead,
  italic,
  tail,
  description,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
      <Reveal>
        <p className="font-mono-label text-[10px] md:text-[11px] uppercase tracking-[0.24em] text-[var(--fg-dim)] mb-4">
          {eyebrow}
        </p>
        <h2 className="font-serif-display text-4xl sm:text-5xl md:text-7xl leading-[0.98] tracking-tight text-[var(--fg)]">
          {lead}{" "}
          {italic && <span className="italic font-normal">{italic}</span>}
          {tail && <> {tail}</>}
        </h2>
        {description && (
          <p className="mt-4 text-sm md:text-base text-[var(--fg-muted)] max-w-xl leading-relaxed">
            {description}
          </p>
        )}
      </Reveal>
      {rightSlot && (
        <Reveal delay={0.12} className="shrink-0">
          {rightSlot}
        </Reveal>
      )}
    </div>
  );
}
