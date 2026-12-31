import { localePath } from "@/i18n/config";

export default function NotFound() {
  return (
    <div className="sm-container py-24 text-center">
      <div className="font-display text-5xl text-[#047857]">४०४ · 404</div>
      <p className="mt-3 text-base text-[#334155]">
        हे पान उपलब्ध नाही / The requested page could not be found.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <a
          href={localePath("mr", "/")}
          className="inline-flex min-h-[48px] items-center rounded-full bg-[#047857] px-6 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#065F46]"
        >
          मुख्यपृष्ठ (मराठी)
        </a>
        <a
          href={localePath("en", "/")}
          className="inline-flex min-h-[48px] items-center rounded-full border border-[#CBD5E1] bg-white px-6 py-2.5 text-sm font-bold text-[#0F172A] shadow-sm hover:border-[#047857] hover:bg-[#ECFDF5]"
        >
          Home (English)
        </a>
      </div>
    </div>
  );
}
