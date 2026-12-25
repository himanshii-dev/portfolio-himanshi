"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";

type SwiftFixRole = "customer" | "worker" | "admin";

const ROLE_DATA: Record<
  SwiftFixRole,
  {
    label: string;
    subtitle: string;
    endpoint: string;
    rows: { title: string; meta: string; status: string }[];
    highlights: { label: string; value: string }[];
  }
> = {
  customer: {
    label: "Customer",
    subtitle: "Search nearby pros, book services & chat live",
    endpoint: "GET /api/workers?lat=31.32&lng=75.57&role=customer",
    rows: [
      { title: "Electrical Inspection", meta: "Geospatial match · Live socket", status: "Booked" },
      { title: "AC Servicing Request", meta: "Emergency slot · Razorpay ready", status: "In Progress" },
      { title: "Plumbing Repair", meta: "Verified worker · 4.8 rating", status: "Completed" },
    ],
    highlights: [
      { label: "Auth", value: "JWT + RBAC" },
      { label: "Discovery", value: "Geospatial" },
      { label: "Chat", value: "Socket.IO" },
    ],
  },
  worker: {
    label: "Worker",
    subtitle: "Availability toggle, booking queue & earnings view",
    endpoint: "PATCH /api/workers/availability · role=worker",
    rows: [
      { title: "Incoming Request #SF-41", meta: "Accept / reject in real time", status: "Online" },
      { title: "Today's Schedule", meta: "Configured open hours", status: "Active" },
      { title: "Completed Jobs Ledger", meta: "Monthly earnings breakdown", status: "Synced" },
    ],
    highlights: [
      { label: "Toggle", value: "Online / Off" },
      { label: "Portfolio", value: "Image Upload" },
      { label: "Analytics", value: "Completion %" },
    ],
  },
  admin: {
    label: "Admin",
    subtitle: "Worker verification, moderation & booking analytics",
    endpoint: "GET /api/admin/overview · role=admin",
    rows: [
      { title: "Worker Verification Queue", meta: "Approve or reject profiles", status: "RBAC Gate" },
      { title: "User Moderation", meta: "Ban / unban customer & worker", status: "Protected" },
      { title: "Booking Status Breakdown", meta: "Recharts analytics overview", status: "Live" },
    ],
    highlights: [
      { label: "Roles", value: "3 Distinct" },
      { label: "Charts", value: "Recharts" },
      { label: "Deploy", value: "Vercel/Render" },
    ],
  },
};

export function SwiftFixPreview() {
  const [role, setRole] = useState<SwiftFixRole>("customer");
  const view = ROLE_DATA[role];

  return (
    <div className="flex h-full w-full flex-col justify-between bg-surface p-5 text-ink sm:p-7">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded bg-accent text-accent-ink">
              <Wrench className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-display text-sm font-semibold tracking-tight text-ink">
                SwiftFix
              </p>
              <p className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                Multi-role marketplace preview
              </p>
            </div>
          </div>

          <div
            className="flex items-center rounded border border-border bg-bg-elevated p-0.5"
            role="tablist"
            aria-label="SwiftFix role dashboard preview"
          >
            {(["customer", "worker", "admin"] as SwiftFixRole[]).map((r) => {
              const active = role === r;
              return (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={(e) => {
                    e.stopPropagation();
                    setRole(r);
                  }}
                  className={`rounded px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors ${
                    active
                      ? "bg-accent text-accent-ink"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {ROLE_DATA[r].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-display text-lg font-medium text-ink">
              {view.label} Dashboard
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">{view.subtitle}</p>
          </div>
          <span className="rounded border border-border bg-bg-elevated px-2.5 py-1 font-mono text-[10px] text-accent">
            {view.endpoint}
          </span>
        </div>

        <div className="mt-5 divide-y divide-border rounded-lg border border-border bg-bg">
          {view.rows.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between gap-4 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-[13px] font-medium text-ink">
                  {row.title}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink-muted">
                  <MapPin className="h-3 w-3 shrink-0 text-accent" />
                  <span className="truncate">{row.meta}</span>
                </p>
              </div>
              <span className="shrink-0 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-ink-secondary">
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 pt-2">
        {view.highlights.map((h) => (
          <div
            key={h.label}
            className="rounded border border-border bg-bg-elevated px-3 py-2"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-ink-muted">
              {h.label}
            </p>
            <p className="mt-0.5 font-mono text-[11px] font-medium text-ink">
              {h.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProBlogPreview() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-surface p-5 text-ink sm:p-7">
      <div>
        <div className="flex items-center justify-between border-b border-border pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded bg-accent font-display text-xs font-semibold text-accent-ink">
              P
            </span>
            <span className="font-display text-sm font-semibold text-ink">
              ProBlog
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
              /editor
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-border bg-bg-elevated px-2 py-0.5 font-mono text-[9.5px] text-ink-secondary">
            <Sparkles className="h-3 w-3 text-accent" />
            TipTap + OpenAI
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="rounded-lg border border-border bg-bg p-4 sm:col-span-8">
            <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
              <span>Draft</span>
              <span>·</span>
              <span className="text-accent">Next.js 14</span>
            </div>
            <p className="mt-2 font-display text-lg font-medium leading-snug text-ink">
              Designing resilient APIs &amp; rich-text workflows
            </p>
            <div className="mt-3 space-y-2">
              <div className="h-1.5 w-full rounded bg-border-strong" />
              <div className="h-1.5 w-[92%] rounded bg-border" />
              <div className="h-1.5 w-[78%] rounded bg-border" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-3 font-mono text-[9.5px] text-ink-secondary">
              <span className="rounded border border-border bg-surface px-1.5 py-0.5">H1</span>
              <span className="rounded border border-border bg-surface px-1.5 py-0.5">B</span>
              <span className="rounded border border-border bg-surface px-1.5 py-0.5">{"</>"}</span>
              <span className="rounded border border-border bg-surface px-1.5 py-0.5">Quote</span>
              <span className="rounded border border-border bg-surface px-1.5 py-0.5">Image</span>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 sm:col-span-4">
            <div className="rounded-lg border border-border bg-bg-elevated p-3">
              <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                <MessageSquare className="h-3 w-3 text-accent" /> Comments
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-ink-secondary">
                Nested reply threads with live Socket.IO alerts.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-bg-elevated p-3">
              <p className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-ink-muted">
                <ShieldCheck className="h-3 w-3 text-accent" /> Auth
              </p>
              <p className="mt-1.5 text-[11px] leading-snug text-ink-secondary">
                Google OAuth + JWT session handling.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 font-mono text-[10px] text-ink-muted">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3 w-3 text-accent" />
          Cloudinary media storage
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3 w-3" />
          github.com/himanshii-dev/ProBlog
        </span>
      </div>
    </div>
  );
}
