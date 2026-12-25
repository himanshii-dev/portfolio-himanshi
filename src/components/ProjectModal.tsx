"use client";

import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, X } from "lucide-react";
import { ProjectItem } from "@/data/portfolio";
import { ProBlogPreview, SwiftFixPreview } from "@/components/ProjectVisuals";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#122338]/60 p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-border-strong bg-bg"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-4 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-accent">
                  {project.index}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Case Study · {project.year}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-8 w-8 items-center justify-center border border-border text-ink transition-colors hover:border-border-strong hover:bg-surface"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-8 lg:p-10">
              {/* Title + Actions */}
              <div className="flex flex-col justify-between gap-6 border-b border-border pb-8 sm:flex-row sm:items-end">
                <div>
                  <p className="eyebrow">{project.category}</p>
                  <h2
                    id="project-modal-title"
                    className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-ink sm:text-5xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap gap-2.5">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-border-strong px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>Source</span>
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-accent px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {/* Hero Visual */}
              <div className="mt-8 overflow-hidden border border-border">
                <div className="aspect-[16/9] w-full">
                  {project.visualType === "image" && project.screenshot ? (
                    <img
                      src={project.screenshot}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : project.visualType === "swiftfix-ui" ? (
                    <SwiftFixPreview />
                  ) : (
                    <ProBlogPreview />
                  )}
                </div>
                <p className="border-t border-border bg-bg-elevated px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                  {project.screenshotCaption}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="mt-10 grid grid-cols-1 gap-8 border-b border-border pb-8 sm:grid-cols-2">
                <div>
                  <p className="eyebrow">Problem</p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-ink-secondary">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <p className="eyebrow">Solution</p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-ink-secondary">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Contribution */}
              <div className="mt-8 border-b border-border pb-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="eyebrow">My Contribution</p>
                  <span className="font-mono text-[11px] text-ink-muted">
                    Role: {project.role}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {project.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink-secondary"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Features Grouped */}
              <div className="mt-8 border-b border-border pb-8">
                <p className="eyebrow mb-4">Key Capabilities</p>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {project.features.map((group) => (
                    <div key={group.group} className="border-t border-border pt-4">
                      <h3 className="font-display text-sm font-semibold text-ink">
                        {group.group}
                      </h3>
                      <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-ink-muted">
                        {group.items.map((feat) => (
                          <li key={feat}>{feat}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stack */}
              <div className="mt-8">
                <p className="eyebrow mb-3">Technology Stack</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] text-ink-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
