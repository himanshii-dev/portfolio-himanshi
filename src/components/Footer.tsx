"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="rule-top bg-bg py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="relative flex h-6 w-6 items-center justify-center border border-border-strong font-display text-[10px] font-semibold text-ink">
            {PROFILE.initials}
            <span className="absolute -bottom-[2px] -right-[2px] h-1 w-1 bg-accent" />
          </span>
          <span className="font-mono text-[11px] text-ink-muted">
            {PROFILE.name} · {new Date().getFullYear()}
          </span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-muted"
        >
          {NAV_ITEMS.slice(1).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-ink-secondary transition-colors hover:text-accent"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  );
}
