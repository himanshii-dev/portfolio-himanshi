"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Code2, Download, Eye, Github } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface HotspotZone {
  id: string;
  code: string;
  label: string;
  snippet: string[];
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  cardPos: { left: string; top: string };
}

const HOTSPOTS: HotspotZone[] = [
  {
    id: "monitors",
    code: "01",
    label: "Architecture",
    snippet: ["router.use(verifyJWT)", "roles: 3 isolated scopes", "latency: <15ms ws"],
    x0: 0.08,
    y0: 0.28,
    x1: 0.34,
    y1: 0.72,
    cardPos: { left: "6%", top: "18%" },
  },
  {
    id: "builder",
    code: "02",
    label: "Himanshi Mehra",
    snippet: ["Full-Stack Developer", "NIT Jalandhar · IT '28", "focus: systems & UI"],
    x0: 0.39,
    y0: 0.11,
    x1: 0.65,
    y1: 0.82,
    cardPos: { left: "65%", top: "18%" },
  },
  {
    id: "laptop",
    code: "03",
    label: "Real-Time Core",
    snippet: ["io.to(room).emit('msg')", "cursor: limit(30)", "receipt: ✓✓ read"],
    x0: 0.31,
    y0: 0.50,
    x1: 0.56,
    y1: 0.85,
    cardPos: { left: "24%", top: "72%" },
  },
  {
    id: "desk",
    code: "04",
    label: "Algorithms",
    snippet: ["leetcode: 380+ solved", "rating: 1600+ contest", "global rank: 888"],
    x0: 0.66,
    y0: 0.54,
    x1: 0.93,
    y1: 0.82,
    cardPos: { left: "67%", top: "48%" },
  },
];

/* Subtle horizontal showcase strip behind the centerpiece figure (Reel 2 aesthetic) */
const REEL_CARDS = [
  {
    label: "Talk-a-tive",
    tag: "Live Chat · Socket.IO",
    image: "/projects/talk-a-tive.png",
    bg: "#0e1222",
  },
  {
    label: "SwiftFix",
    tag: "Marketplace · RBAC",
    bg: "#0b1a36",
    accent: true,
  },
  {
    label: "ProBlog",
    tag: "Editorial · TipTap",
    bg: "#17141f",
  },
  {
    label: "Surveillance",
    tag: "YOLOv8 · OpenCV",
    image: "/projects/surveillance-preview.jpg",
    bg: "#0b181b",
  },
];

const ASCII_RAMP = " .:-=+*#%@";
const CODE_TOKENS = ["{", "}", "=", ">", "0", "1", "/", ";", ":", "<", "+", "*", "x", "_"];

interface LuminanceCell {
  lum: number;
}

