"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { RotateCw } from "lucide-react";
import { useRef, useState } from "react";
import { PROFILE } from "@/data/portfolio";

export function IdBadge() {
  const [flipped, setFlipped] = useState(false);
  const draggedRef = useRef(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 14, mass: 0.9 });
  const springY = useSpring(y, { stiffness: 180, damping: 14, mass: 0.9 });
  const lanyardScaleY = useTransform(springY, [-20, 70], [0.92, 1.38]);
  const lanyardRotate = useTransform(springX, [-120, 120], [-22, 22]);
  const swingRotate = useTransform(springX, [-120, 120], [18, -18]);

  return (
    <div className="relative flex flex-col items-center justify-start pt-0 select-none min-h-[430px]">
      <div className="w-3 h-3 rounded-full bg-[var(--fg-dim)] border border-[var(--border-strong)] z-20" />

      <motion.div
        style={{
          rotate: lanyardRotate,
          scaleY: lanyardScaleY,
          transformOrigin: "top center",
        }}
        className="w-8 h-16 -mt-1 bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-900 border-x border-white/10 shadow-lg flex items-center justify-center relative z-10"
      >
        <span className="font-mono-label text-[6px] uppercase tracking-[0.25em] text-zinc-400 [writing-mode:vertical-rl]">
          {PROFILE.monogram} · {PROFILE.handle}
        </span>
      </motion.div>

      <motion.div
        drag
        dragConstraints={{ left: -110, right: 110, top: -10, bottom: 70 }}
        dragElastic={0.45}
        style={{ x, y, rotate: swingRotate, transformOrigin: "top center" }}
        onDragStart={() => {
          draggedRef.current = false;
        }}
        onDrag={(_, info) => {
          if (Math.hypot(info.offset.x, info.offset.y) > 8) {
            draggedRef.current = true;
          }
        }}
        onDragEnd={() => {
          x.set(0);
          y.set(0);
        }}
        animate={{ y: [0, 3, 0] }}
        transition={{
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
        }}
        onClick={() => {
          if (!draggedRef.current) setFlipped((f) => !f);
        }}
        role="button"
        tabIndex={0}
        aria-label="Interactive ID badge — drag to swing, click to flip"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setFlipped((f) => !f);
          }
        }}
        className="relative -mt-2 cursor-grab active:cursor-grabbing perspective-1200 focus-visible:outline-none"
      >
        <div className="mx-auto w-10 h-5 rounded-t-md border border-white/20 bg-gradient-to-b from-zinc-400 to-zinc-700 shadow-md relative z-20 -mb-1.5 flex items-center justify-center">
          <div className="w-5 h-1.5 rounded-full bg-zinc-900" />
        </div>

        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-[245px] h-[320px] preserve-3d"
        >
          {/* FRONT — Deshan's Real Photo */}
          <div className="backface-hidden absolute inset-0 rounded-2xl border border-white/15 bg-[#0e0e11] text-white p-3 shadow-[0_30px_70px_rgba(0,0,0,0.55)] flex flex-col">
            <div className="flex items-center justify-between font-mono-label text-[8px] uppercase tracking-[0.22em] text-zinc-400 px-1 mb-2">
              <span>Developer Pass</span>
              <span>ID · {PROFILE.handle}</span>
            </div>
            <div className="relative flex-1 rounded-xl overflow-hidden bg-zinc-950 border border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.photoUrl}
                alt={`${PROFILE.name} ID card photo`}
                draggable={false}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-2.5 inset-x-3">
                <div className="font-serif-display italic text-2xl leading-tight">
                  {PROFILE.name}
                </div>
                <div className="font-mono-label text-[8px] uppercase tracking-[0.18em] text-zinc-300 mt-0.5">
                  {PROFILE.primaryRole}
                </div>
              </div>
            </div>
          </div>

          {/* BACK — Illustrated Desk Avatar + Quote from Tag.tsx */}
          <div
            style={{ transform: "rotateY(180deg)" }}
            className="backface-hidden absolute inset-0 rounded-2xl border border-white/20 bg-gradient-to-br from-[#141418] via-[#09090b] to-[#111114] text-white p-5 shadow-[0_30px_70px_rgba(0,0,0,0.55)] flex flex-col items-center justify-between"
          >
            <div className="w-full flex items-center justify-between font-mono-label text-[8px] uppercase tracking-[0.22em] text-zinc-500">
              <span>{PROFILE.handle}</span>
              <span>SL · 2026</span>
            </div>

            <div className="flex flex-col items-center gap-3.5 text-center">
              <div className="w-28 h-28 rounded-full border border-white/15 overflow-hidden bg-zinc-950 shadow-[0_12px_35px_rgba(0,0,0,0.5)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.name} avatar`}
                  draggable={false}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="font-serif-display italic text-xl">
                  {PROFILE.name}
                </div>
                <p className="mt-1.5 text-[11px] text-zinc-400 italic">
                  {PROFILE.badgeQuote}
                </p>
              </div>
            </div>

            <div className="w-full h-5 rounded bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.5)_0,rgba(255,255,255,0.5)_2px,transparent_2px,transparent_5px)] opacity-50" />
          </div>
        </motion.div>
      </motion.div>

      <p className="mt-5 inline-flex items-center gap-1.5 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[var(--fg-dim)]">
        <RotateCw className="w-3 h-3" />
        <span>Drag to swing · Click to flip</span>
      </p>
    </div>
  );
}
