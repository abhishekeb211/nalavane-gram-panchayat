"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { WaterStepIcon } from "@/components/village-art";
import { localeHref } from "@/lib/site";
import type { Locale } from "@/lib/types";

type StepLink = { id: string; mr: string; en: string };

type WaterStepId = "plateau" | "rain" | "collection" | "tank" | "groundwater" | "benefit";

type WaterStep = {
  id: WaterStepId;
  title: { mr: string; en: string };
  body: { mr: string; en: string };
  links: StepLink[];
};

const STEP_ICON_ID: Record<WaterStepId, WaterStepId> = {
  plateau: "plateau",
  rain: "rain",
  collection: "collection",
  tank: "tank",
  groundwater: "groundwater",
  benefit: "benefit",
};

const IDEA = {
  mr: "हे कल्पनेचे चित्रण आहे. हा मोजलेला निकाल नाही. हा ग्रामपंचायत ठराव नाही.",
  en: "This is an illustration of an idea. It is not a measured result. It is not a Gram Panchayat resolution.",
};

const STEPS: WaterStep[] = [
  {
    id: "plateau",
    title: { mr: "कोरडे पठार", en: "Dry plateau" },
    body: {
      mr: "आणे पठार दुष्काळी भागात गणले जाते. हे कोरड्या पठाराचे चित्रण पाणी चित्रपटाकडे जाते.",
      en: "The Ane plateau is described as drought-prone. This dry-plateau drawing points to the water film.",
    },
    links: [
      {
        id: "film-jalyukta",
        mr: "पाणी चित्रपट, १२ ऑक्टोबर २०१७",
        en: "Water film, 12 October 2017",
      },
    ],
  },
  {
    id: "rain",
    title: { mr: "पाऊस", en: "Rainfall" },
    body: {
      mr: "हे चित्र पठारावर पाऊस दाखवते. येथे पावसाचा आकडा दिलेला नाही.",
      en: "This picture shows rain on the plateau. No rainfall figure is stated here.",
    },
    links: [],
  },
  {
    id: "collection",
    title: { mr: "पाणी जमा होणे", en: "Water collection" },
    body: {
      mr: "हे चित्र उतारावरून पाणी जमा होताना दाखवते. हा साठ्याचा मोजलेला आकडा नाही.",
      en: "This picture shows water gathering from the slope. It is not a measured storage figure.",
    },
    links: [
      {
        id: "film-jalyukta",
        mr: "पाणी चित्रपट, १२ ऑक्टोबर २०१७",
        en: "Water film, 12 October 2017",
      },
    ],
  },
  {
    id: "tank",
    title: { mr: "पाझर तलाव", en: "Percolation tank" },
    body: {
      mr: "वर्तमानपत्रांनी मोरशेत आणि पळसठिका पाझर तलाव नोंदवले. पुरवलेल्या गाव माहितीत सुरकुलवाडी पाझर तलावही आहे. हे त्या नोंदींचे चित्रण आहे.",
      en: "Newspapers reported the Morshet and Palasthika percolation tanks. The supplied village brief also names Surkulwadi percolation tank. This draws those records.",
    },
    links: [
      { id: "press-morshet", mr: "मोरशेत पाझर तलाव", en: "Morshet percolation tank" },
      { id: "press-palasthika", mr: "पळसठिका पाझर तलाव", en: "Palasthika percolation tank" },
      { id: "brief-tanks", mr: "सुरकुलवाडी पाझर तलाव", en: "Surkulwadi percolation tank" },
    ],
  },
  {
    id: "groundwater",
    title: { mr: "भूजल भरण", en: "Groundwater recharge" },
    body: {
      mr: "हे चित्र पाझर तलावाखाली पाणी मुरताना दाखवते. हे भरणाचे चित्रण आहे, मोजलेला निकाल नाही.",
      en: "This picture shows water seeping under a percolation tank. It illustrates recharge, not a measured result.",
    },
    links: [
      { id: "press-morshet", mr: "मोरशेत बातमी", en: "Morshet report" },
      { id: "press-palasthika", mr: "पळसठिका बातमी", en: "Palasthika report" },
    ],
  },
  {
    id: "benefit",
    title: { mr: "शेतीचा शक्य फायदा", en: "Possible agricultural benefit" },
    body: {
      mr: "हे चित्र शेतीचा शक्य फायदा दाखवते, पडताळलेला निकाल नाही. पुण्यनगरीने ठिबक आणि तुषार संच नोंदवले.",
      en: "This picture shows a possible benefit for farming, not a verified outcome. Punya Nagari reported drip and sprinkler sets.",
    },
    links: [
      { id: "press-drip", mr: "ठिबक आणि तुषार संच", en: "Drip and sprinkler sets" },
    ],
  },
];

