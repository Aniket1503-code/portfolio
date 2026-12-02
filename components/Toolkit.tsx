"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileSpreadsheet, FileText, MessagesSquare, RefreshCw } from "lucide-react";
import { asset, consultingCycle, deliverables, stakeholderPoints, templates } from "@/lib/content";
import { IllustrativeNote, Reveal, Section } from "./ui";

const previews = {
  BRD: {
    title: "Business Requirement Document",
    rows: [
      ["1. Objective", "Why the business is implementing the ERP and what success looks like."],
      ["2. Scope", "Departments, modules, locations and what is explicitly out of scope."],
      ["3. As-is process", "Current flow per department with pain points."],
      ["4. Requirements", "Numbered requirements with priority (Must / Should / Could)."],
      ["5. Gaps", "Requirements not met by standard capability, with proposed handling."],
      ["6. Sign-off", "Stakeholders who approve the document."],
    ],
  },
  TC: {
    title: "UAT test case",
    rows: [
      ["Test ID", "UAT-SAL-014"],
      ["Scenario", "Confirm a quotation with a customer-specific pricelist"],
      ["Steps", "Create quotation → select customer → add product → confirm"],
      ["Expected", "Pricelist price applied; delivery created; invoice per policy"],
      ["Actual / Status", "Filled during UAT by the business user"],
      ["Sign-off", "Process owner"],
    ],
  },
  DM: {
    title: "Data migration checklist",
    rows: [
      ["Extract", "Legacy data per object: customers, vendors, products, BoMs, open balances"],
      ["Cleanse", "Duplicates, missing mandatory fields, inconsistent units"],
      ["Map", "Legacy field → ERP field, with transformation rules"],
      ["Load", "Trial loads in test database before production"],
      ["Validate", "SQL checks: record counts, totals, references"],
      ["Reconcile", "Balances and quantities agreed with the business"],
    ],
  },
} as const;

type PreviewKey = keyof typeof previews;

export default function Toolkit() {
  const [preview, setPreview] = useState<PreviewKey>("BRD");
  const [cycle, setCycle] = useState(0);

  return (
    <Section
      id="toolkit"
      eyebrow="07 · Consulting Toolkit & Client Engagement"
      title="The documents and conversations that make a project land."
      intro="Configuration is the visible part. Most of the work that decides success happens in requirement documents, test cases, data migration and the conversations with people on both sides."
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="glass rounded-2xl p-6">
          <h3 className="font-display text-lg font-semibold text-white">Deliverables</h3>
          <p className="mt-1 text-xs text-muted">
            <span className="text-cyan">●</span> produced in my roles (from resume) <span className="ml-3 text-muted">○</span> part of the method
          </p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {deliverables.map((d) => (
              <li key={d.name} className="flex items-center gap-2.5 rounded-lg border border-line bg-white/[0.02] px-3 py-2">
                <span className={`font-mono text-[10px] ${d.evidence ? "text-cyan" : "text-muted"}`}>{d.evidence ? "●" : "○"}</span>
                <span className="text-sm text-mist">{d.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08} className="glass rounded-2xl p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-white">Deliverable previews</h3>
            <div className="flex gap-1" role="tablist" aria-label="Preview deliverable">
              {(Object.keys(previews) as PreviewKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={preview === k}
                  onClick={() => setPreview(k)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${preview === k ? "bg-electric/15 text-white" : "text-muted hover:text-white"}`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={preview} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="mt-4 rounded-xl border border-line bg-[#0b1020] p-4" role="tabpanel">
              <div className="flex items-center gap-2 border-b border-line pb-3">
                <FileText className="h-4 w-4 text-violet" aria-hidden />
                <p className="text-sm font-medium text-white">{previews[preview].title}</p>
                <span className="ml-auto font-mono text-[10px] text-muted">template</span>
              </div>
              <dl className="mt-3 divide-y divide-line/60">
                {previews[preview].rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[120px_1fr] gap-3 py-2 text-xs">
                    <dt className="font-mono text-muted">{k}</dt>
                    <dd className="text-mist">{v}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </AnimatePresence>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted">Download blank templates</p>
          <ul className="mt-2 grid gap-2 sm:grid-cols-2">
            {templates.map((t) => (
              <li key={t.file}>
                <a href={asset(t.file)} download className="group flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs text-mist transition hover:border-electric/60 hover:text-white">
                  <FileSpreadsheet className="h-3.5 w-3.5 text-cyan" aria-hidden />
                  <span className="flex-1">{t.name}</span>
                  <span className="font-mono text-[10px] text-muted">{t.format}</span>
                  <Download className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <IllustrativeNote>Generic templates that show my method. They contain no client information.</IllustrativeNote>
          </div>
        </Reveal>
      </div>

      {/* Consulting cycle */}
      <Reveal className="mt-6 glass rounded-2xl p-6 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[360px_1fr] lg:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-[320px]">
            <svg viewBox="0 0 320 320" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="160" cy="160" r="118" fill="none" stroke="rgba(148,163,214,0.15)" strokeDasharray="3 6" />
              <motion.circle
                cx="160"
                cy="160"
                r="118"
                fill="none"
                stroke="url(#cycleGrad)"
                strokeWidth="2"
                strokeLinecap="round"
                transform="rotate(-90 160 160)"
                animate={{ pathLength: (cycle + 1) / consultingCycle.length }}
                transition={{ duration: 0.5 }}
              />
              <defs>
                <linearGradient id="cycleGrad" x1="0" x2="1">
                  <stop offset="0" stopColor="#4f8bff" />
                  <stop offset="1" stopColor="#38d6e8" />
                </linearGradient>
              </defs>
            </svg>
            {consultingCycle.map((c, i) => {
              const a = (i / consultingCycle.length) * Math.PI * 2 - Math.PI / 2;
              const x = 50 + Math.cos(a) * 36.9;
              const y = 50 + Math.sin(a) * 36.9;
              return (
                <button
                  key={c.step}
                  onClick={() => setCycle(i)}
                  aria-pressed={cycle === i}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-[11px] transition ${
                    cycle === i ? "border-cyan bg-cyan text-ink-950" : i < cycle ? "border-electric/60 bg-ink-850 text-white" : "border-line bg-ink-850 text-muted hover:text-white"
                  }`}
                  style={{ left: `${x}%`, top: `${y}%` }}
                >
                  {c.step}
                </button>
              );
            })}
            <div className="absolute inset-0 grid place-items-center">
              <div className="max-w-[130px] text-center">
                <RefreshCw className="mx-auto h-4 w-4 text-cyan" aria-hidden />
                <p className="mt-1 text-xs leading-snug text-mist" aria-live="polite">
                  {consultingCycle[cycle].detail}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
              <MessagesSquare className="h-5 w-5 text-violet" aria-hidden /> Client consulting &amp; stakeholder management
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
              I run client discovery workshops and BRD sessions, define the solution, and keep stakeholders aligned through delivery. The same
              requirement has to make sense to a finance head, a warehouse supervisor and a developer, and I translate between them.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {stakeholderPoints.map((s) => (
                <li key={s.title} className="rounded-xl border border-line bg-white/[0.02] p-4">
                  <p className="text-sm font-medium text-white">{s.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{s.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
