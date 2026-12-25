"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Maximize2 } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "@/components/ProjectModal";
import { ProBlogPreview, SwiftFixPreview } from "@/components/ProjectVisuals";

function ProjectScreen({ project }: { project: ProjectItem }) {
  if (project.visualType === "swiftfix-ui") {
    return <SwiftFixPreview />;
  }
  if (project.visualType === "problog-ui") {
    return <ProBlogPreview />;
  }
  return (
    <div className="relative h-full w-full overflow-hidden bg-surface">
      <img
        src={project.screenshot}
        alt={`${project.title} preview`}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

export function SelectedWorkShowcase() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [modalProject, setModalProject] = useState<ProjectItem | null>(null);

  const count = PROJECTS.length;
  const active = PROJECTS[activeIndex];
  const prevIdx = (activeIndex - 1 + count) % count;
  const nextIdx = (activeIndex + 1) % count;

  const goPrev = () => setActiveIndex(prevIdx);
  const goNext = () => setActiveIndex(nextIdx);

  return (
    <>
      <section
        id="projects"
        className="rule-top relative scroll-mt-16 overflow-hidden"
        style={{
          backgroundColor: "var(--stage-bg)",
          color: "var(--stage-ink)",
        }}
      >
        {/* ================= PART A: Light-Blue 3D Perspective "NOW SCREENING" Carousel ================= */}
        <div className="relative border-b border-border py-20 sm:py-28">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
              &bull; Selected Work
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted sm:inline">
              &bull; Now Screening
            </span>
            <span className="font-serif text-3xl text-ink sm:text-4xl">
              {active.index}
              <span className="ml-1.5 font-mono text-[11px] text-ink-muted">
                / 0{count}
              </span>
            </span>
          </div>

          <div
            className="relative mx-auto mt-12 flex h-[320px] max-w-[1480px] items-center justify-center px-4 sm:h-[420px] lg:h-[460px]"
            style={{ perspective: "1500px" }}
          >
            {/* Left Flanking Card */}
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous project: ${PROJECTS[prevIdx].title}`}
              className="hidden h-[290px] w-[36%] shrink-0 overflow-hidden rounded-xl border border-border bg-surface opacity-60 shadow-md transition-all duration-500 hover:opacity-95 lg:block"
              style={{
                transform: "translateX(8%) rotateY(26deg) scale(0.84)",
              }}
            >
              <div className="pointer-events-none h-full w-full">
                <ProjectScreen project={PROJECTS[prevIdx]} />
              </div>
            </button>

            {/* Center Spotlight Screen — Crisp Solid White Frame */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0.4, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-full w-full max-w-[680px] overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-xl"
            >
              <ProjectScreen project={active} />
            </motion.div>

            {/* Right Flanking Card */}
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next project: ${PROJECTS[nextIdx].title}`}
              className="hidden h-[290px] w-[36%] shrink-0 overflow-hidden rounded-xl border border-border bg-surface opacity-60 shadow-md transition-all duration-500 hover:opacity-95 lg:block"
              style={{
                transform: "translateX(-8%) rotateY(-26deg) scale(0.84)",
              }}
            >
              <div className="pointer-events-none h-full w-full">
                <ProjectScreen project={PROJECTS[nextIdx]} />
              </div>
            </button>
          </div>

          <div className="mx-auto mt-10 flex max-w-[1400px] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:px-12">
            <div>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-muted">
                {active.category}
              </p>
              <h3 className="mt-1 font-serif text-4xl font-normal italic text-ink sm:text-5xl">
                {active.title}
              </h3>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous project"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next project"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setModalProject(active)}
                className="ml-2 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent-ink transition-opacity hover:opacity-90"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Case Study</span>
              </button>
            </div>
          </div>
        </div>

        {/* ================= PART B: Split "CORE PROJECTS" Deep-Dive ================= */}
        <div className="bg-bg">
          <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                Core Projects
              </span>
              <span className="font-mono text-[10px] text-ink-muted">
                {active.index}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                    {active.category}
                  </p>
                  <h2 className="mt-3 font-serif text-[clamp(2.8rem,5vw,4.6rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink">
                    {active.title}
                  </h2>
                  <p className="mt-4 font-serif text-xl italic text-ink-secondary">
                    {active.highlights[0]} &mdash; {active.highlights[1]}.
                  </p>

                  <p className="mt-8 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-muted">
                    The Result
                  </p>
                  <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-ink-secondary">
                    {active.summary}
                  </p>

                  <p className="mt-7 font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-ink-muted">
                    {active.techStack.slice(0, 7).join(" · ")}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-3">
                    <a
                      href={active.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 rounded-full border border-ink bg-surface px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-surface"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View on GitHub</span>
                    </a>

                    {active.liveUrl && (
                      <a
                        href={active.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent-ink transition-opacity hover:opacity-90"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setModalProject(active)}
                      className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent underline-offset-4 hover:underline"
                    >
                      Read case study
                    </button>
                  </div>
                </div>

                {/* Right Angled Solid White Product Window */}
                <div className="lg:col-span-7" style={{ perspective: "1400px" }}>
                  <div
                    onClick={() => setModalProject(active)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setModalProject(active);
                    }}
                    className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-xl transition-transform duration-500 hover:scale-[1.015]"
                    style={{ transform: "rotateY(-6deg) rotateX(2deg)" }}
                  >
                    <ProjectScreen project={active} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border pt-6">
              {PROJECTS.map((p, idx) => {
                const isCurr = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors ${
                      isCurr ? "font-semibold text-ink" : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    <span className={isCurr ? "text-accent" : ""}>{p.index}</span>{" "}
                    {p.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ProjectModal project={modalProject} onClose={() => setModalProject(null)} />
    </>
  );
}
