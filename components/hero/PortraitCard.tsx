"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { Sparkles, User } from "lucide-react";
import { useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function PortraitCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"photo" | "avatar">("photo");
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 220,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), {
    stiffness: 220,
    damping: 22,
  });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="perspective-1200 flex justify-center lg:justify-end">
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="group relative w-full max-w-[360px] sm:max-w-[390px] aspect-[4/5] rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.45)]"
      >
        <div className="flex items-center justify-between px-2.5 pt-1 pb-2 font-mono-label text-[9px] uppercase tracking-[0.22em] text-[var(--fg-dim)]">
          <span>
            {PROFILE.monogram} · {mode === "photo" ? "PORTRAIT" : "AVATAR"}
          </span>
          <span>@{PROFILE.handle.toUpperCase()}</span>
        </div>

        <div
          onClick={() => setMode((m) => (m === "photo" ? "avatar" : "photo"))}
          role="button"
          tabIndex={0}
          aria-label="Toggle between real portrait and illustrated avatar"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setMode((m) => (m === "photo" ? "avatar" : "photo"));
            }
          }}
          className="relative w-full h-[calc(100%-52px)] rounded-2xl overflow-hidden bg-zinc-950 border border-[var(--border)] cursor-pointer"
        >
          <AnimatePresence mode="wait">
            {mode === "photo" ? (
              <motion.img
                key="real-photo"
                src={PROFILE.photoUrl}
                alt={`${PROFILE.name} portrait`}
                draggable={false}
                initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(6px)" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full object-cover object-top transition-[filter,transform] duration-500 ease-out grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-105 group-hover:scale-[1.03] select-none"
              />
            ) : (
              <motion.div
                key="avatar-art"
                initial={{ opacity: 0, scale: 0.92, filter: "blur(6px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="w-full h-full flex items-center justify-center p-6 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.08),transparent_70%),#0a0a0d]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.name} illustrated avatar`}
                  draggable={false}
                  className="w-full max-w-[290px] aspect-square object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.65)] transition-transform duration-500 group-hover:scale-[1.04] select-none"
                />
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

          <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t border-l border-white/45" />
          <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t border-r border-white/45" />
          <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b border-l border-white/45" />
          <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b border-r border-white/45" />

          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between gap-2">
            <span className="font-mono-label text-[9px] uppercase tracking-[0.2em] text-white/85">
              {hovered ? "Color · Active" : "Hover to Reveal"}
            </span>
            <div className="inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15 p-0.5">
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono-label uppercase tracking-wider transition-colors",
                  mode === "photo" ? "bg-white text-black" : "text-white/70"
                )}
              >
                <User className="w-2.5 h-2.5" />
                Photo
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono-label uppercase tracking-wider transition-colors",
                  mode === "avatar" ? "bg-white text-black" : "text-white/70"
                )}
              >
                <Sparkles className="w-2.5 h-2.5" />
                Art
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
