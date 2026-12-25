"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, GitFork, Github, Star } from "lucide-react";
import { FALLBACK_GITHUB_REPOS, PROFILE, RepoSummary } from "@/data/portfolio";

const LANG_DOT: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#d4b22f",
  Python: "#3f7eb3",
  HTML: "#c85a3a",
  CSS: "#5d6ec4",
};

function formatUpdated(iso: string) {
  try {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export function GithubSection() {
  const [repos, setRepos] = useState<RepoSummary[]>(FALLBACK_GITHUB_REPOS);
  const [source, setSource] = useState<"snapshot" | "live">("snapshot");

  useEffect(() => {
    const controller = new AbortController();
    fetch(
      `https://api.github.com/users/${PROFILE.handle}/repos?per_page=10&sort=updated`,
      { signal: controller.signal }
    )
      .then((res) => {
        if (!res.ok) throw new Error("GitHub API rate limit or error");
        return res.json();
      })
      .then((data: RepoSummary[]) => {
        if (Array.isArray(data) && data.length > 0) {
          const normalized = data.map((r) => ({
            name: r.name,
            description: r.description,
            language: r.language,
            html_url: r.html_url,
            homepage: r.homepage,
            stargazers_count: r.stargazers_count,
            forks_count: r.forks_count,
            updated_at: r.updated_at,
            isTemplate: r.name === "e-commerce",
          }));
          setRepos(normalized);
          setSource("live");
        }
      })
      .catch(() => {
        // Silently keep verified public snapshot fetched earlier
      });

    return () => controller.abort();
  }, []);

  const totalStars = repos.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);

  return (
    <section id="github" className="rule-top scroll-mt-20 py-20 sm:py-28">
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
                <p className="eyebrow">&bull; Source &amp; GitHub</p>
                <p className="font-mono text-[11px] text-ink-secondary">
                  github.com/{PROFILE.handle}
                </p>
              </div>
            </div>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
              Explore the work{" "}
              <span className="font-serif font-normal italic">behind</span> the
              screens.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-secondary">
              Browse live repositories, commit history, and architectural
              experiments straight on GitHub.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
              >
                <Github className="h-4 w-4" />
                <span>Visit GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted">
                @{PROFILE.handle} ·{" "}
                {source === "live" ? "Live GitHub API" : "Public Snapshot"}
              </span>
            </div>

            {/* Verified Public Counters */}
            <div className="mt-10 grid grid-cols-2 divide-x divide-border border-y border-border">
              <div className="py-4 pr-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Public Repositories
                </p>
                <p className="mt-1 font-display text-3xl font-medium text-ink">
                  {repos.length}
                </p>
              </div>
              <div className="py-4 pl-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                  Stars Received
                </p>
                <p className="mt-1 font-display text-3xl font-medium text-ink">
                  {totalStars}
                </p>
              </div>
            </div>
          </div>

          {/* Right Repository Ledger */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-border border-y border-border">
              {repos.map((repo, idx) => (
                <motion.a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group flex flex-col justify-between gap-4 py-5 transition-colors hover:bg-surface/60 sm:flex-row sm:items-start sm:px-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-display text-lg font-medium text-ink transition-colors group-hover:text-accent">
                        {repo.name}
                      </span>
                      {repo.isTemplate && (
                        <span className="border border-border px-1.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-muted">
                          Starter template
                        </span>
                      )}
                      {repo.homepage && (
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-accent">
                          Live
                        </span>
                      )}
                    </div>
                    {repo.description && (
                      <p className="mt-1.5 line-clamp-2 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
                        {repo.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-4 font-mono text-[11px] text-ink-muted sm:flex-col sm:items-end sm:gap-1.5">
                    <div className="flex items-center gap-3">
                      {repo.language && (
                        <span className="inline-flex items-center gap-1.5 text-ink-secondary">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{
                              backgroundColor:
                                LANG_DOT[repo.language] ?? "var(--accent)",
                            }}
                          />
                          {repo.language}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <GitFork className="h-3 w-3" />
                        {repo.forks_count}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.08em]">
                      Updated {formatUpdated(repo.updated_at)}
                      <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
