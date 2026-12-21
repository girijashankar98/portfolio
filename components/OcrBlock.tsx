"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function OcrBlock() {
  const reduce = useReducedMotion();
  const bar = (w: number, delay: number, cls: string) => (
    <div className="h-3 w-full rounded-full bg-white/10">
      <motion.div className={`h-3 origin-left rounded-full ${cls}`} style={{ width: `${w}%` }}
        initial={reduce ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }} />
    </div>
  );
  return (
    <div className="theme-dark relative overflow-hidden rounded-3xl bg-[var(--bg)] p-6 text-[var(--fg)] sm:p-8 md:p-12">
      <p className="eyebrow">Flagship outcome · Performance</p>
      <div className="mt-5 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="display text-[clamp(2rem,6.4vw,5rem)] leading-[1.08]" aria-label="3 hours to 20 minutes">
            <span className="whitespace-nowrap text-[var(--mut)] line-through decoration-[var(--line2)] decoration-2">3 hours</span>
            <span aria-hidden className="mx-2 text-[var(--acc)] sm:mx-3">→</span>
            <span className="whitespace-nowrap italic text-[var(--acc-ink)]">20 minutes</span>
          </p>
          <p className="mt-6 max-w-xl text-lg text-[var(--mut2)]">Large-batch OCR in the document content extraction pipeline, after a redesign I drove. Event-driven processing on S3 and SQS with Apache Tika and Tesseract, and heavy document conversion moved to an asynchronous model.</p>
        </div>
        <div className="space-y-6" role="img" aria-label="Bar comparison: about 3 hours before, 20 minutes after">
          <div><div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-widest text-[var(--mut)]"><span>Before</span><span>3 hours</span></div>{bar(100, 0, "bg-[var(--mut)]")}</div>
          <div><div className="mb-2 flex justify-between font-mono text-xs uppercase tracking-widest text-[var(--acc-ink)]"><span>After</span><span>20 minutes</span></div>{bar(11.1, 0.35, "bg-[var(--acc)]")}</div>
          <p className="text-xs text-[var(--mut)]">Bars drawn to scale: 20 minutes is about 11% of 3 hours.</p>
        </div>
      </div>
    </div>
  );
}
