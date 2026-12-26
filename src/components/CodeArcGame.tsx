"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Play, RotateCcw, Trophy } from "lucide-react";

interface FallingItem {
  id: number;
  x: number; // 0..100 %
  y: number; // 0..100 %
  speed: number;
  kind: "code" | "star" | "bug";
}

const GAME_DURATION = 25;

export function CodeArcGame() {
  const [status, setStatus] = useState<"idle" | "playing" | "over">("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [playerX, setPlayerX] = useState(50);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [hitFlash, setHitFlash] = useState<"good" | "bad" | null>(null);

  const arenaRef = useRef<HTMLDivElement>(null);
  const playerXRef = useRef(50);
  const nextIdRef = useRef(1);
  const spawnAccRef = useRef(0);
  const lastFrameRef = useRef(0);
  const keysRef = useRef<{ left: boolean; right: boolean }>({
    left: false,
    right: false,
  });

  useEffect(() => {
    try {
      const saved = Number(window.localStorage.getItem("hm-code-arc-best") || "0");
      if (!Number.isNaN(saved) && saved > 0) setBest(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const startGame = useCallback(() => {
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setItems([]);
    setPlayerX(50);
    playerXRef.current = 50;
    spawnAccRef.current = 0;
    lastFrameRef.current = performance.now();
    setHitFlash(null);
    setStatus("playing");
  }, []);

  // Countdown timer
  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setStatus("over");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [status]);

  // Persist high score on game over
  useEffect(() => {
    if (status === "over" && score > best) {
      setBest(score);
      try {
        window.localStorage.setItem("hm-code-arc-best", String(score));
      } catch {
        // ignore
      }
    }
  }, [status, score, best]);

  // Keyboard steering
  useEffect(() => {
    if (status !== "playing") return;
    const onDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = true;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = true;
      }
    };
    const onUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        keysRef.current.left = false;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        keysRef.current.right = false;
      }
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    return () => {
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
    };
  }, [status]);

  // Main game loop
  useEffect(() => {
    if (status !== "playing") return;
    let raf = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameRef.current) / 1000));
      lastFrameRef.current = now;

      if (keysRef.current.left) {
        playerXRef.current = Math.max(8, playerXRef.current - 76 * dt);
        setPlayerX(playerXRef.current);
      }
      if (keysRef.current.right) {
        playerXRef.current = Math.min(92, playerXRef.current + 76 * dt);
        setPlayerX(playerXRef.current);
      }

      spawnAccRef.current += dt;
      let spawnNew: FallingItem | null = null;
      if (spawnAccRef.current >= 0.56) {
        spawnAccRef.current = 0;
        const roll = Math.random();
        const kind: FallingItem["kind"] =
          roll < 0.24 ? "bug" : roll < 0.45 ? "star" : "code";
        spawnNew = {
          id: nextIdRef.current++,
          x: 10 + Math.random() * 80,
          y: -6,
          speed: kind === "star" ? 44 : kind === "bug" ? 39 : 34 + Math.random() * 10,
          kind,
        };
      }

      setItems((prev) => {
        const next: FallingItem[] = [];
        let delta = 0;
        let flash: "good" | "bad" | null = null;

        for (const it of prev) {
          const ny = it.y + it.speed * dt;
          const dx = Math.abs(it.x - playerXRef.current);
          // Catch zone near paddle
          if (ny >= 80 && ny <= 92 && dx <= 11.5) {
            if (it.kind === "bug") {
              delta -= 1;
              flash = "bad";
            } else if (it.kind === "star") {
              delta += 3;
              flash = "good";
            } else {
              delta += 1;
              flash = "good";
            }
            continue;
          }
          if (ny < 106) {
            next.push({ ...it, y: ny });
          }
        }

        if (spawnNew) next.push(spawnNew);

        if (delta !== 0) {
          setScore((s) => Math.max(0, s + delta));
        }
        if (flash) {
          setHitFlash(flash);
          window.setTimeout(() => setHitFlash(null), 160);
        }

        return next;
      });

      raf = requestAnimationFrame(tick);
    };

    lastFrameRef.current = performance.now();
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [status]);

  const handlePointer = (clientX: number) => {
    if (status !== "playing" || !arenaRef.current) return;
    const rect = arenaRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(8, Math.min(92, pct));
    playerXRef.current = clamped;
    setPlayerX(clamped);
  };

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-sm">
      {/* Window chrome bar */}
      <div className="flex items-center justify-between border-b border-border bg-bg-elevated px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent/25" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-secondary">
            Mini-Game · Catch &lt;&gt; Dodge Bugs
          </span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[10px] text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <Trophy className="h-3 w-3 text-accent" />
            Best {best}
          </span>
          {status === "playing" && (
            <span className="font-semibold text-accent">{timeLeft}s</span>
          )}
        </div>
      </div>

      {/* Playfield */}
      <div
        ref={arenaRef}
        onMouseMove={(e) => handlePointer(e.clientX)}
        onTouchMove={(e) => {
          if (e.touches[0]) handlePointer(e.touches[0].clientX);
        }}
        className={`relative h-[260px] w-full select-none overflow-hidden transition-colors duration-150 sm:h-[290px] ${
          hitFlash === "bad"
            ? "bg-red-500/10"
            : hitFlash === "good"
            ? "bg-accent-soft"
            : "bg-bg"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(var(--stage-dot) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        {/* Live score pill */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 rounded-full border border-border bg-surface px-3 py-1 font-mono text-[10.5px] font-semibold text-ink shadow-sm">
          Score: <span className="text-accent">{score}</span>
        </div>

        {/* Falling entities */}
        {items.map((it) => (
          <div
            key={it.id}
            style={{ left: `${it.x}%`, top: `${it.y}%` }}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
          >
            {it.kind === "code" && (
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-accent/30 bg-accent font-mono text-[10px] font-bold text-accent-ink shadow-sm">
                &lt;/&gt;
              </span>
            )}
            {it.kind === "star" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-amber-500/40 bg-amber-100 font-mono text-[12px] font-bold text-amber-700 shadow-sm">
                ★
              </span>
            )}
            {it.kind === "bug" && (
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-red-400/50 bg-red-100 font-mono text-[12px] text-red-700 shadow-sm">
                !
              </span>
            )}
          </div>
        ))}

        {/* Player Paddle */}
        <div
          style={{ left: `${playerX}%` }}
          className="pointer-events-none absolute bottom-5 h-3.5 w-16 -translate-x-1/2 rounded-full bg-ink shadow-md transition-[left] duration-[40ms] ease-linear"
        >
          <div className="mx-auto mt-[5px] h-1 w-7 rounded-full bg-accent-bright" />
        </div>

        {/* Idle / Game Over overlay */}
        {status !== "playing" && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-bg/85 px-6 text-center backdrop-blur-[2px]">
            <p className="font-serif text-3xl text-ink">
              {status === "idle" ? "Need a 25-second break?" : `Shipped ${score} pts!`}
            </p>
            <p className="mt-1.5 max-w-xs text-[12.5px] leading-relaxed text-ink-secondary">
              {status === "idle"
                ? "Catch </> blocks (+1) and stars (+3). Dodge red bug alerts (-1). Move with mouse, touch, or ← → keys."
                : score >= best && score > 0
                ? "New personal best! Want to beat it?"
                : `Your high score is ${best}. One more run?`}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2 font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-accent-ink shadow-sm transition-transform hover:scale-[1.03]"
            >
              {status === "idle" ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Play Again</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Footer legend */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-muted">
        <span>&lt;/&gt; +1 · ★ +3 · ! -1</span>
        <span>Mouse / Touch / ← →</span>
      </div>
    </div>
  );
}
