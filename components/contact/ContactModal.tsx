"use client";

import { CheckCircle2, Mail, MapPin, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PROFILE, PROJECT_TYPES, TIMELINES } from "@/data/portfolio";
import { Modal } from "../ui/Modal";
import { cn } from "@/lib/utils";

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = `[Portfolio Inquiry] ${projectType} — ${name || "New Message"}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Project Type: ${projectType}`,
      `Timeline: ${timeline}`,
      "",
      message,
    ].join("\n");

    const mailtoUrl = `mailto:${encodeURIComponent(
      PROFILE.email
    )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
    setSent(true);
  };

  const resetAndClose = () => {
    setSent(false);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={resetAndClose}
      maxWidth="max-w-3xl"
      ariaLabel="Send interactive inquiry"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left column */}
        <div className="md:col-span-5 p-7 md:p-8 border-b md:border-b-0 md:border-r border-[var(--border)] flex flex-col justify-between bg-[var(--surface)]">
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[var(--fg-dim)] mb-3">
              Direct Inquiry
            </p>
            <h3 className="font-serif-display text-4xl md:text-5xl leading-[0.98] tracking-tight text-[var(--fg)]">
              Start a <span className="italic font-normal">conversation.</span>
            </h3>
            <p className="mt-4 text-xs md:text-sm text-[var(--fg-muted)] leading-relaxed">
              Share your project scope, platform goals, or collaboration idea.
              Submitting opens your default email app pre-filled with your brief.
            </p>
          </div>

          <div className="mt-8 space-y-3 text-xs text-[var(--fg-muted)]">
            <div className="flex items-center gap-2.5">
              <Mail className="w-3.5 h-3.5 text-[var(--fg-dim)]" />
              <span>{PROFILE.email}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--fg-dim)]" />
              <span>{PROFILE.location}</span>
            </div>
            <p className="pt-2 font-mono-label text-[9px] uppercase tracking-[0.18em] text-[var(--fg-dim)]">
              {PROFILE.responseHint}
            </p>
          </div>
        </div>

        {/* Right form column */}
        <div className="md:col-span-7 p-7 md:p-8 md:pt-12">
          {sent ? (
            <div className="h-full flex flex-col items-start justify-center py-10">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-4" />
              <h4 className="font-serif-display italic text-3xl text-[var(--fg)]">
                Email draft opened.
              </h4>
              <p className="mt-2 text-sm text-[var(--fg-muted)] leading-relaxed">
                If your email client didn&apos;t launch automatically, you can
                message directly at{" "}
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-[var(--fg)] underline"
                >
                  {PROFILE.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="mt-6 px-5 py-2.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] text-xs font-mono-label uppercase tracking-wider cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-1.5">
                    Your Name
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Perera"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:outline-none focus:border-[var(--border-strong)]"
                  />
                </div>
                <div>
                  <label className="block font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-1.5">
                    Email Address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:outline-none focus:border-[var(--border-strong)]"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-2">
                  Project Scope
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={cn(
                        "px-3 py-1.5 rounded-full text-[11px] border transition-colors cursor-pointer",
                        projectType === type
                          ? "bg-[var(--pill-bg)] text-[var(--pill-fg)] border-transparent font-medium"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                      )}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-1.5">
                  Target Timeline
                </label>
                <select
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--modal-bg)] px-3.5 py-2.5 text-sm text-[var(--fg)] focus:outline-none focus:border-[var(--border-strong)]"
                >
                  {TIMELINES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-mono-label text-[9px] uppercase tracking-[0.2em] text-[var(--fg-dim)] mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the product, goals, and key requirements..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm text-[var(--fg)] placeholder:text-[var(--fg-dim)] focus:outline-none focus:border-[var(--border-strong)] resize-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-between gap-3">
                <span className="font-mono-label text-[9px] uppercase tracking-[0.18em] text-[var(--fg-dim)]">
                  No backend required
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer"
                >
                  <span>Send Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Modal>
  );
}
