import { ImageResponse } from "next/og";
export const alt = "Girija Shankar Dwivedi, GenAI & LLM Solution Architect and Engineering Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  const dots = [[930, 90], [1010, 170], [1090, 110], [980, 260], [1070, 330], [900, 380], [1010, 450], [1100, 520], [940, 540]];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#101827", color: "#F1F5F9", padding: 80 }}>
        {dots.map(([x, y], i) => <div key={i} style={{ position: "absolute", left: x, top: y, width: 10, height: 10, borderRadius: 10, background: i % 3 === 0 ? "#477FE5" : "#3a4c72" }} />)}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, background: "#F1F5F9", color: "#101827", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 800 }}>GS</div>
            <div style={{ fontSize: 24, letterSpacing: 5, color: "#8DB1F3", textTransform: "uppercase" }}>GenAI &amp; LLM Solution Architect</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>Girija Shankar</div>
            <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2 }}>Dwivedi</div>
            <div style={{ fontSize: 32, marginTop: 28, color: "#94A3B8" }}>Engineering Intelligence. Architecting the Future.</div>
          </div>
          <div style={{ fontSize: 24, color: "#94A3B8" }}>Engineering Manager · Enterprise RAG · MCP · Distributed Systems</div>
        </div>
      </div>
    ),
    size,
  );
}
