"use client";

import { useCallback, useState } from "react";
import { type ProjectItem, type TechItem } from "@/data/portfolio";
import { Cursor } from "./Cursor";
import { Navbar } from "./Navbar";
import { Preloader } from "./Preloader";
import { SmoothScroll } from "./SmoothScroll";
import { ThemeProvider } from "./ThemeProvider";
import { Contact } from "./contact/Contact";
import { ContactModal } from "./contact/ContactModal";
import { Credentials } from "./credentials/Credentials";
import { Expertise } from "./expertise/Expertise";
import { Hero } from "./hero/Hero";
import { Highlights } from "./highlights/Highlights";
import { TechModal } from "./tech/TechModal";
import { TechStack } from "./tech/TechStack";
import { Timeline } from "./timeline/Timeline";
import { CaseStudyModal } from "./work/CaseStudyModal";
import { Work } from "./work/Work";

export function PortfolioShell() {
  const [ready, setReady] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  const handleReady = useCallback(() => {
    setReady(true);
  }, []);

  return (
    <ThemeProvider>
      <SmoothScroll>
        <div className="relative min-h-screen bg-[var(--bg)] text-[var(--fg)]">
          <div
            aria-hidden="true"
            className="grain-overlay fixed inset-0 pointer-events-none z-[1]"
          />

          <Preloader onComplete={handleReady} />
          <Cursor />
          <Navbar onOpenContact={() => setContactOpen(true)} />

          <main className="relative z-10">
            <Hero ready={ready} onOpenContact={() => setContactOpen(true)} />
            <Work onSelectProject={setSelectedProject} />
            <TechStack onSelectTech={setSelectedTech} />
            <Expertise
              onOpenContact={() => setContactOpen(true)}
              onSelectProject={setSelectedProject}
            />
            <Highlights onOpenContact={() => setContactOpen(true)} />
            <Timeline onSelectProject={setSelectedProject} />
            <Credentials />
          </main>

          <Contact onOpenContact={() => setContactOpen(true)} />

          <div
            aria-hidden="true"
            className="hidden xl:flex fixed bottom-4 left-5 z-40 items-center gap-2 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--nav-bg)] backdrop-blur-md font-mono-label text-[9px] uppercase tracking-[0.18em] text-[var(--fg-dim)] pointer-events-none"
          >
            <span>Scroll to explore</span>
            <span>·</span>
            <span>Esc to close modals</span>
          </div>

          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onSelectProject={setSelectedProject}
          />
          <TechModal
            tech={selectedTech}
            onClose={() => setSelectedTech(null)}
            onSelectProject={setSelectedProject}
          />
          <ContactModal
            open={contactOpen}
            onClose={() => setContactOpen(false)}
          />
        </div>
      </SmoothScroll>
    </ThemeProvider>
  );
}
