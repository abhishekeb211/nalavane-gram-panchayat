import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "नळवणे ग्रामपंचायत | Nalavane Gram Panchayat",
    short_name: "नळवणे",
    description: "नळवणे ग्रामपंचायत — सह्याद्री मॉडर्न नागरिक व पारदर्शकता पोर्टल.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#047857",
    lang: "mr",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
