"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { VERIFIED_RESULTS } from "@/data/portfolio";

const PARALLAX_CARDS = [
  { label: "SwiftFix", sub: "3-Role RBAC Marketplace", bg: "#1a2030", ink: "#e8eefc", tilt: -6 },
  { label: "Talk-a-tive", sub: "Live Socket.IO Messaging", bg: "#dbe7f5", ink: "#122136", tilt: 4 },
  { label: "ProBlog", sub: "TipTap Publishing Engine", bg: "#b91c1c", ink: "#ffffff", tilt: -3 },
  { label: "YOLOv8 CV", sub: "Real-Time Proctoring", bg: "#151922", ink: "#d6e4ff", tilt: 5 },
];

export function ResultsArchHub() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const stripX = useTransform(scrollYProgress, [0, 1], [-48, 48]);
  const cardScale = useTransform(scrollYProgress, [0.15, 0.5, 0.85], [0.94, 1, 1.03]);

  const tl = VERIFIED_RESULTS.find((r) => r.corner === "tl")!;
  const tr = VERIFIED_RESULTS.find((r) => r.corner === "tr")!;
  const bl = VERIFIED_RESULTS.find((r) => r.corner === "bl")!;
  const br = VERIFIED_RESULTS.find((r) => r.corner === "br")!;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#0a0d14] py-28 text-[#f3f6fb] sm:py-36"
    >
      {/* Subtle ambient tilted project card strip (Reel 2 dark style) */}
      <motion.div
        style={{ x: stripX }}
        className="pointer-events-none absolute inset-x-0 top-12 flex justify-center gap-8 opacity-[0.14]"
        aria-hidden="true"
      >
        {PARALLAX_CARDS.map((card) => (
          <div
            key={card.label}
            className="hidden h-36 w-60 shrink-0 rounded-lg border border-white/15 p-4 md:flex md:flex-col md:justify-between"
            style={{
              backgroundColor: card.bg,
              color: card.ink,
              transform: `rotate(${card.tilt}deg)`,
            }}
          >
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] opacity-70">
              Archive
            </span>
            <div>
              <p className="font-serif text-2xl">{card.label}</p>
              <p className="font-mono text-[9.5px] opacity-75">{card.sub}</p>
            </div>
          </div>
        ))}
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="relative mx-auto flex min-h-[540px] max-w-[1120px] items-center justify-center">
          {/* Thin architectural elbow leader lines */}
          <svg
            viewBox="0 0 1120 540"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            fill="none"
            aria-hidden="true"
          >
            <path d="M 270 120 L 325 120 L 365 180 L 405 180" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx="405" cy="180" r="3" fill="rgba(255,255,255,0.6)" />
            <path d="M 850 120 L 795 120 L 755 180 L 715 180" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx="715" cy="180" r="3" fill="rgba(255,255,255,0.6)" />
            <path d="M 255 415 L 315 415 L 360 355 L 405 355" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx="405" cy="355" r="3" fill="rgba(255,255,255,0.6)" />
            <path d="M 865 415 L 805 415 L 760 355 L 715 355" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <circle cx="715" cy="355" r="3" fill="rgba(255,255,255,0.6)" />
          </svg>

          {/* 4 Verified Corner Stats */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="hidden max-w-[230px] lg:absolute lg:left-4 lg:top-16 lg:block"
          >
            <p className="font-serif text-[3.4rem] leading-none text-white">{tl.value}</p>
            <p className="mt-3 whitespace-pre-line font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/60">
              {tl.label}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="hidden max-w-[230px] text-right lg:absolute lg:right-4 lg:top-16 lg:block"
          >
            <p className="font-serif text-[3.4rem] leading-none text-white">{tr.value}</p>
            <p className="mt-3 whitespace-pre-line font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/60">
              {tr.label}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden max-w-[230px] lg:absolute lg:bottom-16 lg:left-4 lg:block"
          >
            <p className="font-serif text-[3.4rem] leading-none text-white">{bl.value}</p>
            <p className="mt-3 whitespace-pre-line font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/60">
              {bl.label}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden max-w-[230px] text-right lg:absolute lg:bottom-16 lg:right-4 lg:block"
          >
            <p className="font-serif text-[3.4rem] leading-none text-white">{br.value}</p>
            <p className="mt-3 whitespace-pre-line font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] text-white/60">
              {br.label}
            </p>
          </motion.div>

          {/* CENTER GLOWING BLUE ARCH DOOR */}
          <motion.div
            style={{ scale: cardScale }}
            className="relative flex w-full max-w-[320px] flex-col items-center"
          >
            <div
              className="relative flex min-h-[430px] w-full flex-col justify-between overflow-hidden rounded-t-[999px] px-8 pb-9 pt-20 text-[#0c1b2e] shadow-[0_28px_80px_-15px_rgba(37,99,235,0.42)]"
              style={{
                background:
                  "linear-gradient(180deg, #1c78dc 0%, #c9def3 100%)",
              }}
            >
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-white/85">
                  &bull; Why Me
                </p>
                <h2 className="mt-3 font-serif text-[2.65rem] leading-[1.03] text-white">
                  Code that
                  <br />
                  earns real
                  <br />
                  results
                </h2>
              </div>

              <div className="mt-10 border-t border-[#0c1b2e]/15 pt-5">
                <p className="text-[12.5px] leading-relaxed text-[#0c1b2e]/85">
                  Every system starts with clear state, disciplined backend logic,
                  and a steady focus on the people using it.
                </p>
                <p className="font-script mt-3 text-[2rem] leading-none text-[#0c1b2e]">
                  Himanshi
                </p>
              </div>
            </div>

            <a
              href="#workspace"
              className="mt-6 font-mono text-[9.5px] uppercase tracking-[0.22em] text-white/55 transition-colors hover:text-white"
            >
              Scroll to open the door ↓
            </a>
          </motion.div>
        </div>

        {/* Tablet & Mobile clean 2×2 verified stats grid */}
        <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:hidden">
          {VERIFIED_RESULTS.map((r) => (
            <div key={r.id}>
              <p className="font-serif text-[2.5rem] leading-none text-white">
                {r.value}
              </p>
              <p className="mt-2 whitespace-pre-line font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.1em] text-white/60">
                {r.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