function pick(locale: Locale, text: { mr: string; en: string }) {
  return locale === "en" ? text.en : text.mr;
}

function stepNum(index: number, locale: Locale) {
  const n = index + 1;
  if (locale === "en") return String(n);
  return "१२३४५६"[index] ?? String(n);
}

function storyHref(locale: Locale, id: string) {
  return localeHref(locale, `/village/story#${id}`);
}

function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
}

function WaterLayer({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <g className="water-layer" data-on={on ? "true" : "false"}>
      {children}
    </g>
  );
}

function WaterScene({
  stage,
  locale,
  teaser = false,
}: {
  stage: number;
  locale: Locale;
  teaser?: boolean;
}) {
  const shown = teaser ? 4 : stage;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const label = teaser
    ? pick(locale, {
        mr: "कोरडे पठार आणि पाझर तलावाची कल्पना. हे चित्रण आहे, छायाचित्र नाही.",
        en: "A dry plateau and the idea of a percolation tank. This is an illustration, not a photograph.",
      })
    : pick(locale, {
        mr: "पाणी कल्पनेचे चित्रण. हा मोजलेला निकाल नाही.",
        en: "An illustration of the water idea. It is not a measured result.",
      });

  const stageName = teaser
    ? pick(locale, { mr: "पाझर तलाव व भूजल भरण आराखडा", en: "Percolation tank & recharge cross-section" })
    : `${stepNum(Math.min(stage, STEPS.length - 1), locale)}. ${pick(locale, STEPS[Math.min(stage, STEPS.length - 1)].title)}`;

  return (
    <svg
      viewBox="0 0 640 368"
      width="100%"
      role={teaser ? undefined : "group"}
      aria-hidden={teaser ? true : undefined}
      aria-label={teaser ? undefined : `${label} ${stageName}`}
      focusable="false"
      data-stage={teaser ? "tank" : STEPS[Math.min(stage, STEPS.length - 1)].id}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef8fc" />
          <stop offset="1" stopColor="#d9eff6" />
        </linearGradient>
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0e7c7b" />
          <stop offset="1" stopColor="#0b6477" />
        </linearGradient>
        <clipPath id={`${uid}-cut`}>
          <rect x="0" y="218" width="640" height="150" />
        </clipPath>
      </defs>

      {/* Sky & subtle cartographic elevation grid */}
      <rect width="640" height="368" fill={`url(#${uid}-sky)`} />
      <g stroke="#0b6477" strokeOpacity="0.1" strokeDasharray="3 5">
        <line x1="0" y1="88" x2="640" y2="88" />
        <line x1="0" y1="138" x2="640" y2="138" />
        <line x1="160" y1="0" x2="160" y2="218" />
        <line x1="320" y1="0" x2="320" y2="218" />
        <line x1="480" y1="0" x2="480" y2="218" />
      </g>

      {/* Header badge plate */}
      <rect x="14" y="12" width="324" height="52" rx="10" fill="#ffffff" fillOpacity="0.86" stroke="#cde0dc" />
      <text x="26" y="31" fill="#3d5753" fontSize={teaser ? "13.5" : "13"} fontWeight="600">
        {pick(locale, { mr: "कल्पनेचा भू-जल आराखडा (छायाचित्र नाही)", en: "Conceptual hydrogeological cross-section (not a photo)" })}
      </text>
      <text x="26" y="52" fill="#0b5d46" fontSize={teaser ? "17.5" : "17"} fontWeight="700">
        {stageName}
      </text>

      {/* Sun with subtle halo */}
      <circle cx="566" cy="58" r="28" fill="#fbbf24" opacity="0.24" />
      <circle cx="566" cy="58" r="19" fill="#f59e0b" />

      {/* Distant Ane plateau escarpment & topographic contour lines */}
      <path
        fill="#0b5d46"
        d="M0 132c58-24 114-10 174-20 68-12 108 20 172 2 58-16 110 16 170 0 42-11 82 7 124 2v102H0Z"
      />
      <path
        fill="none"
        stroke="#e6f6f0"
        strokeOpacity="0.28"
        strokeWidth="1.3"
        d="M12 146c56-18 110-8 168-16 64-10 106 18 168 2 58-14 110 14 168 0"
      />
      <path
        fill="#128061"
        d="M0 160c74-20 130 8 198-4 76-14 116 22 186 4 64-16 112 14 176-2 28-8 54 6 80 2v58H0Z"
      />
      {/* Upper-slope contour trench notches (CCT motif) */}
      <g stroke="#e6f6f0" strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round">
        <path d="M56 174h26M104 168h28M156 176h24M456 174h26M506 169h28" />
      </g>

      {/* Plateau topsoil shelf */}
      <path fill="#b85c19" d="M0 198c90-16 150 8 230-2 86-12 128 14 206 2 78-12 128 8 204-4v24H0Z" />
      <path fill="#0d6e52" opacity="0.32" d="M0 206c100-8 170 6 260-2 90-8 150 8 240-2 50-4 90 4 140 0v16H0Z" />

      {/* Sub-surface geological strata cross-section */}
      <g clipPath={`url(#${uid}-cut)`}>
        <rect x="0" y="218" width="640" height="34" fill="#b85c19" />
        <rect x="0" y="252" width="640" height="36" fill="#9a4b14" opacity="0.82" />
        <rect x="0" y="288" width="640" height="38" fill="#184e48" opacity="0.34" />
        <rect x="0" y="326" width="640" height="42" fill="#0c3835" opacity="0.54" />
        <path
          fill="none"
          stroke="#0b5d46"
          strokeWidth="1.4"
          d="M0 252h640M0 288h640M0 326h640"
        />
        {/* Fractured basalt joints */}
        <path
          fill="none"
          stroke="#0c3835"
          strokeWidth="1.3"
          strokeLinecap="round"
          opacity="0.46"
          d="M44 236h38M124 268h44M204 304h52M396 270h40M472 308h42M544 238h36M88 344h32M556 346h34"
        />
        {/* Geological layer micro-labels */}
        <text x="16" y="239" fill="#fff8f1" fontSize="11.5" fontWeight="600">
          {pick(locale, { mr: "माती व मुरूम थर", en: "Topsoil & murum" })}
        </text>
        <text x="16" y="274" fill="#fff8f1" fontSize="11.5" fontWeight="600">
          {pick(locale, { mr: "भेगाळलेला बेसाल्ट खडक", en: "Fractured basalt rock" })}
        </text>
        <text x="16" y="350" fill="#0c3835" fontSize="11.5" fontWeight="700">
          {pick(locale, { mr: "भूजल पातळी (Aquifer)", en: "Groundwater aquifer zone" })}
        </text>
      </g>
      <path fill="none" stroke="#0b5d46" strokeWidth="2" d="M0 218h640" />

      {/* Stage 0: Dry plateau scrub */}
      <WaterLayer on={shown >= 0}>
        <path
          fill="none"
          stroke="#0b5d46"
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M84 202v-16M80 192l4 6 6-8M548 202v-15M544 193l4 6 6-7"
        />
        <ellipse cx="204" cy="211" rx="7" ry="3" fill="#9a4b14" />
        <ellipse cx="470" cy="209" rx="6" ry="2.8" fill="#9a4b14" />
      </WaterLayer>

      {/* Stage 1: Monsoon clouds & rainfall */}
      <WaterLayer on={shown >= 1}>
        <g fill="#0b6477" opacity="0.26">
          <ellipse cx="394" cy="60" rx="46" ry="15" />
          <ellipse cx="430" cy="55" rx="32" ry="13" />
          <ellipse cx="484" cy="72" rx="38" ry="13" />
        </g>
        <g fill="none" stroke="#0b6477" strokeWidth="2" strokeLinecap="round" strokeDasharray="8 6">
          <path d="M368 82l-8 30M392 84l-8 34M416 82l-8 30M440 84l-8 32M472 90l-6 26M496 90l-6 26" />
        </g>
      </WaterLayer>

      {/* Stage 2: Slope runoff gathering */}
      <WaterLayer on={shown >= 2}>
        <g fill="none" stroke="#6ee7d8" strokeWidth="2.6" strokeLinecap="round">
          <path d="M92 172c30 18 56 28 92 38 20 6 42 8 66 7" />
          <path d="M150 164c22 18 42 30 74 40" />
          <path d="M542 168c-26 18-50 30-86 40-18 5-38 7-58 6" />
        </g>
      </WaterLayer>

      {/* Stage 3: Percolation tank basin & pitched stone bund */}
      <WaterLayer on={shown >= 3}>
        <ellipse cx="320" cy="230" rx="122" ry="24" fill="#9a4b14" />
        <ellipse cx="320" cy="224" rx="106" ry="17" fill={`url(#${uid}-water)`} />
        <path
          fill="none"
          stroke="#6ee7d8"
          strokeWidth="1.8"
          strokeLinecap="round"
          d="M256 221c22-4 46 4 68 0s44-4 62 1"
        />
        {/* Coursed stone embankment blocks */}
        <g fill="#e3ece8" stroke="#0b5d46" strokeWidth="1.2">
          <rect x="202" y="215" width="15" height="9" rx="3" />
          <rect x="219" y="224" width="16" height="9" rx="3" />
          <rect x="238" y="231" width="17" height="9" rx="3" />
          <rect x="258" y="236" width="18" height="9" rx="3" />
          <rect x="279" y="239" width="19" height="9" rx="3" />
          <rect x="301" y="240" width="19" height="9" rx="3" />
          <rect x="323" y="240" width="19" height="9" rx="3" />
          <rect x="345" y="239" width="18" height="9" rx="3" />
          <rect x="366" y="235" width="17" height="9" rx="3" />
          <rect x="386" y="229" width="16" height="9" rx="3" />
          <rect x="405" y="222" width="16" height="9" rx="3" />
          <rect x="422" y="214" width="15" height="9" rx="3" />
        </g>
      </WaterLayer>

      {/* Stage 4: Sub-surface percolation plumes into aquifer */}
      <WaterLayer on={shown >= 4}>
        <g fill="none" stroke="#6ee7d8" strokeWidth="2.2" strokeDasharray="4 5" strokeLinecap="round">
          <path d="M276 248v74" />
          <path d="M320 250v80" />
          <path d="M364 248v74" />
        </g>
        <g fill="#6ee7d8">
          <path d="M271 317l5 9 5-9z" />
          <path d="M315 325l5 9 5-9z" />
          <path d="M359 317l5 9 5-9z" />
        </g>
        <path
          fill="#0b6477"
          opacity="0.46"
          d="M188 330c44 8 88-8 132 2 44 8 86-8 130 0 36 6 68-4 102 2v34H188Z"
        />
      </WaterLayer>

      {/* Stage 5: Drip-line & green kharif crop rows */}
      <WaterLayer on={shown >= 5}>
        <path fill="none" stroke="#6ee7d8" strokeWidth="2.2" strokeLinecap="round" d="M492 210h122" />
        <g fill="none" stroke="#128061" strokeWidth="2.2" strokeLinecap="round">
          <path d="M508 210v-26M538 210v-24M568 210v-26M598 210v-22" />
        </g>
        <g fill="#6ee7d8">
          <circle cx="508" cy="213" r="2.4" />
          <circle cx="538" cy="213" r="2.4" />
          <circle cx="568" cy="213" r="2.4" />
          <circle cx="598" cy="213" r="2.4" />
        </g>
        <g fill="#86efac" stroke="#0b5d46" strokeWidth="0.9">
          <path d="M508 188c-8-1-12-4-12-8 5 1 9 3 12 8zm0 0c8-1 12-4 12-8-5 1-9 3-12 8z" />
          <path d="M538 190c-8-1-11-4-11-8 5 1 8 3 11 8zm0 0c8-1 11-4 11-8-5 1-8 3-11 8z" />
          <path d="M568 188c-8-1-12-4-12-8 5 1 9 3 12 8zm0 0c8-1 12-4 12-8-5 1-9 3-12 8z" />
          <path d="M598 192c-7-1-10-4-10-7 4 1 7 3 10 7zm0 0c7-1 10-4 10-7-4 1-7 3-10 7z" />
        </g>
      </WaterLayer>
    </svg>
  );
}

