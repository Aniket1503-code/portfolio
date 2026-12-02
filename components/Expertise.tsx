"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ReactFlow, Background, Controls, Handle, MarkerType, Position, type Edge, type Node, type NodeProps } from "@xyflow/react";
import { ArrowUpRight, Cloud, Layers } from "lucide-react";
import { evidenceMeta, moduleEdges, netsuite, odooModules, type Evidence, type ModuleInfo } from "@/lib/content";
import { EvidenceBadge, Reveal, Section } from "./ui";

/* Hand-placed layout so the map reads left-to-right like a value chain. */
const positions: Record<string, { x: number; y: number }> = {
  automation: { x: 920, y: -120 },
  crm: { x: 0, y: 0 },
  sales: { x: 230, y: 0 },
  subscriptions: { x: 460, y: -120 },
  accounting: { x: 690, y: 0 },
  reporting: { x: 920, y: 0 },
  purchase: { x: 0, y: 170 },
  inventory: { x: 230, y: 170 },
  mrp: { x: 460, y: 110 },
  analytic: { x: 690, y: 170 },
  project: { x: 230, y: 330 },
  timesheets: { x: 460, y: 330 },
  employees: { x: 460, y: 460 },
  attendance: { x: 230, y: 460 },
  timeoff: { x: 690, y: 460 },
};

type ModuleNodeData = { info: ModuleInfo; selected: boolean; dimmed: boolean };

const ringColor: Record<Evidence, string> = {
  implemented: "border-cyan/50",
  "hands-on": "border-electric/50",
  conceptual: "border-dashed border-muted/40",
};

function ModuleNode({ data }: NodeProps<Node<ModuleNodeData>>) {
  const { info, selected, dimmed } = data;
  return (
    <div
      className={`w-[170px] rounded-xl border bg-ink-850 px-3 py-2.5 transition-all duration-300 ${ringColor[info.evidence]} ${
        selected ? "shadow-[0_0_0_3px_rgba(56,214,232,0.25)] !border-cyan" : ""
      } ${dimmed ? "opacity-40" : "opacity-100"}`}
    >
      {sides.map((sd) => (
        <span key={sd.id}>
          <Handle type="source" id={`s-${sd.id}`} position={sd.pos} />
          <Handle type="target" id={`t-${sd.id}`} position={sd.pos} />
        </span>
      ))}
      <p className={`text-[13px] font-medium ${info.evidence === "conceptual" ? "text-muted" : "text-white"}`}>{info.label}</p>
      <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted">{evidenceMeta[info.evidence].label}</p>
    </div>
  );
}

const nodeTypes = { module: ModuleNode };

const sides = [
  { id: "l", pos: Position.Left },
  { id: "r", pos: Position.Right },
  { id: "t", pos: Position.Top },
  { id: "b", pos: Position.Bottom },
];

/** Pick the facing sides of two nodes so edges never loop around. */
function handlesFor(a: string, b: string) {
  const A = positions[a];
  const B = positions[b];
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  if (Math.abs(dx) * 0.6 >= Math.abs(dy)) return dx >= 0 ? ["r", "l"] : ["l", "r"];
  return dy >= 0 ? ["b", "t"] : ["t", "b"];
}

