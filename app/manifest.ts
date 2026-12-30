import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "नळवणे ग्रामपंचायत · Nalavane Gram Panchayat",
    short_name: "नळवणे ग्रा.पं.",
    description:
      "Nalavane Gram Panchayat, Ane Plateau, Taluka Junnar, District Pune (PIN 412410, LGD 185977). Citizen services, water story, and village public record.",
    start_url: "/",
    display: "standalone",
    background_color: "#f4f8f7",
    theme_color: "#0d6e52",
    lang: "mr",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
  };
}
