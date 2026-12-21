"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Flow from "./Flow";
import { cases, repos, type Case } from "@/lib/data";

type F = "all" | "professional" | "personal";
const tabs: [F, string][] = [["all", "All"], ["professional", "Professional work"], ["personal", "Personal projects"]];

const L = ({ t, children }: { t: string; children: React.ReactNode }) => (
  <div><h4 className="mb-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--acc-ink)]">{t}</h4>{children}</div>
);

function Study({ c }: { c: Case }) {
  const pro = c.kind === "professional";
  return (
    <article id={`case-${c.id}`} aria-labelledby={`t-${c.id}`} className="scroll-mt-24 rounded-3xl border border-[var(--line)] bg-[var(--bg)] p-6 md:p-10">
      <header className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-10">
        <p className="display text-6xl leading-none text-[#7D8EA5] md:text-7xl" aria-hidden>{c.n}</p>
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
            <span className={`rounded-full px-3 py-1 font-semibold ${pro ? "bg-[var(--navy)] text-white" : "border border-[var(--acc)] text-[var(--acc-ink)]"}`}>{pro ? "Professional work" : "Personal project"}</span>
            <span className="text-[var(--mut)]">{c.tag} · {c.org}</span>
          </div>
          <h3 id={`t-${c.id}`} className="display text-3xl leading-tight md:text-4xl">{c.title}</h3>
          <p className="mt-3 max-w-3xl text-lg text-[var(--mut2)]">{c.overview}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {c.outcomes.map((o) => <span key={o} className="rounded-md border border-[var(--ok)]/40 bg-[color-mix(in_srgb,var(--ok)_9%,white)] px-3 py-1 text-sm font-medium text-[var(--ok-ink)]">{o}</span>)}
            {c.note && <span className="text-sm text-[var(--mut)]">{c.note}</span>}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {c.stack.map((s) => <span key={s} className="rounded border border-[var(--line)] bg-white px-2 py-0.5 font-mono text-[11px] text-[var(--mut2)]">{s}</span>)}
            {c.repo && <a href={c.repo} target="_blank" rel="noopener noreferrer" className="ml-1 inline-flex min-h-10 items-center gap-1 text-sm font-medium">View on GitHub <ArrowUpRight size={14} /></a>}
          </div>
        </div>
      </header>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        <L t="Problem"><p className="text-[var(--mut2)]">{c.problem}</p></L>
        <L t="Architectural challenge"><p className="text-[var(--mut2)]">{c.challenge}</p></L>
        <L t="Solution"><p className="text-[var(--mut2)]">{c.solution}</p></L>
      </div>
      <figure className="mt-10 rounded-2xl border border-[var(--line)] bg-white p-5 md:p-7">
        <Flow steps={c.flow} />
        <figcaption className="mt-4 inline-block rounded border border-dashed border-[var(--line2)] px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-[var(--mut)]">Conceptual architecture illustration</figcaption>
      </figure>
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <L t="Technology decisions"><ul className="list-disc space-y-2 pl-5 text-[var(--mut2)] marker:text-[var(--acc)]">{c.decisions.map((d) => <li key={d}>{d}</li>)}</ul></L>
        <L t="Engineering trade-offs"><ul className="list-disc space-y-2 pl-5 text-[var(--mut2)] marker:text-[var(--acc)]">{c.tradeoffs.map((d) => <li key={d}>{d}</li>)}</ul></L>
      </div>
      <div className="mt-10"><L t="Impact"><p className="border-l-2 border-[var(--acc)] pl-4 text-lg">{c.impact}</p></L></div>
    </article>
  );
}

export default function CaseStudies() {
  const [f, setF] = useState<F>("all");
  const list = cases.filter((c) => f === "all" || c.kind === f);
  return (
    <div>
      <div role="tablist" aria-label="Filter case studies" className="mb-4 flex flex-wrap gap-2">
        {tabs.map(([k, l]) => (
          <button key={k} role="tab" aria-selected={f === k} onClick={() => setF(k)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${f === k ? "border-[var(--navy)] bg-[var(--navy)] text-white" : "border-[var(--line2)] text-[var(--mut2)] hover:border-[var(--acc)]"}`}>{l}{k !== "all" && <span className="ml-1.5 text-xs opacity-70">{cases.filter((c) => c.kind === k).length}</span>}</button>
        ))}
      </div>
      <nav aria-label="Jump to case study" className="mb-10 flex flex-wrap gap-x-5 text-sm">
        {list.map((c) => <a key={c.id} href={`#case-${c.id}`} className="inline-flex min-h-10 items-center gap-1.5 text-[var(--mut2)] no-underline hover:text-[var(--acc-ink)]"><span className="font-mono text-xs text-[var(--mut)]">{c.n}</span> {c.title.split(" (")[0]}</a>)}
      </nav>
      <AnimatePresence mode="wait">
        <motion.div key={f} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="space-y-8">
          {list.map((c) => <Study key={c.id} c={c} />)}
        </motion.div>
      </AnimatePresence>
      <div className="mt-16">
        <p className="eyebrow">Open repositories</p>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {repos.map((r) => (
            <li key={r.name}><a href={r.url} target="_blank" rel="noopener noreferrer" className="card group block h-full p-5 no-underline transition hover:-translate-y-0.5 hover:border-[var(--acc)]">
              <span className="flex items-center justify-between font-mono text-sm font-medium text-[var(--fg)]">{r.name}<ArrowUpRight size={16} className="text-[var(--mut)] transition group-hover:text-[var(--acc)]" /></span>
              <span className="mt-2 block text-sm text-[var(--mut2)]">{r.desc}</span><span className="mt-3 block font-mono text-xs text-[var(--mut)]">{r.stack}</span></a></li>
          ))}
        </ul>
      </div>
    </div>
  );
}
