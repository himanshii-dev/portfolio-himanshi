"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  GraduationCap,
  ShieldCheck,
  X,
} from "lucide-react";
import { TIMELINE_ITEMS, TimelineItem } from "@/data/portfolio";

interface ChapterMeta {
  chapterNo: string;
  tabLabel: string;
  bigStat: string;
  bigLabel: string;
  tagline: string;
  handNote: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  bgImage: string;
  bgFit: "cover" | "contain";
}

// Chronological story order for the hardcover book
const ORDERED_IDS = [
  "academics",
  "cybernauts",
  "leetcode-biweekly",
  "crystaltech",
];

const CHAPTER_META: Record<string, ChapterMeta> = {
  academics: {
    chapterNo: "Chapter I",
    tabLabel: "College",
    bigStat: "7.80",
    bigLabel: "CGPA · NIT Jalandhar (94.2% XII)",
    tagline: "WHERE IT ALL BEGAN",
    handNote: "Day one at NIT Jalandhar",
    icon: GraduationCap,
    bgImage: "/milestones/engineer.png",
    bgFit: "cover",
  },
  cybernauts: {
    chapterNo: "Chapter II",
    tabLabel: "Cybernauts",
    bigStat: "100+",
    bigLabel: "Peers Reached in Workshops",
    tagline: "LEARNING BY TEACHING",
    handNote: "Building security culture together",
    icon: ShieldCheck,
    bgImage: "/milestones/cybernauts.jpg",
    bgFit: "cover",
  },
  "leetcode-biweekly": {
    chapterNo: "Chapter III",
    tabLabel: "DSA #888",
    bigStat: "#888",
    bigLabel: "Global Rank · 39,000+ Participants",
    tagline: "DISCIPLINE COMPOUNDS",
    handNote: "380+ solved · Top 2.3% global",
    icon: Code2,
    bgImage: "/milestones/dsa.png",
    bgFit: "contain",
  },
  crystaltech: {
    chapterNo: "Chapter IV",
    tabLabel: "Internship",
    bigStat: "f52f5",
    bigLabel: "Verified Credential · July 2026",
    tagline: "FIRST INDUSTRY CHAPTER",
    handNote: "Theory meets real production",
    icon: Award,
    bgImage: "/milestones/internship.jpg",
    bgFit: "cover",
  },
};

