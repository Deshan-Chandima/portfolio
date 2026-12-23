"use client";

import { Award, GraduationCap } from "lucide-react";
import { CREDENTIALS } from "@/data/portfolio";
import { Reveal } from "../ui/Reveal";
import { SectionHeader } from "../ui/SectionHeader";

export function Credentials() {
  return (
    <section
      id="credentials"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-16 border-t border-[var(--border)]"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="06 / Education & Credentials"
          lead="Academic background &"
          italic="verified learning"
          description="Software Engineering degree and data-focused certifications supporting full-stack and analytics engineering."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {CREDENTIALS.map((cred, idx) => {
            const Icon = cred.type === "Education" ? GraduationCap : Award;
            return (
              <Reveal key={cred.id} delay={idx * 0.08}>
                <article className="h-full flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 md:p-7 hover:border-[var(--border-strong)] transition-colors">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <span className="w-10 h-10 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--fg)]">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-dim)]">
                        {cred.period}
                      </span>
                    </div>

                    <p className="font-mono-label text-[9px] uppercase tracking-[0.22em] text-[var(--fg-dim)] mb-1.5">
                      {cred.index} · {cred.type}
                    </p>
                    <h3 className="font-serif-display italic text-3xl text-[var(--fg)] leading-tight tracking-tight">
                      {cred.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-[var(--fg-muted)]">
                      {cred.issuer}
                    </p>

                    <p className="mt-4 text-xs md:text-sm text-[var(--fg-muted)] leading-relaxed">
                      {cred.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                    {cred.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono-label text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-dim)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