export default function Expertise() {
  const [selectedId, setSelectedId] = useState<string>("sales");
  const [filter, setFilter] = useState<Evidence | "all">("all");
  const selected = odooModules.find((m) => m.id === selectedId)!;

  const neighbours = useMemo(() => {
    const s = new Set<string>([selectedId]);
    moduleEdges.forEach(([a, b]) => {
      if (a === selectedId) s.add(b);
      if (b === selectedId) s.add(a);
    });
    return s;
  }, [selectedId]);

  const nodes: Node<ModuleNodeData>[] = useMemo(
    () =>
      odooModules.map((m) => ({
        id: m.id,
        type: "module",
        position: positions[m.id],
        data: {
          info: m,
          selected: m.id === selectedId,
          dimmed: filter !== "all" ? m.evidence !== filter : !neighbours.has(m.id),
        },
      })),
    [selectedId, filter, neighbours],
  );

  const edges: Edge[] = useMemo(
    () =>
      moduleEdges.map(([a, b, label]) => {
        const active = a === selectedId || b === selectedId;
        return {
          id: `${a}-${b}`,
          source: a,
          target: b,
          sourceHandle: `s-${handlesFor(a, b)[0]}`,
          targetHandle: `t-${handlesFor(a, b)[1]}`,
          label: active ? label : undefined,
          className: active ? "edge-flow" : "",
          style: { stroke: active ? "#38d6e8" : "rgba(148,163,214,0.22)", strokeWidth: active ? 1.6 : 1 },
          markerEnd: { type: MarkerType.ArrowClosed, color: active ? "#38d6e8" : "rgba(148,163,214,0.35)", width: 14, height: 14 },
        };
      }),
    [selectedId],
  );

  return (
    <Section
      id="expertise"
      eyebrow="02 · ERP Expertise"
      title="ERP as one connected system, not a list of modules."
      intro="Click any module to see what it does, which processes run through it, what it connects to, and my actual experience with it. Every module is labelled with how I know it."
    >
      <div className="mb-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter modules by experience level">
        {(["all", "implemented", "hands-on", "conceptual"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-3 py-1 text-xs transition ${filter === f ? "border-electric/60 bg-electric/10 text-white" : "border-line text-muted hover:text-white"}`}
          >
            {f === "all" ? "All modules" : evidenceMeta[f].label}
          </button>
        ))}
        <span className="ml-auto hidden text-xs text-muted md:block">Drag to pan · scroll or pinch to zoom</span>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <Reveal className="glass relative h-[460px] overflow-hidden rounded-2xl sm:h-[540px]">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            nodeTypes={nodeTypes}
            onNodeClick={(_, n) => setSelectedId(n.id)}
            fitView
            fitViewOptions={{ padding: 0.12 }}
            nodesDraggable={false}
            nodesConnectable={false}
            elementsSelectable
            zoomOnScroll={false}
            preventScrolling={false}
            minZoom={0.35}
            maxZoom={1.6}
            aria-label="Interactive Odoo ERP module map"
          >
            <Background color="rgba(148,163,214,0.12)" gap={24} />
            <Controls showInteractive={false} position="bottom-left" />
          </ReactFlow>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.aside
            key={selected.id}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.25 }}
            className="glass rounded-2xl p-6"
            aria-live="polite"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-semibold text-white">{selected.label}</h3>
              <EvidenceBadge evidence={selected.evidence} />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-mist">{selected.purpose}</p>

            <h4 className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted">Key processes</h4>
            <ul className="mt-2 space-y-1.5">
              {selected.processes.map((p) => (
                <li key={p} className="flex gap-2 text-sm text-mist">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-cyan" aria-hidden /> {p}
                </li>
              ))}
            </ul>

            <h4 className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted">Connected modules</h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {selected.related.map((r) => {
                const m = odooModules.find((x) => x.id === r);
                if (!m) return null;
                return (
                  <button key={r} onClick={() => setSelectedId(r)} className="inline-flex items-center gap-1 rounded-md border border-line px-2 py-1 text-xs text-mist hover:border-electric/60 hover:text-white">
                    {m.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
                  </button>
                );
              })}
            </div>

            <h4 className="mt-5 font-mono text-[10px] uppercase tracking-widest text-muted">My experience</h4>
            <p className={`mt-2 text-sm leading-relaxed ${selected.evidence === "conceptual" ? "text-muted italic" : "text-mist"}`}>{selected.experience}</p>
          </motion.aside>
        </AnimatePresence>
      </div>

      {/* Accessible list fallback of the same information */}
      <details className="mt-4 rounded-xl border border-line px-4 py-3 text-sm text-muted">
        <summary className="cursor-pointer text-mist">View all modules as a list</summary>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {odooModules.map((m) => (
            <li key={m.id} className="flex items-center justify-between gap-2 rounded-lg border border-line px-3 py-2">
              <span className="text-mist">{m.label}</span>
              <EvidenceBadge evidence={m.evidence} />
            </li>
          ))}
        </ul>
      </details>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <Reveal className="glass rounded-2xl p-6 lg:col-span-1">
          <div className="flex items-center gap-2">
            <Cloud className="h-5 w-5 text-violet" aria-hidden />
            <h3 className="font-display text-lg font-semibold text-white">Oracle NetSuite</h3>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{netsuite.summary}</p>
          <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
            {[
              ["Platform", "Oracle NetSuite · SaaS cloud ERP"],
              ["Role", "NetSuite Consultant, ERP Buddies"],
              ["Period", "Jan 2024 – Jan 2025"],
              ["Focus", "Configuration, customization, reporting, data migration, hypercare"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[80px_1fr] gap-3">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{k}</dt>
                <dd className="text-mist">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.08} className="glass rounded-2xl p-6 lg:col-span-2">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-cyan" aria-hidden />
            <h3 className="font-display text-sm font-medium text-white">What I did on NetSuite</h3>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {netsuite.areas.map((a) => (
              <li key={a.title} className="rounded-xl border border-line bg-white/[0.02] p-4">
                <p className="text-sm font-medium text-white">{a.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{a.detail}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
