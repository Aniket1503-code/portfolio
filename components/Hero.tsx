"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, FileText, MapPin, MessageSquare } from "lucide-react";
import { asset, heroStats, profile } from "@/lib/content";

type HNode = { id: string; label: string; x: number; y: number; ring: "core" | "module" | "platform" };

const CX = 260;
const CY = 250;

const moduleRing = ["CRM", "Sales", "Subscriptions", "Accounting", "Purchase", "Inventory", "Manufacturing"];
const nodes: HNode[] = [
  { id: "core", label: "ERP", x: CX, y: CY, ring: "core" },
  ...moduleRing.map((label, i) => {
    const a = (i / moduleRing.length) * Math.PI * 2 - Math.PI / 2;
    return { id: label, label, x: CX + Math.cos(a) * 145, y: CY + Math.sin(a) * 145, ring: "module" as const };
  }),
  ...[
    { label: "NetSuite", a: -20 },
    { label: "n8n", a: 70 },
    { label: "SQL", a: 160 },
    { label: "Reporting", a: 250 },
  ].map(({ label, a }) => {
    const r = (a * Math.PI) / 180;
    return { id: label, label, x: CX + Math.cos(r) * 228, y: CY + Math.sin(r) * 215, ring: "platform" as const };
  }),
];

const links: [string, string][] = [
  ...moduleRing.map((m) => ["core", m] as [string, string]),
  ["CRM", "Sales"], ["Sales", "Subscriptions"], ["Subscriptions", "Accounting"], ["Accounting", "Purchase"],
  ["Purchase", "Inventory"], ["Inventory", "Manufacturing"], ["Manufacturing", "CRM"],
  ["NetSuite", "Sales"], ["n8n", "Accounting"], ["SQL", "Inventory"], ["Reporting", "CRM"], ["NetSuite", "Subscriptions"], ["SQL", "Manufacturing"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

function HeroGraph() {
  const [hover, setHover] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const isLit = (a: string, b: string) => !hover || hover === a || hover === b;

  return (
    <svg viewBox="0 0 520 500" className="h-auto w-full" role="img" aria-label="Animated diagram of ERP modules connected around a central ERP core">
      <defs>
        <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4f8bff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4f8bff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="linkGrad" x1="0" x2="1">
          <stop offset="0%" stopColor="#4f8bff" />
          <stop offset="100%" stopColor="#8b6cff" />
        </linearGradient>
      </defs>

      <circle cx={CX} cy={CY} r={145} fill="none" stroke="rgba(148,163,214,0.10)" strokeDasharray="2 6" />
      <circle cx={CX} cy={CY} r={222} fill="none" stroke="rgba(148,163,214,0.06)" strokeDasharray="2 10" />
      <circle cx={CX} cy={CY} r={90} fill="url(#coreGlow)" />

      {links.map(([a, b], i) => {
        const A = byId[a];
        const B = byId[b];
        const d = `M${A.x},${A.y} L${B.x},${B.y}`;
        const lit = isLit(a, b);
        return (
          <g key={`${a}-${b}`} style={{ transition: "opacity .3s" }} opacity={lit ? 1 : 0.15}>
            <path d={d} stroke={hover && lit ? "url(#linkGrad)" : "rgba(148,163,214,0.22)"} strokeWidth={hover && lit ? 1.6 : 1} fill="none" />
            {!reduce && (
              <circle r="2.2" fill="#38d6e8">
                <animateMotion dur={`${2.6 + (i % 5) * 0.55}s`} repeatCount="indefinite" path={d} begin={`${(i % 7) * 0.4}s`} />
              </circle>
            )}
          </g>
        );
      })}

      {nodes.map((n) => {
        const dim = hover && hover !== n.id && !links.some(([a, b]) => (a === hover && b === n.id) || (b === hover && a === n.id));
        if (n.ring === "core") {
          return (
            <g key={n.id} onMouseEnter={() => setHover(n.id)} onMouseLeave={() => setHover(null)} className="cursor-default">
              <circle cx={n.x} cy={n.y} r={40} fill="#0e1322" stroke="#4f8bff" strokeWidth={1.5} />
              <circle cx={n.x} cy={n.y} r={48} fill="none" stroke="rgba(79,139,255,0.35)" strokeDasharray="3 5">
                {!reduce && <animateTransform attributeName="transform" type="rotate" from={`0 ${CX} ${CY}`} to={`360 ${CX} ${CY}`} dur="30s" repeatCount="indefinite" />}
              </circle>
              <text x={n.x} y={n.y + 5} textAnchor="middle" className="fill-white font-display text-[15px] font-semibold">ERP</text>
            </g>
          );
        }
        const w = n.label.length * 6.8 + 22;
        const platform = n.ring === "platform";
        return (
          <g
            key={n.id}
            onMouseEnter={() => setHover(n.id)}
            onMouseLeave={() => setHover(null)}
            opacity={dim ? 0.3 : 1}
            style={{ transition: "opacity .3s" }}
            className="cursor-default"
          >
            <rect
              x={n.x - w / 2}
              y={n.y - 14}
              width={w}
              height={28}
              rx={platform ? 14 : 8}
              fill={platform ? "rgba(139,108,255,0.12)" : "#121829"}
              stroke={hover === n.id ? "#38d6e8" : platform ? "rgba(139,108,255,0.55)" : "rgba(79,139,255,0.45)"}
              strokeDasharray={platform ? "3 3" : undefined}
            />
            <text x={n.x} y={n.y + 4} textAnchor="middle" className={`font-mono text-[11px] ${platform ? "fill-[#c4b5ff]" : "fill-[#dbe4ff]"}`}>
              {n.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-6 sm:pt-32 md:pb-10">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1 text-xs text-cyan">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Odoo 19 Functional Certified
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-3 py-1 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5" aria-hidden /> {profile.location}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 font-display text-[2.4rem] font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.6rem]"
          >
            <span className="text-gradient">Connecting business processes, technology and people through ERP.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }} className="mt-5 font-mono text-[13px] leading-relaxed text-muted">
            {profile.name} · ERP Implementation Consultant · Odoo Functional Consultant · Business Process &amp; Solution Design
          </motion.p>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.18 }} className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            I own end-to-end Odoo implementations and lead the project team, taking international clients from requirements and gap analysis through
            configuration, data migration, UAT, training and go-live. I also bring Oracle NetSuite experience.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.24 }} className="mt-3 max-w-xl leading-relaxed text-muted">
            A computer engineering background lets me speak to developers in SQL and integrations, and to business owners in processes and outcomes.
            I sit in the middle and turn one into the other.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#experience" className="group inline-flex items-center gap-2 rounded-xl bg-electric px-5 py-3 text-sm font-medium text-white shadow-[0_8px_30px_-8px_rgba(79,139,255,0.7)] transition hover:bg-[#6a9cff]">
              Explore My Work <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden />
            </a>
            <a href={asset(profile.resumePdf)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl border border-line bg-white/[0.04] px-5 py-3 text-sm font-medium text-white transition hover:border-electric/60">
              <FileText className="h-4 w-4" aria-hidden /> View Resume
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-mist transition hover:border-violet/60 hover:text-white">
              <MessageSquare className="h-4 w-4" aria-hidden /> Let&apos;s Connect
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.1 }} className="relative mx-auto w-full max-w-[540px]">
          <HeroGraph />
          <p className="mt-1 text-center font-mono text-[11px] text-muted">Hover or tap a node to trace its connections</p>
        </motion.div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
          {heroStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.07 }}
              className="flex flex-col bg-ink-900/90 px-5 py-5"
            >
              <dt className="order-2 mt-1 text-xs leading-snug text-muted">{s.label}</dt>
              <dd className="order-1 font-display text-3xl font-semibold text-white">
                {s.prefix && <span className="text-xl text-muted">{s.prefix}</span>}
                {s.value}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
