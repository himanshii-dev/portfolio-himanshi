"use client";

import React from "react";
import { motion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";

export function SkillsSection() {
  return (
    <section id="skills" className="rule-top scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Header column */}
          <div className="lg:col-span-4">
            <p className="eyebrow">04 / Technical Stack</p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
              Languages, systems &amp;{" "}
              <span className="font-serif font-normal italic">core craft.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-ink-muted">
              A focused toolkit shaped by shipping full-stack applications and
              practicing core computer science fundamentals.
            </p>
          </div>

          {/* Hairline-ruled Index */}
          <div className="divide-y divide-border border-y border-border lg:col-span-8">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-accent">
                      {group.index}
                    </span>
                    <h3 className="font-display text-base font-medium text-ink">
                      {group.title}
                    </h3>
                  </div>
                  <p className="mt-1 pl-7 text-xs text-ink-muted">{group.note}</p>
                </div>

                <div className="flex flex-wrap gap-2 sm:col-span-8 sm:pl-4">
                  {group.items.map((item) => (
                    <span
                      key={`${group.title}-${item.name}`}
                      className="inline-flex items-center gap-2 border border-border bg-surface/65 px-3 py-1.5 text-[13px] text-ink-secondary transition-colors hover:border-border-strong hover:text-ink"
                    >
                      {item.icon && (
                        <img
                          src={item.icon}
                          alt=""
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 object-contain opacity-90 ${
                            item.monochrome ? "mono-icon-adapt" : ""
                          }`}
                        />
                      )}
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
