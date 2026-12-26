"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Coffee,
  Compass,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Moon,
  Phone,
  RotateCcw,
  Send,
  Sparkles,
  Sun,
  Users,
} from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { PROFILE } from "@/data/portfolio";
import { CodeArcGame } from "@/components/CodeArcGame";

const RHYTHM_MODES = [
  {
    id: "dsa",
    label: "Morning DSA",
    time: "08:00 AM",
    headline: "Sharp before the noise starts.",
    detail:
      "I like tackling one algorithmic puzzle early — turning a tangled brute-force thought into a clean invariant before opening any app code.",
    vibe: "Graph theory · Whiteboards · Chai",
    icon: Sun,
  },
  {
    id: "build",
    label: "Deep Build",
    time: "02:00 PM",
    headline: "Systems first, polish immediately after.",
    detail:
      "Afternoons go into API boundaries, sockets, and database state — followed by obsessively tightening spacing, micro-copy, and empty states.",
    vibe: "TypeScript · Architecture · Zero fluff",
    icon: Compass,
  },
  {
    id: "teach",
    label: "Community",
    time: "05:30 PM",
    headline: "If you can't explain it simply, dig deeper.",
    detail:
      "Inside Cybernauts at NIT Jalandhar, translating security concepts for 100+ peers taught me clarity matters more than clever jargon.",
    vibe: "Workshops · Peer mentoring · Teamwork",
    icon: Users,
  },
  {
    id: "night",
    label: "Late Polish",
    time: "10:30 PM",
    headline: "Small interactions make software memorable.",
    detail:
      "That's when I experiment with motion curves, playful easter eggs, and reading about AI systems that actually help real people.",
    vibe: "Motion craft · Applied AI · Lo-fi",
    icon: Moon,
  },
];

const QUICK_FACTS = [
  { label: "Currently Obsessed With", value: "Interactive UI & real-time state" },
  { label: "Design Rule", value: "Calm clarity beats loud clutter" },
  { label: "Debugging Fuel", value: "Hot chai + a blank sheet of paper" },
];

type AvatarPose = "right" | "blink" | "center";

