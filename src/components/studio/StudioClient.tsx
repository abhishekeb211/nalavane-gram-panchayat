"use client";

import { useState } from "react";
import { CheckCircle2, Plus, Save } from "lucide-react";

interface TrRow {
  id: string;
  serial: number;
  titleMr: string;
  status: "published" | "partial" | "pending";
  lastUpdated: string | null;
}

export function StudioClient({ initialRows }: { initialRows: TrRow[] }) {
  const [rows, setRows] = useState(initialRows);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [noticeId, setNoticeId] = useState("");
  const [titleMr, setTitleMr] = useState("");
  const [summaryMr, setSummaryMr] = useState("");
  const [publishedOn, setPublishedOn] = useState("2026-12-31");

  const saveTransparency = async () => {
    setMessage(null);
    setError(null);
    const res = await fetch("/api/studio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        target: "transparency",
        items: rows.map((r) => ({ id: r.id, status: r.status, lastUpdated: r.lastUpdated })),
      }),
    });
    const data = await res.json();
    if (res.ok) setMessage(`GR १.४ पारदर्शकता फलक अद्ययावत झाला (${data.updatedAt}).`);
    else setError(data.error ?? "जतन करताना त्रुटी आली.");
  };

  const addNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    const res = await fetch("/api/studio", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ target: "notice", id: noticeId, titleMr, summaryMr, publishedOn }),
    });
    const data = await res.json();
    if (res.ok) {
      setMessage("नवीन अधिकृत सूचना यशस्वीरित्या जोडली गेली.");
      setNoticeId("");
      setTitleMr("");
      setSummaryMr("");
    } else {
      setError(data.error ?? "सूचना जोडताना त्रुटी आली.");
    }
  };

  return (
    <div className="space-y-8">
      {message ? (
        <div className="flex items-center gap-2 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-sm font-bold text-[#065F46]">
          <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          <span>{message}</span>
        </div>
      ) : null}
      {error ? (
        <div className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-sm font-bold text-[#991B1B]">{error}</div>
      ) : null}

      <section className="sm-card space-y-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-[#0F172A]">GR १.४ पारदर्शकता फलक अद्यतन</h2>
          <button
            type="button"
            onClick={saveTransparency}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#047857] px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#065F46]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>बदल जतन करा</span>
          </button>
        </div>

        <ul className="space-y-2.5">
          {rows.map((r, idx) => (
            <li key={r.id} className="grid gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 sm:grid-cols-[1fr_170px_160px] sm:items-center">
              <div className="text-sm font-bold text-[#0F172A]">
                {r.serial}. {r.titleMr}
              </div>
              <select
                value={r.status}
                onChange={(e) => {
                  const val = e.target.value as TrRow["status"];
                  setRows((prev) => prev.map((x, i) => (i === idx ? { ...x, status: val } : x)));
                }}
                aria-label={`${r.titleMr} स्थिती`}
                className="min-h-[40px] rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs font-bold text-[#0F172A]"
              >
                <option value="published">प्रसिद्ध (Published)</option>
                <option value="partial">आंशिक (Partial)</option>
                <option value="pending">येणे बाकी (Pending)</option>
              </select>
              <input
                type="date"
                value={r.lastUpdated ?? ""}
                onChange={(e) => {
                  const val = e.target.value || null;
                  setRows((prev) => prev.map((x, i) => (i === idx ? { ...x, lastUpdated: val } : x)));
                }}
                aria-label={`${r.titleMr} दिनांक`}
                className="min-h-[40px] rounded-xl border border-[#CBD5E1] bg-white px-3 text-xs text-[#0F172A]"
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="sm-card space-y-4 p-6">
        <h2 className="text-xl font-bold text-[#0F172A]">नवीन अधिकृत सूचना जोडा</h2>
        <form onSubmit={addNotice} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              required
              value={noticeId}
              onChange={(e) => setNoticeId(e.target.value)}
              placeholder="ओळख (slug उदा. gramsabha-jan-2027)"
              className="min-h-[44px] rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#0F172A]"
            />
            <input
              required
              type="date"
              value={publishedOn}
              onChange={(e) => setPublishedOn(e.target.value)}
              className="min-h-[44px] rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#0F172A]"
            />
          </div>
          <input
            required
            value={titleMr}
            onChange={(e) => setTitleMr(e.target.value)}
            placeholder="सूचनेचे शीर्षक (मराठी)"
            className="min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 text-sm text-[#0F172A]"
          />
          <textarea
            required
            rows={3}
            value={summaryMr}
            onChange={(e) => setSummaryMr(e.target.value)}
            placeholder="सूचनेचा सारांश व तपशील (मराठी)"
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0F172A]"
          />
          <button
            type="submit"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#047857] px-6 py-2 text-sm font-bold text-white shadow-sm hover:bg-[#065F46]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>सूचना प्रसिद्ध करा</span>
          </button>
        </form>
      </section>
    </div>
  );
}
