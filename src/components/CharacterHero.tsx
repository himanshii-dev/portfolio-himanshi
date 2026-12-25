"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { AnimatedGirlCanvas, GazeMode } from "@/components/AnimatedGirlCanvas";
import { PROFILE } from "@/data/portfolio";

const GAZE_BUTTONS: { id: GazeMode; label: string }[] = [
  { id: "left", label: "Left" },
  { id: "center", label: "Center" },
  { id: "right", label: "Right" },
  { id: "follow", label: "Follow" },
];

export function CharacterHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const targetRef = useRef({ x: 0, y: 0, active: false });
  const [gazeMode, setGazeMode] = useState<GazeMode>("follow");

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      // Normalized -1..1 centered on the character focal zone
      const nx = Math.max(-1, Math.min(1, ((e.clientX / w) - 0.5) * 2.2));
      const ny = Math.max(-1, Math.min(1, -((e.clientY / h) - 0.44) * 2.2));
      targetRef.current = { x: nx, y: ny, active: true };
    };

    const onLeave = () => {
      targetRef.current.active = false;
    };

    const onTouchStart = (e: TouchEvent) => {
      if (!e.touches[0]) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const t = e.touches[0];
      targetRef.current = {
        x: Math.max(-1, Math.min(1, ((t.clientX / w) - 0.5) * 2.2)),
        y: Math.max(-1, Math.min(1, -((t.clientY / h) - 0.44) * 2.2)),
        active: true,
      };
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchstart", onTouchStart);
    };
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-20"
      style={{
        background:
          "radial-gradient(ellipse 78% 72% at 50% 44%, var(--hero-studio-bg) 0%, var(--hero-studio-edge) 100%)",
      }}
    >
      {/* Subtle soft bottom horizon fade for seamless blend into Reel 2 section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background: "linear-gradient(to top, var(--hero-studio-edge) 0%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Left Editorial Intro — Exact Reel 1 (`abiemaxey.com/hello2`) Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="order-2 flex flex-col items-start lg:order-1 lg:col-span-4 lg:pr-6"
          >
            <h1 className="font-serif text-[clamp(2.65rem,4.7vw,4.35rem)] leading-[1.03] tracking-[-0.02em] text-ink">
              Hi, I&rsquo;m{" "}
              <span
                className="italic"
                style={{ color: "var(--hero-accent-text)" }}
              >
                Himanshi.
              </span>
            </h1>

            <p className="mt-4 font-serif text-[clamp(1.25rem,2vw,1.7rem)] italic leading-[1.28] text-ink-secondary">
              I build real-time systems,
              <br />
              and ship products that feel alive.
            </p>

            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-ink-muted">
              Full-stack &amp; applied AI developer at {PROFILE.education[0].institution}.
              Move your cursor — she follows your gaze.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-[11.5px] font-medium uppercase tracking-[0.12em] transition-transform duration-300 hover:scale-[1.02]"
                style={{
                  backgroundColor: "var(--hero-cta-bg)",
                  color: "var(--hero-cta-ink)",
                }}
              >
                <span>See my work</span>
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3 w-3" />
                </span>
              </a>

              <a
                href="#contact"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-ink"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Center Signature 3D Animated Girl Tracking the Cursor */}
          <div className="relative order-1 flex h-[380px] flex-col items-center justify-end sm:h-[470px] lg:order-2 lg:col-span-5 lg:h-[620px]">
            <AnimatedGirlCanvas gazeMode={gazeMode} targetRef={targetRef} />

            {/* Iconic Reel 1 Gaze Toggle Pills (`Left` / `Center` / `Right` / `Follow`) */}
            <div
              className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-full border border-border-strong bg-surface p-1 shadow-sm"
              role="group"
              aria-label="Character gaze direction controls"
            >
              {GAZE_BUTTONS.map((btn) => {
                const active = gazeMode === btn.id;
                return (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => setGazeMode(btn.id)}
                    className={`rounded-full px-3 py-1 font-mono text-[10.5px] tracking-[0.04em] transition-all duration-200 ${
                      active
                        ? "bg-accent text-accent-ink shadow-sm"
                        : "text-ink-secondary hover:bg-surface-hover hover:text-ink"
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Minimal Discipline Stack — Reel 1 Balance */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="order-3 hidden flex-col items-end gap-3 text-right lg:flex lg:col-span-3"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Focus Areas
            </span>
            <div className="h-px w-16 bg-border-strong" />
            <a
              href="#workspace"
              className="font-sans text-[13px] text-ink-secondary transition-colors hover:text-accent"
            >
              Full-Stack &amp; Socket.IO
            </a>
            <a
              href="#projects"
              className="font-sans text-[13px] text-ink-secondary transition-colors hover:text-accent"
            >
              Next.js &amp; TypeScript Systems
            </a>
            <a
              href="#github"
              className="font-sans text-[13px] text-ink-secondary transition-colors hover:text-accent"
            >
              Applied AI &amp; Computer Vision
            </a>
            <div className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" />
              <span>{PROFILE.statusLabel}</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Bottom Scroll Strip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 pb-5 pt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:px-8 lg:px-12">
        <span>NIT Jalandhar · B.Tech IT</span>
        <span className="hidden sm:inline">Scroll to explore story ↓</span>
        <span>@{PROFILE.handle}</span>
      </div>
    </section>
  );
}
