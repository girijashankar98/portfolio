"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { diagrams, type Diagram, type Kind, type LNode, type LEdge } from "@/lib/lab";

const NW = 148, NH = 58;

function geom(a: LNode, b: LNode, mode?: "h" | "v") {
  const m = mode ?? (Math.abs(b.y - a.y) < 20 ? "h" : "v");
  let p: number[];
  if (m === "h") {
    const s = b.x >= a.x ? 1 : -1, x1 = a.x + (s * NW) / 2, x2 = b.x - (s * NW) / 2, mx = (x1 + x2) / 2;
    p = [x1, a.y, mx, a.y, mx, b.y, x2, b.y];
  } else {
    const s = b.y >= a.y ? 1 : -1, y1 = a.y + (s * NH) / 2, y2 = b.y - (s * NH) / 2, my = (y1 + y2) / 2;
    p = [a.x, y1, a.x, my, b.x, my, b.x, y2];
  }
  const t = 0.5, u = 1 - t;
  const mid = { x: u ** 3 * p[0] + 3 * u * u * t * p[2] + 3 * u * t * t * p[4] + t ** 3 * p[6], y: u ** 3 * p[1] + 3 * u * u * t * p[3] + 3 * u * t * t * p[5] + t ** 3 * p[7] };
  return { d: `M${p[0]} ${p[1]} C${p[2]} ${p[3]},${p[4]} ${p[5]},${p[6]} ${p[7]}`, mid };
}

const style: Record<Kind, { fill: string; stroke: string; dash?: string }> = {
  io: { fill: "var(--card)", stroke: "var(--line2)" },
  core: { fill: "color-mix(in srgb, var(--acc) 13%, var(--card))", stroke: "color-mix(in srgb, var(--acc) 55%, var(--line2))" },
  ai: { fill: "color-mix(in srgb, var(--acc) 26%, var(--card))", stroke: "var(--acc)" },
  store: { fill: "color-mix(in srgb, var(--ok) 15%, var(--card))", stroke: "var(--ok)" },
  ctrl: { fill: "var(--surface)", stroke: "var(--line2)", dash: "4 3" },
};
const kindName: Record<Kind, string> = { io: "Actor / I/O", core: "Core service", ai: "AI / compute", store: "Data store", ctrl: "Control / support" };

function Legend() {
  return (
    <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--mut2)]" aria-label="Legend">
      <li className="flex items-center gap-2"><svg width="30" height="8" aria-hidden><line x1="0" y1="4" x2="30" y2="4" stroke="var(--acc)" strokeWidth="2" /><circle cx="22" cy="4" r="3" fill="var(--acc)" /></svg>Data flow</li>
      <li className="flex items-center gap-2"><svg width="30" height="8" aria-hidden><line x1="0" y1="4" x2="30" y2="4" stroke="var(--mut)" strokeWidth="1.6" strokeDasharray="5 4" /></svg>Control flow</li>
      {(["ai", "core", "store", "ctrl"] as Kind[]).map((k) => (
        <li key={k} className="flex items-center gap-2"><svg width="16" height="12" aria-hidden><rect x="1" y="1" width="14" height="10" rx="3" fill={style[k].fill} stroke={style[k].stroke} strokeDasharray={style[k].dash} /></svg>{kindName[k]}</li>
      ))}
    </ul>
  );
}

