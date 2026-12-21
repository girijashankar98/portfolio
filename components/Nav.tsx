"use client";
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [["Impact", "impact"], ["About", "about"], ["Expertise", "expertise"], ["Work", "work"], ["Lab", "lab"], ["Journey", "journey"], ["Contact", "contact"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("");
  const { scrollYProgress } = useScroll();
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  useEffect(() => {
    let t = 0; const on = () => { if (t) return; t = requestAnimationFrame(() => { t = 0; setScrolled(scrollY > 40); setDark(!!document.elementFromPoint(innerWidth / 2, 70)?.closest(".theme-dark:not(header)")); }); }; on();
    addEventListener("scroll", on, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(([, id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener("scroll", on); io.disconnect(); };
  }, []);
  const solid = (scrolled || open) && !dark;
  const night = (scrolled || open) && dark;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solid ? "border-b border-[var(--line)] bg-white/90 text-[var(--fg)] backdrop-blur-md" : night ? "theme-dark border-b border-[var(--line)] bg-[#101827]/90 text-[var(--fg)] backdrop-blur-md" : "theme-dark bg-transparent text-[var(--fg)]"}`}>
      <motion.div style={{ scaleX: p }} className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--acc)]" />
      <nav className="mx-auto flex max-w-6xl items-center gap-8 px-6 py-3.5" aria-label="Primary">
        <a href="#top" className="flex items-center gap-2.5 no-underline" aria-label="Girija Shankar Dwivedi, home">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--fg)] font-mono text-[11px] font-bold text-[var(--bg)]">GS</span>
          <span className="hidden text-sm font-semibold text-[var(--fg)] sm:inline">Girija Shankar Dwivedi</span>
        </a>
        <ul className="ml-auto hidden items-center gap-1 text-sm lg:flex">
          {links.map(([l, id]) => (
            <li key={id}><a href={`#${id}`} aria-current={active === id ? "true" : undefined}
              className={`relative rounded-full px-3 py-1.5 no-underline transition-colors ${active === id ? "text-[var(--fg)]" : "text-[var(--mut)] hover:text-[var(--fg)]"}`}>
              {l}{active === id && <motion.span layoutId="navdot" className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded bg-[var(--acc)]" />}</a></li>
          ))}
          <li className="ml-3"><a href="/resume" className="btn btn-primary !px-4 !py-2">Resume</a></li>
        </ul>
        <button className="ml-auto grid h-10 w-10 place-items-center rounded-lg lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && (
        <ul id="mobile-menu" className={`max-h-[80svh] overflow-y-auto border-t border-[var(--line)] px-6 py-3 text-[var(--fg)] lg:hidden ${dark ? "theme-dark bg-[#101827]" : "bg-white"}`}>
          {[...links, ["Resume", "resume"]].map(([l, id]) => (
            <li key={id} className="border-b border-[var(--line)] last:border-0"><a href={id === "resume" ? "/resume" : `#${id}`} onClick={() => setOpen(false)} className="flex items-center justify-between py-3.5 text-lg font-medium text-[var(--fg)] no-underline">{l}<span className="text-[var(--mut)]">→</span></a></li>
          ))}
        </ul>
      )}
    </header>
  );
}
