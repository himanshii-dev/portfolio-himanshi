"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Plus } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";
import { ProjectModal } from "@/components/ProjectModal";
import { ProBlogPreview, SwiftFixPreview } from "@/components/ProjectVisuals";

export function ProjectsSection() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="rule-top scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">02 / Selected Work</p>
            <h2 className="mt-3 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
              Software crafted{" "}
              <span className="font-serif font-normal italic">end to end.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-ink-muted">
            Production-oriented systems drawn directly from active
            repositories. Open any plate to explore architecture, trade-offs,
            and engineering scope.
          </p>
        </div>

        {/* Asymmetric Editorial Project Showcases */}
        <div className="divide-y divide-border">
          {PROJECTS.map((project, idx) => {
            const isFlipped = idx % 2 === 1;
            const isWideLead = idx === 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="group py-14 sm:py-20"
              >
                <div
                  className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 ${
                    isWideLead ? "" : ""
                  }`}
                >
                  {/* Visual Column */}
                  <div
                    className={`lg:col-span-7 ${
                      isFlipped ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div
                      onClick={() => setSelected(project)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelected(project);
                        }
                      }}
                      aria-label={`Open ${project.title} case study`}
                      className="relative cursor-pointer overflow-hidden border border-border bg-bg-elevated transition-colors duration-300 group-hover:border-border-strong"
                    >
                      <div
                        className={`w-full overflow-hidden transition-transform duration-700 ease-editorial group-hover:scale-[1.02] ${
                          isWideLead ? "aspect-[16/10]" : "aspect-[16/10]"
                        }`}
                      >
                        {project.visualType === "image" && project.screenshot ? (
                          <img
                            src={project.screenshot}
                            alt={`${project.title} application screenshot`}
                            className="h-full w-full object-cover object-top"
                            loading="lazy"
                          />
                        ) : project.visualType === "swiftfix-ui" ? (
                          <SwiftFixPreview />
                        ) : (
                          <ProBlogPreview />
                        )}
                      </div>

                      <div className="flex items-center justify-between border-t border-border bg-surface px-4 py-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          {project.screenshotCaption}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink transition-colors group-hover:text-accent">
                          <Plus className="h-3 w-3" />
                          <span>Case study</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Narrative Column */}
                  <div
                    className={`lg:col-span-5 ${
                      isFlipped ? "lg:order-1 lg:pr-6" : "lg:order-2 lg:pl-6"
                    }`}
                  >
                    <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      <span className="text-accent">{project.index}</span>
                      <span>—</span>
                      <span>{project.category}</span>
                    </div>

                    <h3
                      onClick={() => setSelected(project)}
                      className="mt-4 cursor-pointer font-display text-[clamp(1.9rem,3vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink transition-transform duration-300 ease-editorial group-hover:translate-x-1"
                    >
                      {project.title}
                    </h3>

                    <p className="mt-4 text-[15px] leading-[1.68] text-ink-secondary">
                      {project.summary}
                    </p>

                    {/* Problem / Solution concise preview */}
                    <div className="mt-6 space-y-3 border-l border-border-strong pl-4 text-[13.5px] leading-relaxed">
                      <p className="text-ink-muted">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                          Problem:{" "}
                        </span>
                        {project.problem}
                      </p>
                      <p className="text-ink-muted">
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink">
                          Key Stack:{" "}
                        </span>
                        {project.techStack.slice(0, 6).join(" · ")}
                      </p>
                    </div>

                    {/* Concise Feature Highlights */}
                    <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border pt-5">
                      {project.highlights.map((h) => (
                        <span
                          key={h}
                          className="flex items-center gap-2 font-mono text-[11px] text-ink-secondary"
                        >
                          <span className="h-1 w-1 shrink-0 bg-accent" />
                          <span className="truncate">{h}</span>
                        </span>
                      ))}
                    </div>

                    {/* Action Links */}
                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-2 bg-accent px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
                      >
                        <span>Read case study</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-border-strong px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="editorial-link ml-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-secondary hover:text-accent"
                        >
                          <span>Live demo</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
