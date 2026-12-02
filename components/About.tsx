"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Handshake, Users } from "lucide-react";
import { approach, collaborators, journey } from "@/lib/content";
import { Reveal, Section } from "./ui";

export default function About() {
  const [step, setStep] = useState(0);

  return (
    <Section
      id="about"
      eyebrow="01 · About"
      title={<>An engineer who learned to think in business processes.</>}
      intro="I started in computer engineering and moved into ERP consulting, first on Oracle NetSuite and then on Odoo. Today I own Odoo implementations as lead consultant and lead the team that delivers them."
    >
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="glass rounded-2xl p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <Code2 className="h-5 w-5 text-electric" aria-hidden />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">Technical foundation</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Databases, SQL, APIs and system dependencies. I validate data, trace production issues to their root cause and design n8n automations myself.
              </p>
            </div>
            <div>
              <Handshake className="h-5 w-5 text-violet" aria-hidden />
              <h3 className="mt-3 font-display text-lg font-semibold text-white">Functional consulting</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Workshops, BRDs, gap analysis and configuration across Sales, Purchase, Inventory, Manufacturing, Accounting and Subscriptions.
              </p>
            </div>
          </div>
          <div className="mt-7 border-t border-line pt-6">
            <p className="flex items-center gap-2 text-sm font-medium text-white">
              <Users className="h-4 w-4 text-cyan" aria-hidden /> Who I work with every day
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {collaborators.map((c) => (
                <li key={c} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-mist">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="glass rounded-2xl p-6 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-white">Career journey</h3>
          <ol className="relative mt-5 space-y-5 border-l border-line pl-6">
            {journey.map((j, i) => (
              <li key={j.org} className="relative">
                <span
                  className={`absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 ${i === journey.length - 1 ? "border-cyan bg-cyan/40" : "border-electric/70 bg-ink-900"}`}
                  aria-hidden
                />
                <p className="font-mono text-[11px] text-muted">{j.period}</p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {j.title} <span className="text-muted">· {j.org}</span>
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{j.note}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      <Reveal className="mt-6 glass rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">My consulting approach</h3>
            <p className="mt-1 text-sm text-muted">Select a step to see what happens in it.</p>
          </div>
          <p className="font-mono text-xs text-muted">
            Step {step + 1} / {approach.length}
          </p>
        </div>
        <div className="mt-6 flex gap-2 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Consulting approach steps">
          {approach.map((a, i) => (
            <button
              key={a.step}
              role="tab"
              aria-selected={step === i}
              onClick={() => setStep(i)}
              className={`relative shrink-0 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                step === i ? "border-electric/60 bg-electric/10 text-white" : i < step ? "border-line bg-white/[0.04] text-mist" : "border-line text-muted hover:text-white"
              }`}
            >
              <span className="font-mono text-[10px] text-cyan">{String(i + 1).padStart(2, "0")}</span>
              <span className="ml-2">{a.step}</span>
            </button>
          ))}
        </div>
        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.05]">
          <motion.div className="h-full bg-gradient-to-r from-electric via-violet to-cyan" animate={{ width: `${((step + 1) / approach.length) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
        <motion.p key={step} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 max-w-2xl text-base leading-relaxed text-mist" role="tabpanel">
          {approach[step].detail}
        </motion.p>
      </Reveal>
    </Section>
  );
}
