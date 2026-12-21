"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { expertise, exploring } from "@/lib/data";

export default function Expertise() {
  const [i, setI] = useState(0);
  const c = expertise[i];
  return (
    <div className="grid gap-8 md:grid-cols-[300px_1fr]">
      <div role="tablist" aria-orientation="vertical" className="flex gap-2 overflow-x-auto pb-1 md:flex-col md:overflow-visible">
        {expertise.map((x, k) => (
          <button key={x.id} role="tab" aria-selected={k === i} onClick={() => setI(k)}
            className={`flex shrink-0 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm font-medium transition ${k === i ? "border-[var(--navy)] bg-[var(--navy)] text-white" : "border-[var(--line)] bg-white text-[var(--mut2)] hover:border-[var(--acc)]"}`}>
            <span>{x.label}</span><span className="font-mono text-xs opacity-60">{String(k + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <div>
        <AnimatePresence mode="wait">
          <motion.div key={c.id} role="tabpanel" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
            <p className="eyebrow mb-4">Established · {c.label}</p>
            <ul className="flex flex-wrap gap-2">{c.items.map((t) => <li key={t} className="rounded-lg border border-[var(--line)] bg-white px-3.5 py-2 text-[15px] shadow-[0_1px_0_rgba(16,24,39,.04)]">{t}</li>)}</ul>
          </motion.div>
        </AnimatePresence>
        <div className="mt-10 rounded-2xl border border-dashed border-[var(--acc)]/60 bg-[var(--acc-soft)] p-5">
          <p className="eyebrow mb-3">Currently exploring</p>
          <ul className="flex flex-wrap gap-2">{exploring.map((t) => <li key={t} className="rounded-lg border border-[var(--line)] bg-white px-3 py-1.5 text-sm text-[var(--mut2)]">{t}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
