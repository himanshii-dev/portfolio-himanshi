"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  Github,
  GraduationCap,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { FALLBACK_GITHUB_REPOS, PROFILE, PROJECTS } from "@/data/portfolio";

interface JourneyStep {
  step: string;
  phase: string;
  title: string;
  detail: string;
  metric: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export function GithubSection() {
  const [repoCount, setRepoCount] = useState(FALLBACK_GITHUB_REPOS.length);
  const [starCount, setStarCount] = useState(
    FALLBACK_GITHUB_REPOS.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
  );
  const [source, setSource] = useState<"snapshot" | "live">("snapshot");

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${PROFILE.handle}/repos?per_page=20&sort=updated`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API rate limit or error");
        return res.json();
      })
      .then((data: { stargazers_count?: number }[]) => {
        if (Array.isArray(data) && data.length > 0) {
          setRepoCount(data.length);
          setStarCount(data.reduce((acc, r) => acc + (r.stargazers_count || 0), 0));
          setSource("live");
        }
      })
      .catch(() => {
        // Keep verified public snapshot
      });

    return () => controller.abort();
  }, []);

  const journeySteps: JourneyStep[] = [
    {
      step: "01",
      phase: "Aug 2024",
      title: "Joined NIT Jalandhar",
      detail:
        "Started my B.Tech in Information Technology — building core fundamentals in programming, C/C++, and computer science.",
      metric: "7.80 CGPA",
      icon: GraduationCap,
    },
    {
      step: "02",
      phase: "Late 2024",
      title: "Started Problem Solving",
      detail:
        "Committed to daily DSA practice and rated competitive contests to sharpen logic, edge-case thinking, and algorithmic intuition.",
      metric: "380+ Solved · #888",
      icon: Code2,
    },
    {
      step: "03",
      phase: "2024 – Present",
      title: "Stepped Into Leadership",
      detail:
        "Became a Core Member of Cybernauts — organizing workshops and spreading practical cybersecurity awareness across campus.",
      metric: "100+ Peers Reached",
      icon: ShieldCheck,
    },
    {
      step: "04",
      phase: "2025 – 2026",
      title: "Built & Shipped Projects",
      detail:
        "Turned fundamentals into working full-stack platforms, real-time systems, and applied AI tools — shipping end-to-end from schema to UI.",
      metric: `${PROJECTS.length} Core Projects · ${repoCount} Repos`,
      icon: Layers,
    },
    {
      step: "05",
      phase: "June – July 2026",
      title: "First Industry Internship",
      detail:
        "Completed a Web Development internship at Crystaltech Services Pvt. Ltd., translating classroom rigor into production engineering.",
      metric: "Verified · ID f52f5",
      icon: Briefcase,
    },
  ];

  return (
    <section
      id="github"
      className="deck-slide rule-top relative scroll-mt-16 overflow-hidden bg-bg py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Statement */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/himanshi-portrait.jpg"
                alt="Himanshi Mehra"
                className="h-12 w-12 rounded-full border border-border-strong object-cover object-[50%_18%]"
              />
              <div>
                <p className="eyebrow">&bull; Engineering Progression</p>
                <p className="font-mono text-[11px] text-ink-secondary">
                  2024 &rarr; 2026 · @{PROFILE.handle}
                </p>
              </div>
            </div>

            <h2 className="mt-4 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
              Explore the work{" "}
              <span className="font-serif font-normal italic text-accent">behind</span>{" "}
              the screens.
            </h2>

            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-secondary">
              How it unfolded step by step — from stepping onto campus to solving
              hundreds of problems, shipping production systems, and completing my
              first internship.
            </p>

            {/* Aggregate Counters ONLY (no individual project list) */}
            <div className="mt-9 grid grid-cols-3 divide-x divide-border border-y border-border">
              <div className="py-4 pr-3">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Projects Built
                </p>
                <p className="mt-1 font-display text-3xl font-medium text-ink">
                  {PROJECTS.length}
                </p>
              </div>
              <div className="px-4 py-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                  Public Repos
                </p>
                <p className="mt-1 font-display text-3xl font-medium text-ink">
                  {repoCount}
                </p>
              </div>
              <div className="py-4 pl-4">
                <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                  GitHub Stars
                </p>
                <p className="mt-1 font-display text-3xl font-medium text-ink">
                  {starCount}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" />
                <span>Visit GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                <Award className="h-3.5 w-3.5 text-accent" />
                {source === "live" ? "Live GitHub Count" : "Verified Snapshot"}
              </span>
            </div>
          </div>

          {/* Right Vertical Journey Progression Timeline (no individual project cards) */}
          <div className="lg:col-span-7">
            <div className="relative pl-6 sm:pl-9">
              {/* Vertical rail */}
              <motion.div
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute bottom-3 left-[11px] top-3 w-px origin-top bg-border-strong sm:left-[15px]"
                aria-hidden="true"
              />

              <div className="space-y-4">
                {journeySteps.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, x: 18 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group relative rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/40 sm:p-6"
                    >
                      {/* Timeline Node */}
                      <span
                        className="absolute -left-[24px] top-6 flex h-6 w-6 items-center justify-center rounded-full border border-accent/40 bg-bg text-accent shadow-sm transition-colors group-hover:bg-accent group-hover:text-accent-ink sm:-left-[36px] sm:h-7 sm:w-7"
                        aria-hidden="true"
                      >
                        <Icon className="h-3.5 w-3.5" />
                      </span>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                          Step {item.step} · {item.phase}
                        </span>
                        <span className="rounded-full border border-border bg-bg-elevated px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-secondary">
                          {item.metric}
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-semibold text-ink sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-muted">
                        {item.detail}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
