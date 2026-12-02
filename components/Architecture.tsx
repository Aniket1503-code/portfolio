"use client";

import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, CircleDashed, FileCode2, MinusCircle } from "lucide-react";
import { archEdges, archLayers, archNodes, designPractices, fddOutline, fitGap } from "@/lib/content";
import { IllustrativeNote, Reveal, Section } from "./ui";

const layerColor = ["#8b95b2", "#4f8bff", "#38d6e8", "#8b6cff", "#f2b84b", "#38d6e8"];

type Line = { id: string; d: string; on: boolean };

/** Layered diagram: HTML nodes in columns, SVG connectors measured from the DOM. */
function ArchDiagram({ sel, setSel, connected }: { sel: string; setSel: (id: string) => void; connected: Set<string> }) {
  const wrap = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [lines, setLines] = useState<Line[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const measure = useCallback(() => {
    const w = wrap.current;
    if (!w) return;
    const box = w.getBoundingClientRect();
    setSize({ w: box.width, h: box.height });
    const horizontal = window.innerWidth >= 768;
    const out: Line[] = [];
    archEdges.forEach(([a, b]) => {
      const A = refs.current[a]?.getBoundingClientRect();
      const B = refs.current[b]?.getBoundingClientRect();
      if (!A || !B) return;
      let d: string;
      if (horizontal) {
        const x1 = A.right - box.left, y1 = A.top + A.height / 2 - box.top;
        const x2 = B.left - box.left, y2 = B.top + B.height / 2 - box.top;
        const mx = (x1 + x2) / 2;
        d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
      } else {
        const x1 = A.left + A.width / 2 - box.left, y1 = A.bottom - box.top;
        const x2 = B.left + B.width / 2 - box.left, y2 = B.top - box.top;
        const my = (y1 + y2) / 2;
        d = `M${x1},${y1} C${x1},${my} ${x2},${my} ${x2},${y2}`;
      }
      out.push({ id: `${a}-${b}`, d, on: a === sel || b === sel });
    });
    setLines(out);
  }, [sel]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <div ref={wrap} className="relative grid gap-6 p-4 sm:p-6 md:grid-cols-6 md:gap-8">
      <svg className="pointer-events-none absolute inset-0" width={size.w} height={size.h} aria-hidden>
        {lines.filter((l) => !l.on).map((l) => (
          <path key={l.id} d={l.d} fill="none" stroke="rgba(148,163,214,0.16)" strokeWidth={1} />
        ))}
        {lines.filter((l) => l.on).map((l) => (
          <path key={l.id} d={l.d} fill="none" stroke="#38d6e8" strokeWidth={1.5} strokeDasharray="4 6" className="arch-flow" />
        ))}
      </svg>
      {archLayers.map((layer, li) => (
        <div key={layer} className="relative flex flex-col justify-center gap-3">
          <p className="font-mono text-[10px] uppercase tracking-wider md:absolute md:-top-1 md:left-0" style={{ color: layerColor[li] }}>
            {layer}
          </p>
          <div className="flex flex-wrap gap-2 md:mt-6 md:flex-col md:gap-3">
            {archNodes.filter((n) => n.layer === li).map((n) => {
              const active = n.id === sel;
              const dim = !connected.has(n.id);
              return (
                <button
                  key={n.id}
                  ref={(el) => { refs.current[n.id] = el; }}
                  onClick={() => setSel(n.id)}
                  aria-pressed={active}
                  className={`relative z-10 rounded-lg border bg-ink-850 px-3 py-2 text-left text-[12px] leading-snug text-white transition-all ${dim ? "opacity-40" : ""}`}
                  style={{ borderColor: active ? layerColor[li] : "rgba(148,163,214,0.18)", boxShadow: active ? `0 0 0 3px ${layerColor[li]}33` : undefined }}
                >
                  <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle" style={{ background: layerColor[li] }} aria-hidden />
                  {n.label}
                  {n.tag && <span className="ml-1.5 font-mono text-[9px] uppercase text-muted">{n.tag}</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Architecture() {
  const [sel, setSel] = useState<string>("odoo");
  const selected = archNodes.find((n) => n.id === sel)!;

  const connected = useMemo(() => {
    const s = new Set([sel]);
    archEdges.forEach(([a, b]) => {
      if (a === sel) s.add(b);
      if (b === sel) s.add(a);
    });
    return s;
  }, [sel]);

  return (
    <Section
      id="architecture"
      eyebrow="04 · Solution Architecture & Functional Design"
      title="How I think before anything gets configured."
      intro="Good implementations are designed, not configured on the fly. This is the reference view I use to reason about users, platform, modules, data, integrations and reporting together."
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {designPractices.map((d, i) => (
          <Reveal key={d.title} delay={i * 0.03} className="glass glass-hover rounded-xl p-4">
            <p className="font-mono text-[10px] text-cyan">{String(i + 1).padStart(2, "0")}</p>
            <p className="mt-1 text-sm font-medium text-white">{d.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-muted">{d.detail}</p>
          </Reveal>
        ))}
      </div>

      <div className="mt-8">
        <IllustrativeNote>
          Conceptual reference architecture, not a specific client implementation. Odoo and NetSuite are platforms I have worked on; external systems marked
          “illustrative” are examples.
        </IllustrativeNote>
      </div>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-[1fr_300px]">
        <div className="glass overflow-hidden rounded-2xl">
          <ArchDiagram sel={sel} setSel={setSel} connected={connected} />
        </div>
        <aside className="glass rounded-2xl p-6" aria-live="polite">
          <p className="font-mono text-[10px] uppercase tracking-widest" style={{ color: layerColor[selected.layer] }}>
            {archLayers[selected.layer]}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold text-white">{selected.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-mist">{selected.detail}</p>
          <p className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted">Connects to</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {[...connected]
              .filter((id) => id !== sel)
              .map((id) => (
                <button key={id} onClick={() => setSel(id)} className="rounded-md border border-line px-2 py-1 text-xs text-mist hover:border-electric/60 hover:text-white">
                  {archNodes.find((n) => n.id === id)?.label}
                </button>
              ))}
          </div>
        </aside>
      </div>

      {/* Fit-gap */}
      <Reveal className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h3 className="font-display text-xl font-semibold text-white">Sample fit-gap analysis</h3>
          <IllustrativeNote>Illustrative requirements, written to show the method. Not client data.</IllustrativeNote>
        </div>
        <div className="glass mt-4 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[820px] text-left text-sm">
            <caption className="sr-only">Sample fit-gap analysis table</caption>
            <thead>
              <tr className="border-b border-line font-mono text-[10px] uppercase tracking-wider text-muted">
                <th className="px-4 py-3 font-normal">Requirement</th>
                <th className="px-4 py-3 font-normal">Standard ERP capability</th>
                <th className="px-4 py-3 font-normal">Gap</th>
                <th className="px-4 py-3 font-normal">Proposed solution</th>
                <th className="px-4 py-3 font-normal">Business impact</th>
              </tr>
            </thead>
            <tbody>
              {fitGap.map((r) => (
                <tr key={r.req} className="border-b border-line/60 last:border-0 hover:bg-white/[0.02]">
                  <td className="px-4 py-3 text-white">{r.req}</td>
                  <td className="px-4 py-3 text-muted">{r.standard}</td>
                  <td className="px-4 py-3">
                    <GapPill gap={r.gap} />
                  </td>
                  <td className="px-4 py-3 text-mist">{r.solution}</td>
                  <td className="px-4 py-3 text-muted">{r.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>

      {/* FDD */}
      <Reveal className="mt-10">
        <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
          <FileCode2 className="h-5 w-5 text-violet" aria-hidden /> Functional design document: the structure I write to
        </h3>
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {fddOutline.map((f, i) => (
            <li key={f.title} className="relative rounded-xl border border-line bg-white/[0.02] p-4">
              <span className="font-mono text-[10px] text-violet">§{i + 1}</span>
              <p className="mt-1 text-sm font-medium text-white">{f.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-muted">{f.detail}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

function GapPill({ gap }: { gap: string }) {
  const map: Record<string, { cls: string; icon: React.ReactNode }> = {
    Fit: { cls: "border-cyan/40 text-cyan", icon: <CheckCircle2 className="h-3 w-3" aria-hidden /> },
    Partial: { cls: "border-amber/40 text-amber", icon: <CircleDashed className="h-3 w-3" aria-hidden /> },
    Gap: { cls: "border-violet/50 text-[#c4b5ff]", icon: <MinusCircle className="h-3 w-3" aria-hidden /> },
  };
  const m = map[gap];
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs ${m.cls}`}>{m.icon}{gap}</span>;
}
