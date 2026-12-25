"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Code2,
  GraduationCap,
  ShieldCheck,
  X,
} from "lucide-react";
import { TIMELINE_ITEMS, TimelineItem } from "@/data/portfolio";

const MILESTONE_META: Record<
  string,
  {
    bigStat: string;
    bigLabel: string;
    tagline: string;
    icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
    bgImage: string;
    bgFit: "cover" | "contain";
    isDarkBg: boolean;
    scrim: string;
  }
> = {
  crystaltech: {
    bigStat: "ID f52f5",
    bigLabel: "Verified Internship Credential",
    tagline: "INDUSTRY EXPERIENCE. VERIFIED.",
    icon: Award,
    bgImage: "/milestones/internship.jpg",
    bgFit: "cover",
    isDarkBg: false,
    scrim: "rgba(255, 252, 248, 0.72)",
  },
  cybernauts: {
    bigStat: "100+",
    bigLabel: "Students Reached in Workshops",
    tagline: "SECURITY CULTURE. SHARED.",
    icon: ShieldCheck,
    bgImage: "/milestones/cybernauts.jpg",
    bgFit: "cover",
    isDarkBg: true,
    scrim: "rgba(10, 14, 24, 0.62)",
  },
  "leetcode-biweekly": {
    bigStat: "#888",
    bigLabel: "Global Rank · 39,000+ Participants",
    tagline: "COMPETITIVE STANDING. EARNED.",
    icon: Code2,
    bgImage: "/milestones/dsa.png",
    bgFit: "contain",
    isDarkBg: false,
    scrim: "rgba(247, 251, 255, 0.80)",
  },
  academics: {
    bigStat: "7.80",
    bigLabel: "CGPA · NIT Jalandhar (94.2% XII)",
    tagline: "STRONG FOUNDATIONS. BUILT.",
    icon: GraduationCap,
    bgImage: "/milestones/engineer.png",
    bgFit: "cover",
    isDarkBg: true,
    scrim: "rgba(8, 10, 16, 0.56)",
  },
};

