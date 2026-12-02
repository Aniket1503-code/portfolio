"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, ChevronRight, Link2, Pause, Play, Target, Trophy, Wrench } from "lucide-react";
import { processes } from "@/lib/content";
import { EvidenceBadge, IllustrativeNote, Section } from "./ui";

export default function Processes() {
  const [pid, setPid] = useState(processes[0].id);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const proc = processes.find((p) => p.id === pid)!;

  useEffect(() => setStepIdx(0), [pid]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setStepIdx((i) => (i + 1) % proc.steps.length), 1600);
    return () => clearInterval(t);
  }, [playing, proc.steps.length]);

  const step = proc.steps[stepIdx];

  return (
    <Section
      id="processes"
      eyebrow="03 · Business Processes"
      title="End-to-end thinking: every step, every hand-off."
      intro="A module is only as good as the process it supports. Pick a process, then walk it step by step to see which module owns each hand-off and what has to be true for it to work."
    >
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Business processes">
        {processes.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={pid === p.id}
            onClick={() => setPid(p.id)}
            className={`shrink-0 rounded-xl border px-4 py-2.5 text-left transition ${pid === p.id ? "border-electric/60 bg-electric/10" : "border-line hover:border-white/20"}`}
          >
            <span className={`block font-mono text-[10px] ${pid === p.id ? "text-cyan" : "text-muted"}`}>{p.short}</span>
            <span className={`block text-sm ${pid === p.id ? "text-white" : "text-mist"}`}>{p.name}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={proc.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6" role="tabpanel">
          <div className="glass rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <h3 className="font-display text-xl font-semibold text-white">{proc.name}</h3>
                <EvidenceBadge evidence={proc.evidence} />
              </div>
              <button
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-1.5 text-xs text-mist hover:border-electric/60 hover:text-white"
                aria-pressed={playing}
              >
                {playing ? <Pause className="h-3.5 w-3.5" aria-hidden /> : <Play className="h-3.5 w-3.5" aria-hidden />}
                {playing ? "Pause walkthrough" : "Play walkthrough"}
              </button>
            </div>
            {proc.evidence === "conceptual" && (
              <div className="mt-3">
                <IllustrativeNote>Conceptual flow showing process understanding. These modules are not listed as implemented on my resume.</IllustrativeNote>
              </div>
            )}

            {/* Flow */}
            <ol className="mt-7 flex items-stretch gap-0 overflow-x-auto pb-3 no-scrollbar" aria-label={`${proc.name} steps`}>
              {proc.steps.map((s, i) => {
                const done = i < stepIdx;
                const active = i === stepIdx;
                return (
                  <li key={s.label} className="flex shrink-0 items-center">
                    <button
                      onClick={() => {
                        setStepIdx(i);
                        setPlaying(false);
                      }}
                      aria-current={active ? "step" : undefined}
                      className={`group relative w-[118px] rounded-xl border px-3 py-3 text-left transition sm:w-[128px] ${
                        active ? "border-cyan bg-cyan/10 shadow-[0_0_24px_-6px_rgba(56,214,232,0.6)]" : done ? "border-electric/40 bg-electric/[0.06]" : "border-line bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <span className={`font-mono text-[10px] ${active ? "text-cyan" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
                      <span className="mt-1 block text-[13px] font-medium leading-tight text-white">{s.label}</span>
                      <span className="mt-1 block font-mono text-[10px] text-muted">{s.module}</span>
                    </button>
                    {i < proc.steps.length - 1 && (
                      <span className="relative mx-1 block h-px w-5 bg-line sm:w-7" aria-hidden>
                        <motion.span
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-electric to-cyan"
                          initial={false}
                          animate={{ width: i < stepIdx ? "100%" : "0%" }}
                          transition={{ duration: 0.35 }}
                          style={{ height: 1 }}
                        />
                        <ChevronRight className={`absolute -right-2 -top-[7px] h-3.5 w-3.5 ${i < stepIdx ? "text-cyan" : "text-muted/50"}`} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${proc.id}-${stepIdx}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="mt-3 rounded-xl border border-line bg-ink-900/60 px-4 py-3 text-sm"
                aria-live="polite"
              >
                <span className="font-mono text-xs text-cyan">{step.module}</span>
                <span className="mx-2 text-muted">·</span>
                <span className="font-medium text-white">{step.label}:</span> <span className="text-mist">{step.detail}</span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Card icon={<Target className="h-4 w-4 text-cyan" />} title="Business objective">
              <p>{proc.objective}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {proc.modules.map((m) => (
                  <span key={m} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-mist">
                    {m}
                  </span>
                ))}
              </div>
            </Card>
            <Card icon={<Link2 className="h-4 w-4 text-electric" />} title="Critical dependencies">
              <List items={proc.dependencies} />
            </Card>
            <Card icon={<AlertTriangle className="h-4 w-4 text-amber" />} title="Typical business challenges">
              <List items={proc.challenges} />
            </Card>
            <Card icon={<Wrench className="h-4 w-4 text-violet" />} title="Solution approach" className="lg:col-span-2">
              <List items={proc.approach} />
            </Card>
            <Card icon={<Trophy className="h-4 w-4 text-cyan" />} title="Expected business outcome">
              <p>{proc.outcome}</p>
            </Card>
          </div>
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}

function Card({ icon, title, children, className = "" }: { icon: React.ReactNode; title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`glass rounded-2xl p-5 text-sm leading-relaxed text-mist ${className}`}>
      <h4 className="mb-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
        {icon}
        {title}
      </h4>
      {children}
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden /> {i}
        </li>
      ))}
    </ul>
  );
}