export function ContactSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.3 });

  const [runKey, setRunKey] = useState(0);
  const [phase, setPhase] = useState<"idle" | "writing" | "done">("idle");
  const [writeProgress, setWriteProgress] = useState(0); // 0..1
  const [pose, setPose] = useState<AvatarPose>("center");

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [rhythmId, setRhythmId] = useState(RHYTHM_MODES[0].id);
  const activeRhythm =
    RHYTHM_MODES.find((m) => m.id === rhythmId) ?? RHYTHM_MODES[0];
  const RhythmIcon = activeRhythm.icon;

  // Trigger writing choreography when scrolled into view (or on Replay)
  useEffect(() => {
    if (!inView && runKey === 0) return;

    let raf = 0;
    let blinkTimer = 0;
    let endTimer = 0;

    setPhase("writing");
    setWriteProgress(0);
    setPose("right"); // Avatar looks right toward the cursive text as it writes

    const duration = 2200;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Smooth ease-in-out calligraphic sweep
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setWriteProgress(eased);
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        setPhase("done");
        // Happy blink then turn warmly toward visitor
        setPose("blink");
        blinkTimer = window.setTimeout(() => setPose("center"), 160);
      }
    };

    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(blinkTimer);
      window.clearTimeout(endTimer);
    };
  }, [inView, runKey]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const el = document.createElement("textarea");
      el.value = PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleMailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim()
        ? `Portfolio inquiry from ${name.trim()}`
        : "Hello from your portfolio"
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || "Visitor"}${
        senderEmail.trim() ? ` (${senderEmail.trim()})` : ""
      }`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const isDone = phase === "done";
  const avatarSrc =
    pose === "right"
      ? "/character/right.jpg"
      : pose === "blink"
      ? "/character/blink.jpg"
      : "/character/center.jpg";

  return (
    <>
      {/* ================= REDESIGNED "BEYOND THE CODEBASE" (Interactive Modes + Playable Mini-Game) ================= */}
      <section className="deck-slide rule-top scroll-mt-16 bg-bg py-20 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">&bull; Human Side &amp; Playground</p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium tracking-[-0.025em] text-ink">
                Beyond the{" "}
                <span className="font-serif text-[1.12em] font-normal italic text-accent">
                  codebase.
                </span>
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-secondary">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Interactive · Click or play
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Interactive "Day in My Code" Rhythm Explorer + Quick Facts */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-6">
              <div className="rounded-2xl border border-border-strong bg-surface p-6 shadow-sm sm:p-7">
                <div className="flex flex-wrap gap-2">
                  {RHYTHM_MODES.map((mode) => {
                    const MIcon = mode.icon;
                    const active = mode.id === rhythmId;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setRhythmId(mode.id)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                          active
                            ? "border-accent bg-accent text-accent-ink"
                            : "border-border bg-bg text-ink-secondary hover:border-accent hover:text-accent"
                        }`}
                      >
                        <MIcon className="h-3 w-3" />
                        <span>{mode.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRhythm.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-6"
                  >
                    <div className="flex items-center justify-between border-b border-border pb-3">
                      <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent">
                        <RhythmIcon className="h-4 w-4" />
                        {activeRhythm.label}
                      </span>
                      <span className="font-mono text-[10.5px] text-ink-muted">
                        {activeRhythm.time}
                      </span>
                    </div>

                    <h3 className="mt-4 font-serif text-2xl leading-snug text-ink sm:text-[1.9rem]">
                      {activeRhythm.headline}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.7] text-ink-secondary">
                      {activeRhythm.detail}
                    </p>

                    <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-bg-elevated px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary">
                      <Coffee className="h-3.5 w-3.5 text-accent" />
                      <span>{activeRhythm.vibe}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Crisp 3-row personality index */}
              <div className="grid grid-cols-1 divide-y divide-border rounded-2xl border border-border bg-surface sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {QUICK_FACTS.map((fact) => (
                  <div key={fact.label} className="p-4 sm:p-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-accent">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-[13px] font-medium leading-snug text-ink">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Playable <> Block Collector Mini-Game */}
            <div className="lg:col-span-6">
              <CodeArcGame />
            </div>
          </div>
        </div>
      </section>

      {/* ================= SIGNATURE VIDEO-INSPIRED CONTACT ME PAGE ================= */}
      <section
        id="contact"
        className="deck-slide rule-top relative scroll-mt-16 overflow-hidden py-20 sm:py-28"
        style={{ backgroundColor: "var(--stage-bg)" }}
      >
        {/* Subtle Sketchbook Line-Art Doodles (direct homage to video background!) */}
        <svg
          viewBox="0 0 1440 760"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Faint top-left brackets */}
          <path d="M 90 95 L 65 120 L 90 145" />
          <path d="M 130 95 L 155 120 L 130 145" />
          <line x1="116" y1="88" x2="104" y2="152" />
          {/* Faint sparkle */}
          <path d="M 275 80 L 281 96 L 297 102 L 281 108 L 275 124 L 269 108 L 253 102 L 269 96 Z" />
          {/* Faint notebook */}
          <rect x="1230" y="95" width="76" height="96" rx="8" />
          <line x1="1248" y1="125" x2="1288" y2="125" />
          <line x1="1248" y1="145" x2="1288" y2="145" />
          <line x1="1248" y1="165" x2="1276" y2="165" />
          {/* Faint bottom-left envelope */}
          <rect x="78" y="545" width="84" height="58" rx="6" />
          <path d="M 78 551 L 120 582 L 162 551" />
          {/* Faint top-right curly braces */}
          <path d="M 1110 215 Q 1098 215 1098 232 Q 1098 248 1088 250 Q 1098 252 1098 268 Q 1098 285 1110 285" />
          {/* Faint bottom-right coffee mug */}
          <rect x="1280" y="540" width="54" height="52" rx="8" />
          <path d="M 1334 552 C 1352 552 1352 580 1334 580" />
          <path d="M 1296 528 Q 1302 518 1296 508" />
          <path d="M 1314 528 Q 1320 518 1314 508" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Small top label + Replay trigger */}
          <div className="flex items-center justify-between">
            <p className="eyebrow">&bull; Get In Touch</p>
            <button
              type="button"
              onClick={() => setRunKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Replay writing</span>
            </button>
          </div>

          {/* ================= HERO WRITING STAGE (Video exact choreography!) ================= */}
          <div
            ref={stageRef}
            className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            {/* Left: Your EXACT Same Pixar Hero Avatar (slides gently left once done!) */}
            <motion.div
              animate={{
                x: isDone ? 0 : 12,
                scale: isDone ? 1 : 0.97,
              }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto flex w-full max-w-[360px] flex-col items-center lg:col-span-5 lg:max-w-[410px]"
            >
              <div
                className="relative aspect-square w-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 84% 92% at 50% 54%, #000 66%, transparent 98%)",
                  maskImage:
                    "radial-gradient(ellipse 84% 92% at 50% 54%, #000 66%, transparent 98%)",
                }}
              >
                <img
                  src={avatarSrc}
                  alt="Himanshi animated avatar writing Contact me"
                  className="h-full w-full object-cover object-center transition-opacity duration-150"
                />
              </div>
            </motion.div>

            {/* Right: Animated Handwritten "Contact me" + Pen Tip + Buttons */}
            <div className="lg:col-span-7">
              <div className="relative inline-block max-w-full pb-2">
                {/* Faint guide baseline */}
                <div className="pointer-events-none absolute inset-x-0 bottom-4 border-b border-dashed border-accent/25" />

                {/* Big cursive script revealed left-to-right like handwriting! */}
                <h2
                  className="font-script select-none whitespace-nowrap text-[clamp(4.1rem,9.2vw,7.6rem)] font-semibold leading-[0.95] tracking-[-0.01em] text-ink"
                  style={{
                    clipPath: `inset(0 ${Math.max(0, (1 - writeProgress) * 100)}% 0 0)`,
                  }}
                >
                  Contact me
                </h2>

                {/* Animated pencil/stylus gliding along the ink edge while writing */}
                {phase === "writing" && (
                  <div
                    className="pointer-events-none absolute bottom-5 z-20 transition-none"
                    style={{
                      left: `${Math.min(98, writeProgress * 100)}%`,
                      transform: `translate(-6px, ${
                        Math.sin(writeProgress * Math.PI * 12) * 8 - 10
                      }px) rotate(-28deg)`,
                    }}
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 64 64" className="h-12 w-12 drop-shadow-md sm:h-14 sm:w-14">
                      {/* Sleek cobalt-blue & silver pencil */}
                      <path d="M 8 56 L 14 40 L 44 10 L 54 20 L 24 50 Z" fill="#1d5bbf" />
                      <path d="M 44 10 L 54 20 L 58 16 C 60 14 60 10 58 8 L 56 6 C 54 4 50 4 48 6 Z" fill="#f2c6cf" />
                      <path d="M 14 40 L 24 50 L 8 56 Z" fill="#f3dfc4" />
                      <path d="M 8 56 L 11 49 L 15 53 Z" fill="#122338" />
                    </svg>
                  </div>
                )}
              </div>

              {/* Subtitle & CTA buttons appear softly once she finishes writing! */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: isDone ? 1 : 0, y: isDone ? 0 : 12 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="mt-2 font-serif text-xl italic text-accent sm:text-2xl">
                  Full-stack &amp; applied AI developer · NIT Jalandhar
                </p>
                <p className="mt-3 max-w-lg text-[14.5px] leading-relaxed text-ink-secondary">
                  Open to software engineering internships, exciting web products,
                  and conversations around building clean real-time systems.
                </p>

                {/* Video-style crisp button pair */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-[13px] font-medium text-surface shadow-sm transition-colors hover:bg-accent"
                  >
                    <span>Email me</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    download="Himanshi_Mehra_Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-lg border border-ink/40 bg-surface px-5 py-2.5 text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>Resume</span>
                    <Download className="h-3.5 w-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-4 py-2.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent hover:text-accent"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[var(--status-live)]" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{PROFILE.email}</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>

          {/* ================= DASHED PAPER-PLANE PATH (Video exact transition!) ================= */}
          <div className="relative my-10 hidden sm:block" aria-hidden="true">
            <svg viewBox="0 0 1200 100" className="h-24 w-full" fill="none">
              <motion.path
                d="M 40 78 Q 300 10, 560 56 T 1160 40"
                stroke="var(--accent)"
                strokeOpacity="0.45"
                strokeWidth="1.6"
                strokeDasharray="6 7"
                initial={{ opacity: 0, strokeDashoffset: 60 }}
                whileInView={{ opacity: 1, strokeDashoffset: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* Tiny paper plane */}
              <g transform="translate(550, 42) rotate(-14)">
                <path
                  d="M 0 10 L 24 0 L 14 22 L 10 12 Z"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="1.5"
                />
                <line x1="10" y1="12" x2="24" y2="0" stroke="var(--accent)" strokeWidth="1.2" />
              </g>
            </svg>
          </div>

          {/* ================= LOWER NOTE + DIRECT LINKS (Video closing greeting!) ================= */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink-muted">
                Hello there!
              </p>
              <h3 className="mt-2 font-script text-5xl leading-[1.02] text-ink sm:text-[3.4rem]">
                I&rsquo;m Himanshi,
                <br />
                <span className="text-accent">nice to meet you</span>
              </h3>

              <div className="mt-8 divide-y divide-border border-y border-border">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center justify-between py-3.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="h-4 w-4 text-accent" />
                    <span>{PROFILE.email}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  <span className="inline-flex items-center gap-3">
                    <Github className="h-4 w-4 text-accent" />
                    <span>github.com/{PROFILE.handle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-3.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-accent" />
                    <span>linkedin.com/in/himanshi-mehra</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                </a>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                  className="group flex items-center justify-between py-3.5 text-sm text-ink-secondary transition-colors hover:text-ink"
                >
                  <span className="inline-flex items-center gap-3">
                    <Phone className="h-4 w-4 text-accent" />
                    <span>{PROFILE.phone}</span>
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    {PROFILE.location}
                  </span>
                </a>
              </div>
            </div>

            {/* Clean Solid White Mail Composer Card */}
            <div className="lg:col-span-7 lg:pl-8">
              <form
                onSubmit={handleMailSubmit}
                className="rounded-2xl border border-border-strong bg-surface p-6 shadow-md sm:p-8"
              >
                <p className="eyebrow">&bull; Send a Note</p>
                <p className="mt-1.5 text-[13.5px] text-ink-muted">
                  Opens your default email client pre-addressed to{" "}
                  <span className="font-medium text-ink">{PROFILE.email}</span>.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Sharma"
                        className="mt-2 w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted"
                      >
                        Your Email (optional)
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-ink-muted"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me a little about the role, project, or idea..."
                      className="mt-2 w-full resize-none rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] text-accent-ink transition-opacity hover:opacity-90"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>Open email draft</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
