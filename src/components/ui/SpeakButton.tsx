"use client";

import { useEffect, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import type { Locale } from "@/i18n/config";

export function SpeakButton({
  text,
  lang,
  listenLabel,
  stopLabel,
  className = "",
}: {
  text: string;
  lang: Locale;
  listenLabel: string;
  stopLabel: string;
  className?: string;
}) {
  const [speaking, setSpeaking] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const toggle = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setUnavailable(true);
      return;
    }
    const synth = window.speechSynthesis;
    if (speaking) {
      synth.cancel();
      setSpeaking(false);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const targetLang = lang === "mr" ? "mr-IN" : "en-IN";
    utterance.lang = targetLang;
    utterance.rate = 0.9;

    const voices = synth.getVoices();
    const preferred =
      voices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase()) ??
      (lang === "mr"
        ? voices.find((v) => v.lang.toLowerCase().startsWith("mr") || v.lang.toLowerCase().startsWith("hi"))
        : voices.find((v) => v.lang.toLowerCase().startsWith("en")));
    if (preferred) utterance.voice = preferred;

    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => {
      setSpeaking(false);
      setUnavailable(true);
    };
    setUnavailable(false);
    setSpeaking(true);
    synth.speak(utterance);
  };

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={speaking}
        data-testid="speak-btn"
        className={`inline-flex min-h-[44px] items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold shadow-sm transition ${
          speaking
            ? "border-[#C2410C] bg-[#C2410C] text-white"
            : "border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1] hover:border-[#0369A1] hover:bg-[#E0F2FE]"
        } ${className}`}
      >
        {speaking ? (
          <Square className="h-4 w-4 fill-current" aria-hidden="true" />
        ) : (
          <Volume2 className="h-4 w-4" aria-hidden="true" />
        )}
        <span>{speaking ? stopLabel : listenLabel}</span>
      </button>
      {unavailable ? (
        <span className="text-[11px] font-medium text-[#9A3412]">
          {lang === "mr" ? "या फोनमध्ये आवाज सेवा उपलब्ध नाही." : "Voice playback is unavailable on this device."}
        </span>
      ) : null}
    </div>
  );
}
