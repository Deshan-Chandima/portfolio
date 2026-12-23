"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "../ThemeProvider";

const CHARS = "01{}[]<>/\\+=-*:;.#$@&ABCDEF";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    const fontSize = 13;
    const colGap = 24;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let lastTime = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / colGap);
      drops = Array.from({ length: columns }, () => Math.random() * (height / fontSize));
      speeds = Array.from({ length: columns }, () => 0.25 + Math.random() * 0.55);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, monospace`;
      const isLight = themeRef.current === "light";
      ctx.fillStyle = isLight ? "rgba(20,20,24,0.08)" : "rgba(255,255,255,0.08)";
      for (let i = 0; i < columns; i++) {
        const x = i * colGap;
        for (let r = 0; r < Math.ceil(height / (fontSize * 1.9)); r++) {
          if ((i * 7 + r * 13) % 5 === 0) {
            const ch = CHARS[(i * 3 + r * 5) % CHARS.length];
            ctx.fillText(ch, x, r * fontSize * 1.9);
          }
        }
      }
    };

    const render = (time: number) => {
      if (time - lastTime < 55) {
        raf = requestAnimationFrame(render);
        return;
      }
      lastTime = time;

      const isLight = themeRef.current === "light";
      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${fontSize - 1}px ui-monospace, SFMono-Regular, monospace`;

      for (let i = 0; i < columns; i++) {
        const x = i * colGap + 6;
        const headRow = drops[i];
        const trail = 9 + (i % 5);

        for (let t = 0; t < trail; t++) {
          const y = (headRow - t) * (fontSize + 5);
          if (y < -20 || y > height + 20) continue;

          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const nearCursor = dist < 170 ? (1 - dist / 170) : 0;

          const fade = Math.max(0, 1 - t / trail);
          const baseAlpha = t === 0 ? 0.24 : fade * 0.11;
          const alpha = Math.min(0.75, baseAlpha + nearCursor * 0.36);

          if (isLight) {
            ctx.fillStyle = `rgba(18, 18, 22, ${alpha})`;
          } else {
            ctx.fillStyle = `rgba(244, 244, 245, ${alpha})`;
          }

          const charIdx = Math.abs(
            Math.floor(headRow * 1.7 + i * 11 + t * 3)
          ) % CHARS.length;
          ctx.fillText(CHARS[charIdx], x, y);
        }

        drops[i] += speeds[i];
        if ((drops[i] - trail) * (fontSize + 5) > height) {
          drops[i] = -Math.random() * 14;
        }
      }

      raf = requestAnimationFrame(render);
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      pointer = { x: -9999, y: -9999 };
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    if (prefersReduced) {
      drawStatic();
    } else {
      raf = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-85"
    />
  );
}