export function HeroSection() {
  const { activeTheme } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const cellsRef = useRef<LuminanceCell[] | null>(null);
  const gridDimRef = useRef({ cols: 108, rows: 61 });
  const imgReadyRef = useRef(false);

  const pointerRef = useRef({
    x: 0.5,
    y: 0.45,
    tx: 0.5,
    ty: 0.45,
    active: 0,
    inside: false,
  });

  const [hoveredZone, setHoveredZone] = useState<string | null>(null);
  const [scanMode, setScanMode] = useState(false);
  const [ambientChars, setAmbientChars] = useState<string[]>([
    "io.emit()",
    "async/await",
    "0x2F -> {}",
    "const dp=[]",
  ]);

  const hoveredZoneRef = useRef<string | null>(null);
  const scanModeRef = useRef(false);
  const activeThemeRef = useRef(activeTheme);

  hoveredZoneRef.current = hoveredZone;
  scanModeRef.current = scanMode;
  activeThemeRef.current = activeTheme;

  // Smooth cursor parallax for depth across backdrop reel strip & code squares
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 110, damping: 24, mass: 0.65 });
  const smy = useSpring(my, { stiffness: 110, damping: 24, mass: 0.65 });
  const stripX = useTransform(smx, [-1, 1], [18, -18]);
  const stripY = useTransform(smy, [-1, 1], [8, -8]);
  const blockLeftX = useTransform(smx, [-1, 1], [-12, 12]);
  const blockLeftY = useTransform(smy, [-1, 1], [-6, 6]);
  const blockRightX = useTransform(smx, [-1, 1], [14, -14]);
  const blockRightY = useTransform(smy, [-1, 1], [8, -8]);

  useEffect(() => {
    const sets = [
      ["io.emit()", "async/await", "0x2F -> {}", "const dp=[]"],
      ["RBAC: true", "=> 200 OK", "O(n log n)", "cursor: 30"],
      ["jwt.verify", "socket.on()", "dfs(node)", "npm build"],
      ["// live ui", "export App", "Mongo.find", "rank: #888"],
    ];
    let i = 0;
    const id = window.setInterval(() => {
      i = (i + 1) % sets.length;
      setAmbientChars(sets[i]);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  // Pre-sample developer workspace photograph for luminance ASCII rendering
  useEffect(() => {
    const img = new Image();
    img.src = "/images/hero-developer.jpg";
    img.onload = () => {
      const { cols, rows } = gridDimRef.current;
      const off = document.createElement("canvas");
      off.width = cols;
      off.height = rows;
      const ctx = off.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, cols, rows);
      const data = ctx.getImageData(0, 0, cols, rows).data;
      const arr: LuminanceCell[] = new Array(cols * rows);
      for (let i = 0; i < cols * rows; i++) {
        const r = data[i * 4];
        const g = data[i * 4 + 1];
        const b = data[i * 4 + 2];
        arr[i] = { lum: (0.299 * r + 0.587 * g + 0.114 * b) / 255 };
      }
      cellsRef.current = arr;
      imgReadyRef.current = true;
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let tick = 0;

    const resizeCanvases = () => {
      const stage = stageRef.current;
      const bg = bgCanvasRef.current;
      const fx = fxCanvasRef.current;
      if (!stage || !bg || !fx) return;
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      bg.width = Math.max(1, Math.floor(rect.width * dpr));
      bg.height = Math.max(1, Math.floor(rect.height * dpr));
      fx.width = Math.max(1, Math.floor(rect.width * dpr));
      fx.height = Math.max(1, Math.floor(rect.height * dpr));

      bg.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
      fx.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvases();
    const ro = new ResizeObserver(resizeCanvases);
    if (stageRef.current) ro.observe(stageRef.current);

    const draw = () => {
      tick += 1;
      const stage = stageRef.current;
      const bg = bgCanvasRef.current;
      const fx = fxCanvasRef.current;
      if (!stage || !bg || !fx) {
        rafId = requestAnimationFrame(draw);
        return;
      }

      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const p = pointerRef.current;
      const theme = activeThemeRef.current;

      p.x += (p.tx - p.x) * 0.16;
      p.y += (p.ty - p.y) * 0.16;
      const targetActive = p.inside || scanModeRef.current ? 1 : 0;
      p.active += (targetActive - p.active) * 0.12;

      // Halftone dot matrix backdrop
      const bgCtx = bg.getContext("2d");
      if (bgCtx) {
        bgCtx.clearRect(0, 0, w, h);
        const gap = w < 640 ? 18 : 22;
        const px = p.x * w;
        const py = p.y * h;
        const radius = w < 640 ? 120 : 220;

        for (let gy = gap * 0.5; gy < h; gy += gap) {
          for (let gx = gap * 0.5; gx < w; gx += gap) {
            const vFade = 1 - Math.max(0, (gy / h - 0.55) * 1.4);
            if (vFade <= 0.08) continue;
            const dx = gx - px;
            const dy = gy - py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const boost =
              p.active > 0.02 && dist < radius ? (1 - dist / radius) * p.active : 0;

            bgCtx.fillStyle = boost > 0.22 ? theme.stageGlyph : theme.stageDot;
            bgCtx.globalAlpha =
              boost > 0.22 ? (0.28 + boost * 0.65) * vFade : 0.65 * vFade;
            bgCtx.beginPath();
            bgCtx.arc(gx, gy, 1 + boost * 1.35, 0, Math.PI * 2);
            bgCtx.fill();
          }
        }
        bgCtx.globalAlpha = 1;
      }

      // Live luminance-mapped ASCII code reveal
      const fxCtx = fx.getContext("2d");
      if (fxCtx) {
        fxCtx.clearRect(0, 0, w, h);
        const cells = cellsRef.current;

        if (cells && imgReadyRef.current && p.active > 0.015) {
          const { cols, rows } = gridDimRef.current;
          const cellW = w / cols;
          const cellH = h / rows;
          const zone = HOTSPOTS.find((z) => z.id === hoveredZoneRef.current);
          const isScanAll = scanModeRef.current;

          const lensX = p.x * w;
          const lensY = p.y * h;
          const lensRadius = Math.max(w, h) * 0.18;

          const fontSize = Math.max(7.5, Math.min(12.5, cellW * 1.04));
          fxCtx.font = `500 ${fontSize}px "IBM Plex Mono", ui-monospace, monospace`;
          fxCtx.textAlign = "center";
          fxCtx.textBaseline = "middle";

          const stepTime = prefersReduced ? 0 : Math.floor(tick / 6);

          for (let r = 0; r < rows; r++) {
            const cy = (r + 0.5) * cellH;
            const ny = (r + 0.5) / rows;
            for (let c = 0; c < cols; c++) {
              const cx = (c + 0.5) * cellW;
              const nx = (c + 0.5) / cols;

              let reveal = 0;
              if (isScanAll) {
                reveal = 0.92;
              } else {
                const dx = cx - lensX;
                const dy = cy - lensY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < lensRadius) {
                  reveal = Math.max(reveal, Math.pow(1 - dist / lensRadius, 0.72));
                }
                if (zone && nx >= zone.x0 && nx <= zone.x1 && ny >= zone.y0 && ny <= zone.y1) {
                  const edgeX = Math.min(nx - zone.x0, zone.x1 - nx) / 0.04;
                  const edgeY = Math.min(ny - zone.y0, zone.y1 - ny) / 0.04;
                  reveal = Math.max(reveal, Math.min(1, edgeX, edgeY) * 0.88);
                }
              }

              const alpha = reveal * p.active;
              if (alpha < 0.05) continue;

              const cell = cells[r * cols + c];
              if (cell.lum < 0.035) continue;

              fxCtx.fillStyle = theme.stageBg;
              fxCtx.globalAlpha = alpha * (isScanAll ? 0.84 : 0.78);
              fxCtx.fillRect(c * cellW, r * cellH, cellW + 0.5, cellH + 0.5);

              const hash = (r * 31 + c * 17 + stepTime) % 19;
              const isHighlight = cell.lum > 0.52 || (hash === 0 && cell.lum > 0.2);

              const glyph =
                isHighlight && hash < 4
                  ? CODE_TOKENS[(r * 7 + c * 13 + stepTime) % CODE_TOKENS.length]
                  : ASCII_RAMP[Math.min(ASCII_RAMP.length - 1, Math.floor(cell.lum * ASCII_RAMP.length))];

              if (glyph === " ") continue;

              if (cell.lum > 0.62) {
                fxCtx.fillStyle = "#ffffff";
                fxCtx.globalAlpha = alpha * 0.96;
              } else if (cell.lum > 0.26 || isHighlight) {
                fxCtx.fillStyle = theme.stageGlyph;
                fxCtx.globalAlpha = alpha * Math.min(1, cell.lum * 1.45 + 0.22);
              } else {
                fxCtx.fillStyle = theme.stageAccent;
                fxCtx.globalAlpha = alpha * 0.86;
              }

              fxCtx.fillText(glyph, cx, cy);
            }
          }

          // Electric blue corner square accent tracking pointer
          if (!isScanAll && p.inside) {
            const sqSize = w < 640 ? 22 : 34;
            const bx = Math.round(lensX / 12) * 12 + 22;
            const by = Math.round(lensY / 12) * 12 - sqSize - 14;
            fxCtx.fillStyle = theme.stageAccent;
            fxCtx.globalAlpha = p.active * 0.85;
            fxCtx.fillRect(bx, by, sqSize, sqSize);
            fxCtx.fillStyle = "#ffffff";
            fxCtx.globalAlpha = p.active * 0.95;
            fxCtx.font = `500 9px "IBM Plex Mono", ui-monospace, monospace`;
            fxCtx.textAlign = "left";
            fxCtx.fillText("01", bx + 6, by + 13);
            fxCtx.fillText("=>", bx + 6, by + 25);
          }

          fxCtx.globalAlpha = 1;
        }
      }

      if (!prefersReduced || p.active > 0.01) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = stageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));

      pointerRef.current.tx = nx;
      pointerRef.current.ty = ny;
      pointerRef.current.inside = true;
      mx.set((nx - 0.5) * 2);
      my.set((ny - 0.5) * 2);

      let hit: string | null = null;
      for (const z of HOTSPOTS) {
        if (nx >= z.x0 && nx <= z.x1 && ny >= z.y0 && ny <= z.y1) {
          hit = z.id;
          if (z.id === "laptop") break;
        }
      }
      setHoveredZone(hit);
    },
    [mx, my]
  );

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.inside = false;
    mx.set(0);
    my.set(0);
    setHoveredZone(null);
  }, [mx, my]);

  const activeZone = HOTSPOTS.find((z) => z.id === hoveredZone) ?? null;

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      {/* Full-bleed dark editorial canvas inspired by both Instagram reels + Razorpay */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative flex flex-1 cursor-crosshair select-none flex-col justify-between overflow-hidden border-b border-[var(--stage-border)]"
        style={{ backgroundColor: "var(--stage-bg)" }}
        role="region"
        aria-label="Himanshi Mehra interactive hero workspace"
      >
        {/* Layer 1: Halftone dot-matrix canvas */}
        <canvas
          ref={bgCanvasRef}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />

        {/* Layer 2: Subtle editorial reel strip drifting behind centerpiece figure (Instagram Reel 2) */}
        <motion.div
          style={{ x: stripX, y: stripY }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-4%] top-[14%] z-[1] hidden items-center justify-center gap-5 opacity-[0.34] lg:flex"
        >
          {REEL_CARDS.map((card, i) => (
            <div
              key={card.label}
              className="relative aspect-[16/10] w-[24%] shrink-0 overflow-hidden border border-white/10"
              style={{
                backgroundColor: card.bg,
                transform: `translateY(${i % 2 === 0 ? "-14px" : "18px"})`,
              }}
            >
              {card.image ? (
                <img
                  src={card.image}
                  alt=""
                  className="h-full w-full object-cover object-top opacity-80"
                />
              ) : (
                <div className="flex h-full w-full flex-col justify-between p-5">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/50">
                    {card.tag}
                  </span>
                  <span
                    className="font-display text-2xl font-semibold tracking-tight text-white/90"
                    style={card.accent ? { color: "var(--stage-code-glyph)" } : undefined}
                  >
                    {card.label}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
            </div>
          ))}
        </motion.div>

        {/* Layer 3: Centerpiece realistic developer studio photograph */}
        <div className="pointer-events-none absolute inset-0 z-[2] flex items-end justify-center">
          <img
            src="/images/hero-developer.jpg"
            alt="Himanshi Mehra at her software development workspace"
            className="h-[88%] w-full max-w-[1440px] object-cover object-[50%_24%] sm:h-[94%] lg:h-full"
            style={{
              maskImage:
                "radial-gradient(ellipse 78% 92% at 50% 58%, #000 50%, rgba(0,0,0,0.45) 78%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 78% 92% at 50% 58%, #000 50%, rgba(0,0,0,0.45) 78%, transparent 100%)",
            }}
            draggable={false}
          />
        </div>

        {/* Contrast gradient ensuring bottom editorial typography reads sharply */}
        <div
          className="pointer-events-none absolute inset-0 z-[3]"
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,8,0.52) 0%, rgba(5,6,8,0.06) 28%, rgba(5,6,8,0.18) 58%, rgba(5,6,8,0.88) 88%, rgba(5,6,8,0.96) 100%)",
          }}
        />

        {/* Layer 4: Live luminance ASCII code-matrix canvas */}
        <canvas
          ref={fxCanvasRef}
          className="pointer-events-none absolute inset-0 z-[4] h-full w-full"
        />

        {/* Layer 5: Floating Razorpay-style electric blue code blocks */}
        <motion.div
          style={{ x: blockLeftX, y: blockLeftY, backgroundColor: "var(--stage-code-block)" }}
          className="pointer-events-none absolute left-[6%] top-[28%] z-[5] hidden w-[88px] p-2.5 font-mono text-[9.5px] leading-[1.35] text-white/95 md:block"
        >
          <span className="block opacity-70">{"//"}</span>
          <span className="block">{ambientChars[0]}</span>
          <span className="block">{ambientChars[1]}</span>
        </motion.div>

        <motion.div
          style={{ x: blockRightX, y: blockRightY, backgroundColor: "var(--stage-code-block)" }}
          className="pointer-events-none absolute right-[7%] top-[20%] z-[5] hidden w-[98px] p-2.5 font-mono text-[9.5px] leading-[1.35] text-white/95 md:block"
        >
          <span className="block">{ambientChars[2]}</span>
          <span className="block">{ambientChars[3]}</span>
          <span className="block opacity-70">~build:ok</span>
        </motion.div>

        {/* Context code card when hovering figure or desk object */}
        {activeZone && !scanMode && (
          <motion.div
            key={activeZone.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute z-[6] hidden border border-white/25 px-3 py-2 font-mono text-[10px] leading-[1.45] text-white sm:block"
            style={{
              left: activeZone.cardPos.left,
              top: activeZone.cardPos.top,
              backgroundColor: "var(--stage-code-block)",
            }}
          >
            <p className="mb-1 text-[9px] uppercase tracking-[0.14em] text-white/75">
              {activeZone.code} / {activeZone.label}
            </p>
            {activeZone.snippet.map((line) => (
              <p key={line} className="whitespace-nowrap">
                {line}
              </p>
            ))}
          </motion.div>
        )}

        {/* Top subtle bar inside hero stage */}
        <div className="relative z-[7] mx-auto flex w-full max-w-[1400px] items-center justify-between px-5 pt-6 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" />
              {PROFILE.statusLabel}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-white/55 sm:inline">
              {PROFILE.heroEyebrow}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setScanMode((prev) => !prev)}
            className="inline-flex items-center gap-1.5 border border-white/20 bg-black/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm transition-colors hover:border-white/50 hover:bg-black/80"
          >
            {scanMode ? (
              <>
                <Eye className="h-3 w-3" />
                <span>Studio view</span>
              </>
            ) : (
              <>
                <Code2 className="h-3 w-3" />
                <span>Code view</span>
              </>
            )}
          </button>
        </div>

        {/* Bottom Editorial Anchor — HIMANSHI MEHRA as Primary Heading */}
        <div className="relative z-[7] mx-auto w-full max-w-[1400px] px-5 pb-8 pt-24 sm:px-8 sm:pb-12 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            {/* Left Primary Name Heading & Role */}
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/70"
              >
                Full-Stack Developer &middot; NIT Jalandhar
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.72, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 font-display text-[clamp(2.9rem,7.2vw,6.2rem)] font-semibold uppercase leading-[0.94] tracking-[-0.04em] text-white"
              >
                Himanshi{" "}
                <span className="font-serif font-normal normal-case italic tracking-[-0.01em] text-white/95">
                  Mehra
                </span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <MagneticButton
                  href="#projects"
                  className="inline-flex items-center gap-2.5 rounded-full bg-white px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#090b10] transition-transform hover:scale-[1.02]"
                >
                  <span>Selected Work</span>
                  <span
                    className="flex h-5 w-5 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: "var(--stage-code-block)" }}
                  >
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </MagneticButton>

                <MagneticButton
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/40 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white backdrop-blur-sm transition-colors hover:border-white/60 hover:bg-black/70"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </MagneticButton>

                <a
                  href={PROFILE.resumeUrl}
                  download="Himanshi_Mehra_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 font-mono text-[11px] uppercase tracking-[0.1em] text-white/75 transition-colors hover:text-white"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </motion.div>
            </div>

            {/* Right Positioning Statement & Delicate Signature (Reel 2 aesthetic) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right"
            >
              <p className="max-w-sm text-[14.5px] leading-[1.68] text-white/75">
                {PROFILE.heroQuote}
              </p>

              {/* Interactive Hotspot Selector Pills */}
              <div className="flex flex-wrap gap-1.5 lg:justify-end">
                {HOTSPOTS.map((zone) => {
                  const isActive = hoveredZone === zone.id;
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onMouseEnter={() => {
                        setHoveredZone(zone.id);
                        pointerRef.current.tx = (zone.x0 + zone.x1) / 2;
                        pointerRef.current.ty = (zone.y0 + zone.y1) / 2;
                        pointerRef.current.inside = true;
                      }}
                      onClick={() => {
                        setHoveredZone((prev) => (prev === zone.id ? null : zone.id));
                        pointerRef.current.tx = (zone.x0 + zone.x1) / 2;
                        pointerRef.current.ty = (zone.y0 + zone.y1) / 2;
                        pointerRef.current.inside = true;
                      }}
                      onMouseLeave={() => setHoveredZone(null)}
                      className={`border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.1em] transition-colors ${
                        isActive
                          ? "border-white bg-white text-black"
                          : "border-white/15 bg-black/45 text-white/70 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {zone.label}
                    </button>
                  );
                })}
              </div>

              <span className="font-serif text-2xl italic tracking-wide text-white/80">
                Himanshi Mehra
              </span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Crisp Editorial Facts Ledger beneath Hero */}
      <div className="bg-bg">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 divide-x divide-y divide-border border-x border-border sm:grid-cols-4 sm:divide-y-0">
          {[
            { k: "Focus", v: "Full-Stack & Real-Time" },
            { k: "Problem Solving", v: "380+ LeetCode · 1600+" },
            { k: "Global Standing", v: "Rank 888 · Biweekly 187" },
            { k: "Academic Base", v: "NIT Jalandhar · IT" },
          ].map((item) => (
            <div key={item.k} className="px-5 py-4 sm:px-6 sm:py-5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink-muted">
                {item.k}
              </p>
              <p className="mt-1 font-display text-[15px] font-medium text-ink">
                {item.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
