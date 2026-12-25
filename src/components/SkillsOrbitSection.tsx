"use client";

import React, { useEffect, useRef, useState } from "react";
import { SKILL_ORBS, PhysicsOrbItem } from "@/data/portfolio";
import { RotateCcw } from "lucide-react";

interface OrbBody extends PhysicsOrbItem {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const CATEGORIES = ["Languages", "Frontend", "Backend", "Databases", "Tools", "Core CS"] as const;

export function SkillsOrbitSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orbRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const bodiesRef = useRef<OrbBody[]>([]);
  const dragRef = useRef<{
    id: string;
    pointerId: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    lastY: number;
    lastT: number;
  } | null>(null);
  const [hoveredOrb, setHoveredOrb] = useState<PhysicsOrbItem | null>(null);
  const [activeCat, setActiveCat] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  const seedBodies = () => {
    const el = containerRef.current;
    if (!el) return;
    const width = el.clientWidth || 1000;
    const height = el.clientHeight || 440;
    const scale = width < 640 ? 0.7 : width < 960 ? 0.85 : 1;

    bodiesRef.current = SKILL_ORBS.map((orb, idx) => {
      const r = (orb.size / 2) * scale;
      const cols = Math.max(4, Math.floor((width - 60) / (96 * scale)));
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x =
        48 +
        (col / Math.max(1, cols - 1)) * Math.max(100, width - 96) +
        (Math.random() - 0.5) * 18;
      const y = height - 100 - row * (74 * scale) - Math.random() * 28;
      return {
        ...orb,
        r,
        x: Math.max(r + 6, Math.min(width - r - 6, x)),
        y: Math.max(r + 12, Math.min(height - r - 8, y)),
        vx: (Math.random() - 0.5) * 12,
        vy: 0,
      };
    });
    setReady(true);
  };

