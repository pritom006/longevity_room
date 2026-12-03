import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

// Auto-generated 1200×630 share image used by Google, Facebook, WhatsApp, LinkedIn and X.
export const alt = `${site.name}: private wellness and longevity at Rossington Hall`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          backgroundColor: "#0c0f0c",
          backgroundImage: "radial-gradient(circle at 78% 40%, rgba(196,154,92,0.55) 0%, rgba(12,15,12,0) 55%)",
          color: "#efe4d6",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 5 }}>{site.name.toUpperCase()}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, lineHeight: 1.05, letterSpacing: 6 }}>FOR THE LIFE</div>
          <div style={{ display: "flex", fontSize: 104, lineHeight: 1.05, letterSpacing: 6 }}>AHEAD.</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#8a9a86" }}>
          PRIVATE WELLNESS &amp; LONGEVITY | ROSSINGTON HALL
        </div>
      </div>
    ),
    size,
  );
}
