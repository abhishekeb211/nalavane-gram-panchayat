import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getTransparency } from "@/data/loaders";
import { StudioClient } from "@/components/studio/StudioClient";
import { NalavaneEmblem } from "@/components/ui/NalavaneEmblem";

export default function StudioPage() {
  const tr = getTransparency();
  const initialRows = tr.items.map((i) => ({
    id: i.id,
    serial: i.serial,
    titleMr: i.title.mr,
    status: i.status,
    lastUpdated: i.lastUpdated,
  }));

  return (
    <div className="sm-container max-w-4xl space-y-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <NalavaneEmblem className="h-10 w-10" />
          <div>
            <h1 className="text-2xl font-bold text-[#0F172A]">नळवणे ऑपरेटर स्टुडिओ</h1>
            <p className="text-xs text-[#334155]">
              स्थानिक (Development) मोडमध्ये GR १.४ फलक व अधिकृत सूचना दरमहा अद्ययावत करा.
            </p>
          </div>
        </div>
        <Link
          href="/"
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white px-4 text-xs font-bold text-[#0F172A] shadow-sm hover:border-[#047857] hover:bg-[#ECFDF5]"
        >
          <ArrowLeft className="h-4 w-4 text-[#047857]" aria-hidden="true" />
          <span>मुख्य संकेतस्थळ पहा</span>
        </Link>
      </div>

      <StudioClient initialRows={initialRows} />
    </div>
  );
}