function StepLinks({ locale, links }: { locale: Locale; links: StepLink[] }) {
  if (!links.length) return null;
  return (
    <p>
      {links.map((link, index) => (
        <span key={link.id}>
          {index > 0 ? " · " : null}
          <a href={storyHref(locale, link.id)}>{pick(locale, link)}</a>
        </span>
      ))}
    </p>
  );
}

function WaterJourneySteps({ locale }: { locale: Locale }) {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [manualStage, setManualStage] = useState<number | null>(null);
  const manualLocked = useRef(false);
  const lockedScrollY = useRef<number | null>(null);
  const lockTimer = useRef<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    return () => {
      if (lockTimer.current !== null) window.clearTimeout(lockTimer.current);
    };
  }, []);

  useEffect(() => {
    if (reduced) return;
    const list = listRef.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLLIElement>("li.water-step"));
    if (!steps.length) return;
    const compact = window.matchMedia("(max-width: 799px)");
    const stageEl = list.previousElementSibling;
    const topInset = () => {
      if (!compact.matches) return Math.round(window.innerHeight * 0.45);
      const header = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
      const drawing = stageEl instanceof HTMLElement ? stageEl.getBoundingClientRect().bottom : header;
      return Math.round(Math.max(header, drawing) + 8);
    };
    const update = () => {
      if (manualLocked.current) return;
      if (lockedScrollY.current !== null) {
        if (Math.abs(window.scrollY - lockedScrollY.current) < 48) return;
        lockedScrollY.current = null;
      }
      const inset = topInset();
      let next = 0;
      let best = -1;
      const lastRect = steps[steps.length - 1].getBoundingClientRect();
      if (lastRect.bottom <= inset) {
        next = steps.length - 1;
      } else {
        steps.forEach((step, index) => {
          const rect = step.getBoundingClientRect();
          const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, inset);
          if (visible > best) {
            best = visible;
            next = index;
          }
        });
      }
      setManualStage(null);
      setActive((current) => (current === next ? current : next));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [reduced]);

  const stage = manualStage !== null ? manualStage : reduced ? STEPS.length - 1 : active;

  function selectStep(index: number) {
    manualLocked.current = true;
    if (lockTimer.current !== null) window.clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      lockedScrollY.current = window.scrollY;
      manualLocked.current = false;
    }, 900);
    setManualStage(index);
    setActive(index);
    const items = listRef.current?.querySelectorAll<HTMLLIElement>("li.water-step");
    items?.[index]?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest" });
  }

  return (
    <>
      <div className="water-layout">
        <div className="water-stage water-scene">
          <WaterScene stage={stage} locale={locale} />
          <div className="water-stage-tabs" role="group" aria-label={locale === "en" ? "Choose illustration stage" : "चित्रणाचा टप्पा निवडा"}>
            {STEPS.map((step, index) => {
              const selected = stage === index;
              return (
                <button
                  key={step.id}
                  type="button"
                  className="water-tab"
                  aria-pressed={selected}
                  onClick={() => selectStep(index)}
                >
                  <span className="water-tab-num">{stepNum(index, locale)}</span>
                  <span className="water-tab-text">{pick(locale, step.title)}</span>
                </button>
              );
            })}
          </div>
        </div>
        <ol className="plain-list stack" ref={listRef}>
          {STEPS.map((step, index) => {
            const on = stage === index || (reduced && manualStage === null);
            return (
              <li
                key={step.id}
                className={on ? "water-step is-active" : "water-step"}
                aria-current={stage === index ? "step" : undefined}
                onClick={() => setManualStage(index)}
              >
                <div className="water-step-title">
                  <span className="water-step-badge" aria-hidden="true">
                    {stepNum(index, locale)}
                  </span>
                  <span aria-hidden="true">
                    <WaterStepIcon id={STEP_ICON_ID[step.id]} />
                  </span>
                  <h3>{pick(locale, step.title)}</h3>
                </div>
                <p>{pick(locale, step.body)}</p>
                <StepLinks locale={locale} links={step.links} />
              </li>
            );
          })}
        </ol>
      </div>
      <p className="water-idea">{pick(locale, IDEA)}</p>
    </>
  );
}

