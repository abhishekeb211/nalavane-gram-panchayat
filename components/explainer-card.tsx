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

const posterStroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const posterAccent = {
  fill: "var(--teal)",
  fillOpacity: 0.28,
  stroke: "none",
} as const;

function PosterIcon({ id }: { id: ExplainerId }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    "aria-hidden": true as const,
    focusable: false as const,
  };
  if (id === "codes") {
    return (
      <svg {...common}>
        <rect {...posterAccent} x="4.2" y="5.2" width="15.6" height="13.6" rx="1.6" />
        <rect {...posterStroke} x="4.2" y="5.2" width="15.6" height="13.6" rx="1.6" />
        <path {...posterStroke} d="M7.4 9.4h9.2M7.4 12.2h6.4M7.4 15h4.2" />
      </svg>
    );
  }
  if (id === "post") {
    return (
      <svg {...common}>
        <path {...posterAccent} d="M4.4 8.2h15.2v8.8H4.4z" />
        <rect {...posterStroke} x="3.6" y="7.2" width="16.8" height="10.4" rx="1.4" />
        <path {...posterStroke} d="M4.2 8.2 12 13.4 19.8 8.2" />
      </svg>
    );
  }
  if (id === "service") {
    return (
      <svg {...common}>
        <path {...posterAccent} d="M12 4.4 19.4 8v5.2c0 4.2-3.1 6.8-7.4 8.4C7.7 20 4.6 17.4 4.6 13.2V8z" />
        <path {...posterStroke} d="M12 3.6 20.2 7.6v5.6c0 4.6-3.4 7.4-8.2 9.2C7.2 20.6 3.8 17.8 3.8 13.2V7.6z" />
        <path {...posterStroke} d="M8.4 12.2h7.2M12 8.6v7.2" />
      </svg>
    );
  }
  if (id === "farm") {
    return (
      <svg {...common}>
        <path {...posterAccent} d="M12 12.4c-3.6-.6-5.4-3.4-4.8-6 3 .6 4.6 2.8 4.8 6z" />
        <path {...posterStroke} d="M12 20.2V10.4" />
        <path {...posterStroke} d="M12 12.4c-3.6-.6-5.4-3.4-4.8-6 3 .6 4.6 2.8 4.8 6" />
        <path {...posterStroke} d="M12 11.2c3.4-1.2 5.6-3.6 5.2-6.4-3 .6-4.8 3.2-5.2 6.4" />
        <path {...posterStroke} d="M7.2 20.4h9.6" />
      </svg>
    );
  }
  if (id === "reach") {
    return (
      <svg {...common}>
        <circle {...posterAccent} cx="12" cy="11" r="2" />
        <path {...posterStroke} d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle {...posterStroke} cx="12" cy="11" r="2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path {...posterAccent} d="M14.2 4.2 17.8 7.8h-3.6z" />
      <path {...posterStroke} d="M6.4 4.2h7.8L17.8 7.8v12H6.4z" />
      <path {...posterStroke} d="M14.2 4.2v3.6h3.6" />
      <path {...posterStroke} d="M9 12h6.4M9 15.2h4.4" />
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
