import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background: "linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 45%, #E0F2FE 100%)",
          color: "#0F172A",
          fontFamily: "sans-serif",
          borderBottom: "18px solid #047857",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "#C2410C",
            color: "#FFFFFF",
            padding: "10px 22px",
            borderRadius: "999px",
            fontSize: "22px",
            fontWeight: 700,
            alignSelf: "flex-start",
          }}
        >
          Est. 24 March 1956 · Junnar · Pune 412410
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: "72px", fontWeight: 700, lineHeight: 1.1, color: "#0F172A" }}>
            Nalavane Gram Panchayat
          </div>
          <div style={{ fontSize: "32px", color: "#334155", marginTop: "20px" }}>
            Citizen Services · Water Story · GR 1.4 Transparency
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
