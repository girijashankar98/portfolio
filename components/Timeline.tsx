"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { jobs } from "@/lib/data";

export default function Timeline() {
  const [open, setOpen] = useState(0);
  return (
    <ol className="relative ml-2 border-l border-[var(--line2)] pl-6 md:pl-10">
      {jobs.map((j, i) => {
        const on = open === i;
        return (
          <li key={j.org} className="relative pb-8 last:pb-0">
            <span className={`absolute -left-[33px] top-6 h-4 w-4 rounded-full border-2 transition md:-left-[49px] ${on ? "border-[var(--acc)] bg-[var(--acc)]" : "border-[var(--line2)] bg-[var(--bg)]"}`} />
            <div className={`rounded-2xl border bg-white transition ${on ? "border-[var(--acc)] shadow-[0_8px_30px_-12px_rgba(71,127,229,.35)]" : "border-[var(--line)]"}`}>
              <button onClick={() => setOpen(on ? -1 : i)} aria-expanded={on} className="w-full p-5 text-left md:p-6">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--mut)]">{j.when} · {j.where}</p>
                <h3 className="mt-1 text-xl font-semibold">{j.role} <span className="font-normal text-[var(--mut2)]">· {j.org}</span></h3>
                <p className="text-sm font-medium text-[var(--acc-ink)]">{j.focus}</p>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <ul className="list-disc space-y-2 px-5 pb-6 pl-10 text-[var(--mut2)] marker:text-[var(--acc)] md:px-6 md:pl-11">{j.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
