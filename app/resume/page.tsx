import { Download } from "lucide-react";
import { profile, jobs, expertise } from "@/lib/data";
import PrintButton from "@/components/PrintButton";
export const metadata = { title: "Resume", alternates: { canonical: "/resume" } };
export default function Resume() {
  const h = "mt-6 border-b border-neutral-300 pb-1 text-sm font-semibold uppercase tracking-wider";
  return (
    <div className="min-h-screen bg-white text-[#101827]">
      <main id="main" className="mx-auto max-w-3xl px-6 py-10">
        <div className="mb-6 flex items-center justify-between text-sm print:hidden">
          <a href="/">← Back to portfolio</a>
          <span className="flex gap-3"><a href="/Girija_Shankar_Dwivedi_Resume.pdf" download className="btn btn-primary !py-2"><Download size={14} /> Download PDF</a><PrintButton /></span>
        </div>
        <h1 className="text-3xl font-semibold">{profile.name}</h1>
        <p className="text-neutral-600">{profile.title} | {profile.sub}</p>
        <p className="text-sm text-neutral-600">{profile.location} · {profile.email} · linkedin.com/in/girija-shankar-dwivedi-bb116a160 · github.com/girijashankar98</p>
        <h2 className={h}>Summary</h2><p className="mt-2">{profile.summary}</p>
        <h2 className={h}>Experience</h2>
        {jobs.map((j) => (
          <div key={j.org} className="mt-3 break-inside-avoid">
            <p className="font-semibold">{j.role} · {j.org} <span className="font-normal text-neutral-600">({j.when})</span></p>
            <ul className="list-disc pl-5">{j.pts.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
        <h2 className={h}>Skills</h2>
        {expertise.map((c) => <p key={c.id} className="mt-1"><b>{c.label}:</b> {c.items.join(", ")}</p>)}
        <h2 className={h}>Education</h2>
        <p className="mt-1">B.Tech, Electronics &amp; Telecommunication, Uttar Pradesh Technical University, Lucknow (2015–2019)</p>
      </main>
    </div>
  );
}
