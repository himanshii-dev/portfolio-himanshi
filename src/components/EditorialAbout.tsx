"use client";

import React from "react";
import { motion } from "framer-motion";
import { PROFILE } from "@/data/portfolio";

const ABOUT_STATS = [
  { value: "7.80", label: "CGPA · B.Tech IT" },
  { value: "2024 – 2028", label: "NIT Jalandhar" },
  { value: "Jalandhar", label: "Punjab, India" },
  { value: "Cybernauts", label: "Core Member · 100+ students" },
];

export function EditorialAbout() {
  return (
    <section
      id="about"
      className="relative scroll-mt-16 overflow-hidden py-24 sm:py-32"
      style={{
        background:
          "linear-gradient(150deg, var(--arch-band-top) 0%, var(--arch-band-bottom) 100%)",
        color: "var(--arch-band-ink)",
      }}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Arched Portrait Cutout — Exact Reel 2 Composition */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[360px] lg:col-span-5 lg:max-w-[400px]"
          >
            <div
              className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] shadow-2xl"
              style={{ backgroundColor: "var(--arch-frame-bg)" }}
            >
              <img
                src="/character/center.jpg"
                alt="Animated character portrait of Himanshi Mehra"
                className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 hover:scale-[1.03]"
              />
              {/* Soft subtle edge gradient to harmonize portrait into the arch */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,22,40,0.68) 0%, transparent 100%)",
                }}
              />
              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-white/80">
                <span>Himanshi Mehra</span>
                <span>IT &rsquo;28</span>
              </div>
            </div>
          </motion.div>

          {/* Right Editorial Serif Statement + 4-Column Stat Strip */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p
              className="font-mono text-[10.5px] uppercase tracking-[0.18em]"
              style={{ color: "var(--arch-band-muted)" }}
            >
              &bull; About Me
            </p>

            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.3vw,3.95rem)] font-normal leading-[1.08] tracking-[-0.02em]">
              I&rsquo;m Himanshi, a full-stack developer turning ideas into{" "}
              <span className="italic opacity-65">calm, useful</span> products,
              from the database to the last pixel.
            </h2>

            <p
              className="mt-7 max-w-xl text-[15px] leading-[1.72]"
              style={{ color: "var(--arch-band-muted)" }}
            >
              {PROFILE.aboutParagraphs[0]} {PROFILE.aboutParagraphs[1]}
            </p>

            {/* 4-column editorial hairline metadata strip */}
            <div
              className="mt-12 grid grid-cols-2 gap-6 border-t pt-6 sm:grid-cols-4"
              style={{ borderColor: "rgba(18, 32, 49, 0.16)" }}
            >
              {ABOUT_STATS.map((item) => (
                <div key={item.label}>
                  <p className="font-serif text-[1.4rem] leading-tight sm:text-[1.6rem]">
                    {item.value}
                  </p>
                  <p
                    className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em]"
                    style={{ color: "var(--arch-band-muted)" }}
                  >
                    {item.label}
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
