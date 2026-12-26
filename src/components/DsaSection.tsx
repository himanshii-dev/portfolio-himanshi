"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy } from "lucide-react";

interface CountStat {
  prefix?: string;
  target: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sub: string;
}

const VERIFIED_DSA_STATS: CountStat[] = [
  { target: 380, suffix: "+", label: "DSA Problems Solved", sub: "Verified on Resume · LeetCode" },
  { target: 1600, suffix: "+", label: "Contest Rating", sub: "Consistent Rated Contests" },
  { prefix: "#", target: 888, label: "Global Rank", sub: "Biweekly Contest 187" },
  { prefix: "Top ", target: 2.3, decimals: 1, suffix: "%", label: "Global Percentile", sub: "888 of 39,000+ Participants" },
];

function AnimatedStatNumber({ stat, index }: { stat: CountStat; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setValue(stat.target);
      return;
    }

    let raf = 0;
    const duration = 1450 + index * 120;
    const startDelay = index * 90;
    const startTime = performance.now() + startDelay;

    const tick = (now: number) => {
      if (now < startTime) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(1, (now - startTime) / duration);
      // Smooth exponential ease-out for crisp counter settle
      const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setValue(stat.target * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setValue(stat.target);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, stat.target, index]);

  const formatted =
    stat.decimals && stat.decimals > 0
      ? value.toFixed(stat.decimals)
      : Math.round(value).toString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="py-7 pr-4 lg:px-8 lg:first:pl-0 lg:last:pr-0"
    >
      <p className="tabular-nums font-serif text-[clamp(2.4rem,4vw,3.6rem)] leading-none text-ink">
        {stat.prefix ?? ""}
        {formatted}
        {stat.suffix ?? ""}
      </p>
      <p className="mt-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent">
        {stat.label}
      </p>
      <p className="mt-1 text-[12.5px] text-ink-muted">{stat.sub}</p>
    </motion.div>
  );
}

export function DsaSection() {
  return (
    <section
      id="dsa"
      className="deck-slide rule-top relative scroll-mt-16 overflow-hidden bg-bg py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">&bull; Problem Solving &amp; DSA</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold uppercase leading-[1.0] tracking-[-0.03em] text-ink">
              Algorithmic Rigor.
              <br />
              <span className="font-serif font-normal normal-case italic text-accent">
                Precision Applied.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="inline-block max-w-md text-[14.5px] leading-relaxed text-ink-secondary lg:ml-auto">
              Strong product engineering starts with disciplined problem solving —
              translating constraints into clean, predictable time and space bounds
              using C++ and Python.
            </p>
          </div>
        </div>

        {/* 4 Verified DSA Stats Strip with Scroll-Triggered Count-Up */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-border border-y border-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {VERIFIED_DSA_STATS.map((stat, idx) => (
            <AnimatedStatNumber key={stat.label} stat={stat} index={idx} />
          ))}
        </div>

        {/* Verified Biweekly Contest 187 Percentile Highlight Bar */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 rounded-2xl border border-border-strong bg-surface p-6 shadow-sm sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Trophy className="h-4.5 w-4.5" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ink sm:text-base">
                  LeetCode Biweekly Contest 187 — Global Rank 888
                </p>
                <p className="font-mono text-[10.5px] text-ink-muted">
                  Out of 39,000+ participants · Top 2.28% worldwide (888 / 39,000)
                </p>
              </div>
            </div>
            <span className="rounded-full border border-accent/30 bg-accent-soft px-3.5 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
              Verified Resume Metric
            </span>
          </div>

          <div className="mt-5">
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-bg-elevated">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "97.72%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-accent"
              />
            </div>
            <div className="mt-2.5 flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              <span>Participant #39,000+</span>
              <span className="font-semibold text-ink">Himanshi · #888</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
