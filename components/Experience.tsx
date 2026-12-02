"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown, Sparkles } from "lucide-react";
import { highlights, roles } from "@/lib/content";
import { Reveal, Section } from "./ui";

export default function Experience() {
  const [open, setOpen] = useState<string | null>(roles[0].company);

  return (
    <Section
      id="experience"
      eyebrow="05 · Experience & Case Studies"
      title="Real implementation work, told as case studies."
      intro="Client names are confidential and not shown. Everything below comes from my actual roles; outcomes are described as delivered, without invented metrics."
    >
      <div className="space-y-4">
        {roles.map((r, i) => {
          const isOpen = open === r.company;
          return (
            <Reveal key={r.company} delay={i * 0.04}>
              <article className={`glass overflow-hidden rounded-2xl transition ${isOpen ? "border-electric/40" : ""}`}>
                <button
                  onClick={() => setOpen(isOpen ? null : r.company)}
                  aria-expanded={isOpen}
                  aria-controls={`case-${i}`}
                  className="flex w-full flex-col gap-3 p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <span className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${r.current ? "border-cyan/50 bg-cyan/10 text-cyan" : "border-line bg-white/[0.03] text-mist"}`}>
                      <Briefcase className="h-4 w-4" aria-hidden />
                    </span>
                    <div>
                      <p className="font-mono text-[11px] text-muted">
                        {r.period} · {r.platform}
                        {r.current && <span className="ml-2 rounded-full bg-cyan/15 px-2 py-0.5 text-cyan">Current</span>}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-semibold text-white">
                        {r.title} <span className="font-normal text-muted">· {r.company}</span>
                      </h3>
                      <p className="mt-1 text-sm text-mist">{r.headline}</p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 self-start text-xs text-muted sm:self-center">
                    {isOpen ? "Hide case study" : "Open case study"}
                    <ChevronDown className={`h-4 w-4 transition ${isOpen ? "rotate-180" : ""}`} aria-hidden />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`case-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <div className="grid gap-6 border-t border-line p-5 sm:p-6 lg:grid-cols-[1.4fr_1fr]">
                        <div>
                          <Label>Role &amp; responsibilities</Label>
                          <ul className="mt-3 space-y-2.5">
                            {r.responsibilities.map((x) => (
                              <li key={x} className="flex gap-2.5 text-sm leading-relaxed text-mist">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-electric" aria-hidden />
                                {x}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="space-y-5">
                          <div>
                            <Label>Scope / modules</Label>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {r.scope.map((s) => (
                                <span key={s} className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-xs text-mist">
                                  {s}
                                </span>
                              ))}
                            </div>
                          </div>
                          <Field label="Client & industry" value="Confidential · international / enterprise clients" />
                          <Field label="Delivery approach" value={r.approach} />
                          {r.integrations && <Field label="Integrations & automation" value={r.integrations} />}
                          <Field label="Outcome" value={r.outcome} highlight />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          );
        })}
      </div>

      <h3 className="mt-14 flex items-center gap-2 font-display text-xl font-semibold text-white">
        <Sparkles className="h-5 w-5 text-cyan" aria-hidden /> Implementation highlights
      </h3>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.04} className="glass glass-hover flex flex-col rounded-2xl p-5">
            <span className="self-start rounded-full border border-line px-2 py-0.5 font-mono text-[10px] text-cyan">{h.tag}</span>
            <h4 className="mt-3 font-display text-base font-semibold text-white">{h.title}</h4>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              <span className="text-mist">Why it matters: </span>
              {h.context}
            </p>
            <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-mist">{h.what}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{children}</p>;
}

function Field({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div>
      <Label>{label}</Label>
      <p className={`mt-1.5 text-sm leading-relaxed ${highlight ? "text-white" : "text-mist"}`}>{value}</p>
    </div>
  );
}
