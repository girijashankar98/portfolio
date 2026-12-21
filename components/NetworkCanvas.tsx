"use client";
import { useEffect, useRef } from "react";

export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, ctx = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    type N = { x: number; y: number; vx: number; vy: number; hub: boolean };
    let w = 0, h = 0, raf = 0, visible = true, nodes: N[] = []; const m = { x: -999, y: -999 };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(w < 640 ? 34 : 70, (w * h) / 15000));
      nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22, hub: Math.random() < 0.12 }));
      draw(true);
    };
    const draw = (once = false) => {
      ctx.clearRect(0, 0, w, h);
      if (!reduce) for (const a of nodes) {
        a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1;
        const dx = a.x - m.x, dy = a.y - m.y, dd = Math.hypot(dx, dy);
        if (dd > 0 && dd < 110) { a.x += (dx / dd) * 0.7; a.y += (dy / dd) * 0.7; }
      }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], dd = Math.hypot(a.x - b.x, a.y - b.y);
          if (dd < 130) { ctx.strokeStyle = `rgba(141,177,243,${(1 - dd / 130) * 0.16})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = a.hub ? "rgba(71,127,229,.95)" : "rgba(141,177,243,.55)"; ctx.beginPath(); ctx.arc(a.x, a.y, a.hub ? 2.6 : 1.5, 0, 7); ctx.fill();
      }
      if (!once && !reduce && visible) raf = requestAnimationFrame(() => draw());
    };
    const mv = (e: PointerEvent) => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible && !reduce) raf = requestAnimationFrame(() => draw()); });
    io.observe(c); resize();
    addEventListener("resize", resize); addEventListener("pointermove", mv, { passive: true });
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", resize); removeEventListener("pointermove", mv); };
  }, []);
  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
}
