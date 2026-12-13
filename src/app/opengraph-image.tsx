import { ImageResponse } from "next/og";
import { getContent } from "@/lib/portfolio-loader";

export const revalidate = 3600;
export const alt = "Portfolio preview";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const profile = (await getContent()).site_profile;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#050505",
        color: "#fff",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", fontSize: 40 }}>{profile.name}</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 168, lineHeight: 1, letterSpacing: -8 }}>
        <span>{profile.headline_top}</span>
        <span style={{ color: "#3a3a42" }}>{profile.headline_bottom}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 32 }}>
        <span style={{ color: "#9a9aa6" }}>{profile.focus}</span>
        <div style={{ display: "flex", gap: 12 }}>
          {["#ff5e1a", "#c8ff00", "#9d4edd", "#ff2e4c"].map((color) => (
            <div key={color} style={{ width: 56, height: 56, borderRadius: 14, background: color }} />
          ))}
        </div>
      </div>
    </div>,
    size,
  );
}
