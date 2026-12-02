"use client";

import { Award, BadgeCheck, GraduationCap, Trophy } from "lucide-react";
import { achievements, certification, education, skillGroups } from "@/lib/content";
import { Reveal, Section } from "./ui";

export default function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="08 · Credentials & Skills"
      title="Certified on the platform. Grounded in the process."
      intro="Skills are grouped as they appear on my resume. No percentage bars: the experience section shows where each one was used."
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="relative overflow-hidden rounded-2xl border border-cyan/30 bg-gradient-to-br from-cyan/[0.10] via-electric/[0.06] to-violet/[0.10] p-6 lg:row-span-2">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan/10 blur-2xl" aria-hidden />
          <BadgeCheck className="h-8 w-8 text-cyan" aria-hidden />
          <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-cyan">Certification</p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-white">{certification.name}</h3>
          <p className="mt-2 text-sm text-mist">{certification.detail}</p>

          <div className="mt-8 border-t border-white/10 pt-6">
            <GraduationCap className="h-5 w-5 text-violet" aria-hidden />
            <p className="mt-3 text-sm font-medium text-white">{education.degree}</p>
            <p className="text-sm text-muted">{education.school}</p>
            <p className="mt-1 font-mono text-xs text-muted">
              {education.period} · <span className="text-white">{education.grade}</span>
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <Trophy className="h-5 w-5 text-amber" aria-hidden />
            <ul className="mt-3 space-y-2">
              {achievements.map((a) => (
                <li key={a} className="text-sm leading-relaxed text-mist">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.04} className="glass glass-hover rounded-2xl p-5">
              <h3 className="flex items-center gap-2 text-sm font-medium text-white">
                <Award className="h-4 w-4 text-electric" aria-hidden /> {g.title}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-xs text-mist">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
