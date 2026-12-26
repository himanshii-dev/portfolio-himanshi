"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface SlideSpec {
  id: string;
  label: string;
}

/**
 * Wraps each portfolio section with a subtle keynote-style slide reveal:
 * smooth entrance lift, micro-scale focus, and depth fade as you move
 * between presentation slides.
 */
export function SlideTransition({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Gentle keynote depth: eases in smoothly from slightly lower/scaled, settles flat at center
  const y = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [36, 0, 0, -24]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.975, 1, 1, 0.985]);
  const opacity = useTransform(scrollYProgress, [0, 0.14, 0.88, 1], [0.35, 1, 1, 0.65]);

  return (
    <div ref={ref} className={`deck-slide relative ${className}`}>
      <motion.div
        style={{ y, scale, opacity }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Top thin progress rail + right-edge floating presentation slide indicator
 * with click-to-jump dots and PageUp / PageDown slide stepping.
 */
export function PresentationControls({ slides }: { slides: SlideSpec[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const els = slides
      .map((s) => document.getElementById(s.id))
      .filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          const idx = slides.findIndex((s) => s.id === visible[0].target.id);
          if (idx !== -1) setActiveIndex(idx);
        }
      },
      { rootMargin: "-25% 0px -35% 0px", threshold: [0.1, 0.25, 0.5, 0.75] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [slides]);

  const jumpTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, idx));
    const el = document.getElementById(slides[clamped].id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveIndex(clamped);
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "PageDown") {
        e.preventDefault();
        jumpTo(activeIndex + 1);
      } else if (e.key === "PageUp") {
        e.preventDefault();
        jumpTo(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  return (
    <>
      {/* Top keynote progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left bg-accent"
      />

      {/* Floating Right-Edge Slide Navigation Dots (desktop) */}
      <aside
        aria-label="Presentation slide navigation"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-border-strong bg-surface/90 px-1.5 py-2.5 shadow-md backdrop-blur-sm xl:flex"
      >
        <button
          type="button"
          onClick={() => jumpTo(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous slide"
          className="flex h-6 w-6 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-accent-soft hover:text-accent disabled:opacity-30"
        >
          <ChevronUp className="h-3.5 w-3.5" />
        </button>

        <div className="flex flex-col items-center gap-2 py-1">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => jumpTo(idx)}
                aria-label={`Jump to slide ${idx + 1}: ${slide.label}`}
                title={`${String(idx + 1).padStart(2, "0")} · ${slide.label}`}
                className="group relative flex h-4 w-4 items-center justify-center"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    active
                      ? "h-3 w-1.5 bg-accent"
                      : "h-1.5 w-1.5 bg-ink-muted/45 group-hover:scale-125 group-hover:bg-accent"
                  }`}
                />
                <span className="pointer-events-none absolute right-6 whitespace-nowrap rounded-md border border-border-strong bg-surface px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100">
                  {String(idx + 1).padStart(2, "0")} · {slide.label}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => jumpTo(activeIndex + 1)}
          disabled={activeIndex === slides.length - 1}
          aria-label="Next slide"
          className="flex h-6 w-6 items-center justify-center rounded-full text-ink-secondary transition-colors hover:bg-accent-soft hover:text-accent disabled:opacity-30"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>

        <span className="mt-0.5 font-mono text-[8.5px] text-ink-muted">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
      </aside>
    </>
  );
}
