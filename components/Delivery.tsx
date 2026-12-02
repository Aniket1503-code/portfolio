"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { AlertCircle, CheckCircle2, Clock, Flag, ShieldAlert, Users } from "lucide-react";
import { lifecycle, pmCapabilities } from "@/lib/content";
import { IllustrativeNote, Reveal, Section } from "./ui";

export default function Delivery() {
  const [phase, setPhase] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-100px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!auto || !inView || reduce) return;
    const t = setInterval(() => setPhase((p) => (p + 1) % lifecycle.length), 2200);
    return () => clearInterval(t);
  }, [auto, inView, reduce]);

  const current = lifecycle[phase];

  return (
    <Section
      id="delivery"
      eyebrow="06 · Project Management & Delivery"
      title="Owning delivery from kickoff to hypercare."
      intro="As lead consultant I'm accountable for delivery and client outcomes, not just configuration. I lead the project team, coordinate consultants and developers, and keep client stakeholders aligned."
    >
      <div ref={ref} className="glass rounded-2xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-white">Implementation lifecycle</h3>
          <span className="font-mono text-xs text-muted">{auto ? "Auto-playing · click a phase to explore" : "Manual mode"}</span>
        </div>

        <div className="relative mt-8">
          <div className="absolute left-[5.55%] right-[5.55%] top-[15px] hidden h-px bg-line lg:block" aria-hidden />
          <motion.div
            className="absolute left-[5.55%] top-[15px] hidden h-px bg-gradient-to-r from-electric via-violet to-cyan lg:block"
            animate={{ width: `${(phase / (lifecycle.length - 1)) * 88.9}%` }}
            transition={{ duration: 0.5 }}
            aria-hidden
          />
          <ol className="relative grid grid-cols-3 gap-y-6 sm:grid-cols-5 lg:grid-cols-9">
          {lifecycle.map((l, i) => (
            <li key={l.phase} className="relative flex flex-col items-center text-center">
              <button
                onClick={() => {
                  setPhase(i);
                  setAuto(false);
                }}
                aria-current={i === phase ? "step" : undefined}
                aria-label={`Phase ${i + 1}: ${l.phase}`}
                className={`relative z-10 grid h-8 w-8 place-items-center rounded-full border font-mono text-[11px] transition ${
                  i === phase ? "scale-110 border-cyan bg-cyan text-ink-950" : i < phase ? "border-electric bg-electric/20 text-white" : "border-line bg-ink-900 text-muted hover:text-white"
                }`}
              >
                {i + 1}
              </button>
              <span className={`mt-2 px-1 text-[11px] leading-tight ${i === phase ? "text-white" : "text-muted"}`}>{l.phase}</span>
            </li>
          ))}
          </ol>
        </div>

        <motion.div key={phase} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-8 grid gap-4 rounded-xl border border-line bg-ink-900/60 p-5 md:grid-cols-[1fr_auto]" aria-live="polite">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">Phase {phase + 1} · {current.phase}</p>
            <p className="mt-2 text-sm leading-relaxed text-mist">{current.detail}</p>
          </div>
          <div className="flex flex-wrap items-start gap-1.5 md:max-w-[260px] md:justify-end">
            {current.deliverables.map((d) => (
              <span key={d} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-mist">
                {d}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="glass rounded-2xl p-6">
          <h3 className="font-display text-lg font-semibold text-white">Delivery capabilities</h3>
          <p className="mt-1 text-sm text-muted">From my resume: methods, ceremonies and tools I use on projects.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {pmCapabilities.map((c) => (
              <li key={c} className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-xs text-mist">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <Dashboard />
        </Reveal>
      </div>
    </Section>
  );
}

/* Illustrative project dashboard: sample data only. */
const uat = [
  { area: "Sales & CRM", passed: 18, total: 20 },
  { area: "Purchase", passed: 14, total: 15 },
  { area: "Inventory", passed: 16, total: 22 },
  { area: "Manufacturing", passed: 9, total: 16 },
  { area: "Accounting", passed: 11, total: 18 },
];

const readiness = [
  { item: "UAT sign-off", state: "pending" },
  { item: "Master data migrated", state: "done" },
  { item: "Opening balances reconciled", state: "pending" },
  { item: "User training complete", state: "done" },
  { item: "Cut-over plan approved", state: "done" },
] as const;

function Dashboard() {
  const total = uat.reduce((a, b) => a + b.total, 0);
  const passed = uat.reduce((a, b) => a + b.passed, 0);
  const pct = Math.round((passed / total) * 100);

  return (
    <div className="glass rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-white">Project dashboard</h3>
        <IllustrativeNote>Sample dashboard with illustrative data. Not client data.</IllustrativeNote>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Tile icon={<Flag className="h-3.5 w-3.5 text-cyan" />} label="Status" value="On track" />
        <Tile icon={<CheckCircle2 className="h-3.5 w-3.5 text-cyan" />} label="Tasks done" value="46 / 60" />
        <Tile icon={<AlertCircle className="h-3.5 w-3.5 text-amber" />} label="Open issues" value="7" />
        <Tile icon={<ShieldAlert className="h-3.5 w-3.5 text-amber" />} label="Risks" value="3" />
      </dl>

      <div className="mt-5 grid gap-5 md:grid-cols-[1.3fr_1fr]">
        <div>
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted">UAT progress by area</p>
            <p className="text-xs text-mist">
              {passed}/{total} test cases passed · <span className="text-white">{pct}%</span>
            </p>
          </div>
          <ul className="mt-3 space-y-2.5">
            {uat.map((u) => {
              const p = (u.passed / u.total) * 100;
              return (
                <li key={u.area} className="group" title={`${u.area}: ${u.passed} of ${u.total} passed`}>
                  <div className="flex justify-between text-xs">
                    <span className="text-mist">{u.area}</span>
                    <span className="font-mono text-muted group-hover:text-white">
                      {u.passed}/{u.total}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 rounded-full bg-white/[0.06]">
                    <motion.div
                      className="h-full rounded-full bg-electric"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${p}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Go-live readiness</p>
          <ul className="mt-3 space-y-2">
            {readiness.map((r) => (
              <li key={r.item} className="flex items-center gap-2 text-xs">
                {r.state === "done" ? <CheckCircle2 className="h-3.5 w-3.5 text-cyan" aria-label="Done" /> : <Clock className="h-3.5 w-3.5 text-amber" aria-label="Pending" />}
                <span className={r.state === "done" ? "text-mist" : "text-white"}>{r.item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs text-mist">
            <Users className="h-3.5 w-3.5 text-violet" aria-hidden /> 4 pending client actions
          </p>
        </div>
      </div>
    </div>
  );
}

function Tile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-ink-900/60 px-3 py-3">
      <dt className="flex items-center gap-1.5 text-[11px] text-muted">
        {icon}
        {label}
      </dt>
      <dd className="mt-1 font-display text-lg font-semibold text-white">{value}</dd>
    </div>
  );
}
