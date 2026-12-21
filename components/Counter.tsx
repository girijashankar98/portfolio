"use client";
import { useEffect, useRef } from "react";
import { animate, useReducedMotion } from "framer-motion";

const fmt = (n: number) => n.toLocaleString("en-US");

/**
 * SSR-safe counter. The server HTML and first client render both contain the FINAL value
 * (no zero state, no hydration mismatch). As an enhancement, if the number starts below the
 * fold we rewind its text node to `from` while it is off-screen and count up when it scrolls in.
 */
export default function Counter({ to, from = 0, suffix = "", duration = 1.6 }: { to: number; from?: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current, node = el?.firstChild;
    if (!el || !node || reduce) return;
    if (el.getBoundingClientRect().top < innerHeight) return; // already visible: keep the final value
    node.nodeValue = fmt(from);
    let a: { stop: () => void } | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      a = animate(from, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => { node.nodeValue = fmt(Math.round(v)); }, onComplete: () => { node.nodeValue = fmt(to); } });
    }, { rootMargin: "0px 0px -80px 0px" });
    io.observe(el);
    return () => { io.disconnect(); a?.stop(); node.nodeValue = fmt(to); };
  }, [reduce, from, to, duration]);
  return <span ref={ref} className="tabular-nums">{fmt(to)}{suffix ? <span>{suffix}</span> : null}</span>;
}
