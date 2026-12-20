import { useId, type ReactNode } from "react";

/**
 * Original pictures for the Nalavane Gram Panchayat site.
 * They illustrate ideas. They are not photographs and not records of government work.
 */

export type VillagePhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const ink = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const sahyadri = {
  deep: "#064E3B",
  green: "#047857",
  teal: "#14B8A6",
  water: "#0369A1",
  amber: "#F59E0B",
  earth: "#B45309",
  paper: "#F8FAF9",
} as const;

function IconFrame({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function SymbolFrame({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <svg className={className} width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const photoFrameStyle = { position: "relative" } as const;

const photoImgStyle = {
  display: "block",
  width: "100%",
  height: "100%",
  objectFit: "cover",
} as const;

const ridgeOverlayStyle = {
  position: "absolute",
  inset: 0,
  width: "100%",
  height: "100%",
  pointerEvents: "none",
} as const;

function RidgeOverlay() {
  return (
    <svg
      width="1200"
      height="640"
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMax slice"
      style={ridgeOverlayStyle}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#064E3B"
        opacity="0.18"
        d="M0 470l150-36 120 28 180-52 160 32 170-44 180 36 240-28V640H0Z"
      />
      <path fill="#F8FAF9" opacity="0.42" d="M0 548h260l90-28h240l80 22h250l70-24H1200v122H0Z" />
    </svg>
  );
}

export function HeroLandscape({
  photo,
  className,
}: {
  photo?: VillagePhoto | null;
  className?: string;
}) {
  if (photo) {
    return (
      <div className={className} style={photoFrameStyle}>
        {/* Caller-supplied photograph. Kept as img so width, height, and alt stay on the element. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          style={photoImgStyle}
        />
        <RidgeOverlay />
      </div>
    );
  }

  return (
    <svg
      className={className}
      width="1200"
      height="280"
      viewBox="0 0 1200 280"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="1200" height="280" fill="#F8FAF9" />
      <circle cx="168" cy="52" r="22" fill="#F59E0B" />
      <path
        fill="#0369A1"
        opacity="0.28"
        d="M0 118 90 102l86 22 110-36 128 28 104-40 132 30 118-34 140 26 112-22 180 24V280H0Z"
      />
      <path fill="#064E3B" d="M0 148h210l70-18h250l80 16h230l90-20H1200v152H0Z" />
      <path fill="#047857" d="M0 188h1200v92H0Z" />
      <path fill="#F59E0B" d="M36 206h268v48H36zm292 0h292v48H328z" />
      <path
        fill="none"
        stroke="#B45309"
        strokeWidth="3"
        opacity="0.55"
        d="M36 222h268M36 238h268M328 222h292M328 238h292"
      />
      <ellipse cx="930" cy="208" rx="176" ry="32" fill="#0369A1" />
      <path
        fill="none"
        stroke="#14B8A6"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.85"
        d="M808 200c44-14 184-16 258 4"
      />
      <path fill="#B45309" d="M742 228c90-14 304-14 392 0l18 20c-100 28-328 28-428 0z" />
    </svg>
  );
}

function DocumentSheet() {
  return <rect {...ink} x="6" y="3" width="12" height="18" rx="1.5" />;
}

function Sprout({ at }: { at: "page" | "folder" }) {
  const stem = at === "page" ? "M12 17.5V13.1" : "M12 16.6V12.8";
  const left = at === "page" ? "M12 14.8 9.3 12.2" : "M12 14.2 9.8 12";
  const right = at === "page" ? "M12 14 14.8 11.1" : "M12 13.5 14.4 11.2";
  return (
    <>
      <path {...ink} d={stem} />
      <path {...ink} d={left} />
      <path {...ink} d={right} />
    </>
  );
}

export function ServiceIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "birth-certificate":
      return (
        <IconFrame className={className}>
          <DocumentSheet />
          <path {...ink} d="M14 3.4V8h4.4" />
          <Sprout at="page" />
        </IconFrame>
      );
    case "death-certificate":
      return (
        <IconFrame className={className}>
          <DocumentSheet />
          <path {...ink} d="M14 3.4V8h4.4" />
          <circle {...ink} cx="12" cy="13.5" r="2.15" />
          <path {...ink} d="M9.2 17.5h5.6" />
        </IconFrame>
      );
    case "marriage-registration":
      return (
        <IconFrame className={className}>
          <circle {...ink} cx="8" cy="6.6" r="1.85" />
          <circle {...ink} cx="16" cy="6.6" r="1.85" />
          <path {...ink} d="M5 19.2c.3-6 1.35-9.2 2.55-9.2s2.2 3.2 2.55 9.2" />
          <path {...ink} d="M13.9 19.2c.3-6 1.35-9.2 2.55-9.2s2.2 3.2 2.55 9.2" />
        </IconFrame>
      );
    case "no-dues":
      return (
        <IconFrame className={className}>
          <rect {...ink} x="6" y="5.4" width="12" height="14.4" rx="1.4" />
          <path {...ink} d="M9.2 5.5V4.2a1 1 0 0 1 1-1h3.6a1 1 0 0 1 1 1v1.3" />
          <path {...ink} d="M8.8 12.5 11 14.7 15.5 9.8" />
        </IconFrame>
      );
    case "namuna-8":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M3.8 11.2 12 4.2l8.2 7" />
          <path {...ink} d="M6.4 10.5V19.6h11.2V10.5" />
          <path {...ink} d="M10.7 19.6v-4.5h2.6v4.5" />
        </IconFrame>
      );
    case "niradhar":
      return (
        <IconFrame className={className}>
          <circle {...ink} cx="12" cy="6.3" r="2.05" />
          <path {...ink} d="M12 8.7v5.2" />
          <path {...ink} d="M8.2 12.2h7.6" />
          <path {...ink} d="M12 13.9 9.3 19.5" />
          <path {...ink} d="M12 13.9 14.7 19.5" />
        </IconFrame>
      );
    case "bpl":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M12 19.2V10.4" />
          <path {...ink} d="M12 15.4c-2.8-.1-4.4-1.5-4.6-3.3 2.2.5 3.6 1.5 4.6 2.7" />
          <path {...ink} d="M12 12.8c2.6-.2 4.2-1.6 4.4-3.4-2 .5-3.4 1.5-4.4 2.8" />
          <path {...ink} d="M7.6 19.5h8.8" />
        </IconFrame>
      );
    case "local-certificates":
      return (
        <IconFrame className={className}>
          <rect {...ink} x="4.2" y="3.2" width="11.2" height="13.4" rx="1.2" />
          <rect {...ink} x="8.4" y="7.2" width="11.2" height="13.4" rx="1.2" />
        </IconFrame>
      );
    case "schemes":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M4 8.6h5.1l1.4-2.3h8.6a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8.6z" />
          <Sprout at="folder" />
        </IconFrame>
      );
    default:
      return (
        <IconFrame className={className}>
          <DocumentSheet />
          <path {...ink} d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" />
        </IconFrame>
      );
  }
}

export function StatIcon({
  id,
  className,
}: {
  id: "people" | "tanks" | "irrigation" | "soil" | "crop" | "pin";
  className?: string;
}) {
  switch (id) {
    case "people":
      return (
        <IconFrame className={className}>
          <circle {...ink} cx="12" cy="6.2" r="1.9" />
          <path {...ink} d="M9.4 19.2c.35-5.4 1.25-9.2 2.6-9.2s2.25 3.8 2.6 9.2" />
          <circle {...ink} cx="6.4" cy="9.6" r="1.35" />
          <path {...ink} d="M4.2 19.2c.25-4.6 1-6.6 2.05-6.6s1.8 2 2.05 6.6" />
          <circle {...ink} cx="17.6" cy="9.6" r="1.35" />
          <path {...ink} d="M15.5 19.2c.25-4.6 1-6.6 2.05-6.6s1.8 2 2.05 6.6" />
        </IconFrame>
      );
    case "tanks":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M6.2 14.2C7.5 10.6 9.3 8.8 12 8.8s4.5 1.8 5.8 5.4" />
          <path {...ink} d="M3.8 14.2h16.4" />
          <path {...ink} d="M5.2 14.4c.7 2.8 3 4.4 6.8 4.4s6.1-1.6 6.8-4.4" />
        </IconFrame>
      );
    case "irrigation":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M3.5 7.4h17" />
          <path {...ink} d="M8 7.4v3" />
          <path {...ink} d="M16 7.4v3" />
          <path fill="currentColor" d="M8 12.3c.9 0 1.55.8 1.55 1.65 0 1.2-1.55 2.6-1.55 2.6S6.45 15.15 6.45 13.95c0-.85.65-1.65 1.55-1.65z" />
          <path fill="currentColor" d="M16 12.3c.9 0 1.55.8 1.55 1.65 0 1.2-1.55 2.6-1.55 2.6s-1.55-1.4-1.55-2.6c0-.85.65-1.65 1.55-1.65z" />
        </IconFrame>
      );
    case "soil":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M4.5 5.8h15v13.2h-15z" />
          <path {...ink} d="M4.5 10.2c2.6 1 4.4-.6 7 .4 2.4.9 4.2-.7 5.6.2 1.2.7 1.8.8 2.4.3" />
          <path {...ink} d="M4.5 14.6c2.4.8 4.6-.7 7.2.3 2.4.9 4.3-.5 5.8.2.8.4 1.4.5 2 .2" />
        </IconFrame>
      );
    case "crop":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M6.6 18.6V12" />
          <path {...ink} d="M12 18.6V8.6" />
          <path {...ink} d="M17.4 18.6V11.4" />
          <path {...ink} d="M12 13c-2.2-.2-3.4-1.4-3.5-2.8 1.6.3 2.6 1.2 3.5 2.2" />
          <path {...ink} d="M12 11.4c2-.3 3.2-1.4 3.3-2.8-1.5.4-2.5 1.2-3.3 2.2" />
          <path {...ink} d="M4.6 18.8h14.8" />
        </IconFrame>
      );
    case "pin":
      return (
        <IconFrame className={className}>
          <path {...ink} d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
          <circle {...ink} cx="12" cy="11" r="2" />
        </IconFrame>
      );
  }
}

export function WaveSeparator({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1200 48"
      width="100%"
      height="48"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        opacity="0.28"
        d="M0 26C100 10 200 10 300 26s200 16 300 0 200-16 300 0 200 16 300 0v22H0Z"
      />
      <path fill="currentColor" d="M0 34c150-14 250-14 400 0s250 14 400 0 250-14 400 0v14H0Z" />
    </svg>
  );
}

const emptyInk = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function EmptyStateArt({
  className,
  kind = "generic",
}: {
  className?: string;
  kind?: "sabha" | "notice" | "work" | "generic";
}) {
  return (
    <svg
      className={className}
      width="40"
      height="40"
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "sabha" ? (
        <>
          <rect {...emptyInk} x="7" y="9.2" width="26" height="23.6" rx="2.2" />
          <path {...emptyInk} d="M7 16.4h26" />
          <path {...emptyInk} d="M14 6.2v6.4M26 6.2v6.4" />
          <circle cx="14.2" cy="22.4" r="1.2" fill="currentColor" />
          <circle cx="20" cy="22.4" r="1.2" fill="currentColor" />
          <circle cx="25.8" cy="22.4" r="1.2" fill="currentColor" />
          <circle cx="14.2" cy="27.8" r="1.2" fill="currentColor" />
          <circle cx="20" cy="27.8" r="1.2" fill="currentColor" />
        </>
      ) : kind === "notice" ? (
        <>
          <path
            {...emptyInk}
            d="M20 8.4c-5.3 0-8.5 3.7-8.5 9v5.2L8.6 26.4h22.8l-2.9-3.8v-5.2c0-5.3-3.2-9-8.5-9z"
          />
          <path {...emptyInk} d="M17.1 26.4c.45 2.15 1.65 3.3 2.9 3.3s2.45-1.15 2.9-3.3" />
          <path {...emptyInk} d="M20 8.4V6.1" />
        </>
      ) : kind === "work" ? (
        <>
          <path {...emptyInk} d="M6.4 31.6 16.4 10.6h7.2L33.6 31.6" />
          <path {...emptyInk} d="M20 13.4v3.1M20 19.6v3.1M20 25.8v3.2" />
          <path {...emptyInk} d="M4.6 32h30.8" />
        </>
      ) : (
        <>
          <path {...emptyInk} d="M11 6.6h12.4L29 12.4v21H11z" />
          <path {...emptyInk} d="M23.4 6.6v5.8H29" />
          <path {...emptyInk} d="M15.2 18.4h9.6M15.2 22.8h9.6M15.2 27.2h6.2" />
        </>
      )}
    </svg>
  );
}

export function HomeSymbol({
  id,
  className,
}: {
  id: "certificates" | "notices" | "portal" | "office";
  className?: string;
}) {
  switch (id) {
    case "certificates":
      return (
        <SymbolFrame className={className}>
          <rect x="12" y="8" width="34" height="46" rx="3" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="2.2" />
          <path d="M38 8v10h10" fill={sahyadri.teal} />
          <path d="M38 8v10h10" fill="none" stroke={sahyadri.deep} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M18 24h22M18 30h22M18 36h14" stroke={sahyadri.green} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="40" cy="46" r="7.2" fill={sahyadri.amber} stroke={sahyadri.earth} strokeWidth="1.8" />
          <path d="M37.2 46.2 39.2 48.2 43.2 43.6" fill="none" stroke={sahyadri.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36.4 52.4 34 58.5l6-2.4 6 2.4-2.4-6.1" fill={sahyadri.earth} />
        </SymbolFrame>
      );
    case "notices":
      return (
        <SymbolFrame className={className}>
          <path
            d="M32 12c-8.4 0-13.4 5.8-13.4 14.2v8.2L13 42.6h38l-5.6-8.2v-8.2C45.4 17.8 40.4 12 32 12z"
            fill={sahyadri.green}
          />
          <path d="M32 12V8.4" stroke={sahyadri.deep} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="32" cy="7.2" r="2.2" fill={sahyadri.deep} />
          <path d="M26.4 42.6c.7 3.6 2.7 5.6 5.6 5.6s4.9-2 5.6-5.6" fill={sahyadri.amber} />
          <path d="M22 28.5h20" stroke={sahyadri.paper} strokeWidth="2.2" strokeLinecap="round" />
          <rect x="40" y="18" width="14" height="18" rx="1.6" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="1.8" />
          <path d="M43 24h8M43 28.5h8M43 33h5" stroke={sahyadri.water} strokeWidth="1.6" strokeLinecap="round" />
        </SymbolFrame>
      );
    case "portal":
      return (
        <SymbolFrame className={className}>
          <rect x="8" y="12" width="48" height="40" rx="4" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="2.2" />
          <path d="M8 16a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v8H8z" fill={sahyadri.green} />
          <circle cx="15" cy="18" r="1.7" fill={sahyadri.paper} />
          <circle cx="21" cy="18" r="1.7" fill={sahyadri.teal} />
          <circle cx="27" cy="18" r="1.7" fill={sahyadri.amber} />
          <rect x="14" y="30" width="22" height="3.2" rx="1.4" fill={sahyadri.teal} />
          <rect x="14" y="36.5" width="16" height="3.2" rx="1.4" fill={sahyadri.water} />
          <rect x="36" y="34" width="14" height="10" rx="2" fill={sahyadri.amber} />
          <path d="M40 39h6M43.2 36.4 46.2 39 43.2 41.6" fill="none" stroke={sahyadri.deep} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </SymbolFrame>
      );
    case "office":
      return (
        <SymbolFrame className={className}>
          <path d="M8 30 32 12l24 18" fill={sahyadri.green} />
          <path d="M12 29.5h40V54H12z" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="2.2" />
          <rect x="27" y="38" width="10" height="16" fill={sahyadri.earth} />
          <rect x="16.5" y="35" width="8" height="8" rx="1" fill={sahyadri.water} />
          <rect x="39.5" y="35" width="8" height="8" rx="1" fill={sahyadri.water} />
          <path d="M32 12v-5.5" stroke={sahyadri.deep} strokeWidth="2" strokeLinecap="round" />
          <path d="M32 6.5h8l-2.2 3.2L40 13h-8z" fill={sahyadri.amber} />
          <path d="M8 54h48" stroke={sahyadri.deep} strokeWidth="2.2" strokeLinecap="round" />
        </SymbolFrame>
      );
  }
}

export function StepIcon({
  id,
  className,
}: {
  id: "documents" | "fee" | "apply";
  className?: string;
}) {
  switch (id) {
    case "documents":
      return (
        <SymbolFrame className={className}>
          <rect x="10" y="12" width="30" height="40" rx="2.4" fill={sahyadri.teal} />
          <rect x="18" y="8" width="32" height="42" rx="2.6" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="2.2" />
          <path d="M42 8v9h8" fill={sahyadri.amber} />
          <path d="M42 8v9h8" fill="none" stroke={sahyadri.deep} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 24h20M24 30.5h20M24 37h13" stroke={sahyadri.green} strokeWidth="2.2" strokeLinecap="round" />
        </SymbolFrame>
      );
    case "fee":
      return (
        <SymbolFrame className={className}>
          <circle cx="24" cy="36" r="16" fill={sahyadri.amber} stroke={sahyadri.earth} strokeWidth="2.2" />
          <circle cx="24" cy="36" r="11.5" fill="none" stroke={sahyadri.earth} strokeWidth="1.5" />
          <path
            d="M18.4 30.2h11.2M18.4 34.2h11.2M20.2 30.2c0 5.4 8.4 5.4 8.4 0M22.4 36.4 28.6 44"
            fill="none"
            stroke={sahyadri.deep}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="44" cy="22" r="12" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="2.2" />
          <path d="M44 16.2v6.2l4.4 2.6" fill="none" stroke={sahyadri.water} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="22" r="1.5" fill={sahyadri.green} />
        </SymbolFrame>
      );
    case "apply":
      return (
        <SymbolFrame className={className}>
          <rect x="6" y="14" width="22" height="30" rx="2.2" fill={sahyadri.paper} stroke={sahyadri.deep} strokeWidth="2.2" />
          <path d="M11 22h12M11 28h12M11 34h8" stroke={sahyadri.green} strokeWidth="2" strokeLinecap="round" />
          <path d="M30 29h11" stroke={sahyadri.amber} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M37.5 24.2 44.2 29 37.5 33.8" fill="none" stroke={sahyadri.amber} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M42 26 53 16l9 10v26H42z" fill={sahyadri.green} />
          <rect x="48" y="34" width="8" height="18" fill={sahyadri.earth} />
          <path d="M40 52h22" stroke={sahyadri.deep} strokeWidth="2.2" strokeLinecap="round" />
        </SymbolFrame>
      );
  }
}

export function WaterStepIcon({
  id,
  className,
}: {
  id: "plateau" | "rain" | "collection" | "tank" | "groundwater" | "benefit";
  className?: string;
}) {
  switch (id) {
    case "plateau":
      return (
        <SymbolFrame className={className}>
          <rect width="64" height="64" rx="8" fill={sahyadri.paper} />
          <circle cx="48" cy="14" r="6" fill={sahyadri.amber} />
          <path d="M4 34h18l8-10h16l8 10h6v22H4z" fill={sahyadri.earth} />
          <path d="M4 42h56v14H4z" fill={sahyadri.amber} opacity="0.35" />
          <path d="M12 46h10M28 50h12M44 45h8" stroke={sahyadri.deep} strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
          <path d="M18 38c2 4 1 8-1 12M36 36c1.5 5 0 9-2 13" fill="none" stroke={sahyadri.deep} strokeWidth="1.4" opacity="0.4" />
        </SymbolFrame>
      );
    case "rain":
      return (
        <SymbolFrame className={className}>
          <rect width="64" height="64" rx="8" fill={sahyadri.paper} />
          <path d="M18 24c0-6 5-10 11-10 2.2-4.4 8.4-6.2 12.6-3.4 2.2-3.6 8-3.4 10.2.4 4.2.2 7.2 3.6 7.2 7.6 0 4.2-3.4 7.4-7.6 7.4H22.4C19.4 26 18 24.4 18 24z" fill={sahyadri.water} />
          <path d="M22 34.5v8M30 33v10M38 34.5v8M46 33v10" stroke={sahyadri.teal} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M6 50h20l6-8h14l6 8h6v8H6z" fill={sahyadri.earth} />
        </SymbolFrame>
      );
    case "collection":
      return (
        <SymbolFrame className={className}>
          <rect width="64" height="64" rx="8" fill={sahyadri.paper} />
          <path d="M4 22 28 14l32 16v26H4z" fill={sahyadri.green} />
          <path d="M8 28c8 6 10 12 8 20M20 24c7 8 8 16 4 24M32 22c6 8 6 16 2 24" fill="none" stroke={sahyadri.teal} strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="47" cy="47" rx="13" ry="7" fill={sahyadri.water} />
          <path d="M38 45c5-2.4 16-2.4 20 1" fill="none" stroke={sahyadri.paper} strokeWidth="1.8" strokeLinecap="round" />
        </SymbolFrame>
      );
    case "tank":
      return (
        <SymbolFrame className={className}>
          <rect width="64" height="64" rx="8" fill={sahyadri.paper} />
          <path d="M4 28h56v8H4z" fill={sahyadri.green} />
          <ellipse cx="32" cy="36" rx="22" ry="10" fill={sahyadri.water} />
          <path d="M16 34c8-4 24-4 32 1" fill="none" stroke={sahyadri.teal} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M8 40c10 8 38 8 48 0l4 10c-12 8-44 8-56 0z" fill={sahyadri.earth} />
        </SymbolFrame>
      );
    case "groundwater":
      return (
        <SymbolFrame className={className}>
          <rect width="64" height="64" rx="8" fill={sahyadri.paper} />
          <ellipse cx="32" cy="16" rx="16" ry="6" fill={sahyadri.water} />
          <path d="M16 18c8 4 24 4 32 0" fill="none" stroke={sahyadri.teal} strokeWidth="1.8" />
          <path d="M24 24v8M32 23v10M40 24v8" stroke={sahyadri.teal} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22 34.5 24 38l2-3.5M30 35.5 32 39l2-3.5M38 34.5 40 38l2-3.5" fill={sahyadri.water} />
          <path d="M6 40h52v8H6z" fill={sahyadri.earth} />
          <path d="M6 48h52v10H6z" fill={sahyadri.green} />
          <path d="M10 53h44" stroke={sahyadri.water} strokeWidth="3" strokeLinecap="round" />
        </SymbolFrame>
      );
    case "benefit":
      return (
        <SymbolFrame className={className}>
          <rect width="64" height="64" rx="8" fill={sahyadri.paper} />
          <path d="M6 42h52v14H6z" fill={sahyadri.green} />
          <path d="M10 48h44" stroke={sahyadri.water} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M16 42V28M32 42V22M48 42V30" stroke={sahyadri.deep} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 32c-5-.4-7.4-3.2-7.6-6.2 3.6.6 5.8 2.6 7.6 5" fill={sahyadri.teal} />
          <path d="M16 30c4.6-.6 7.2-3.2 7.4-6.2-3.4.8-5.6 2.6-7.4 5" fill={sahyadri.green} />
          <path d="M32 26c-5.4-.4-8-3.4-8.2-6.6 3.8.7 6.2 2.8 8.2 5.4" fill={sahyadri.teal} />
          <path d="M32 24c5-.6 7.8-3.4 8-6.6-3.6.8-6 2.8-8 5.2" fill={sahyadri.green} />
          <path d="M48 34c-4.6-.4-6.8-3-7-5.8 3.2.6 5.2 2.4 7 4.6" fill={sahyadri.teal} />
          <path d="M48 32c4.2-.6 6.6-3 6.8-5.8-3 .8-5.2 2.4-6.8 4.6" fill={sahyadri.green} />
        </SymbolFrame>
      );
  }
}

export function CulturalBorder({ className }: { className?: string }) {
  const patternId = `nvgeom${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  return (
    <svg className={className} width="100%" height="16" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={patternId} width="32" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 2.2 21.2 8 16 13.8 10.8 8Z" fill="none" stroke="#047857" strokeWidth="1.15" />
          <circle cx="4" cy="8" r="1.15" fill="#B45309" />
          <circle cx="28" cy="8" r="1.15" fill="#B45309" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}
