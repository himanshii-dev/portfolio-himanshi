"use client";

import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "@/components/ThemeProvider";

export type GazeMode = "follow" | "left" | "center" | "right";

type FrameKey = "center" | "left" | "right" | "up" | "down" | "blink";

const FRAMES: Record<FrameKey, string> = {
  center: "/character/center.jpg",
  left: "/character/left.jpg",
  right: "/character/right.jpg",
  up: "/character/up.jpg",
  down: "/character/down.jpg",
  blink: "/character/blink.jpg",
};

/* =====================================================================
   ANIMATED PIXAR/DISNEY 3D CHARACTER SPRITE RIG
   Exact multi-directional sprite system matching Reel 1 (`abiemaxey.com/hello2`):
   - Pixel-locked 3D CGI rendered frames: center, left, right, up, down, blink
   - Instant preload so directional switches & blinks have ZERO flash
   - Soft crossfade transitions + continuous GPU 3D head-tilt & breathing motion
   - Organic randomized single & double eyelid blinking
   - Seamless edge masking + ambient studio rim grading across all 5 themes
   ===================================================================== */

export function AnimatedGirlCanvas({
  gazeMode,
  targetRef,
}: {
  gazeMode: GazeMode;
  targetRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
}) {
  const { activeTheme } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<GazeMode>(gazeMode);
  const [activePose, setActivePose] = useState<Exclude<FrameKey, "blink">>("center");
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    modeRef.current = gazeMode;
  }, [gazeMode]);

  // Preload all 6 pixel-locked Pixar character frames for zero-flash switching
  useEffect(() => {
    (["center", "left", "right", "up", "down", "blink"] as FrameKey[]).forEach((key) => {
      const img = new Image();
      img.src = FRAMES[key];
    });
  }, []);

  // Natural randomized single/double blink loop
  useEffect(() => {
    let alive = true;
    let timer = 0;

    const scheduleNext = (delayMs: number) => {
      timer = window.setTimeout(() => {
        if (!alive) return;
        setIsBlinking(true);
        window.setTimeout(() => {
          if (!alive) return;
          setIsBlinking(false);
          // 24% chance of a charming natural double-blink
          if (Math.random() < 0.24) {
            window.setTimeout(() => {
              if (!alive) return;
              setIsBlinking(true);
              window.setTimeout(() => {
                if (!alive) return;
                setIsBlinking(false);
                scheduleNext(2600 + Math.random() * 2900);
              }, 115);
            }, 130);
          } else {
            scheduleNext(2600 + Math.random() * 3000);
          }
        }, 125);
      }, delayMs);
    };

    scheduleNext(2100);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, []);

  // Continuous spring-damped directional gaze + subtle 3D parallax & breathing
  useEffect(() => {
    let raf = 0;
    let hx = 0;
    let hy = 0;
    let t = 0;
    let lastPose: Exclude<FrameKey, "blink"> = "center";

    const tick = () => {
      t += 0.016;
      const mode = modeRef.current;

      let tx = 0;
      let ty = 0;
      if (mode === "left") {
        tx = -0.9;
        ty = 0;
      } else if (mode === "right") {
        tx = 0.9;
        ty = 0;
      } else if (mode === "center") {
        tx = 0;
        ty = 0;
      } else if (targetRef.current.active) {
        tx = targetRef.current.x;
        ty = targetRef.current.y;
      } else {
        // Soft natural return to looking warmly at visitor
        tx = Math.sin(t * 0.45) * 0.06;
        ty = Math.cos(t * 0.35) * 0.04;
      }

      hx += (tx - hx) * 0.095;
      hy += (ty - hy) * 0.095;

      // Pick directional sprite frame with clean hysteresis (prevents jitter!)
      let desired: Exclude<FrameKey, "blink"> = lastPose;
      if (mode === "left") {
        desired = "left";
      } else if (mode === "right") {
        desired = "right";
      } else if (mode === "center") {
        desired = "center";
      } else {
        const thresh = 0.24;
        const absX = Math.abs(hx);
        const absY = Math.abs(hy);
        if (absX < 0.16 && absY < 0.18) {
          desired = "center";
        } else if (absX >= absY * 0.85) {
          if (hx < -thresh) desired = "left";
          else if (hx > thresh) desired = "right";
        } else {
          if (hy < -thresh) desired = "down";
          else if (hy > thresh) desired = "up";
          else desired = "center";
        }
      }

      if (desired !== lastPose) {
        lastPose = desired;
        setActivePose(desired);
      }

      // Subtle living breathing + gentle 3D perspective parallax tilt
      const breath = Math.sin(t * 1.4) * 2.2;
      const scale = 1.0 + Math.sin(t * 1.4) * 0.008;
      if (stageRef.current) {
        stageRef.current.style.transform = `perspective(1200px) rotateY(${(
          hx * 4.5
        ).toFixed(2)}deg) rotateX(${(hy * 3.0).toFixed(2)}deg) translate3d(${(
          hx * 5.5
        ).toFixed(1)}px, ${(-hy * 3.5 + breath).toFixed(1)}px, 0) scale(${scale.toFixed(
          4
        )})`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [targetRef]);

  const isDark = activeTheme.isDark;

  // Compute theme-harmonizing tint overlay so the studio background blends organically across all 5 themes
  const themeTint =
    activeTheme.id === "porcelain"
      ? "rgba(238, 240, 234, 0)"
      : activeTheme.id === "midnight"
      ? "rgba(18, 28, 52, 0.22)"
      : activeTheme.id === "sage"
      ? "rgba(210, 228, 212, 0.16)"
      : activeTheme.id === "lavender"
      ? "rgba(222, 212, 244, 0.18)"
      : "rgba(202, 226, 248, 0.16)";

  return (
    <div className="relative flex h-full w-full items-end justify-center overflow-visible select-none">
      {/* Subtle ambient glow matching active theme */}
      <div
        className="pointer-events-none absolute left-1/2 top-[12%] h-[78%] w-[86%] max-w-[440px] -translate-x-1/2 rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: isDark
            ? `radial-gradient(circle, ${activeTheme.accentSwatch}55 0%, transparent 72%)`
            : `radial-gradient(circle, ${activeTheme.headphoneTint}66 0%, ${activeTheme.rimLight}44 50%, transparent 76%)`,
        }}
      />

      {/* Character Rig Frame — Feather-masked seamlessly into the studio hero! */}
      <div
        ref={stageRef}
        className="relative aspect-square w-full max-w-[480px] overflow-hidden will-change-transform sm:max-w-[540px]"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 84% 92% at 50% 56%, #000 66%, transparent 99%)",
          maskImage:
            "radial-gradient(ellipse 84% 92% at 50% 56%, #000 66%, transparent 99%)",
          borderRadius: isDark ? "44px" : "0px",
        }}
      >
        {(["center", "left", "right", "up", "down"] as const).map((key) => {
          const visible = !isBlinking && activePose === key;
          return (
            <img
              key={key}
              src={FRAMES[key]}
              alt="Animated 3D character girl with headphones"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[95ms] ease-out"
              style={{
                opacity: visible ? 1 : 0,
                filter: isDark
                  ? "brightness(0.92) contrast(1.06) saturate(1.05)"
                  : "brightness(1.02) contrast(1.02)",
              }}
            />
          );
        })}

        {/* Dedicated natural blink layer (snappy 1-frame swap, zero ghosting) */}
        <img
          src={FRAMES.blink}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          style={{
            opacity: isBlinking ? 1 : 0,
            transition: "opacity 55ms ease-in-out",
            filter: isDark
              ? "brightness(0.92) contrast(1.06) saturate(1.05)"
              : "brightness(1.02) contrast(1.02)",
          }}
        />

        {/* Subtle theme studio color-grade veil */}
        <div
          className="pointer-events-none absolute inset-0 transition-colors duration-500"
          style={{
            backgroundColor: themeTint,
            mixBlendMode: isDark ? "multiply" : "soft-light",
          }}
        />
      </div>
    </div>
  );
}
