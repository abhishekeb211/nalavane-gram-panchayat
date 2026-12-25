"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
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

function WaterScene({
  stage,
  locale,
  teaser = false,
}: {
  stage: number;
  locale: Locale;
  teaser?: boolean;
}) {
  const showRain = !teaser && stage >= 1;
  const showCollect = !teaser && stage >= 2;
  const showTank = teaser || stage >= 3;
  const showGround = !teaser && stage >= 4;
  const showCrop = !teaser && stage >= 5;
  const uid = teaser ? "teaser" : "journey";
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
      focusable={teaser ? "false" : undefined}
      data-stage={teaser ? "tank" : STEPS[Math.min(stage, STEPS.length - 1)].id}
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7f4ef" />
          <stop offset="1" stopColor="#f6f1e4" />
        </linearGradient>
      </defs>
      <rect width="640" height="360" fill={`url(#${uid}-sky)`} />
      <text x="20" y="32" fill="#172b24" fontSize="16">
        {pick(locale, { mr: "कल्पनेचे चित्रण", en: "Illustration of an idea" })}
      </text>
      <text x="20" y="54" fill="#064e3b" fontSize="15" fontWeight="700">
        {stageName}
      </text>
      {showRain ? (
        <g>
          <g fill="#8aa4a0">
            <ellipse cx="150" cy="78" rx="46" ry="18" />
            <ellipse cx="188" cy="72" rx="34" ry="16" />
            <ellipse cx="300" cy="64" rx="40" ry="16" />
          </g>
          <g fill="none" stroke="#5d7f8c" strokeWidth="2" strokeLinecap="round">
            <path d="M120 100v18M148 108v22M176 100v16M286 92v18M314 100v20" />
          </g>
        </g>
      ) : (
        <circle cx="520" cy="78" r="26" fill="#f6d36b" />
      )}
      <path
        d="M0 168C70 118 130 154 190 132c70-24 110 22 176-4 62-24 110 20 168-6 28-12 62 4 106 0V360H0Z"
        fill={stage >= 5 ? "#0e3d31" : "#8a6232"}
      />
      <path
        d="M0 206c86-48 150-8 224-28 78-22 120 28 196 4 70-22 130 10 220-8v186H0Z"
        fill={stage >= 5 ? "#175a49" : stage >= 2 ? "#6f8f4e" : "#a67c45"}
      />
      <path
        d="M0 236c90-28 150 22 236 4 86-18 130 30 214 8 78-20 120 16 190-2v114H0Z"
        fill={stage >= 1 ? "#c6a56a" : "#d2b48a"}
      />
      <path d="M0 308c120-16 220 10 320-4 100-14 200 12 320-6v62H0Z" fill="#a88455" />
      <g fill="none" stroke="#8a5a32" strokeWidth="1.6" strokeLinecap="round">
        <path d="M118 286l28 18-16 16" />
        <path d="M250 300l22 14" />
        <path d="M430 278l26 16-12 14" />
      </g>
      {showCollect ? (
        <g fill="none" stroke="#1d6a8a" strokeWidth="3" strokeLinecap="round">
          <path d="M168 214c28 28 52 40 92 58" />
          <path d="M470 208c-24 30-48 46-86 62" />
        </g>
      ) : null}
      {showTank ? (
        <g>
          <ellipse cx="330" cy="292" rx="112" ry="28" fill="#8d6944" />
          <ellipse cx="330" cy="286" rx="96" ry="18" fill="#1d4f7a" />
          <ellipse cx="318" cy="282" rx="48" ry="6" fill="#7eafc4" opacity="0.65" />
        </g>
      ) : null}
      {showGround ? (
        <g fill="none" stroke="#1d4f7a" strokeWidth="1.6" strokeDasharray="3 4" strokeLinecap="round">
          <path d="M286 312v34" />
          <path d="M330 316v36" />
          <path d="M374 312v32" />
        </g>
      ) : null}
      {showCrop ? (
        <g fill="none" stroke="#175a49" strokeWidth="2" strokeLinecap="round">
          <path d="M508 292v-28M500 276l8 8 8-10" />
          <path d="M544 300v-24M536 286l8 8 8-8" />
          <path d="M578 288v-22M570 276l8 6 8-8" />
        </g>
      ) : null}
      {teaser ? null : (
        <g fontSize="15">
          <a href={storyHref(locale, "film-jalyukta")}>
            <text x="28" y="198" fill="#f6f1e4" textDecoration="underline">
              {pick(locale, { mr: "पाणी चित्रपट", en: "Water film" })}
            </text>
          </a>
          {showTank ? (
            <a href={storyHref(locale, "press-morshet")}>
              <text x="248" y="278" fill="#f6f1e4" textDecoration="underline">
                {pick(locale, { mr: "मोरशेत", en: "Morshet" })}
              </text>
            </a>
          ) : null}
          {showTank ? (
            <a href={storyHref(locale, "press-palasthika")}>
              <text x="360" y="278" fill="#f6f1e4" textDecoration="underline">
                {pick(locale, { mr: "पळसठिका", en: "Palasthika" })}
              </text>
            </a>
          ) : null}
          {showCrop ? (
            <a href={storyHref(locale, "press-drip")}>
              <text x="500" y="248" fill="#0e3d31" textDecoration="underline">
                {pick(locale, { mr: "शक्य फायदा", en: "Possible benefit" })}
              </text>
            </a>
          ) : null}
        </g>
      )}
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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (!visible.length) return;
        visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const index = steps.indexOf(visible[0].target as HTMLLIElement);
        if (index >= 0) setActive((current) => (current === index ? current : index));
      },
      { root: null, rootMargin: "-45% 0px -20% 0px", threshold: [0.01, 0.25, 0.5, 0.75] },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, [reduced]);

  const stage = reduced ? STEPS.length - 1 : active;

  return (
    <>
      <div className="water-scene">
        <WaterScene stage={stage} locale={locale} />
      </div>
      <p className="water-idea">{pick(locale, IDEA)}</p>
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
    </>
  );
}

export function WaterTeaser({ locale }: { locale: Locale }) {
  const en = locale === "en";
  return (
    <aside className="water-teaser" aria-label={en ? "Water story" : "पाणी कहाणी"}>
      <WaterScene stage={3} locale={locale} teaser />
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
