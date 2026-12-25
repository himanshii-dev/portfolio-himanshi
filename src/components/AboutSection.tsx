"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const AboutLattice = dynamic(
  () => import("@/components/AboutLattice").then((m) => m.AboutLattice),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center border border-border bg-bg-elevated">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
          Loading geometry
        </span>
      </div>
    ),
  }
);

export function AboutSection() {
  return (
    <section id="about" className="rule-top scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Label Column */}
          <div className="lg:col-span-3">
            <p className="eyebrow">01 / Profile</p>
            <h2 className="mt-3 font-display text-2xl font-medium tracking-[-0.025em] text-ink sm:text-3xl">
              Engineering with{" "}
              <span className="font-serif text-[1.15em] font-normal italic">
                clarity
              </span>{" "}
              and restraint.
            </h2>

            {/* Subtle interactive 3D architectural lattice */}
            <div className="mt-8 aspect-[4/3] w-full max-w-[300px]">
              <AboutLattice />
            </div>
          </div>

          {/* Right Editorial Prose + Metadata Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-9"
          >
            <p className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-normal leading-[1.32] tracking-[-0.02em] text-ink">
              {PROFILE.aboutParagraphs[0]}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 text-[15px] leading-[1.7] text-ink-secondary sm:grid-cols-2">
              <p>{PROFILE.aboutParagraphs[1]}</p>
              <p>{PROFILE.aboutParagraphs[2]}</p>
            </div>

            {/* Swiss-style Metadata Hairline Ledger */}
            <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border pt-8 sm:grid-cols-3 lg:grid-cols-5">
              {PROFILE.facts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                    {fact.label}
                  </p>
                  <p className="mt-1.5 text-[14px] font-medium text-ink">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
