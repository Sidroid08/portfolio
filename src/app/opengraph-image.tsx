import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Edge runtime: @vercel/og renders reliably here (the Node runtime tries to
// fetch fonts over the network at build time, which fails offline).
export const runtime = "edge";
export const alt =
  "Siddhant Jadhav — Software Engineer focused on AI-powered backend systems.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Build-time generated social preview image (1200×630).
 * Uses the site's navy palette — no external assets required.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0f172a 0%, #1a2540 100%)",
          padding: "72px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "56px",
              height: "56px",
              borderRadius: "12px",
              background: "#3b6fe0",
              fontSize: "26px",
              fontWeight: 700,
            }}
          >
            SJ
          </div>
          <div style={{ fontSize: "24px", color: "#9aabcd" }}>
            Software Engineer · AI + Backend
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.05 }}>
            {site.name}
          </div>
          <div
            style={{
              fontSize: "34px",
              color: "#c6d0e4",
              maxWidth: "900px",
              lineHeight: 1.3,
            }}
          >
            Software Engineer focused on AI-powered backend systems.
          </div>
        </div>

        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          {["Python", "FastAPI", "GenAI", "RAG", "Docker", "AWS"].map((t) => (
            <div
              key={t}
              style={{
                fontSize: "22px",
                color: "#dae6ff",
                border: "1px solid #344770",
                borderRadius: "999px",
                padding: "8px 20px",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
