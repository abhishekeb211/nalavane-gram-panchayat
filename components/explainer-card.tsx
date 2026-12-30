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

function PosterSchematic({ id, locale }: { id: ExplainerId; locale: Locale }) {
  const en = locale === "en";
  if (id === "post") {
    const digits = en ? ["4", "1", "2", "4", "1", "0"] : ["४", "१", "२", "४", "१", "०"];
    return (
      <svg className="explainer-art" viewBox="0 0 220 52" aria-hidden="true" focusable="false">
        <rect x="2" y="4" width="216" height="44" rx="8" fill="#ffffff" stroke="#cde0dc" />
        {digits.map((d, idx) => (
          <g key={idx}>
            <rect x={12 + idx * 27} y="11" width="22" height="30" rx="4" fill="#fff8f1" stroke="#b8500b" strokeWidth="1.2" />
            <text x={23 + idx * 27} y="31" textAnchor="middle" fill="#0b5d46" fontSize="14" fontWeight="700">
              {d}
            </text>
          </g>
        ))}
        <circle cx="194" cy="26" r="13" fill="none" stroke="#0e7c7b" strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="194" y="29" textAnchor="middle" fill="#0e7c7b" fontSize="8.5" fontWeight="700">
          B.O.
        </text>
      </svg>
    );
  }
  if (id === "reach") {
    return (
      <svg className="explainer-art" viewBox="0 0 220 52" aria-hidden="true" focusable="false">
        <rect x="2" y="4" width="216" height="44" rx="8" fill="#ffffff" stroke="#cde0dc" />
        <line x1="24" y1="24" x2="196" y2="24" stroke="#0b6477" strokeWidth="2.4" strokeDasharray="4 3" />
        <circle cx="24" cy="24" r="5.5" fill="#0d6e52" />
        <circle cx="116" cy="24" r="5" fill="#0b6477" />
        <circle cx="196" cy="24" r="5" fill="#b8500b" />
        <text x="24" y="41" textAnchor="middle" fill="#0f2926" fontSize="9.5" fontWeight="700">
          {en ? "0 km" : "नळवणे"}
        </text>
        <text x="116" y="14" textAnchor="middle" fill="#0b6477" fontSize="9.5" fontWeight="700">
          {en ? "61 km" : "६१ कि.मी."}
        </text>
        <text x="196" y="41" textAnchor="middle" fill="#b8500b" fontSize="9.5" fontWeight="700">
          {en ? "105 km" : "१०५ कि.मी."}
        </text>
      </svg>
    );
  }
  if (id === "codes") {
    return (
      <svg className="explainer-art" viewBox="0 0 220 52" aria-hidden="true" focusable="false">
        <rect x="2" y="4" width="216" height="44" rx="8" fill="#ffffff" stroke="#cde0dc" />
        <line x1="44" y1="26" x2="176" y2="26" stroke="#0e7c7b" strokeWidth="1.8" />
        <rect x="10" y="13" width="60" height="26" rx="6" fill="#e6f6f0" stroke="#0d6e52" />
        <text x="40" y="29" textAnchor="middle" fill="#0b5d46" fontSize="10.5" fontWeight="700">
          {en ? "185977" : "१८५९७७"}
        </text>
        <rect x="80" y="13" width="60" height="26" rx="6" fill="#e5f4f8" stroke="#0b6477" />
        <text x="110" y="29" textAnchor="middle" fill="#0b6477" fontSize="10.5" fontWeight="700">
          {en ? "555390" : "५५५३९०"}
        </text>
        <rect x="150" y="13" width="60" height="26" rx="6" fill="#fff8f1" stroke="#b8500b" />
        <text x="180" y="29" textAnchor="middle" fill="#b8500b" fontSize="10.5" fontWeight="700">
          {en ? "412410" : "४१२४१०"}
        </text>
      </svg>
    );
  }
  if (id === "service") {
    return (
      <svg className="explainer-art" viewBox="0 0 220 52" aria-hidden="true" focusable="false">
        <rect x="2" y="4" width="216" height="44" rx="8" fill="#ffffff" stroke="#cde0dc" />
        <rect x="12" y="13" width="62" height="26" rx="6" fill="#e6f6f0" stroke="#0d6e52" />
        <text x="43" y="29" textAnchor="middle" fill="#0b5d46" fontSize="10.5" fontWeight="700">
          {en ? "GP Office" : "कार्यालय"}
        </text>
        <path d="M78 26h14m-4-4 4 4-4 4" fill="none" stroke="#0e7c7b" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="96" y="13" width="52" height="26" rx="6" fill="#e5f4f8" stroke="#0b6477" />
        <text x="122" y="29" textAnchor="middle" fill="#0b6477" fontSize="10.5" fontWeight="700">
          {en ? "7 days" : "७ दिवस"}
        </text>
        <path d="M152 26h12m-4-4 4 4-4 4" fill="none" stroke="#0e7c7b" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="168" y="13" width="40" height="26" rx="6" fill="#fff8f1" stroke="#b8500b" />
        <text x="188" y="29" textAnchor="middle" fill="#b8500b" fontSize="10.5" fontWeight="700">
          {en ? "Rs 20" : "₹२०"}
        </text>
      </svg>
    );
  }
  if (id === "farm") {
    return (
      <svg className="explainer-art" viewBox="0 0 220 52" aria-hidden="true" focusable="false">
        <rect x="2" y="4" width="216" height="44" rx="8" fill="#ffffff" stroke="#cde0dc" />
        <ellipse cx="42" cy="17" rx="18" ry="6" fill="#0b6477" opacity="0.24" />
        <path d="M32 25l-3 9M42 25l-3 9M52 25l-3 9" stroke="#0b6477" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="16" y1="40" x2="204" y2="40" stroke="#b8500b" strokeWidth="2.2" />
        {[88, 118, 148, 178].map((x) => (
          <g key={x}>
            <path d={`M${x} 40V24`} stroke="#0d6e52" strokeWidth="2" strokeLinecap="round" />
            <path d={`M${x} 30c-6-1-9-4-9-7 4 1 7 3 9 7zm0-2c6-1 9-4 9-7-4 1-7 3-9 7z`} fill="#128061" />
          </g>
        ))}
      </svg>
    );
  }
  return (
    <svg className="explainer-art" viewBox="0 0 220 52" aria-hidden="true" focusable="false">
      <rect x="2" y="4" width="216" height="44" rx="8" fill="#ffffff" stroke="#cde0dc" />
      <rect x="20" y="11" width="180" height="30" rx="5" fill="#f4f8f7" stroke="#0e7c7b" strokeDasharray="4 3" />
      <circle cx="34" cy="26" r="4.5" fill="#f59e0b" />
      <line x1="48" y1="21" x2="152" y2="21" stroke="#0b5d46" strokeWidth="2" strokeLinecap="round" />
      <line x1="48" y1="30" x2="122" y2="30" stroke="#3d5753" strokeWidth="1.6" strokeLinecap="round" opacity="0.6" />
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
        <PosterSchematic id={id} locale={locale} />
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
