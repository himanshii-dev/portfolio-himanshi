"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Menu, Palette, X } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, activeTheme, setTheme, themes } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [themeOpen, setThemeOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setThemeOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-border bg-[var(--nav-bg)]"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Editorial Script Wordmark — Blend of Reel 1 & Reel 2 */}
          <a
            href="#home"
            className="flex items-center gap-1 font-display text-lg font-semibold tracking-tight text-ink"
            aria-label="Himanshi Mehra — Back to top"
          >
            <span className="font-serif text-[23px] font-normal italic">himanshi</span>
            <span className="text-accent">.</span>
          </a>

          {/* Center Minimal Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative py-1 text-[12.5px] tracking-[0.01em] transition-colors duration-200 ${
                    active ? "font-medium text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-accent"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Compact Controls: 5-Theme Palette Switcher + Resume */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div ref={popoverRef} className="relative">
              <button
                type="button"
                onClick={() => setThemeOpen((prev) => !prev)}
                aria-expanded={themeOpen}
                aria-haspopup="menu"
                aria-label="Switch color theme"
                className="flex h-8 items-center gap-2 rounded-full border border-border-strong bg-surface px-2.5 text-[11.5px] text-ink transition-colors hover:border-accent"
              >
                <Palette className="h-3.5 w-3.5 text-ink-secondary" />
                <span className="flex items-center -space-x-1">
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: activeTheme.bgSwatch }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/15"
                    style={{ backgroundColor: activeTheme.accentSwatch }}
                  />
                </span>
                <span className="hidden font-mono text-[10.5px] sm:inline">
                  {activeTheme.name}
                </span>
              </button>

              <AnimatePresence>
                {themeOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 mt-2 w-60 rounded-xl border border-border-strong bg-surface p-1.5 shadow-2xl"
                  >
                    <p className="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                      5 Curated Themes
                    </p>
                    {themes.map((t) => {
                      const isSelected = theme === t.id;
                      return (
                        <button
                          key={t.id}
                          role="menuitemradio"
                          aria-checked={isSelected}
                          type="button"
                          onClick={() => {
                            setTheme(t.id);
                            setThemeOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-colors ${
                            isSelected
                              ? "bg-accent-soft text-ink"
                              : "text-ink-secondary hover:bg-surface-hover hover:text-ink"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="flex items-center -space-x-1">
                              <span
                                className="h-3.5 w-3.5 rounded-full border border-black/15"
                                style={{ backgroundColor: t.bgSwatch }}
                              />
                              <span
                                className="h-3.5 w-3.5 rounded-full border border-black/15"
                                style={{ backgroundColor: t.accentSwatch }}
                              />
                            </span>
                            <span>
                              <span className="block text-[12.5px] font-medium leading-tight">
                                {t.name}
                              </span>
                              <span className="block text-[10.5px] text-ink-muted">
                                {t.description}
                              </span>
                            </span>
                          </span>
                          {isSelected && <Check className="h-3.5 w-3.5 text-accent" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download="Himanshi_Mehra_Resume.pdf"
              className="editorial-link hidden text-[12.5px] font-medium text-ink transition-colors hover:text-accent sm:inline-flex"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-ink transition-colors hover:border-border-strong lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-border border-y border-border">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-4 font-serif text-3xl text-ink transition-colors hover:text-accent"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-ink-muted">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-8">
              <p className="eyebrow mb-3">Theme</p>
              <div className="flex flex-wrap gap-2">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      theme === t.id
                        ? "border-accent bg-accent-soft text-ink"
                        : "border-border text-ink-secondary"
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: t.accentSwatch }}
                    />
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <a
              href={PROFILE.resumeUrl}
              download="Himanshi_Mehra_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] text-accent-ink"
            >
              <span>Download Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
