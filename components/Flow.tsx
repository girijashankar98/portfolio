import { useId } from "react";
// Conceptual architecture flow: rows of 3, snaking left to right. Start = navy, end = blue.
export default function Flow({ steps }: { steps: string[] }) {
  const uid = useId().replace(/[:]/g, "");
  const mk = `fl${uid}`;
  const W = 190, H = 54, GX = 46, GY = 36, PER = 3;
  const rows = Math.ceil(steps.length / PER);
  const width = PER * W + (PER - 1) * GX, height = rows * H + (rows - 1) * GY;
  const pos = (i: number) => ({ x: (i % PER) * (W + GX), y: Math.floor(i / PER) * (H + GY) });
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-2xl" role="img" aria-label={`Flow: ${steps.join(", then ")}`}>
      <defs><marker id={mk} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--acc)" /></marker></defs>
      {steps.slice(1).map((_, k) => {
        const a = pos(k), b = pos(k + 1), same = a.y === b.y;
        const d = same ? `M${a.x + W} ${a.y + H / 2} L${b.x - 2} ${b.y + H / 2}` : `M${a.x + W / 2} ${a.y + H} V${a.y + H + GY / 2} H${b.x + W / 2} V${b.y - 2}`;
        return <path key={k} d={d} fill="none" stroke="var(--acc)" strokeWidth="1.6" markerEnd={`url(#${mk})`} />;
      })}
      {steps.map((s, i) => {
        const { x, y } = pos(i), first = i === 0, last = i === steps.length - 1;
        return (
          <g key={s}>
            <rect x={x} y={y} width={W} height={H} rx="10" fill={first ? "var(--navy)" : last ? "var(--acc-ink)" : "var(--card)"} stroke={first || last ? "none" : "var(--line2)"} />
            <foreignObject x={x} y={y} width={W} height={H}>
              <div className="flex h-full items-center justify-center px-2 text-center text-[13px] font-medium leading-tight" style={{ color: first || last ? "#fff" : "var(--fg)" }}>{s}</div>
            </foreignObject>
          </g>
        );
      })}
    </svg>
  );
}
