"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Intro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || sessionStorage.getItem("intro")) return;
    sessionStorage.setItem("intro", "1"); setShow(true);
    const t = setTimeout(() => setShow(false), 1000); return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div key="intro" aria-hidden className="theme-dark fixed inset-0 z-[100] grid place-items-center bg-[var(--bg)]" exit={{ y: "-100%" }} transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }} className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--acc-ink)]">GS · Architect</motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
