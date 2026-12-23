"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PRELOADER_WORDS } from "@/data/portfolio";
import { BrandStar } from "./ui/BrandStar";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setProgress(100);
      setDone(true);
      onComplete();
      return;
    }

    const duration = 2000;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Smooth ease-out-quart curve matching the video pacing
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(eased * 100);
      setProgress(val);
      const nextWord = Math.min(
        PRELOADER_WORDS.length - 1,
        Math.floor(t * PRELOADER_WORDS.length)
      );
      setWordIndex(nextWord);

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 280);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: "-6%",
            filter: "blur(10px)",
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#08080a] text-[#f5f5f4] px-6 md:px-12 py-8"
          aria-live="polite"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-mono-label text-[10px] uppercase tracking-[0.24em] text-zinc-500">
              <BrandStar className="w-3.5 h-3.5 text-white animate-spin [animation-duration:8s]" />
              <span>Initializing</span>
            </div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-zinc-600">
              2026 Edition
            </span>
          </div>

          <div className="relative flex items-center justify-center flex-1">
            <AnimatePresence mode="wait">
              <motion.span
                key={PRELOADER_WORDS[wordIndex]}
                initial={{ opacity: 0, filter: "blur(14px)", y: 12, scale: 0.96 }}
                animate={{ opacity: 0.55, filter: "blur(0.5px)", y: 0, scale: 1 }}
                exit={{ opacity: 0, filter: "blur(14px)", y: -12, scale: 1.04 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-display italic text-5xl sm:text-7xl md:text-8xl tracking-tight text-white select-none"
              >
                {PRELOADER_WORDS[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </div>

          <div className="w-full">
            <div className="flex items-end justify-between mb-4">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-zinc-500">
                Loading Interactive Experience
              </span>
              <span className="font-serif-display text-6xl sm:text-7xl md:text-8xl leading-none tracking-tight tabular-nums text-white">
                {progress.toString().padStart(3, "0")}
              </span>
            </div>
            <div className="relative w-full h-[1px] bg-white/15 overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-zinc-400 via-white to-white"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