export function WaterTeaser({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <aside className="water-teaser" aria-label={en ? "Water story" : "पाणी कहाणी"}>
      <div className="water-teaser-grid">
        <div className="water-scene">
          <WaterScene stage={4} locale={locale} teaser />
        </div>
        <div className="water-teaser-copy">
          <p className="atlas-kicker">
            {en ? "Illustrated concept · Not a photograph" : "कल्पनेचे मूळ चित्रण · छायाचित्र नाही"}
          </p>
          <h2 className="water-teaser-heading">
            {en ? "How percolation tanks recharge the Ane plateau" : "आणे पठारावरील पाझर तलाव व भूजल भरण"}
          </h2>
          <p>
            {en ? (
              <>
                The Ane plateau is described as drought-prone and this drawing (not a photograph) points to the{" "}
                <a href={localeHref(locale, "/village/story#film-jalyukta")}>water film</a>
                , while newspapers reported percolation tanks at{" "}
                <a href={localeHref(locale, "/village/story#press-morshet")}>Morshet</a>
                {" and "}
                <a href={localeHref(locale, "/village/story#press-palasthika")}>Palasthika</a>
                , shown here as an idea and not a measured result.
              </>
            ) : (
              <>
                आणे पठार दुष्काळी भागात गणले जाते. हे मूळ रेखाचित्र (छायाचित्र नाही){" "}
                <a href={localeHref(locale, "/village/story#film-jalyukta")}>पाणी चित्रपटाकडे</a>
                {" "}जाते, आणि वर्तमानपत्रांनी{" "}
                <a href={localeHref(locale, "/village/story#press-morshet")}>मोरशेत</a>
                {" "}व{" "}
                <a href={localeHref(locale, "/village/story#press-palasthika")}>पळसठिका</a>
                {" "}पाझर तलाव नोंदवले — हे कल्पनेचे चित्रण आहे, मोजलेला निकाल नाही.
              </>
            )}
          </p>
          <p className="actions">
            <a className="btn secondary" href={localeHref(locale, "/village/story")}>
              {en ? "Explore 6-stage interactive water story →" : "६ टप्प्यांची संवादात्मक पाणी कहाणी पाहा →"}
            </a>
          </p>
        </div>
      </div>
    </aside>
  );
}

export function WaterJourney({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <section className="water-journey" aria-labelledby="water-journey-title">
      <h2 id="water-journey-title">{en ? "An illustration of the water idea" : "पाणी कल्पनेचे चित्रण"}</h2>
      <p>
        {en
          ? "Scroll through the steps or tap any stage button below the cross-section. Each step is an illustration of an idea, not a measured result and not a Gram Panchayat resolution."
          : "पानावरून खाली सरका किंवा आकृतीखालील कोणत्याही टप्प्यावर क्लिक करा. प्रत्येक टप्पा कल्पनेचे चित्रण आहे, मोजलेला निकाल नाही आणि ग्रामपंचायत ठराव नाही."}
      </p>
      <WaterJourneySteps locale={locale} />
    </section>
  );
}
