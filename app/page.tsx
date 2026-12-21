import Image from "next/image";
import { ArrowUpRight, Mail, ArrowDown, Download } from "lucide-react";
import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import NetworkCanvas from "@/components/NetworkCanvas";
import HeroViz from "@/components/HeroViz";
import Counter from "@/components/Counter";
import OcrBlock from "@/components/OcrBlock";
import Magnetic from "@/components/Magnetic";
import Reveal, { MaskText } from "@/components/Reveal";
import Expertise from "@/components/Expertise";
import CaseStudies from "@/components/CaseStudies";
import ArchLab from "@/components/ArchLab";
import Timeline from "@/components/Timeline";
import { profile, about, metrics, philosophy, cases } from "@/lib/data";

type Tone = "light" | "white" | "dark";
const tone: Record<Tone, string> = { light: "bg-[var(--bg)]", white: "bg-white", dark: "theme-dark bg-[var(--bg)] text-[var(--fg)]" };

const Sec = ({ id, eyebrow, title, tone: t = "light", children }: { id: string; eyebrow: string; title: string; tone?: Tone; children: React.ReactNode }) => (
  <section id={id} aria-labelledby={`${id}-h`} className={tone[t]}>
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={`${id}-h`} className="h2 mt-3 max-w-3xl"><MaskText text={title} onView /></h2>
      <div className="mt-12">{children}</div>
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main id="main">
        <section id="top" className="theme-dark relative isolate overflow-hidden bg-[var(--bg)] text-[var(--fg)]">
          <NetworkCanvas />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_75%_30%,rgba(71,127,229,.12),transparent_70%)]" />
          <div className="relative mx-auto grid min-h-[100svh] max-w-6xl items-center gap-12 px-6 pb-16 pt-28 lg:grid-cols-[1.45fr_1fr]">
            <div>
              <p className="eyebrow !text-[var(--acc-ink)]">{profile.title} · {profile.sub}</p>
              <h1 className="mt-6 text-[clamp(2.4rem,min(6.2vw,9.5vh),5rem)] font-semibold leading-[1.05] tracking-[-0.035em]">
                <MaskText text="Engineering" delay={0.8} /><MaskText text="Intelligence." className="display italic font-normal text-[var(--acc-ink)]" delay={0.9} /><br />
                <MaskText text="Architecting the" delay={1.05} /><MaskText text="Future." className="display italic font-normal text-[var(--acc-ink)]" delay={1.25} />
              </h1>
              <Reveal delay={1.35}>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--mut2)] md:text-xl">I build intelligent enterprise systems at the intersection of Generative AI, distributed architecture, and engineering leadership.</p>
                <p className="mt-5 font-mono text-xs text-[var(--mut)] md:text-sm"><span className="text-[var(--fg)]">{profile.name}</span><br className="sm:hidden" /> <span className="hidden sm:inline">· </span>{profile.title} | {profile.sub} · {profile.location}</p>
                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <Magnetic><a href="#work" className="btn btn-primary">Explore My Work <ArrowDown size={16} /></a></Magnetic>
                  <Magnetic><a href="#contact" className="btn btn-ghost">Let&apos;s Connect</a></Magnetic>
                </div>
                <div className="mt-3 flex gap-6 text-sm">
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 !text-[var(--mut2)] no-underline hover:!text-[var(--fg)]">LinkedIn <ArrowUpRight size={14} /></a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 !text-[var(--mut2)] no-underline hover:!text-[var(--fg)]">GitHub <ArrowUpRight size={14} /></a>
                </div>
                <dl className="mt-10 grid max-w-md grid-cols-3 gap-px overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--line)] lg:hidden">
                  {[["7+", "years"], ["16", "repos standardized"], ["3h→20m", "OCR time"]].map(([a, b]) => <div key={b} className="bg-[var(--bg)] p-3"><dt className="text-lg font-semibold">{a}</dt><dd className="text-[11px] leading-tight text-[var(--mut)]">{b}</dd></div>)}
                </dl>
              </Reveal>
            </div>
            <Reveal delay={1.5} className="hidden lg:block"><HeroViz /></Reveal>
          </div>
        </section>

        <section id="impact" aria-labelledby="impact-h" className="bg-[var(--bg)]">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <p className="eyebrow">Impact</p>
            <h2 id="impact-h" className="h2 mt-3 max-w-3xl"><MaskText text="Results that shaped how the platform runs." onView /></h2>
            <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((m) => (
                <div key={m.label} className="bg-white p-7">
                  <dd className="display text-6xl leading-none text-[var(--fg)] md:text-7xl"><Counter to={m.value} suffix={m.suffix} /></dd>
                  <dt className="mt-4 font-semibold">{m.label}</dt>
                  <p className="mt-1 text-sm text-[var(--mut2)]">{m.note}</p>
                </div>
              ))}
            </dl>
            <div className="mt-6"><OcrBlock /></div>
          </div>
        </section>

        <Sec id="about" eyebrow="About" title="From microservices to enterprise AI architecture." tone="white">
          <div className="grid gap-12 md:grid-cols-[280px_1fr]">
            <Reveal>
              <Image src="/photo.jpg" alt="Portrait of Girija Shankar Dwivedi" width={280} height={280} sizes="(min-width:768px) 280px, 60vw" className="aspect-square w-3/5 max-w-[280px] rounded-2xl border border-[var(--line)] object-cover md:w-full" />
            </Reveal>
            <div className="max-w-2xl space-y-5 text-lg text-[var(--mut2)]">{about.map((p) => <Reveal key={p.slice(0, 20)}><p>{p}</p></Reveal>)}</div>
          </div>
        </Sec>

        <Sec id="expertise" eyebrow="Technical expertise" title="Depth where it matters for enterprise AI.">
          <Expertise />
        </Sec>

        <Sec id="work" eyebrow="Featured engineering projects" title={`${["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine"][cases.length]} case studies, from problem to measured outcome.`} tone="white">
          <CaseStudies />
        </Sec>

        <Sec id="lab" eyebrow="Architecture laboratory" title="How I think about system design." tone="dark">
          <ArchLab />
        </Sec>

        <Sec id="journey" eyebrow="Professional journey" title="Growing from engineer to architecture owner.">
          <Timeline />
        </Sec>

        <Sec id="philosophy" eyebrow="Engineering philosophy" title="Principles I build and lead by." tone="white">
          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {philosophy.map((p, i) => (
              <li key={p}><Reveal><div className="grid gap-3 py-8 md:grid-cols-[90px_1fr]"><span className="font-mono text-[var(--acc-ink)]">0{i + 1}</span><p className="display text-3xl leading-tight md:text-5xl">{p}</p></div></Reveal></li>
            ))}
          </ol>
        </Sec>

        <section id="contact" aria-labelledby="contact-h" className="theme-dark relative overflow-hidden bg-[var(--bg)] text-[var(--fg)]">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_100%,rgba(71,127,229,.14),transparent_70%)]" />
          <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-36">
            <p className="eyebrow">Let&apos;s connect</p>
            <h2 id="contact-h" className="h2 mt-4 max-w-4xl !text-[clamp(2.4rem,6vw,5rem)]"><MaskText text="Have a complex problem worth solving?" onView italicFrom={4} /></h2>
            <p className="mt-6 max-w-2xl text-lg text-[var(--mut2)]">Let&apos;s discuss enterprise AI, architecture, intelligent document systems, or building engineering teams that deliver.</p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Magnetic><a href={`mailto:${profile.email}?subject=Let%27s%20talk`} className="btn btn-primary"><Mail size={16} /> {profile.email}</a></Magnetic>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn <ArrowUpRight size={14} /></a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub <ArrowUpRight size={14} /></a>
              <a href="/Girija_Shankar_Dwivedi_Resume.pdf" download className="btn btn-ghost"><Download size={14} /> Resume (PDF)</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="theme-dark border-t border-[var(--line)] bg-[var(--bg)] px-6 py-8 text-center text-sm text-[var(--mut)]">© {new Date().getFullYear()} {profile.name} · {profile.location} · <a href="/resume" className="inline-flex min-h-10 items-center">Resume</a></footer>
    </>
  );
}
