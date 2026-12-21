import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#101827", color: "#8DB1F3", fontSize: 32, fontWeight: 800, borderRadius: 14 }}>GS</div>,
    size,
  );
}
