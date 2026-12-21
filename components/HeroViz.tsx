"use client";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const steps = [["Documents", "ingest"], ["Chunk + hash", "change-aware"], ["Embeddings", "vectors"], ["pgvector", "HNSW search"], ["LLM", "grounded answer"]];

export default function HeroViz() {
  const reduce = useReducedMotion();
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el || reduce) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.unpauseAnimations() : el.pauseAnimations()));
    io.observe(el); return () => io.disconnect();
  }, [reduce]);
  const y = (i: number) => 34 + i * 62;
  const path = `M40 ${y(0)} V${y(4)}`;
  return (
    <figure className="rounded-2xl border border-[var(--line)] bg-[var(--surface)]/70 p-6" aria-label="Conceptual enterprise RAG pipeline">
      <figcaption className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--mut)]"><span>Enterprise RAG</span><span>conceptual</span></figcaption>
      <svg ref={ref} viewBox="0 0 320 300" className="w-full" role="img" aria-label="Documents, chunking, embeddings, pgvector, LLM">
        <line x1="40" y1={y(0)} x2="40" y2={y(4)} stroke="var(--line2)" strokeWidth="1.5" />
        {steps.map(([a, b], i) => (
          <g key={a}>
            <circle cx="40" cy={y(i)} r="7" fill="var(--bg)" stroke={i === 3 ? "var(--acc)" : "var(--line2)"} strokeWidth="2" />
            <text x="64" y={y(i) - 2} fontSize="14" fontWeight="600" fill="var(--fg)">{a}</text>
            <text x="64" y={y(i) + 15} fontSize="10.5" fill="var(--mut)" fontFamily="var(--font-mono)">{b}</text>
          </g>
        ))}
        {!reduce && <circle r="4" fill="var(--acc)" visibility="hidden"><set attributeName="visibility" to="visible" begin="1.5s" /><animateMotion dur="4.2s" begin="1.5s" repeatCount="indefinite" path={path} /></circle>}
        <rect x="236" y={y(3) - 16} width="64" height="32" rx="8" fill="none" stroke="var(--ok)" strokeDasharray="3 3" /><text x="268" y={y(3) + 4} textAnchor="middle" fontSize="10" fill="var(--ok-ink)" fontFamily="var(--font-mono)">org-scoped</text>
      </svg>
    </figure>
  );
}
