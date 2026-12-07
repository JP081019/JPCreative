import { ImageResponse } from "next/og";

export const alt = "JP Creative. Criação e redesign de sites profissionais.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "67px 76px", color: "#16191B", background: "#EBE9E4", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", fontSize: 28 }}>JP Creative</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 84, letterSpacing: "-5px", lineHeight: 1.05 }}>
        <span>Criação e redesign</span>
        <span>de sites profissionais.</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#555E58", borderTop: "1px solid #B4BEB5", paddingTop: 25 }}>
        <span>Design e desenvolvimento web</span>
        <span>jpcreative.com.br</span>
      </div>
    </div>,
    size,
  );
}
