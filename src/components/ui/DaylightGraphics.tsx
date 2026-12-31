import {
  Baby,
  Building2,
  ClipboardList,
  Droplets,
  FileBadge2,
  FileCheck2,
  HeartHandshake,
  Home,
  Landmark,
  ReceiptText,
  ScrollText,
  ShieldCheck,
  Sprout,
  Users,
} from "lucide-react";

export function TopographicBackdrop({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 460"
      fill="none"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="topo-stroke-a" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.14" />
        </linearGradient>
        <linearGradient id="topo-stroke-b" x1="0" y1="0" x2="1440" y2="460" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <path d="M-80 340C140 240 310 380 540 280C780 175 940 310 1160 220C1320 155 1410 190 1540 120" stroke="url(#topo-stroke-a)" strokeWidth="1.5" />
      <path d="M-60 390C160 295 340 420 580 325C820 230 980 355 1210 265C1360 205 1430 235 1540 175" stroke="url(#topo-stroke-b)" strokeWidth="1.25" />
      <path d="M-100 280C120 185 280 320 510 215C740 110 920 250 1140 155C1300 90 1400 130 1540 60" stroke="url(#topo-stroke-a)" strokeWidth="1.25" />
      <path d="M-40 180C160 110 320 225 560 120C790 25 990 145 1220 75C1350 35 1440 70 1520 20" stroke="url(#topo-stroke-b)" strokeWidth="1" strokeDasharray="6 8" />
      <circle cx="1160" cy="140" r="140" fill="#38BDF8" fillOpacity="0.06" />
      <circle cx="180" cy="95" r="120" fill="#34D399" fillOpacity="0.06" />
      <circle cx="760" cy="360" r="110" fill="#FBBF24" fillOpacity="0.04" />
    </svg>
  );
}

export function WaveDivider({
  flip = false,
  fill = "#f8fafc",
  className = "",
}: {
  flip?: boolean;
  fill?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 48"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-7 w-full sm:h-10 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        d="M0 24C180 48 360 48 540 28C720 8 900 -4 1080 18C1260 40 1350 38 1440 22V48H0V24Z"
        fill={fill}
      />
    </svg>
  );
}

export function SahyadriFooterRidge({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 64"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block h-10 w-full sm:h-14 ${className}`}
    >
      <path
        d="M0 44C140 26 240 14 380 28C510 40 650 8 810 22C970 36 1090 12 1240 24C1330 32 1390 40 1440 34V64H0V44Z"
        fill="#E0F2FE"
      />
      <path
        d="M0 48C160 36 310 52 480 34C650 16 790 48 960 32C1120 16 1280 46 1440 38V64H0V48Z"
        fill="#D1FAE5"
        fillOpacity="0.7"
      />
      <path
        d="M0 54C220 42 420 58 680 46C920 36 1160 56 1440 48V64H0V54Z"
        fill="#F1F5F9"
      />
    </svg>
  );
}

type BadgeStyle = {
  cls: string;
  Icon: typeof FileCheck2;
};

const SERVICE_BADGES: Record<string, BadgeStyle> = {
  "birth-certificate": { cls: "bg-[#ECFDF5] text-[#047857] ring-1 ring-[#A7F3D0]", Icon: Baby },
  "death-certificate": { cls: "bg-[#F1F5F9] text-[#334155] ring-1 ring-[#CBD5E1]", Icon: ScrollText },
  "marriage-registration": { cls: "bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#FDBA74]", Icon: HeartHandshake },
  "no-dues-certificate": { cls: "bg-[#ECFDF5] text-[#047857] ring-1 ring-[#A7F3D0]", Icon: FileCheck2 },
  "namuna-8": { cls: "bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#BAE6FD]", Icon: ReceiptText },
  "destitute-certificate": { cls: "bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#FDE68A]", Icon: ShieldCheck },
  "residence-certificate": { cls: "bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#BAE6FD]", Icon: Home },
  "bpl-certificate": { cls: "bg-[#F5F3FF] text-[#6D28D9] ring-1 ring-[#DDD6FE]", Icon: Users },
  "water-connection": { cls: "bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#BAE6FD]", Icon: Droplets },
  "schemes": { cls: "bg-[#ECFDF5] text-[#047857] ring-1 ring-[#A7F3D0]", Icon: Sprout },
  "building-permission": { cls: "bg-[#FFF7ED] text-[#C2410C] ring-1 ring-[#FDBA74]", Icon: Building2 },
  "trade-license": { cls: "bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#FDE68A]", Icon: Landmark },
  "land-record": { cls: "bg-[#ECFDF5] text-[#047857] ring-1 ring-[#A7F3D0]", Icon: ClipboardList },
};

const FALLBACK_BADGE: BadgeStyle = {
  cls: "bg-[#E0F2FE] text-[#0369A1] ring-1 ring-[#BAE6FD]",
  Icon: FileBadge2,
};

export function ServiceIconBadge({
  id,
  size = "md",
}: {
  id: string;
  size?: "sm" | "md";
}) {
  const { cls, Icon } = SERVICE_BADGES[id] ?? FALLBACK_BADGE;
  const dims = size === "sm" ? "h-9 w-9 rounded-xl" : "h-11 w-11 rounded-2xl";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className={`inline-flex shrink-0 items-center justify-center ${dims} ${cls}`} aria-hidden="true">
      <Icon className={iconSize} />
    </span>
  );
}

import { Camera, CreditCard, HeartPulse } from "lucide-react";

export function DocumentIcon({ text }: { text: string }) {
  const t = text.toLowerCase();
  if (t.includes("आधार") || t.includes("ओळख") || t.includes("मतदान") || t.includes("id") || t.includes("aadhaar") || t.includes("voter")) {
    return (
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#047857]" aria-hidden="true">
        <CreditCard className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (t.includes("रेशन") || t.includes("पत्ता") || t.includes("लाईट") || t.includes("ration") || t.includes("address") || t.includes("light")) {
    return (
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#E0F2FE] text-[#0369A1]" aria-hidden="true">
        <Home className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (t.includes("दवाखान") || t.includes("जन्म") || t.includes("मृत्यू") || t.includes("hospital") || t.includes("birth") || t.includes("death")) {
    return (
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#C2410C]" aria-hidden="true">
        <HeartPulse className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (t.includes("लग्न") || t.includes("विवाह") || t.includes("marriage")) {
    return (
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#C2410C]" aria-hidden="true">
        <HeartHandshake className="h-3.5 w-3.5" />
      </span>
    );
  }
  if (t.includes("फोटो") || t.includes("photo")) {
    return (
      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#6D28D9]" aria-hidden="true">
        <Camera className="h-3.5 w-3.5" />
      </span>
    );
  }
  return (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] text-[#047857]" aria-hidden="true">
      <FileCheck2 className="h-3.5 w-3.5" />
    </span>
  );
}
