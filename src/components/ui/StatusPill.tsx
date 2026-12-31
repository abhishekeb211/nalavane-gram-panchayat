import { AlertTriangle, CheckCircle2, Clock, Droplets, FileText, Info, XCircle } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/mr";

export type PillKind =
  | "published"
  | "partial"
  | "pending"
  | "planned"
  | "ongoing"
  | "completed"
  | "brief"
  | "ok"
  | "partialWater"
  | "noWater";

const STYLE: Record<PillKind, { cls: string; Icon: typeof CheckCircle2 }> = {
  published: { cls: "bg-[#ECFDF5] text-[#065F46] ring-1 ring-[#A7F3D0]", Icon: CheckCircle2 },
  completed: { cls: "bg-[#ECFDF5] text-[#065F46] ring-1 ring-[#A7F3D0]", Icon: CheckCircle2 },
  ok: { cls: "bg-[#ECFDF5] text-[#065F46] ring-1 ring-[#A7F3D0]", Icon: Droplets },
  partial: { cls: "bg-[#FEF3C7] text-[#92400E] ring-1 ring-[#FDE68A]", Icon: Info },
  partialWater: { cls: "bg-[#FFF7ED] text-[#9A3412] ring-1 ring-[#FDBA74]", Icon: AlertTriangle },
  planned: { cls: "bg-[#E0F2FE] text-[#075985] ring-1 ring-[#BAE6FD]", Icon: Clock },
  ongoing: { cls: "bg-[#0369A1] text-white", Icon: Clock },
  pending: { cls: "bg-[#FFF7ED] text-[#9A3412] ring-1 ring-[#FDBA74]", Icon: Clock },
  noWater: { cls: "bg-[#FEF2F2] text-[#991B1B] ring-1 ring-[#FECACA]", Icon: XCircle },
  brief: { cls: "bg-[#F1F5F9] text-[#0F172A] ring-1 ring-[#CBD5E1]", Icon: FileText },
};

export function StatusPill({
  kind,
  dict,
  label,
}: {
  kind: PillKind;
  dict: Dictionary;
  label?: string;
}) {
  const { cls, Icon } = STYLE[kind];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold leading-none whitespace-nowrap ${cls}`}>
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label ?? dict.status[kind]}</span>
    </span>
  );
}