  useEffect(() => {
    seedBodies();
    const onResize = () => seedBodies();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!ready) return;
    let raf = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      const el = containerRef.current;
      if (el) {
        const W = el.clientWidth;
        const H = el.clientHeight;
        const bodies = bodiesRef.current;

        // Dome floor arc matching Reel 2 curved blue horizon!
        const domeCx = W * 0.5;
        const domeR = Math.max(W * 0.72, 620);
        const domeCy = H + domeR - Math.min(H * 0.25, 110);

        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const isDragged = dragRef.current?.id === b.id;
          if (!isDragged) {
            b.vy += 680 * dt; // calm gravity
            b.vx *= 0.992;
            b.vy *= 0.992;
            b.x += b.vx * dt;
            b.y += b.vy * dt;

            // Side walls
            if (b.x - b.r < 8) {
              b.x = b.r + 8;
              b.vx = Math.abs(b.vx) * 0.55;
            } else if (b.x + b.r > W - 8) {
              b.x = W - b.r - 8;
              b.vx = -Math.abs(b.vx) * 0.55;
            }

            // Ceiling clamp
            if (b.y - b.r < 8) {
              b.y = b.r + 8;
              b.vy = Math.abs(b.vy) * 0.45;
            }

            // Floor clamp
            if (b.y + b.r > H - 6) {
              b.y = H - b.r - 6;
              b.vy = -Math.abs(b.vy) * 0.42;
              b.vx *= 0.94;
            }

            // Soft gentle curved dome interaction (keeps orbs playfully arched!)
            const dxD = b.x - domeCx;
            const dyD = b.y - domeCy;
            const distD = Math.hypot(dxD, dyD);
            const minDomeDist = domeR * 0.92 + b.r;
            if (distD < minDomeDist && distD > 0.001) {
              // Allow orbs to rest near the curve softly without locking out center
              const push = (minDomeDist - distD) * 0.08;
              b.x += (dxD / distD) * push;
              b.y += (dyD / distD) * push;
              b.vy *= 0.9;
            }
          }
        }

        // Pairwise orb-orb elastic collisions (2 relaxation passes for crisp stacking)
        for (let pass = 0; pass < 2; pass++) {
          for (let i = 0; i < bodies.length; i++) {
            for (let j = i + 1; j < bodies.length; j++) {
              const a = bodies[i];
              const b = bodies[j];
              const dx = b.x - a.x;
              const dy = b.y - a.y;
              const dist = Math.hypot(dx, dy);
              const minDist = a.r + b.r + 4;
              if (dist < minDist && dist > 0.001) {
                const nx = dx / dist;
                const ny = dy / dist;
                const overlap = (minDist - dist) * 0.5;
                if (dragRef.current?.id !== a.id) {
                  a.x -= nx * overlap;
                  a.y -= ny * overlap;
                }
                if (dragRef.current?.id !== b.id) {
                  b.x += nx * overlap;
                  b.y += ny * overlap;
                }
                if (pass === 0) {
                  const rvx = b.vx - a.vx;
                  const rvy = b.vy - a.vy;
                  const vn = rvx * nx + rvy * ny;
                  if (vn < 0) {
                    const imp = -vn * 0.62;
                    if (dragRef.current?.id !== a.id) {
                      a.vx -= imp * nx;
                      a.vy -= imp * ny;
                    }
                    if (dragRef.current?.id !== b.id) {
                      b.vx += imp * nx;
                      b.vy += imp * ny;
                    }
                  }
                }
              }
            }
          }
        }

        // Push GPU transforms directly without triggering React re-renders
        for (let i = 0; i < bodies.length; i++) {
          const b = bodies[i];
          const node = orbRefs.current[b.id];
          if (node) {
            node.style.transform = `translate3d(${b.x - b.r}px, ${b.y - b.r}px, 0)`;
            node.style.width = `${b.r * 2}px`;
            node.style.height = `${b.r * 2}px`;
          }
        }
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [ready]);

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const body = bodiesRef.current.find((b) => b.id === id);
    if (!body) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    dragRef.current = {
      id,
      pointerId: e.pointerId,
      offsetX: body.x - px,
      offsetY: body.y - py,
      lastX: px,
      lastY: py,
      lastT: performance.now(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    const el = containerRef.current;
    if (!d || !el) return;
    const rect = el.getBoundingClientRect();
    const body = bodiesRef.current.find((b) => b.id === d.id);
    if (!body) return;
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const now = performance.now();
    const dt = Math.max(0.008, (now - d.lastT) / 1000);
    body.vx = Math.max(-720, Math.min(720, (px - d.lastX) / dt));
    body.vy = Math.max(-720, Math.min(720, (py - d.lastY) / dt));
    body.x = Math.max(body.r, Math.min(rect.width - body.r, px + d.offsetX));
    body.y = Math.max(body.r, Math.min(rect.height - body.r, py + d.offsetY));
    d.lastX = px;
    d.lastY = py;
    d.lastT = now;
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const handleDropBurst = () => {
    bodiesRef.current.forEach((b) => {
      b.vy -= 260 + Math.random() * 220;
      b.vx += (Math.random() - 0.5) * 260;
    });
  };

  return (
    <section
      id="skills"
      className="rule-top relative scroll-mt-16 overflow-hidden bg-bg pb-0 pt-24 sm:pt-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">&bull; Skills</p>
            <h2 className="mt-3 font-serif text-[clamp(2.35rem,4.6vw,4.1rem)] leading-[1.04] tracking-[-0.02em] text-ink">
              The stack,{" "}
              <span className="italic" style={{ color: "var(--accent)" }}>
                in your hands
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:items-end">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const selected = activeCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCat(selected ? null : cat)}
                    className={`rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                      selected
                        ? "border-accent bg-accent text-accent-ink"
                        : "border-border text-ink-muted hover:border-border-strong hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                {hoveredOrb
                  ? `${hoveredOrb.label} · ${hoveredOrb.category}`
                  : "Drag, toss & bounce the orbs"}
              </span>
              <button
                type="button"
                onClick={handleDropBurst}
                className="inline-flex items-center gap-1 rounded-full border border-border-strong px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                title="Bounce all skill orbs"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Toss</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Physics Bubble Arena with Curved Horizon Dome (Exact Reel 2 Signature!) */}
      <div
        ref={containerRef}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mt-10 h-[380px] w-full touch-none select-none overflow-hidden sm:h-[440px]"
      >
        {/* Soft curved blue horizon dome rising across bottom center */}
        <div
          className="pointer-events-none absolute left-1/2 top-[76%] h-[1500px] w-[1500px] -translate-x-1/2 rounded-full opacity-90 sm:w-[1900px]"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, var(--orb-dome) 0%, rgba(159,194,230,0.45) 38%, transparent 70%)",
          }}
        />

        {SKILL_ORBS.map((orb) => {
          const dimmed = activeCat !== null && orb.category !== activeCat;
          const isDark = orb.tone === "dark";
          const isBlue = orb.tone === "blue";
          return (
            <button
              key={orb.id}
              ref={(el) => {
                orbRefs.current[orb.id] = el;
              }}
              type="button"
              onPointerDown={(e) => handlePointerDown(e, orb.id)}
              onMouseEnter={() => setHoveredOrb(orb)}
              onMouseLeave={() => setHoveredOrb(null)}
              onFocus={() => setHoveredOrb(orb)}
              onBlur={() => setHoveredOrb(null)}
              style={{
                backgroundColor: isDark
                  ? "#1d5bbf"
                  : isBlue
                  ? "#c5dcf5"
                  : "#ffffff",
                color: isDark ? "#ffffff" : "#122338",
                borderColor: isDark
                  ? "#16489a"
                  : "rgba(18, 35, 56, 0.16)",
                opacity: dimmed ? 0.25 : 1,
              }}
              className="absolute left-0 top-0 flex cursor-grab items-center justify-center rounded-full border text-center font-sans text-[11px] font-medium shadow-sm transition-opacity duration-200 active:cursor-grabbing sm:text-[12px]"
            >
              <span className="pointer-events-none px-1.5 leading-tight">
                {orb.label}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