function Panel({ d, active }: { d: Diagram; active: LNode }) {
  const by = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  const out = d.edges.filter((e) => e.a === active.id), inn = d.edges.filter((e) => e.b === active.id);
  const li = (e: LEdge, other: string) => <li key={e.a + e.b}>{by[other].label} <span className="text-[var(--mut)]">({e.kind})</span></li>;
  return (
    <div className="grid gap-5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-5 md:grid-cols-[1.1fr_2fr_1fr] md:min-h-[132px]" aria-live="polite">
      <div><p className="eyebrow">{kindName[active.kind]}</p><p className="mt-1 text-xl font-semibold">{active.label}</p>{active.sub && <p className="font-mono text-xs text-[var(--mut)]">{active.sub}</p>}</div>
      <p className="text-[var(--mut2)]">{active.desc}</p>
      <div className="text-sm">
        {inn.length > 0 && <><p className="font-mono text-[11px] uppercase tracking-widest text-[var(--mut)]">From</p><ul>{inn.map((e) => li(e, e.a))}</ul></>}
        {out.length > 0 && <><p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-[var(--mut)]">To</p><ul>{out.map((e) => li(e, e.b))}</ul></>}
      </div>
    </div>
  );
}

function Svg({ d, active, setActive }: { d: Diagram; active: string; setActive: (id: string) => void }) {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  const by = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  // Pause SMIL animation while off-screen.
  useEffect(() => {
    const el = ref.current; if (!el || reduce) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.unpauseAnimations() : el.pauseAnimations()), { threshold: 0.1 });
    io.observe(el); return () => io.disconnect();
  }, [reduce, d.id]);
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3" tabIndex={-1}>
      <svg ref={ref} viewBox={`0 0 900 ${d.h}`} className="mx-auto w-full min-w-[700px]" role="group" aria-label={`${d.title} architecture diagram`}>
        <defs>
          <marker id={`ad-${d.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)" /></marker>
          <marker id={`ac-${d.id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--mut)" /></marker>
        </defs>
        {d.groups?.map((g) => (
          <g key={g.label}><rect x={g.x} y={g.y} width={g.w} height={g.h} rx="14" fill="none" stroke="var(--line2)" strokeDasharray="2 5" />
            <text x={g.x + 14} y={g.y + 18} fontSize="10.5" fill="var(--mut)" fontFamily="var(--font-mono)" letterSpacing="1.2">{g.label.toUpperCase()}</text></g>
        ))}
        {d.edges.map((e, i) => {
          const { d: path, mid } = geom(by[e.a], by[e.b], e.mode);
          const on = e.a === active || e.b === active, data = e.kind === "data";
          return (
            <g key={i}>
              <path d={path} fill="none" stroke={data ? "var(--acc)" : "var(--mut)"} strokeOpacity={on ? 1 : data ? 0.4 : 0.5} strokeWidth={on ? 2.2 : data ? 1.5 : 1.3}
                strokeDasharray={data ? undefined : "5 4"} markerEnd={`url(#${data ? "ad" : "ac"}-${d.id})`} style={{ transition: "stroke-opacity .2s, stroke-width .2s" }} />
              {data && !reduce && (
                <circle r="3.2" fill="var(--acc)" visibility="hidden" opacity={on ? 1 : 0.7}>
                  <set attributeName="visibility" to="visible" begin={`${(i * 0.37).toFixed(2)}s`} />
                  <animateMotion dur="3.6s" begin={`${(i * 0.37).toFixed(2)}s`} repeatCount="indefinite" path={path} />
                </circle>
              )}
              {e.label && on && <text x={mid.x} y={mid.y - 6} textAnchor="middle" fontSize="10.5" fill="var(--fg)" stroke="var(--surface)" strokeWidth="4" paintOrder="stroke" fontFamily="var(--font-mono)">{e.label}</text>}
            </g>
          );
        })}
        {d.nodes.map((n) => {
          const on = n.id === active, st = style[n.kind];
          return (
            <g key={n.id} tabIndex={0} role="button" aria-pressed={on} aria-label={`${n.label}${n.sub ? ", " + n.sub : ""}. ${kindName[n.kind]}. ${n.desc}`}
              className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[var(--acc)] [&:focus-visible>rect]:stroke-[3]"
              onMouseEnter={() => setActive(n.id)} onFocus={() => setActive(n.id)} onClick={() => setActive(n.id)}>
              <rect x={n.x - NW / 2} y={n.y - NH / 2} width={NW} height={NH} rx="10" fill={st.fill} stroke={on ? "var(--acc)" : st.stroke} strokeWidth={on ? 2.4 : 1.2} strokeDasharray={st.dash} style={{ transition: "stroke-width .2s" }} />
              <text x={n.x} y={n.sub ? n.y - 4 : n.y + 4} textAnchor="middle" fontSize="13" fontWeight="600" fill="var(--fg)">{n.label}</text>
              {n.sub && <text x={n.x} y={n.y + 14} textAnchor="middle" fontSize="10.5" fill="var(--mut2)" fontFamily="var(--font-mono)">{n.sub}</text>}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// Phone layout: a tap-to-explore step list instead of a shrunken diagram.
function Steps({ d, active, setActive }: { d: Diagram; active: string; setActive: (id: string) => void }) {
  const by = Object.fromEntries(d.nodes.map((n) => [n.id, n]));
  return (
    <ol className="space-y-2">
      {d.nodes.map((n, i) => {
        const on = n.id === active, outs = d.edges.filter((e) => e.a === n.id);
        return (
          <li key={n.id}>
            <button onClick={() => setActive(on ? "" : n.id)} aria-expanded={on}
              className={`w-full rounded-xl border p-4 text-left transition ${on ? "border-[var(--acc)] bg-[var(--acc-soft)]" : "border-[var(--line)] bg-[var(--surface)]"}`}>
              <span className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-xs text-[var(--mut)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1"><span className="block font-semibold">{n.label}</span>{n.sub && <span className="block font-mono text-xs text-[var(--mut)]">{n.sub}</span>}</span>
                <span className="rounded-full border border-[var(--line2)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--mut2)]">{n.kind === "ctrl" ? "control" : kindName[n.kind].split(" ")[0]}</span>
              </span>
              {on && (
                <span className="mt-3 block border-t border-[var(--line)] pt-3 text-sm text-[var(--mut2)]">
                  {n.desc}
                  {outs.length > 0 && <span className="mt-2 block font-mono text-xs text-[var(--mut)]">→ {outs.map((e) => `${by[e.b].label} (${e.kind})`).join(", ")}</span>}
                </span>
              )}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

export default function ArchLab() {
  const [i, setI] = useState(0);
  const d = diagrams[i];
  const [active, setActive] = useState<Record<string, string>>({});
  const cur = active[d.id] ?? d.nodes[Math.floor(d.nodes.length / 3)].id;
  const set = (id: string) => setActive((a) => ({ ...a, [d.id]: id }));
  const node = d.nodes.find((n) => n.id === cur) ?? d.nodes[0];
  return (
    <div>
      <div role="tablist" aria-label="Architecture diagrams" className="mb-6 flex gap-2 overflow-x-auto pb-1">
        {diagrams.map((x, k) => (
          <button key={x.id} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${k === i ? "border-white bg-white text-[#101827]" : "border-[var(--line2)] text-[var(--mut2)] hover:text-[var(--fg)]"}`}>
            <span className="hidden sm:inline">{x.title}</span><span className="sm:hidden">{x.short}</span>
          </button>
        ))}
      </div>
      <p className="mb-5 max-w-2xl text-lg">{d.blurb}</p>
      {d.note && <p className="mb-5 inline-block rounded-full border border-[var(--line2)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--mut2)]">{d.note}</p>}
      <div className="mb-4"><Legend /></div>
      <div className="hidden md:block" key={d.id}><Panel d={d} active={node} /><div className="mt-5"><Svg d={d} active={cur} setActive={set} /></div></div>
      <div className="md:hidden" key={d.id + "m"}><Steps d={d} active={active[d.id] ?? ""} setActive={set} /></div>
      <p className="mt-5 text-xs text-[var(--mut)]">Each diagram is labelled: some are drawn from real code, one is an illustrative pattern. Hover, focus or tap a component to see what it does.</p>
    </div>
  );
}
