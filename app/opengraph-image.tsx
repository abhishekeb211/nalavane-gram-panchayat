import { ImageResponse } from "next/og";

export const alt = "Nalavane Gram Panchayat — Ane Plateau, Taluka Junnar, District Pune";
export const size = {
  width: 1200,
  height: 630,
};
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
          padding: "56px 68px",
          background: "linear-gradient(135deg, #064e3b 0%, #047857 58%, #0369a1 100%)",
          color: "#ffffff",
          borderTop: "10px solid #f59e0b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "28px" }}>
          <svg viewBox="0 0 64 64" width="96" height="96">
            <rect x="2" y="2" width="60" height="60" rx="14" fill="#064e3b" />
            <rect x="5" y="5" width="54" height="54" rx="11" fill="none" stroke="#fcd34d" strokeWidth="2.5" />
            <circle cx="43" cy="20" r="6.5" fill="#f59e0b" />
            <path d="M10 38c6-9 12-13 18-13 4.5 0 7.5 3.5 10.5 7 3-5.5 6.5-9.5 11.5-9.5 2 0 4 .7 5.5 2v18.5H10z" fill="#047857" />
            <path d="M10 42c6 3 12 3 18 0s12-3 18 0c3 1.5 5.5 1.8 8 .8v9H10z" fill="#0369a1" />
            <path d="M12 45c5.5 2.4 10.5 2.4 16 0s10.5-2.4 16 0c2.6 1.1 5 1.4 8 .6" fill="none" stroke="#ecfdf5" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <div style={{ fontSize: "24px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#fcd34d", fontWeight: 700 }}>
              Ane Plateau · Maharashtra
            </div>
            <div style={{ fontSize: "22px", color: "#ecfdf5" }}>
              Taluka Junnar · District Pune · PIN 412410
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "64px", fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            Nalavane Gram Panchayat
          </div>
          <div style={{ fontSize: "30px", color: "#ecfdf5", lineHeight: 1.35, maxWidth: "960px" }}>
            Citizen services, water-conservation story, village brief, and sourced public records.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(236, 253, 245, 0.28)",
            paddingTop: "22px",
            fontSize: "22px",
            color: "#ecfdf5",
          }}
        >
          <div style={{ display: "flex", gap: "28px" }}>
            <span>GP LGD: 185977</span>
            <span>Village Code: 555390</span>
            <span>Census 2011: 1,755</span>
          </div>
          <div style={{ color: "#fcd34d", fontWeight: 700 }}>Marathi & English</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
