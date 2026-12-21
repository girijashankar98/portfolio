"use client";
import { motion, useReducedMotion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay, ease }}>
      {children}
    </motion.div>
  );
}

// Staggered word-mask headline. `onView` triggers on scroll instead of on load.
export function MaskText({ text, className = "", delay = 0, onView = false, italicFrom }: { text: string; className?: string; delay?: number; onView?: boolean; italicFrom?: number }) {
  const reduce = useReducedMotion();
  const trigger = onView ? { whileInView: { y: 0 }, viewport: { once: true, margin: "-60px" } } : { animate: { y: 0 } };
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.14em] align-bottom">
          <motion.span className={`inline-block ${italicFrom !== undefined && i >= italicFrom ? "italic" : ""}`} initial={reduce ? false : { y: "110%" }} {...trigger}
            transition={{ duration: 0.85, delay: delay + i * 0.06, ease }}>{w}&nbsp;</motion.span>
        </span>
      ))}
    </span>
  );
}
