"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { scrollToSection } from "./SmoothScroll";
import { useTheme } from "./ThemeProvider";
import { BrandStar } from "./ui/BrandStar";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "tech", label: "Tech Stack" },
  { id: "expertise", label: "Expertise" },
  { id: "highlights", label: "Highlights" },
  { id: "timeline", label: "Timeline" },
  { id: "credentials", label: "Credentials" },
];

interface NavbarProps {
  onOpenContact: () => void;
}

export function Navbar({ onOpenContact }: NavbarProps) {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const scrollMid = window.scrollY + window.innerHeight * 0.35;
      let current = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollMid) {
          current = item.id;
        }
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setActive(id);
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-4 md:top-5 inset-x-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-xl px-2 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.28)] transition-all duration-300",
            scrolled && "border-[var(--border-strong)]"
          )}
        >
          <button
            type="button"
            onClick={() => handleNav("home")}
            aria-label="Go to top"
            className="w-8 h-8 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] flex items-center justify-center shrink-0 hover:scale-105 transition-transform cursor-pointer"
          >
            <BrandStar className="w-3.5 h-3.5" />
          </button>

          <div className="hidden xl:flex items-center gap-0.5 px-1">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={cn(
                    "relative px-3 py-1.5 text-[12px] tracking-tight rounded-full transition-colors cursor-pointer whitespace-nowrap",
                    isActive
                      ? "text-[var(--fg)] font-medium"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--surface-hover)] border border-[var(--border)] -z-10"
                    />
                  )}
                  {item.label}
                </button>
              );
            })}
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 text-[12px] tracking-tight rounded-full text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors whitespace-nowrap"
            >
              Resume
            </a>
          </div>

          <div className="h-4 w-[1px] bg-[var(--border)] mx-1 hidden xl:block" />

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-[var(--border)] text-[11px] font-mono-label uppercase tracking-wider text-[var(--fg-muted)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-3 h-3" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3 h-3" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            className="ml-0.5 flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[var(--pill-bg)] text-[var(--pill-fg)] text-[12px] font-medium hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span>Say hi</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="xl:hidden ml-0.5 w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center text-[var(--fg)] cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-20 inset-x-4 z-50 xl:hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--nav-bg)] backdrop-blur-2xl p-4 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={cn(
                    "w-full text-left px-4 py-2.5 rounded-xl text-sm transition-colors cursor-pointer",
                    active === item.id
                      ? "bg-[var(--surface-hover)] text-[var(--fg)] font-medium border border-[var(--border)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)]"
                  )}
                >
                  {item.label}
                </button>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)] transition-colors"
              >
                <span>Resume / CV</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