function MilestoneCardContent({
  item,
  onOpenCert,
  compact = false,
}: {
  item: TimelineItem;
  onOpenCert: (item: TimelineItem) => void;
  compact?: boolean;
}) {
  const meta = MILESTONE_META[item.id] ?? {
    bigStat: item.period,
    bigLabel: item.kind,
    tagline: item.kind.toUpperCase(),
    icon: Award,
    bgImage: "/milestones/internship.jpg",
    bgFit: "cover" as const,
    isDarkBg: false,
    scrim: "rgba(255, 255, 255, 0.78)",
  };
  const Icon = meta.icon;
  const dark = meta.isDarkBg;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-9 ${
        dark ? "bg-[#0a0d14] text-white" : "bg-surface text-ink"
      }`}
    >
      {/* Background artwork image */}
      <img
        src={meta.bgImage}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          meta.bgFit === "contain"
            ? "object-contain object-center p-6"
            : "object-cover object-center"
        }`}
      />
      {/* Flat readable contrast scrim (zero blur/glassmorphism) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: meta.scrim }}
        aria-hidden="true"
      />

      {/* Top hairline meta */}
      <div
        className={`relative z-10 flex items-center justify-between gap-3 border-b pb-4 ${
          dark ? "border-white/20" : "border-border"
        }`}
      >
        <span
          className={`inline-flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
            dark ? "text-[#93c5fd]" : "text-accent"
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
          {item.kind}
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
            dark ? "text-white/80" : "text-ink-secondary"
          }`}
        >
          {item.period}
        </span>
      </div>

      {/* Main bold editorial content */}
      <div className="relative z-10 my-5">
        <p
          className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] ${
            dark ? "text-[#93c5fd]" : "text-accent"
          }`}
        >
          {meta.tagline}
        </p>
        <h3
          className={`mt-2 font-display font-bold uppercase leading-[1.04] tracking-[-0.02em] ${
            compact ? "text-xl" : "text-[clamp(1.6rem,2.5vw,2.25rem)]"
          } ${dark ? "text-white" : "text-ink"}`}
        >
          {item.title}
        </h3>
        <p
          className={`mt-1.5 text-[13.5px] font-medium ${
            dark ? "text-white/85" : "text-ink-secondary"
          }`}
        >
          {item.organization}
        </p>

        {!compact && (
          <ul
            className={`mt-5 space-y-2.5 border-t pt-4 text-[13.5px] leading-relaxed ${
              dark
                ? "border-white/20 text-white/90"
                : "border-border text-ink"
            }`}
          >
            {item.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5">
                <span
                  className={`mt-0.5 shrink-0 ${
                    dark ? "text-[#93c5fd]" : "text-accent"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Bottom verified metric + certificate button */}
      <div
        className={`relative z-10 flex flex-wrap items-end justify-between gap-4 border-t pt-4 ${
          dark ? "border-white/20" : "border-border"
        }`}
      >
        <div>
          <p
            className={`font-serif text-3xl leading-none sm:text-4xl ${
              dark ? "text-[#93c5fd]" : "text-accent"
            }`}
          >
            {meta.bigStat}
          </p>
          <p
            className={`mt-1 font-mono text-[9.5px] uppercase tracking-[0.12em] ${
              dark ? "text-white/80" : "text-ink-secondary"
            }`}
          >
            {meta.bigLabel}
          </p>
        </div>

        {item.certificateImage && !compact && (
          <button
            type="button"
            onClick={() => onOpenCert(item)}
            className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-ink transition-opacity hover:opacity-90"
          >
            <Award className="h-3.5 w-3.5" />
            <span>View Certificate</span>
          </button>
        )}
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [certItem, setCertItem] = useState<TimelineItem | null>(null);

  const count = TIMELINE_ITEMS.length;
  const active = TIMELINE_ITEMS[activeIndex];
  const prevIdx = (activeIndex - 1 + count) % count;
  const nextIdx = (activeIndex + 1) % count;

  useEffect(() => {
    if (!certItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertItem(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [certItem]);

  return (
    <section
      id="experience"
      className="rule-top relative scroll-mt-16 overflow-hidden py-24 sm:py-32"
      style={{
        backgroundColor: "var(--stage-bg)",
        color: "var(--stage-ink)",
      }}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
            &bull; Experience &amp; Community Recognition
          </span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted sm:inline">
            &bull; Verified Milestones
          </span>
          <span className="font-serif text-3xl text-ink sm:text-4xl">
            0{activeIndex + 1}
            <span className="ml-1.5 font-mono text-[11px] text-ink-muted">
              / 0{count}
            </span>
          </span>
        </div>

        <div className="mt-6 max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-bold uppercase leading-[1.03] tracking-[-0.02em] text-ink">
            Experience, Community &amp;{" "}
            <span className="font-serif font-normal normal-case italic text-accent">
              Recognition.
            </span>
          </h2>
        </div>

        {/* Light-Blue 3D Perspective Stage */}
        <div
          className="relative mt-12 flex min-h-[380px] items-center justify-center sm:min-h-[410px]"
          style={{ perspective: "1500px" }}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(prevIdx)}
            aria-label={`View milestone: ${TIMELINE_ITEMS[prevIdx].title}`}
            className="hidden h-[290px] w-[34%] shrink-0 overflow-hidden rounded-xl border border-border opacity-70 shadow-md transition-all duration-500 hover:opacity-100 lg:block"
            style={{
              transform: "translateX(8%) rotateY(24deg) scale(0.84)",
            }}
          >
            <div className="pointer-events-none h-full w-full text-left">
              <MilestoneCardContent
                item={TIMELINE_ITEMS[prevIdx]}
                onOpenCert={setCertItem}
                compact
              />
            </div>
          </button>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0.4, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0.4, scale: 0.96, y: -8 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-[650px] overflow-hidden rounded-2xl border border-border-strong shadow-xl"
            >
              <MilestoneCardContent item={active} onOpenCert={setCertItem} />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setActiveIndex(nextIdx)}
            aria-label={`View milestone: ${TIMELINE_ITEMS[nextIdx].title}`}
            className="hidden h-[290px] w-[34%] shrink-0 overflow-hidden rounded-xl border border-border opacity-70 shadow-md transition-all duration-500 hover:opacity-100 lg:block"
            style={{
              transform: "translateX(-8%) rotateY(-24deg) scale(0.84)",
            }}
          >
            <div className="pointer-events-none h-full w-full text-left">
              <MilestoneCardContent
                item={TIMELINE_ITEMS[nextIdx]}
                onOpenCert={setCertItem}
                compact
              />
            </div>
          </button>
        </div>

        {/* Bottom Switcher Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
          <div className="flex flex-wrap gap-x-6 gap-y-2.5">
            {TIMELINE_ITEMS.map((item, idx) => {
              const isCurr = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors ${
                    isCurr ? "font-semibold text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  <span className={isCurr ? "text-accent" : ""}>0{idx + 1}</span>{" "}
                  {item.id === "crystaltech"
                    ? "Crystaltech"
                    : item.id === "cybernauts"
                    ? "Cybernauts"
                    : item.id === "leetcode-biweekly"
                    ? "LeetCode #888"
                    : "NIT Jalandhar"}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIndex(prevIdx)}
              aria-label="Previous milestone"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex(nextIdx)}
              aria-label="Next milestone"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Crisp Solid White Certificate Modal */}
      <AnimatePresence>
        {certItem?.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertItem(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#122338]/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Crystaltech internship certificate"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl overflow-hidden rounded-xl border border-border-strong bg-surface shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <div>
                  <p className="font-display text-sm font-medium text-ink">
                    {certItem.organization}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                    {certItem.certificateMeta}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCertItem(null)}
                  aria-label="Close certificate preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong text-ink hover:border-accent hover:text-accent"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="bg-bg-elevated p-3 sm:p-5">
                <img
                  src={certItem.certificateImage}
                  alt="Certificate of Internship — Crystaltech Services Private Limited"
                  className="w-full rounded border border-border object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
