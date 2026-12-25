"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";
import { WORKSPACE_STATIONS } from "@/data/portfolio";

const GLYPH_CHARS = "=!~;:.,{}[]()<>/*+01#@&nLujtvB";

function useScrambleLines(active: boolean, baseLines: string[]) {
  const [lines, setLines] = useState(baseLines);

  useEffect(() => {
    if (!active) {
      setLines(baseLines);
      return;
    }
    let tick = 0;
    const id = window.setInterval(() => {
      tick += 1;
      if (tick > 8) {
        setLines(baseLines);
        window.clearInterval(id);
        return;
      }
      setLines(
        baseLines.map((line) =>
          line
            .split("")
            .map((ch) => {
              if (ch === " ") return " ";
              return Math.random() < 0.28 / (tick * 0.4 + 0.6)
                ? GLYPH_CHARS[Math.floor(Math.random() * GLYPH_CHARS.length)]
                : ch;
            })
            .join("")
        )
      );
    }, 55);
    return () => window.clearInterval(id);
  }, [active, baseLines]);

  return lines;
}

function GlitchBlock({
  active,
  seedText,
  top,
  left,
  size,
}: {
  active: boolean;
  seedText: string[];
  top: string;
  left: string;
  size: number;
}) {
  const [ascii, setAscii] = useState(seedText);

  useEffect(() => {
    const id = window.setInterval(() => {
      setAscii(
        seedText.map((row) =>
          row
            .split("")
            .map((ch) => {
              if (ch === " ") return " ";
              const prob = active ? 0.34 : 0.08;
              return Math.random() < prob
                ? GLYPH_CHARS[Math.floor(Math.random() * GLYPH_CHARS.length)]
                : ch;
            })
            .join("")
        )
      );
    }, active ? 110 : 420);
    return () => window.clearInterval(id);
  }, [active, seedText]);

  return (
    <motion.div
      animate={{
        scale: active ? 1.08 : 1,
        opacity: active ? 1 : 0.92,
      }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      style={{
        top,
        left,
        width: size,
        height: size,
        backgroundColor: "var(--stage-code-block)",
        color: "var(--stage-code-glyph)",
      }}
      className="pointer-events-none absolute z-20 flex flex-col justify-center overflow-hidden p-1.5 font-mono text-[8.5px] leading-[1.25] tracking-tight shadow-md sm:text-[9.5px]"
      aria-hidden="true"
    >
      {ascii.map((line, i) => (
        <span key={i} className="truncate whitespace-pre">
          {line}
        </span>
      ))}
    </motion.div>
  );
}

const ASCII_PATCHES = [
  ["=1X@B", "~'ihJ", "f,tdC", "n0/hg"],
  ["~;=!", "=!t!i", "nuxnv", "!!ues"],
  ["){0x", "ldsLd", "BWOdx", "-rti!"],
];

function StationCard({
  station,
}: {
  station: (typeof WORKSPACE_STATIONS)[number];
}) {
  const scrambled = useScrambleLines(true, station.snippet);
  return (
    <motion.div
      key={station.id}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md rounded-xl border border-border-strong bg-surface p-5 shadow-xl"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-accent">
          {station.eyebrow}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-ink-muted">
          <Terminal className="h-3 w-3" />
          {station.repo}
        </span>
      </div>

      <h3 className="mt-1.5 font-serif text-2xl font-normal text-ink">
        {station.title}
      </h3>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-secondary">
        {station.summary}
      </p>

      <pre className="mt-3 overflow-x-auto rounded-lg border border-border bg-bg-elevated p-3 font-mono text-[10.5px] leading-[1.55] text-ink">
        {scrambled.join("\n")}
      </pre>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {station.tags.map((t) => (
            <span
              key={t}
              className="rounded border border-border bg-bg px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-ink-secondary"
            >
              {t}
            </span>
          ))}
        </div>
        <a
          href={`https://github.com/himanshii-dev/${station.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-accent transition-opacity hover:opacity-80"
        >
          <span>Source</span>
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </motion.div>
  );
}

export function RazorpayWorkspace() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeStation = WORKSPACE_STATIONS.find((s) => s.id === activeId) ?? null;

  return (
    <section
      id="workspace"
      className="dot-matrix-bg rule-top relative scroll-mt-16 overflow-hidden border-b border-border"
      style={{
        backgroundColor: "var(--stage-bg)",
        color: "var(--stage-ink)",
      }}
    >
      {/* Clean Light-Blue Editorial Header */}
      <div className="relative z-20 mx-auto flex max-w-[1400px] flex-col items-center px-5 pt-16 text-center sm:px-8 sm:pt-20">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
          &bull; Interactive Engineering Workspace
        </p>
        <h2 className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.3rem)] font-normal leading-[1.06] text-ink">
          Hover a station to inspect{" "}
          <span className="italic text-accent">the code behind it.</span>
        </h2>

        <a
          href="#projects"
          className="mt-6 inline-flex items-center rounded-full border border-ink bg-surface px-7 py-2.5 font-sans text-[13px] font-medium tracking-[0.01em] text-ink transition-colors hover:bg-ink hover:text-surface"
        >
          Explore Projects
        </a>
      </div>

      {/* Main Framed Studio Desk Stage */}
      <div
        onMouseLeave={() => setActiveId(null)}
        className="relative mx-auto mt-10 max-w-[1280px] px-5 pb-16 sm:px-8 lg:px-12"
      >
        <div className="relative aspect-[16/9] max-h-[600px] min-h-[300px] w-full overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-lg">
          <img
            src="/images/hero-developer.jpg"
            alt="Developer workspace with monitors, headphones, laptop, mug, and books"
            className="h-full w-full object-cover object-center transition-transform duration-500"
            style={{
              transform: activeId ? "scale(1.015)" : "scale(1)",
            }}
          />

          {/* Solid flat cobalt-blue ASCII code overlay blocks */}
          {WORKSPACE_STATIONS.map((station, idx) => (
            <GlitchBlock
              key={station.id}
              active={activeId === station.id}
              seedText={ASCII_PATCHES[idx % ASCII_PATCHES.length]}
              top={station.blockStyle.top}
              left={station.blockStyle.left}
              size={station.blockStyle.size}
            />
          ))}

          {/* Small decorative accent squares */}
          <div
            className="pointer-events-none absolute left-[7%] top-[62%] hidden h-8 w-8 sm:block"
            style={{ backgroundColor: "var(--stage-code-block)" }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute left-[46%] top-[42%] hidden h-9 w-9 sm:block"
            style={{ backgroundColor: "var(--stage-code-block)" }}
            aria-hidden="true"
          />

          {/* 3 Interactive Hover Zones */}
          {WORKSPACE_STATIONS.map((station) => (
            <button
              key={station.id}
              type="button"
              onMouseEnter={() => setActiveId(station.id)}
              onFocus={() => setActiveId(station.id)}
              onClick={() =>
                setActiveId((prev) => (prev === station.id ? null : station.id))
              }
              aria-label={`Inspect ${station.title}`}
              style={{
                left: `${station.zoneLeft}%`,
                width: `${station.zoneWidth}%`,
              }}
              className="group absolute inset-y-0 z-30 cursor-pointer focus-visible:outline-none"
            >
              <span
                className={`absolute bottom-4 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] shadow-sm transition-colors duration-200 md:inline-flex ${
                  activeId === station.id
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-border-strong bg-surface text-ink group-hover:border-accent group-hover:text-accent"
                }`}
              >
                {station.title}
              </span>
            </button>
          ))}

          {/* Active Code Card (Desktop) */}
          <div className="pointer-events-none absolute inset-x-0 top-5 z-40 hidden justify-center px-6 md:flex">
            <AnimatePresence mode="wait">
              {activeStation && (
                <div className="pointer-events-auto">
                  <StationCard station={activeStation} />
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Station Selector Pills */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          {WORKSPACE_STATIONS.map((station) => {
            const active = activeId === station.id;
            return (
              <button
                key={station.id}
                type="button"
                onClick={() =>
                  setActiveId((prev) => (prev === station.id ? null : station.id))
                }
                className={`rounded-full border px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-border-strong bg-surface text-ink-secondary hover:border-accent hover:text-accent"
                }`}
              >
                {station.title}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center md:hidden">
          <AnimatePresence mode="wait">
            {activeStation && <StationCard station={activeStation} />}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
