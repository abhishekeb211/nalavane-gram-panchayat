import type { Locale } from "@/lib/types";
import styles from "./prototype-banner.module.css";

const COPY: Record<Locale, string> = {
  mr: "प्रातिरूप. हे संकेतस्थळ अद्याप नळवणे ग्रामपंचायतीचे अधिकृत संप्रेषण नाही.",
  en: "Prototype. This website is not yet an official communication of Nalavane Gram Panchayat.",
};

export function PrototypeBanner({ locale }: { locale: Locale }) {
  return (
    <p className={styles.banner} role="note" lang={locale === "en" ? "en" : "mr"}>
      {COPY[locale]}
    </p>
  );
}
