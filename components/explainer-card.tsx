import { tx } from "@/lib/format";
import type { ExplainerId } from "@/lib/gallery";
import type { Locale, LocalText } from "@/lib/types";

type Row = { label: LocalText; value: LocalText };

type Poster = {
  kicker: LocalText;
  alt: LocalText;
  rows?: Row[];
  lines?: LocalText[];
};

const POSTERS: Record<ExplainerId, Poster> = {
  codes: {
    kicker: { mr: "गाव कोड", en: "Village codes" },
    alt: {
      mr: "आकृती: नळवणे गाव कोड. ग्रामपंचायत एलजीडी १८५९७७. जनगणना गाव ५५५३९०. पिन ४१२४१०.",
      en: "Graphic of Nalavane village codes. Gram Panchayat LGD 185977. Census village 555390. PIN 412410.",
    },
    rows: [
      { label: { mr: "ग्रामपंचायत", en: "Gram Panchayat" }, value: { mr: "१८५९७७", en: "185977" } },
      { label: { mr: "जनगणना गाव", en: "Census village" }, value: { mr: "५५५३९०", en: "555390" } },
      { label: { mr: "पिन", en: "PIN" }, value: { mr: "४१२४१०", en: "412410" } },
    ],
  },
  post: {
    kicker: { mr: "शाखा टपाल", en: "Branch post office" },
    alt: {
      mr: "आकृती: नळवणे शाखा टपाल कार्यालय, पिन ४१२४१०, बेल्हे उपकार्यालयाअंतर्गत.",
      en: "Graphic: Nalavane branch post office, PIN 412410, under Belhe sub office.",
    },
    rows: [
      { label: { mr: "कार्यालय", en: "Office" }, value: { mr: "नळवणे", en: "Nalavane B.O." } },
      { label: { mr: "पिन", en: "PIN" }, value: { mr: "४१२४१०", en: "412410" } },
      { label: { mr: "अंतर्गत", en: "Under" }, value: { mr: "बेल्हे", en: "Belhe S.O." } },
    ],
  },
  service: {
    kicker: { mr: "जन्म दाखला", en: "Birth certificate" },
    alt: {
      mr: "आकृती: जन्म दाखला ग्रामपंचायत कार्यालयात, मुदत ७ दिवस, शुल्क २० रुपये. ही राज्य सनद आहे.",
      en: "Graphic: a birth certificate is requested at the Gram Panchayat office, in 7 days, for Rs 20. This is the state charter.",
    },
    rows: [
      { label: { mr: "कुठे", en: "Where" }, value: { mr: "कार्यालय", en: "GP office" } },
      { label: { mr: "मुदत", en: "Time" }, value: { mr: "७ दिवस", en: "7 days" } },
      { label: { mr: "शुल्क", en: "Fee" }, value: { mr: "२० रुपये", en: "Rs 20" } },
    ],
  },
  farm: {
    kicker: { mr: "खरीप शेती", en: "Kharif farming" },
    alt: {
      mr: "आकृती: मुख्य पीक सोयाबीन, हंगाम कोरडवाहू खरीप, कालवा सिंचन नाही.",
      en: "Graphic: main crop soybean, season rainfed kharif, no canal irrigation.",
    },
    rows: [
      { label: { mr: "पीक", en: "Crop" }, value: { mr: "सोयाबीन", en: "Soybean" } },
      { label: { mr: "हंगाम", en: "Season" }, value: { mr: "कोरडवाहू", en: "Rainfed" } },
      { label: { mr: "कालवा", en: "Canal" }, value: { mr: "नाही", en: "None" } },
    ],
  },
  reach: {
    kicker: { mr: "पोच कशी", en: "How to reach" },
    alt: {
      mr: "आकृती: जुन्नर सुमारे ६१ किलोमीटर, पुणे सुमारे १०५ किलोमीटर, गावात सार्वजनिक बस.",
      en: "Graphic: about 61 kilometres from Junnar, about 105 kilometres from Pune, public bus in the village.",
    },
    rows: [
      { label: { mr: "जुन्नर", en: "Junnar" }, value: { mr: "६१ कि.मी.", en: "61 km" } },
      { label: { mr: "पुणे", en: "Pune" }, value: { mr: "१०५ कि.मी.", en: "105 km" } },
      { label: { mr: "बस", en: "Bus" }, value: { mr: "गावात", en: "In village" } },
    ],
  },
  notices: {
    kicker: { mr: "सूचना यादी", en: "Notice list" },
    alt: {
      mr: "आकृती: सूचना म्हणजे कार्यालयाची दिनांकित नोंद. कार्यालय प्रसिद्ध करेपर्यंत यादी रिकामी राहते. हा ठराव नाही.",
      en: "Graphic: a notice is a dated note from the office. The list stays empty until the office publishes one. This is not a resolution.",
    },
    lines: [
      { mr: "दिनांकित कार्यालय नोंद", en: "A dated office note" },
      { mr: "प्रसिद्धीशिवाय यादी रिकामी", en: "Empty until published" },
      { mr: "हा ठराव नाही", en: "Not a resolution" },
    ],
  },
};

function PosterIcon({ id }: { id: ExplainerId }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: "0 0 36 36",
    "aria-hidden": true as const,
    focusable: false as const,
  };
  if (id === "codes") {
    return (
      <svg {...common}>
        <rect x="4" y="6" width="28" height="24" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M9 14h18M9 20h12M9 26h8" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "post") {
    return (
      <svg {...common}>
        <rect x="4" y="9" width="28" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M5 11l13 9 13-9" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "service") {
    return (
      <svg {...common}>
        <path d="M18 4l12 6v8c0 7-5.2 11.2-12 14C11.2 29.2 6 25 6 18V10l12-6z" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 18h12M18 12v12" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "farm") {
    return (
      <svg {...common}>
        <path d="M18 30V16" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M18 18c-6-1-9-6-8-10 5 1 8 5 8 10zM18 16c6-2 10-6 9-11-5 1-8 6-9 11z" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  if (id === "reach") {
    return (
      <svg {...common}>
        <circle cx="18" cy="14" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M18 18v8M10 30h16" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M8 24h6M22 24h6" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M8 8h14l6 6v14H8z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M22 8v6h6M12 18h12M12 23h8" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function ExplainerCard({ id, locale }: { id: ExplainerId; locale: Locale }) {
  const poster = POSTERS[id];
  return (
    <div className="explainer" role="img" aria-label={tx(poster.alt, locale)}>
      <div aria-hidden="true">
        <p className="explainer-kicker">
          <PosterIcon id={id} />
          <span>{tx(poster.kicker, locale)}</span>
        </p>
        {poster.rows ? (
          <ul className="explainer-facts">
            {poster.rows.map((row) => (
              <li key={row.label.en}>
                <span>{tx(row.label, locale)}</span>
                <strong>{tx(row.value, locale)}</strong>
              </li>
            ))}
          </ul>
        ) : null}
        {poster.lines ? (
          <ul className="explainer-lines">
            {poster.lines.map((line) => (
              <li key={line.en}>{tx(line, locale)}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </div>
  );
}