export function ExperienceSection() {
  const orderedChapters: TimelineItem[] = ORDERED_IDS.map((id) =>
    TIMELINE_ITEMS.find((item) => item.id === id)
  ).filter(Boolean) as TimelineItem[];

  const [isOpen, setIsOpen] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [flipDir, setFlipDir] = useState<1 | -1>(1);
  const [tilt, setTilt] = useState({ rx: 0, ry: -6 });
  const [certItem, setCertItem] = useState<TimelineItem | null>(null);

  const count = orderedChapters.length;
  const active = orderedChapters[chapterIndex] ?? orderedChapters[0];
  const meta = CHAPTER_META[active.id];
  const Icon = meta.icon;

  useEffect(() => {
    if (!certItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCertItem(null);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [certItem]);

  const openBook = (index = 0) => {
    setChapterIndex(index);
    setFlipDir(1);
    setIsOpen(true);
  };

  const goChapter = (nextIdx: number) => {
    if (nextIdx === chapterIndex) return;
    setFlipDir(nextIdx > chapterIndex ? 1 : -1);
    setChapterIndex((nextIdx + count) % count);
  };

  const handlePrev = () => {
    if (chapterIndex === 0) {
      setIsOpen(false);
      return;
    }
    setFlipDir(-1);
    setChapterIndex((i) => Math.max(0, i - 1));
  };

  const handleNext = () => {
    if (chapterIndex === count - 1) {
      setFlipDir(1);
      setChapterIndex(0);
      return;
    }
    setFlipDir(1);
    setChapterIndex((i) => Math.min(count - 1, i + 1));
  };

  const handleCoverMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 12, ry: nx * 16 - 4 });
  };

  return (
    <section
      id="experience"
      className="deck-slide rule-top relative scroll-mt-16 overflow-hidden py-24 sm:py-28"
      style={{ backgroundColor: "var(--stage-bg)" }}
    >
      {/* Subtle architectural paper grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(var(--stage-dot) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Top editorial row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">&bull; Interactive Chapter Book</p>
            <h2 className="mt-2.5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-ink">
              My{" "}
              <span className="font-serif font-normal normal-case italic text-accent">
                Journey.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {isOpen && (
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Close Cover</span>
              </button>
            )}
            <span className="font-serif text-3xl leading-none text-ink sm:text-4xl">
              {isOpen ? `0${chapterIndex + 1}` : "—"}
              <span className="ml-1 font-mono text-[11px] text-ink-muted">
                / 0{count}
              </span>
            </span>
          </div>
        </div>

        {/* ================= 3D BOOK STAGE ================= */}
        <div
          className="relative mt-10 flex min-h-[500px] items-center justify-center sm:min-h-[540px]"
          style={{ perspective: "2000px" }}
        >
          {/* Ambient studio ground shadow */}
          <div
            className="pointer-events-none absolute bottom-4 left-1/2 h-14 w-[76%] max-w-[780px] -translate-x-1/2 rounded-full opacity-25 blur-2xl"
            style={{ backgroundColor: "var(--book-spine)" }}
            aria-hidden="true"
          />

          <AnimatePresence mode="wait">
            {!isOpen ? (
              /* ---------- CLOSED EMBOSSED HARDCOVER BOOK (Inspired by Reference Video!) ---------- */
              <motion.div
                key="book-cover"
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, rotateY: -35, scale: 0.95 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center"
              >
                <button
                  type="button"
                  onClick={() => openBook(0)}
                  onMouseMove={handleCoverMove}
                  onMouseLeave={() => setTilt({ rx: 0, ry: -6 })}
                  aria-label="Open Himanshi's Journey Book"
                  className="group relative h-[430px] w-[310px] cursor-pointer text-left focus-visible:outline-none sm:h-[470px] sm:w-[350px]"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                    transition: "transform 0.22s ease-out",
                  }}
                >
                  {/* Back pages thickness edge */}
                  <div
                    className="absolute inset-y-[6px] -right-[10px] w-[14px] rounded-r-md border border-[#d6cfc0] shadow-inner"
                    style={{
                      background:
                        "repeating-linear-gradient(to right, #f7f2e8 0px, #f7f2e8 2px, #e3dac8 2px, #e3dac8 3px)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Spine edge on the left */}
                  <div
                    className="absolute inset-y-0 left-0 w-7 rounded-l-md border-r border-white/10"
                    style={{
                      background: `linear-gradient(to right, var(--book-spine) 0%, var(--book-cover-a) 75%, rgba(0,0,0,0.35) 100%)`,
                    }}
                    aria-hidden="true"
                  />

                  {/* Front embossed linen/leather hardcover */}
                  <div
                    className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-md rounded-r-xl p-8 pl-11 shadow-[0_32px_64px_-16px_rgba(6,17,30,0.5)] sm:p-10 sm:pl-12"
                    style={{
                      background:
                        "linear-gradient(155deg, var(--book-cover-a) 0%, var(--book-cover-b) 100%)",
                    }}
                  >
                    {/* Subtle cloth grain + light sheen */}
                    <div
                      className="pointer-events-none absolute inset-0 opacity-20"
                      style={{
                        background:
                          "radial-gradient(circle at 28% 20%, rgba(255,255,255,0.28) 0%, transparent 55%)",
                      }}
                    />

                    {/* Foil embossed double border frame */}
                    <div
                      className="pointer-events-none absolute inset-4 left-9 rounded-sm border"
                      style={{ borderColor: "var(--book-foil)", opacity: 0.55 }}
                    />
                    <div
                      className="pointer-events-none absolute inset-[22px] left-[42px] rounded-sm border"
                      style={{ borderColor: "var(--book-foil)", opacity: 0.25 }}
                    />

                    {/* Top edition label */}
                    <div className="relative z-10 text-center">
                      <p
                        className="font-mono text-[9.5px] uppercase tracking-[0.26em]"
                        style={{ color: "var(--book-foil)" }}
                      >
                        Chapters · 2024–2026
                      </p>
                      <div
                        className="mx-auto mt-3 h-px w-12 opacity-60"
                        style={{ backgroundColor: "var(--book-foil)" }}
                      />
                    </div>

                    {/* Center embossed signature & title */}
                    <div className="relative z-10 text-center">
                      <p
                        className="font-script text-4xl leading-none sm:text-[2.75rem]"
                        style={{ color: "var(--book-foil)" }}
                      >
                        Himanshi
                      </p>
                      <h3 className="mt-4 font-serif text-4xl font-normal tracking-tight text-white sm:text-[2.9rem]">
                        The Journey
                      </h3>
                      <p className="mt-2 font-serif text-lg italic text-white/75">
                        From Campus to Code
                      </p>
                    </div>

                    {/* Bottom open prompt */}
                    <div className="relative z-10 text-center">
                      <div
                        className="mx-auto mb-3 h-px w-10 opacity-50"
                        style={{ backgroundColor: "var(--book-foil)" }}
                      />
                      <span
                        className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-transform duration-300 group-hover:translate-x-1"
                        style={{ color: "var(--book-foil)" }}
                      >
                        Click to open &rarr;
                      </span>
                    </div>
                  </div>
                </button>

                {/* Quick jump ribbons below cover */}
                <div className="mt-7 flex flex-wrap justify-center gap-2">
                  {orderedChapters.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => openBook(idx)}
                      className="rounded-full border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                    >
                      {CHAPTER_META[ch.id].chapterNo.replace("Chapter ", "Ch. ")} ·{" "}
                      {CHAPTER_META[ch.id].tabLabel}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* ---------- OPEN TWO-PAGE EDITORIAL SPREAD ---------- */
              <motion.div
                key="book-open"
                initial={{ opacity: 0, scale: 0.94, rotateX: 6 }}
                animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: 12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full max-w-[1000px]"
              >
                {/* Hardcover outer lip */}
                <div
                  className="relative rounded-2xl p-2.5 shadow-[0_32px_70px_-20px_rgba(6,17,30,0.42)] sm:p-3.5"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--book-cover-a) 0%, var(--book-cover-b) 100%)",
                  }}
                >
                  {/* Side Bookmark Tabs (desktop) */}
                  <div className="hidden lg:flex lg:flex-col lg:gap-1.5 lg:absolute lg:-right-[108px] lg:top-10">
                    {orderedChapters.map((ch, idx) => {
                      const activeTab = idx === chapterIndex;
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => goChapter(idx)}
                          className={`rounded-r-lg border border-l-0 px-3 py-2 text-left font-mono text-[10px] uppercase tracking-[0.1em] shadow-sm transition-all ${
                            activeTab
                              ? "translate-x-1 border-accent bg-accent text-accent-ink"
                              : "border-border-strong bg-surface text-ink-secondary hover:bg-bg-elevated hover:text-ink"
                          }`}
                        >
                          {CHAPTER_META[ch.id].tabLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Two-Page Ivory Spread */}
                  <div className="relative overflow-hidden rounded-xl bg-[#fcfaf5] text-[#142230]">
                    {/* Center Spine Gutter Shadow */}
                    <div
                      className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 md:block"
                      style={{
                        background:
                          "linear-gradient(to right, transparent 0%, rgba(15,28,42,0.08) 44%, rgba(15,28,42,0.18) 50%, rgba(15,28,42,0.07) 56%, transparent 100%)",
                      }}
                      aria-hidden="true"
                    />

                    <AnimatePresence mode="wait" custom={flipDir}>
                      <motion.div
                        key={active.id}
                        custom={flipDir}
                        initial={{
                          opacity: 0,
                          rotateY: flipDir > 0 ? 10 : -10,
                          x: flipDir > 0 ? 22 : -22,
                        }}
                        animate={{ opacity: 1, rotateY: 0, x: 0 }}
                        exit={{
                          opacity: 0,
                          rotateY: flipDir > 0 ? -10 : 10,
                          x: flipDir > 0 ? -22 : 22,
                        }}
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                        className="grid min-h-[450px] grid-cols-1 md:grid-cols-2"
                        style={{ transformOrigin: "center center" }}
                      >
                        {/* LEFT PAGE: Chapter Header + Artwork + Margin Note */}
                        <div className="relative flex flex-col justify-between border-b border-[#e4ddd0] p-7 sm:p-9 md:border-b-0 md:border-r md:pr-11">
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                                <Icon className="h-3.5 w-3.5" />
                                {meta.chapterNo}
                              </span>
                              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6d6558]">
                                {active.period}
                              </span>
                            </div>

                            <h3 className="mt-3 font-serif text-3xl leading-[1.06] text-[#142230] sm:text-[2.3rem]">
                              {active.title}
                            </h3>
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6d6558]">
                              {meta.tagline}
                            </p>
                          </div>

                          {/* Archival Artwork Frame */}
                          <div className="my-5 overflow-hidden rounded-lg border border-[#dfd7c8] bg-white p-2 shadow-sm">
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded bg-[#f4f1ea]">
                              <img
                                src={meta.bgImage}
                                alt={active.title}
                                className={`h-full w-full ${
                                  meta.bgFit === "contain"
                                    ? "object-contain p-2"
                                    : "object-cover object-center"
                                }`}
                              />
                            </div>
                          </div>

                          <div className="flex items-end justify-between gap-4 border-t border-[#e4ddd0] pt-4">
                            <div>
                              <p className="font-serif text-3xl leading-none text-accent sm:text-4xl">
                                {meta.bigStat}
                              </p>
                              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[#6d6558]">
                                {meta.bigLabel}
                              </p>
                            </div>
                            <p className="font-script text-xl text-[#4b5a69]">
                              {meta.handNote}
                            </p>
                          </div>
                        </div>

                        {/* RIGHT PAGE: Narrative + Verified Points + Page Flip Controls */}
                        <div className="flex flex-col justify-between p-7 sm:p-9 md:pl-11">
                          <div>
                            <div className="flex items-center justify-between border-b border-[#e4ddd0] pb-3.5">
                              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6d6558]">
                                {active.kind}
                              </span>
                              <span className="font-mono text-[10px] text-[#8a8274]">
                                p. {chapterIndex * 2 + 2}
                              </span>
                            </div>

                            <p className="mt-5 font-display text-lg font-semibold leading-snug text-[#142230]">
                              {active.organization}
                            </p>
                            {active.location && (
                              <p className="mt-1 font-mono text-[10.5px] text-[#6d6558]">
                                {active.location}
                              </p>
                            )}

                            <ul className="mt-6 space-y-4">
                              {active.points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-3 text-[14px] leading-relaxed text-[#2c3a47]"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>

                            {active.certificateImage && (
                              <button
                                type="button"
                                onClick={() => setCertItem(active)}
                                className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent-ink shadow-sm transition-opacity hover:opacity-90"
                              >
                                <Award className="h-3.5 w-3.5" />
                                <span>Inspect Verified Certificate</span>
                              </button>
                            )}
                          </div>

                          {/* Page Turn Footer */}
                          <div className="mt-8 flex items-center justify-between border-t border-[#e4ddd0] pt-4">
                            <button
                              type="button"
                              onClick={handlePrev}
                              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#4b5a69] transition-colors hover:text-accent"
                            >
                              <ArrowLeft className="h-3.5 w-3.5" />
                              <span>{chapterIndex === 0 ? "Cover" : "Prev page"}</span>
                            </button>

                            <div className="flex items-center gap-1.5">
                              {orderedChapters.map((ch, idx) => (
                                <button
                                  key={ch.id}
                                  type="button"
                                  onClick={() => goChapter(idx)}
                                  aria-label={`Go to ${CHAPTER_META[ch.id].chapterNo}`}
                                  className={`h-1.5 rounded-full transition-all ${
                                    idx === chapterIndex
                                      ? "w-6 bg-accent"
                                      : "w-1.5 bg-[#cfc7b8] hover:bg-accent/50"
                                  }`}
                                />
                              ))}
                            </div>

                            <button
                              type="button"
                              onClick={handleNext}
                              className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent transition-opacity hover:opacity-75"
                            >
                              <span>
                                {chapterIndex === count - 1
                                  ? "Chapter I"
                                  : "Next page"}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Mobile Chapter Tabs */}
                <div className="mt-5 flex flex-wrap justify-center gap-2 lg:hidden">
                  {orderedChapters.map((ch, idx) => {
                    const activeTab = idx === chapterIndex;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => goChapter(idx)}
                        className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                          activeTab
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-border-strong bg-surface text-ink-secondary"
                        }`}
                      >
                        {CHAPTER_META[ch.id].tabLabel}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Verified Certificate Modal */}
      <AnimatePresence>
        {certItem?.certificateImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCertItem(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-[#0e2236]/65 p-4"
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
