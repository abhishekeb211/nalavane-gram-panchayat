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

const stroke24 = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const stroke64 = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.25,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const accent = {
  fill: "var(--teal)",
  fillOpacity: 0.28,
  stroke: "none",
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
  return <rect {...stroke24} x="6" y="3" width="12" height="18" rx="1.5" />;
}

function Sprout({ at }: { at: "page" | "folder" }) {
  const stem = at === "page" ? "M12 17.5V13.1" : "M12 16.6V12.8";
  const left = at === "page" ? "M12 14.8 9.3 12.2" : "M12 14.2 9.8 12";
  const right = at === "page" ? "M12 14 14.8 11.1" : "M12 13.5 14.4 11.2";
  return (
    <>
      <path {...stroke24} d={stem} />
      <path {...stroke24} d={left} />
      <path {...stroke24} d={right} />
    </>
  );
}

export function ServiceIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case "birth-certificate":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M12 14.8c-1.8-.2-2.8-1.2-2.9-2.4 1.4.3 2.2 1 2.9 1.9.7-.9 1.5-1.6 2.9-1.9-.1 1.2-1.1 2.2-2.9 2.4z" />
          <DocumentSheet />
          <path {...stroke24} d="M14 3.4V8h4.4" />
          <Sprout at="page" />
        </IconFrame>
      );
    case "death-certificate":
      return (
        <IconFrame className={className}>
          <circle {...accent} cx="12" cy="13.5" r="2.15" />
          <DocumentSheet />
          <path {...stroke24} d="M14 3.4V8h4.4" />
          <circle {...stroke24} cx="12" cy="13.5" r="2.15" />
          <path {...stroke24} d="M9.2 17.5h5.6" />
        </IconFrame>
      );
    case "marriage-registration":
      return (
        <IconFrame className={className}>
          <circle {...accent} cx="12" cy="12.4" r="2.1" />
          <circle {...stroke24} cx="8" cy="6.6" r="1.85" />
          <circle {...stroke24} cx="16" cy="6.6" r="1.85" />
          <path {...stroke24} d="M5 19.2c.3-6 1.35-9.2 2.55-9.2s2.2 3.2 2.55 9.2" />
          <path {...stroke24} d="M13.9 19.2c.3-6 1.35-9.2 2.55-9.2s2.2 3.2 2.55 9.2" />
          <path {...stroke24} d="M10.4 12.2c.6.8 1.1 1.2 1.6 1.2s1-.4 1.6-1.2" />
        </IconFrame>
      );
    case "no-dues":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M9.1 12.6 11 14.5 15.2 10.1 16.2 11.1 11 16.4 8.1 13.6z" />
          <rect {...stroke24} x="6" y="5.4" width="12" height="14.4" rx="1.4" />
          <path {...stroke24} d="M9.2 5.5V4.2a1 1 0 0 1 1-1h3.6a1 1 0 0 1 1 1v1.3" />
          <path {...stroke24} d="M8.8 12.5 11 14.7 15.5 9.8" />
        </IconFrame>
      );
    case "namuna-8":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M10.7 15.1h2.6v4.5h-2.6z" />
          <path {...stroke24} d="M3.8 11.2 12 4.2l8.2 7" />
          <path {...stroke24} d="M6.4 10.5V19.6h11.2V10.5" />
          <path {...stroke24} d="M10.7 19.6v-4.5h2.6v4.5" />
        </IconFrame>
      );
    case "niradhar":
      return (
        <IconFrame className={className}>
          <circle {...accent} cx="12" cy="6.3" r="2.05" />
          <circle {...stroke24} cx="12" cy="6.3" r="2.05" />
          <path {...stroke24} d="M12 8.7v5.2" />
          <path {...stroke24} d="M8.2 12.2h7.6" />
          <path {...stroke24} d="M12 13.9 9.3 19.5" />
          <path {...stroke24} d="M12 13.9 14.7 19.5" />
        </IconFrame>
      );
    case "bpl":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M12 15.4c-2.8-.1-4.4-1.5-4.6-3.3 2.2.5 3.6 1.5 4.6 2.7z" />
          <path {...stroke24} d="M12 19.2V10.4" />
          <path {...stroke24} d="M12 15.4c-2.8-.1-4.4-1.5-4.6-3.3 2.2.5 3.6 1.5 4.6 2.7" />
          <path {...stroke24} d="M12 12.8c2.6-.2 4.2-1.6 4.4-3.4-2 .5-3.4 1.5-4.4 2.8" />
          <path {...stroke24} d="M7.6 19.5h8.8" />
        </IconFrame>
      );
    case "local-certificates":
      return (
        <IconFrame className={className}>
          <rect {...accent} x="8.4" y="7.2" width="11.2" height="13.4" rx="1.2" />
          <rect {...stroke24} x="4.2" y="3.2" width="11.2" height="13.4" rx="1.2" />
          <rect {...stroke24} x="8.4" y="7.2" width="11.2" height="13.4" rx="1.2" />
        </IconFrame>
      );
    case "schemes":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M12 14.2c-1.6-.2-2.5-1.1-2.6-2.2 1.2.2 2 .9 2.6 1.7.6-.8 1.4-1.5 2.6-1.7-.1 1.1-1 2-2.6 2.2z" />
          <path {...stroke24} d="M4 8.6h5.1l1.4-2.3h8.6a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V8.6z" />
          <Sprout at="folder" />
        </IconFrame>
      );
    default:
      return (
        <IconFrame className={className}>
          <path {...accent} d="M14 3.4 18.4 8H14z" />
          <DocumentSheet />
          <path {...stroke24} d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" />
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
          <circle {...accent} cx="12" cy="6.2" r="1.9" />
          <circle {...stroke24} cx="12" cy="6.2" r="1.9" />
          <path {...stroke24} d="M9.4 19.2c.35-5.4 1.25-9.2 2.6-9.2s2.25 3.8 2.6 9.2" />
          <circle {...stroke24} cx="6.4" cy="9.6" r="1.35" />
          <path {...stroke24} d="M4.2 19.2c.25-4.6 1-6.6 2.05-6.6s1.8 2 2.05 6.6" />
          <circle {...stroke24} cx="17.6" cy="9.6" r="1.35" />
          <path {...stroke24} d="M15.5 19.2c.25-4.6 1-6.6 2.05-6.6s1.8 2 2.05 6.6" />
        </IconFrame>
      );
    case "tanks":
      return (
        <IconFrame className={className}>
          <ellipse {...accent} cx="12" cy="15.6" rx="5.4" ry="2.2" />
          <path {...stroke24} d="M6.2 14.2C7.5 10.6 9.3 8.8 12 8.8s4.5 1.8 5.8 5.4" />
          <path {...stroke24} d="M3.8 14.2h16.4" />
          <path {...stroke24} d="M5.2 14.4c.7 2.8 3 4.4 6.8 4.4s6.1-1.6 6.8-4.4" />
        </IconFrame>
      );
    case "irrigation":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M8 12.4c.85 0 1.45.75 1.45 1.55 0 1.1-1.45 2.45-1.45 2.45S6.55 15.05 6.55 13.95c0-.8.6-1.55 1.45-1.55z" />
          <path {...stroke24} d="M3.5 7.4h17" />
          <path {...stroke24} d="M8 7.4v3" />
          <path {...stroke24} d="M16 7.4v3" />
          <path {...stroke24} d="M8 12.3c.9 0 1.55.8 1.55 1.65 0 1.2-1.55 2.6-1.55 2.6S6.45 15.15 6.45 13.95c0-.85.65-1.65 1.55-1.65z" />
          <path {...stroke24} d="M16 12.3c.9 0 1.55.8 1.55 1.65 0 1.2-1.55 2.6-1.55 2.6s-1.55-1.4-1.55-2.6c0-.85.65-1.65 1.55-1.65z" />
        </IconFrame>
      );
    case "soil":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M4.7 10.4c2.5.9 4.3-.5 6.8.4 2.3.8 4.1-.6 5.5.2 1.1.6 1.7.7 2.3.3v3.1c-2.4.8-4.6-.7-7.2.3-2.4.9-4.3-.5-5.8.2-.8.4-1.4.5-1.6.2z" />
          <path {...stroke24} d="M4.5 5.8h15v13.2h-15z" />
          <path {...stroke24} d="M4.5 10.2c2.6 1 4.4-.6 7 .4 2.4.9 4.2-.7 5.6.2 1.2.7 1.8.8 2.4.3" />
          <path {...stroke24} d="M4.5 14.6c2.4.8 4.6-.7 7.2.3 2.4.9 4.3-.5 5.8.2.8.4 1.4.5 2 .2" />
        </IconFrame>
      );
    case "crop":
      return (
        <IconFrame className={className}>
          <path {...accent} d="M12 13c-2.2-.2-3.4-1.4-3.5-2.8 1.6.3 2.6 1.2 3.5 2.2z" />
          <path {...stroke24} d="M6.6 18.6V12" />
          <path {...stroke24} d="M12 18.6V8.6" />
          <path {...stroke24} d="M17.4 18.6V11.4" />
          <path {...stroke24} d="M12 13c-2.2-.2-3.4-1.4-3.5-2.8 1.6.3 2.6 1.2 3.5 2.2" />
          <path {...stroke24} d="M12 11.4c2-.3 3.2-1.4 3.3-2.8-1.5.4-2.5 1.2-3.3 2.2" />
          <path {...stroke24} d="M4.6 18.8h14.8" />
        </IconFrame>
      );
    case "pin":
      return (
        <IconFrame className={className}>
          <circle {...accent} cx="12" cy="11" r="2" />
          <path {...stroke24} d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
          <circle {...stroke24} cx="12" cy="11" r="2" />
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
      width="24"
      height="24"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      {kind === "sabha" ? (
        <>
          <path {...accent} d="M5.2 6.4h13.6v3.2H5.2z" />
          <rect {...stroke24} x="4.4" y="5.6" width="15.2" height="14.2" rx="1.6" />
          <path {...stroke24} d="M4.4 9.8h15.2" />
          <path {...stroke24} d="M8.4 3.8v3.6M15.6 3.8v3.6" />
          <circle {...stroke24} cx="8.6" cy="13.4" r="0.85" />
          <circle {...stroke24} cx="12" cy="13.4" r="0.85" />
          <circle {...stroke24} cx="15.4" cy="13.4" r="0.85" />
          <circle {...stroke24} cx="8.6" cy="16.8" r="0.85" />
          <circle {...stroke24} cx="12" cy="16.8" r="0.85" />
        </>
      ) : kind === "notice" ? (
        <>
          <path {...accent} d="M10.4 16.6c.3 1.3 1 2 1.6 2s1.3-.7 1.6-2z" />
          <path
            {...stroke24}
            d="M12 5.2c-3.2 0-5.1 2.2-5.1 5.4v3.1L5.2 16.2h13.6l-1.7-2.5v-3.1c0-3.2-1.9-5.4-5.1-5.4z"
          />
          <path {...stroke24} d="M10.4 16.2c.3 1.3 1 2 1.6 2s1.3-.7 1.6-2" />
          <path {...stroke24} d="M12 5.2V3.8" />
        </>
      ) : kind === "work" ? (
        <>
          <path {...accent} d="M10.4 11.2h3.2l.7 2.2h-4.6z" />
          <path {...stroke24} d="M4.2 19.2 10.2 6.6h3.6L19.8 19.2" />
          <path {...stroke24} d="M12 8.4v1.8M12 12.2v1.8M12 16v1.8" />
          <path {...stroke24} d="M3.2 19.4h17.6" />
        </>
      ) : (
        <>
          <path {...accent} d="M14.2 4.2 17.6 7.6h-3.4z" />
          <path {...stroke24} d="M6.6 4.2h7.6L17.6 7.6v12.2H6.6z" />
          <path {...stroke24} d="M14.2 4.2v3.4h3.4" />
          <path {...stroke24} d="M9.2 11.2h5.6M9.2 14h5.6M9.2 16.8h3.6" />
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
          <circle {...accent} cx="42" cy="44" r="8" />
          <rect {...stroke64} x="12" y="8" width="34" height="46" rx="3" />
          <path {...stroke64} d="M38 8v10h10" />
          <path {...stroke64} d="M18 24h22M18 30h22M18 36h14" />
          <circle {...stroke64} cx="42" cy="44" r="8" />
          <path {...stroke64} d="M38.6 44.2 41 46.6 46 41.2" />
          <path {...stroke64} d="M38.2 51.2 36 57.4l6-2.4 6 2.4-2.2-6.2" />
        </SymbolFrame>
      );
    case "notices":
      return (
        <SymbolFrame className={className}>
          <path {...accent} d="M26.2 43.4c.8 3.4 2.8 5.2 5.8 5.2s5-1.8 5.8-5.2z" />
          <path
            {...stroke64}
            d="M32 12c-8.4 0-13.4 5.8-13.4 14.2v8.2L13 42.6h38l-5.6-8.2v-8.2C45.4 17.8 40.4 12 32 12z"
          />
          <path {...stroke64} d="M32 12V8.2" />
          <circle {...stroke64} cx="32" cy="6.6" r="1.8" />
          <path {...stroke64} d="M26.4 42.6c.7 3.6 2.7 5.6 5.6 5.6s4.9-2 5.6-5.6" />
          <rect {...stroke64} x="40" y="18" width="14" height="18" rx="1.6" />
          <path {...stroke64} d="M43 24h8M43 28.5h8M43 33h5" />
        </SymbolFrame>
      );
    case "portal":
      return (
        <SymbolFrame className={className}>
          <path {...accent} d="M10 16.2A3.2 3.2 0 0 1 13.2 13h37.6A3.2 3.2 0 0 1 54 16.2V24H10z" />
          <rect {...stroke64} x="8" y="12" width="48" height="40" rx="4" />
          <path {...stroke64} d="M8 24h48" />
          <circle {...stroke64} cx="15" cy="18" r="1.6" />
          <circle {...stroke64} cx="21" cy="18" r="1.6" />
          <circle {...stroke64} cx="27" cy="18" r="1.6" />
          <path {...stroke64} d="M14 32h22M14 38h16" />
          <rect {...stroke64} x="36" y="32" width="14" height="12" rx="2" />
          <path {...stroke64} d="M40 38h6M43.2 35.4 46.2 38 43.2 40.6" />
        </SymbolFrame>
      );
    case "office":
      return (
        <SymbolFrame className={className}>
          <path {...accent} d="M32 6.6h8.4l-2.2 3.2 2.2 3.2H32z" />
          <path {...stroke64} d="M8 30 32 12l24 18" />
          <path {...stroke64} d="M12 29.5h40V54H12z" />
          <path {...stroke64} d="M27 54V38h10v16" />
          <rect {...stroke64} x="16.5" y="35" width="8" height="8" rx="1" />
          <rect {...stroke64} x="39.5" y="35" width="8" height="8" rx="1" />
          <path {...stroke64} d="M32 12V6.6" />
          <path {...stroke64} d="M32 6.6h8.4l-2.2 3.2 2.2 3.2H32" />
          <path {...stroke64} d="M8 54h48" />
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
          <rect {...accent} x="10" y="14" width="28" height="38" rx="2.4" />
          <rect {...stroke64} x="10" y="14" width="28" height="38" rx="2.4" />
          <rect {...stroke64} x="18" y="8" width="32" height="42" rx="2.6" />
          <path {...stroke64} d="M42 8v9h8" />
          <path {...stroke64} d="M24 24h20M24 30.5h20M24 37h13" />
        </SymbolFrame>
      );
    case "fee":
      return (
        <SymbolFrame className={className}>
          <circle {...accent} cx="24" cy="36" r="16" />
          <circle {...stroke64} cx="24" cy="36" r="16" />
          <circle {...stroke64} cx="24" cy="36" r="11.5" />
          <path {...stroke64} d="M18.4 30.2h11.2M18.4 34.2h11.2M20.2 30.2c0 5.4 8.4 5.4 8.4 0M22.4 36.4 28.6 44" />
          <circle {...stroke64} cx="44" cy="22" r="12" />
          <path {...stroke64} d="M44 16.2v6.2l4.4 2.6" />
          <circle {...stroke64} cx="44" cy="22" r="1.4" />
        </SymbolFrame>
      );
    case "apply":
      return (
        <SymbolFrame className={className}>
          <path {...accent} d="M42 26.2 53 16.4l8.6 9.6v8.4H42z" />
          <rect {...stroke64} x="6" y="14" width="22" height="30" rx="2.2" />
          <path {...stroke64} d="M11 22h12M11 28h12M11 34h8" />
          <path {...stroke64} d="M30 29h11" />
          <path {...stroke64} d="M37.5 24.2 44.2 29 37.5 33.8" />
          <path {...stroke64} d="M42 26 53 16l9 10v26H42z" />
          <path {...stroke64} d="M48 52V34h8v18" />
          <path {...stroke64} d="M40 52h22" />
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
          <circle {...accent} cx="48" cy="16" r="6" />
          <circle {...stroke64} cx="48" cy="16" r="6" />
          <path {...stroke64} d="M6 40h16l8-12h14l8 12h6" />
          <path {...stroke64} d="M6 40v12h52V40" />
          <path {...stroke64} d="M12 46h10M28 50h12M44 46h8" />
          <path {...stroke64} d="M18 42c1.6 3.2.8 6.4-.6 9.2M36 41c1.2 3.6.2 7-1.4 10" />
        </SymbolFrame>
      );
    case "rain":
      return (
        <SymbolFrame className={className}>
          <path
            {...accent}
            d="M18 26c0-5.4 4.6-9.2 10.2-9.2 2-4 7.8-5.6 11.6-3.1 2-3.3 7.4-3.1 9.4.4 3.8.2 6.6 3.3 6.6 7 0 3.8-3.1 6.7-7 6.7H22.6C19.6 27.8 18 26.4 18 26z"
          />
          <path
            {...stroke64}
            d="M18 26c0-5.4 4.6-9.2 10.2-9.2 2-4 7.8-5.6 11.6-3.1 2-3.3 7.4-3.1 9.4.4 3.8.2 6.6 3.3 6.6 7 0 3.8-3.1 6.7-7 6.7H22.6C19.6 27.8 18 26.4 18 26z"
          />
          <path {...stroke64} d="M22 36v8M30 34.5v10M38 36v8M46 34.5v10" />
          <path {...stroke64} d="M8 52h18l6-8h12l6 8h6" />
        </SymbolFrame>
      );
    case "collection":
      return (
        <SymbolFrame className={className}>
          <ellipse {...accent} cx="46" cy="46" rx="12" ry="6.2" />
          <path {...stroke64} d="M6 24 28 14l30 16" />
          <path {...stroke64} d="M10 30c7 6 9 12 7 18M22 26c6 7 7 14 4 20M34 24c5 7 5 14 2 20" />
          <ellipse {...stroke64} cx="46" cy="46" rx="12" ry="6.2" />
          <path {...stroke64} d="M38 44.4c4.4-2.2 14.4-2.2 18 .8" />
        </SymbolFrame>
      );
    case "tank":
      return (
        <SymbolFrame className={className}>
          <ellipse {...accent} cx="32" cy="34" rx="20" ry="8.5" />
          <path {...stroke64} d="M6 28h52" />
          <ellipse {...stroke64} cx="32" cy="34" rx="20" ry="8.5" />
          <path {...stroke64} d="M16 32.4c7-3.4 22-3.4 30 .8" />
          <path {...stroke64} d="M10 38c9 8 35 8 44 0l3 10c-11 7-39 7-50 0z" />
        </SymbolFrame>
      );
    case "groundwater":
      return (
        <SymbolFrame className={className}>
          <path {...accent} d="M10 50h44v6H10z" />
          <ellipse {...stroke64} cx="32" cy="16" rx="16" ry="6" />
          <path {...stroke64} d="M16 18c8 4 24 4 32 0" />
          <path {...stroke64} d="M24 24v8M32 23v10M40 24v8" />
          <path {...stroke64} d="M22 34.5 24 38l2-3.5M30 35.5 32 39l2-3.5M38 34.5 40 38l2-3.5" />
          <path {...stroke64} d="M8 42h48M8 50h48M8 56h48" />
        </SymbolFrame>
      );
    case "benefit":
      return (
        <SymbolFrame className={className}>
          <path {...accent} d="M32 26c-5.2-.4-7.6-3.2-7.8-6.2 3.6.6 5.8 2.6 7.8 5.2z" />
          <path {...stroke64} d="M8 44h48" />
          <path {...stroke64} d="M16 44V30M32 44V22M48 44V32" />
          <path {...stroke64} d="M16 34c-4.6-.4-6.8-3-7-5.8 3.2.6 5.2 2.4 7 4.6" />
          <path {...stroke64} d="M16 32c4.2-.6 6.6-3 6.8-5.8-3 .8-5.2 2.4-6.8 4.6" />
          <path {...stroke64} d="M32 26c-5.2-.4-7.6-3.2-7.8-6.2 3.6.6 5.8 2.6 7.8 5.2" />
          <path {...stroke64} d="M32 24c4.8-.6 7.4-3.2 7.6-6.2-3.4.8-5.6 2.6-7.6 5" />
          <path {...stroke64} d="M48 36c-4.2-.4-6.2-2.8-6.4-5.2 3 .5 4.8 2.2 6.4 4.2" />
          <path {...stroke64} d="M48 34c3.8-.5 6-2.6 6.2-5.2-2.8.7-4.8 2.2-6.2 4.2" />
          <path {...stroke64} d="M10 50h44" />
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
