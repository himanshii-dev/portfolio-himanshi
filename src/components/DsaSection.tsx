"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Binary, Cpu, GitBranch, Layers, Sparkles, Trophy } from "lucide-react";

interface DsaTopic {
  id: string;
  index: string;
  title: string;
  complexity: string;
  focus: string;
  summary: string;
  patternTitle: string;
  code: string[];
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

const DSA_TOPICS: DsaTopic[] = [
  {
    id: "dp",
    index: "01",
    title: "Dynamic Programming",
    complexity: "O(n) – O(n·m) · Space-optimized",
    focus: "State Design & Transition Clarity",
    summary:
      "Breaking overlapping subproblems into clean memoized or rolling-array transitions — prioritizing readable recurrence relations before optimizing memory.",
    patternTitle: "Rolling-State DP Pattern (C++)",
    code: [
      "int prev2 = 0, prev1 = 0;",
      "for (int x : nums) {",
      "    int take = prev2 + x;",
      "    int skip = prev1;",
      "    prev2 = prev1;",
      "    prev1 = max(take, skip);",
      "}",
      "return prev1;",
    ],
    icon: Layers,
  },
  {
    id: "graphs",
    index: "02",
    title: "Graphs & Shortest Paths",
    complexity: "O(V + E) / O(E log V)",
    focus: "Traversal & Connectivity",
    summary:
      "Modeling state spaces, networks, and dependency chains with BFS/DFS, topological ordering, cycle detection, and priority-queue shortest paths.",
    patternTitle: "Multi-Source BFS Template (C++)",
    code: [
      "queue<int> q;",
      "vector<int> dist(n, -1);",
      "for (int s : sources) { dist[s] = 0; q.push(s); }",
      "while (!q.empty()) {",
      "    int u = q.front(); q.pop();",
      "    for (int v : adj[u]) if (dist[v] == -1) {",
      "        dist[v] = dist[u] + 1; q.push(v);",
      "    }",
      "}",
    ],
    icon: GitBranch,
  },
  {
    id: "greedy",
    index: "03",
    title: "Greedy Algorithms",
    complexity: "O(n log n) sorting / heaps",
    focus: "Exchange Arguments & Intervals",
    summary:
      "Choosing provably sound local optima for scheduling, partitioning, and resource-allocation problems without paying unnecessary DP overhead.",
    patternTitle: "Interval Scheduling (C++)",
    code: [
      "sort(iv.begin(), iv.end(), [](auto& a, auto& b) {",
      "    return a.end < b.end;",
      "});",
      "int kept = 0, lastEnd = INT_MIN;",
      "for (auto& seg : iv) if (seg.start >= lastEnd) {",
      "    kept++; lastEnd = seg.end;",
      "}",
      "return kept;",
    ],
    icon: Sparkles,
  },
  {
    id: "trees",
    index: "04",
    title: "Binary Trees & Recursion",
    complexity: "O(n) traversal · O(h) stack",
    focus: "Recursive Invariants",
    summary:
      "Composing bottom-up postorder summaries, depth bounds, and clean base cases to reason accurately about hierarchical structures.",
    patternTitle: "Lowest Common Ancestor (C++)",
    code: [
      "TreeNode* lca(TreeNode* root, TreeNode* p, TreeNode* q) {",
      "    if (!root || root == p || root == q) return root;",
      "    auto* L = lca(root->left, p, q);",
      "    auto* R = lca(root->right, p, q);",
      "    return (L && R) ? root : (L ? L : R);",
      "}",
    ],
    icon: Binary,
  },
  {
    id: "complexity",
    index: "05",
    title: "Complexity Optimization",
    complexity: "Time ↔ Space Trade-Offs",
    focus: "Brute Force → Optimal",
    summary:
      "Systematically turning quadratic scans into linear two-pointer, sliding-window, prefix-sum, or hash-indexed passes with predictable bounds.",
    patternTitle: "Sliding Window Pattern (C++)",
    code: [
      "int L = 0, best = 0;",
      "for (int R = 0; R < n; ++R) {",
      "    window.add(a[R]);",
      "    while (!valid(window)) window.remove(a[L++]);",
      "    best = max(best, R - L + 1);",
      "}",
      "return best;",
    ],
    icon: Cpu,
  },
];

const VERIFIED_DSA_STATS = [
  { value: "380+", label: "DSA Problems Solved", sub: "Verified on Resume · LeetCode" },
  { value: "1600+", label: "Contest Rating", sub: "Consistent Rated Contests" },
  { value: "#888", label: "Global Rank", sub: "Biweekly Contest 187" },
  { value: "Top 2.3%", label: "Global Percentile", sub: "888 of 39,000+ Participants" },
];

export function DsaSection() {
  const [activeId, setActiveId] = useState(DSA_TOPICS[0].id);
  const active = DSA_TOPICS.find((t) => t.id === activeId) ?? DSA_TOPICS[0];

  return (
    <section
      id="dsa"
      className="rule-top relative scroll-mt-16 overflow-hidden bg-bg py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">&bull; Problem Solving &amp; DSA</p>
            <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-bold uppercase leading-[1.0] tracking-[-0.03em] text-ink">
              Algorithmic Rigor.
              <br />
              <span className="font-serif font-normal normal-case italic text-accent">
                Precision Applied.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="inline-block max-w-md text-[14.5px] leading-relaxed text-ink-secondary lg:ml-auto">
              Strong product engineering starts with disciplined problem solving —
              translating constraints into clean, predictable time and space bounds
              using C++ and Python.
            </p>
          </div>
        </div>

        {/* 4 Verified DSA Stats Strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-border border-y border-border lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {VERIFIED_DSA_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="py-6 pr-4 lg:px-7 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="font-serif text-[clamp(2.2rem,3.6vw,3.2rem)] leading-none text-ink">
                {stat.value}
              </p>
              <p className="mt-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent">
                {stat.label}
              </p>
              <p className="mt-0.5 text-[12px] text-ink-muted">{stat.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Verified Biweekly Contest 187 Percentile Highlight Bar */}
        <div className="mt-8 rounded-xl border border-border bg-surface p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Trophy className="h-4 w-4" />
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-ink">
                  LeetCode Biweekly Contest 187 — Global Rank 888
                </p>
                <p className="font-mono text-[10.5px] text-ink-muted">
                  Out of 39,000+ participants · Top 2.28% worldwide (888 / 39,000)
                </p>
              </div>
            </div>
            <span className="rounded-full border border-accent/30 bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-accent">
              Verified Resume Metric
            </span>
          </div>

          <div className="mt-4">
            <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-bg-elevated">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "97.72%" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full bg-accent"
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-muted">
              <span>Participant #39,000+</span>
              <span className="font-medium text-ink">Himanshi · #888</span>
            </div>
          </div>
        </div>

        {/* Interactive Topics + Crisp Light Editorial Code Card */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="divide-y divide-border border-y border-border lg:col-span-5">
            {DSA_TOPICS.map((topic) => {
              const Icon = topic.icon;
              const isCurr = topic.id === activeId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveId(topic.id)}
                  className={`group flex w-full items-center justify-between gap-4 py-4 text-left transition-colors sm:px-3 ${
                    isCurr ? "bg-accent-soft" : "hover:bg-surface"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-[10.5px] ${
                        isCurr ? "font-semibold text-accent" : "text-ink-muted"
                      }`}
                    >
                      {topic.index}
                    </span>
                    <div>
                      <p
                        className={`font-display text-[15.5px] font-medium transition-colors ${
                          isCurr ? "text-ink" : "text-ink-secondary group-hover:text-ink"
                        }`}
                      >
                        {topic.title}
                      </p>
                      <p className="font-mono text-[10px] text-ink-muted">
                        {topic.complexity}
                      </p>
                    </div>
                  </div>
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isCurr ? "text-accent" : "text-ink-muted"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-border-strong bg-surface p-6 text-ink shadow-md sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {active.index} / {active.focus}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                      {active.complexity}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold uppercase tracking-[-0.015em] text-ink sm:text-3xl">
                    {active.title}
                  </h3>
                  <p className="mt-2.5 max-w-xl text-[14px] leading-relaxed text-ink-secondary">
                    {active.summary}
                  </p>

                  {/* Crisp Solid Light-Blue Documentation Code Block */}
                  <div className="mt-6 overflow-hidden rounded-lg border border-border bg-bg-elevated">
                    <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-ink-muted">
                      <span>{active.patternTitle}</span>
                      <span>Illustration</span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-[1.65] text-ink">
                      {active.code.join("\n")}
                    </pre>
                  </div>
                </div>

                <p className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-muted">
                  Core DSA topics listed directly on Himanshi&rsquo;s verified resume ·
                  Reference C++ pattern shown for clarity
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
