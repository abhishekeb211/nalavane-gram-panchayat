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
  const shown = teaser ? 3 : stage;
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const label = teaser
    ? pick(locale, {
        mr: "कोरडे पठार आणि पाझर तलावाची कल्पना. हे चित्रण आहे.",
        en: "A dry plateau and the idea of a percolation tank. This is an illustration.",
      })
    : pick(locale, {
        mr: "पाणी कल्पनेचे चित्रण. हा मोजलेला निकाल नाही.",
        en: "An illustration of the water idea. It is not a measured result.",
      });

  const stageName = teaser
    ? pick(locale, { mr: "पाझर तलाव", en: "Percolation tank" })
    : pick(locale, STEPS[Math.min(stage, STEPS.length - 1)].title);

  return (
    <svg
      viewBox="0 0 640 360"
      width="100%"
      role={teaser ? undefined : "group"}
      aria-hidden={teaser ? true : undefined}
      aria-label={teaser ? undefined : `${label} ${stageName}`}
      focusable="false"
      data-stage={teaser ? "tank" : STEPS[Math.min(stage, STEPS.length - 1)].id}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8faf9" />
          <stop offset="1" stopColor="#e7f4ef" />
        </linearGradient>
        <clipPath id={`${uid}-cut`}>
          <rect x="0" y="214" width="640" height="146" />
        </clipPath>
      </defs>
      <rect width="640" height="360" fill={`url(#${uid}-sky)`} />
      <text x="20" y="30" fill="#064e3b" fontSize={teaser ? "20" : "16"}>
        {pick(locale, { mr: "कल्पनेचे चित्रण", en: "Illustration of an idea" })}
      </text>
      <text x="20" y={teaser ? "56" : "52"} fill="#047857" fontSize={teaser ? "22" : "18"} fontWeight="700">
        {stageName}
      </text>

      <circle cx="548" cy="78" r="22" fill="#f59e0b" />
      <path
        fill="#064e3b"
        d="M0 128c62-28 118-8 176-18 70-12 108 22 172 4 58-16 108 18 168 2 42-12 82 8 124 2v96H0Z"
      />
      <path
        fill="#047857"
        d="M0 156c74-22 128 10 196-4 78-16 118 24 188 6 64-16 112 14 176-2 28-8 54 6 80 2v56H0Z"
      />
      <path fill="#b45309" d="M0 196c90-18 150 10 230-2 86-14 128 16 206 2 78-14 128 10 204-4v28H0Z" />
      <path fill="#047857" opacity="0.35" d="M0 204c100-10 170 8 260-2 90-10 150 10 240-2 50-6 90 4 140 0v18H0Z" />

      <g clipPath={`url(#${uid}-cut)`}>
        <rect x="0" y="214" width="640" height="36" fill="#b45309" />
        <rect x="0" y="250" width="640" height="34" fill="#b45309" opacity="0.72" />
        <rect x="0" y="284" width="640" height="36" fill="#064e3b" opacity="0.28" />
        <rect x="0" y="320" width="640" height="40" fill="#064e3b" opacity="0.5" />
        <path
          fill="none"
          stroke="#064e3b"
          strokeWidth="1.6"
          strokeLinecap="round"
          d="M0 250h640M0 284h640M0 320h640"
        />
        <path
          fill="none"
          stroke="#064e3b"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
          d="M48 232h36M120 262h42M210 300h50M300 338h46M390 268h38M470 308h40M540 236h34M86 338h28M560 342h30"
        />
        <path
          fill="none"
          stroke="#f8faf9"
          strokeWidth="1.2"
          strokeLinecap="round"
          opacity="0.35"
          d="M70 270c18 8 22-6 40 2M250 292c16 6 20-8 38 0M430 330c20 6 18-8 36 0"
        />
      </g>
      <path fill="none" stroke="#064e3b" strokeWidth="2" d="M0 214h640" />

      <WaterLayer on={shown >= 0}>
        <path
          fill="none"
          stroke="#064e3b"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.55"
          d="M78 188l22 10-10 12M168 192l18 8M430 186l24 12-8 10M512 190l16 8"
        />
        <path fill="none" stroke="#064e3b" strokeWidth="1.8" strokeLinecap="round" d="M96 196v-16M92 186l4 6 6-8" />
        <path fill="none" stroke="#064e3b" strokeWidth="1.8" strokeLinecap="round" d="M548 198v-14M544 190l4 6 6-7" />
        <ellipse cx="214" cy="208" rx="7" ry="3.2" fill="#b45309" />
        <ellipse cx="468" cy="206" rx="6" ry="2.8" fill="#b45309" />
      </WaterLayer>

      <WaterLayer on={shown >= 1}>
        <g fill="#0369a1" opacity="0.38">
          <ellipse cx="168" cy="78" rx="48" ry="16" />
          <ellipse cx="206" cy="72" rx="34" ry="14" />
          <ellipse cx="318" cy="70" rx="42" ry="15" />
          <ellipse cx="352" cy="66" rx="28" ry="12" />
        </g>
        <g fill="none" stroke="#0369a1" strokeWidth="2" strokeLinecap="round">
          <path d="M138 98v16M162 104v20M188 98v14M214 106v18" />
          <path d="M292 92v16M318 98v20M344 92v14M368 100v18" />
          <path d="M470 108v14M494 114v18M518 108v12" />
        </g>
      </WaterLayer>

      <WaterLayer on={shown >= 2}>
        <g fill="none" stroke="#0369a1" strokeWidth="2.4" strokeLinecap="round">
          <path d="M86 168c28 18 52 28 86 40 22 8 48 10 78 8" />
          <path d="M148 160c22 20 40 32 72 42" />
          <path d="M548 164c-26 20-48 32-86 42-18 6-40 8-62 6" />
          <path d="M500 158c-18 18-36 30-64 40" />
        </g>
        <g fill="#14b8a6" opacity="0.55">
          <ellipse cx="248" cy="214" rx="10" ry="3.4" />
          <ellipse cx="392" cy="214" rx="10" ry="3.4" />
        </g>
      </WaterLayer>

      <WaterLayer on={shown >= 3}>
        <ellipse cx="320" cy="228" rx="118" ry="22" fill="#b45309" />
        <ellipse cx="320" cy="222" rx="102" ry="16" fill="#0369a1" />
        <ellipse cx="304" cy="218" rx="46" ry="5" fill="#14b8a6" opacity="0.7" />
        <g fill="#f8faf9" stroke="#064e3b" strokeWidth="1.4">
          <ellipse cx="214" cy="220" rx="8" ry="5" />
          <ellipse cx="236" cy="232" rx="8" ry="5" />
          <ellipse cx="262" cy="238" rx="8" ry="5" />
          <ellipse cx="292" cy="242" rx="8" ry="5" />
          <ellipse cx="324" cy="243" rx="8" ry="5" />
          <ellipse cx="356" cy="241" rx="8" ry="5" />
          <ellipse cx="384" cy="236" rx="8" ry="5" />
          <ellipse cx="408" cy="228" rx="8" ry="5" />
          <ellipse cx="424" cy="216" rx="8" ry="5" />
          <ellipse cx="400" cy="208" rx="8" ry="5" />
          <ellipse cx="368" cy="204" rx="8" ry="5" />
          <ellipse cx="334" cy="202" rx="8" ry="5" />
          <ellipse cx="300" cy="203" rx="8" ry="5" />
          <ellipse cx="268" cy="206" rx="8" ry="5" />
          <ellipse cx="240" cy="212" rx="8" ry="5" />
        </g>
      </WaterLayer>

      <WaterLayer on={shown >= 4}>
        <g fill="none" stroke="#0369a1" strokeWidth="1.8" strokeDasharray="3 5" strokeLinecap="round">
          <path d="M286 244v72" />
          <path d="M320 248v78" />
          <path d="M354 244v70" />
        </g>
        <g fill="#14b8a6">
          <path d="M282 312 286 320l4-8z" />
          <path d="M316 322 320 330l4-8z" />
          <path d="M350 310 354 318l4-8z" />
        </g>
        <path
          fill="#0369a1"
          opacity="0.28"
          d="M210 328c40 10 80-8 120 2 40 10 78-8 118 0 28 6 52-4 78 2v28H210Z"
        />
      </WaterLayer>

      <WaterLayer on={shown >= 5}>
        <g fill="none" stroke="#064e3b" strokeWidth="2" strokeLinecap="round">
          <path d="M508 206v-26M500 190l8 8 8-10" />
          <path d="M536 210v-22M528 196l8 8 8-8" />
          <path d="M564 204v-24M556 190l8 7 8-9" />
          <path d="M592 208v-20M584 196l8 6 8-8" />
        </g>
        <g fill="#047857">
          <path d="M508 186c-8-.4-12-3.4-12.2-6.6 5 .6 8.2 2.8 12.2 5.4z" />
          <path d="M508 184c7.4-.6 11.4-3.4 11.6-6.6-4.8.8-8 2.8-11.6 5.4z" />
          <path d="M536 192c-7.2-.4-10.8-3-11-6 4.6.6 7.4 2.6 11 5z" />
          <path d="M536 190c6.8-.6 10.4-3.2 10.6-6.2-4.4.8-7.4 2.6-10.6 5z" />
          <path d="M564 186c-7.6-.4-11.4-3.2-11.6-6.2 4.8.6 7.8 2.6 11.6 5.2z" />
          <path d="M564 184c7-.6 10.8-3.2 11-6.2-4.6.8-7.6 2.6-11 5z" />
        </g>
        <path fill="none" stroke="#14b8a6" strokeWidth="1.6" strokeLinecap="round" d="M498 208h104" />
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
  const listRef = useRef<HTMLOListElement>(null);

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
      const inset = topInset();
      let next = 0;
      let best = -1;
      steps.forEach((step, index) => {
        const rect = step.getBoundingClientRect();
        const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, inset);
        if (visible > best) {
          best = visible;
          next = index;
        }
      });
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

  const stage = reduced ? STEPS.length - 1 : active;

  return (
    <>
      <div className="water-layout">
        <div className="water-stage water-scene">
          <WaterScene stage={stage} locale={locale} />
        </div>
        <ol className="plain-list stack" ref={listRef}>
          {STEPS.map((step, index) => {
            const on = reduced || index === active;
            return (
              <li
                key={step.id}
                className={on ? "water-step is-active" : "water-step"}
                aria-current={!reduced && index === active ? "step" : undefined}
              >
                <div className="water-step-title">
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
          <WaterScene stage={3} locale={locale} teaser />
        </div>
        <div>
          <span aria-hidden="true" style={{ display: "inline-flex", color: "var(--green-dark)" }}>
            <WaterStepIcon id="tank" />
          </span>
          <p>
            {en ? (
              <>
                The Ane plateau is described as drought-prone and this picture points to the{" "}
                <a href={localeHref(locale, "/village/story#film-jalyukta")}>water film</a>
                , while newspapers reported percolation tanks at{" "}
                <a href={localeHref(locale, "/village/story#press-morshet")}>Morshet</a>
                {" and "}
                <a href={localeHref(locale, "/village/story#press-palasthika")}>Palasthika</a>
                , shown here as an idea and not a measured result.
              </>
            ) : (
              <>
                आणे पठार दुष्काळी भागात गणले जाते, ही नोंद{" "}
                <a href={localeHref(locale, "/village/story#film-jalyukta")}>पाणी चित्रपटाकडे</a>
                {" "}जाते, आणि वर्तमानपत्रांनी{" "}
                <a href={localeHref(locale, "/village/story#press-morshet")}>मोरशेत</a>
                {" "}व{" "}
                <a href={localeHref(locale, "/village/story#press-palasthika")}>पळसठिका</a>
                {" "}पाझर तलाव नोंदवले, हे येथे कल्पनेचे चित्रण आहे, मोजलेला निकाल नाही.
              </>
            )}
          </p>
          <p>
            <a href={localeHref(locale, "/village/story")}>{en ? "Water story" : "पाणी कहाणी"}</a>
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
          ? "The drawing follows the page as you scroll. Each step is an illustration of an idea, not a measured result and not a Gram Panchayat resolution."
          : "चित्र पान सरकत असताना पुढे जाते. प्रत्येक टप्पा कल्पनेचे चित्रण आहे, मोजलेला निकाल नाही आणि ग्रामपंचायत ठराव नाही."}
      </p>
      <WaterJourneySteps locale={locale} />
    </section>
  );
}
