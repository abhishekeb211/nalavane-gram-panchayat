"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/mr";
import { ExternalAction } from "../ui/ExternalAction";

export function CinemaVideoCard({
  title,
  poster,
  embedUrl,
  watchUrl,
  dict,
}: {
  title: string;
  poster: string;
  embedUrl: string;
  watchUrl: string;
  dict: Dictionary;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className="space-y-2">
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl border-2 border-[#E2E8F0] bg-[#E0F2FE] shadow-sm">
        {loaded ? (
          <iframe
            src={`${embedUrl}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            aria-label={`${dict.jalyukta.playVideo}: ${title}`}
            className="group relative flex h-full w-full items-center justify-center"
          >
            <Image
              src={poster}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 560px"
              className="object-cover transition duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-[#0F172A]/25 transition group-hover:bg-[#0F172A]/35" />
            <span className="relative z-10 inline-flex min-h-[52px] items-center gap-2.5 rounded-full border border-white bg-white px-6 py-2.5 text-sm font-bold text-[#047857] shadow-xl transition group-hover:scale-105">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>{dict.jalyukta.playVideo}</span>
            </span>
          </button>
        )}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
        <span>{dict.jalyukta.videoNote}</span>
        <ExternalAction href={watchUrl} srHint={dict.site.external} className="font-bold text-[#047857] hover:underline">
          YouTube
        </ExternalAction>
      </div>
    </div>
  );
}
