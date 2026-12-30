"use client";

import { useState } from "react";
import { ui } from "@/lib/i18n";
import type { Locale, LocalText } from "@/lib/types";

export type RadarPlace = {
  id: string;
  name: LocalText;
  directionsUrl: string | null;
};

type PlottedCoord = {
  km: number;
  deg: number;
  dir: LocalText;
  anchor: "start" | "middle" | "end";
  dx: number;
  dy: number;
};

const PLOTTED: Record<string, PlottedCoord> = {
  dongarwadi: { km: 5.84, deg: 0, dir: { mr: "उत्तर", en: "North" }, anchor: "middle", dx: 0, dy: -11 },
  ane: { km: 4.4, deg: 78, dir: { mr: "पूर्व", en: "East" }, anchor: "middle", dx: 0, dy: -11 },
  pemdara: { km: 7.32, deg: 98, dir: { mr: "पूर्व", en: "East" }, anchor: "middle", dx: -6, dy: 17 },
  anandwadi: { km: 7.05, deg: 135, dir: { mr: "आग्नेय", en: "Southeast" }, anchor: "middle", dx: 0, dy: 17 },
  bangarwadi: { km: 4.82, deg: 168, dir: { mr: "दक्षिण", en: "South" }, anchor: "start", dx: 9, dy: 4 },
  gulunchwadi: { km: 6.94, deg: 188, dir: { mr: "दक्षिण", en: "South" }, anchor: "middle", dx: 0, dy: 17 },
  unchkhadakwadi: { km: 3.33, deg: 222, dir: { mr: "नैऋत्य", en: "Southwest" }, anchor: "end", dx: -9, dy: 4 },
  rajuri: { km: 6.9, deg: 232, dir: { mr: "नैऋत्य", en: "Southwest" }, anchor: "middle", dx: 4, dy: 17 },
  santwadi: { km: 6.79, deg: 272, dir: { mr: "पश्चिम", en: "West" }, anchor: "middle", dx: 8, dy: -11 },
  kelewadi: { km: 6.13, deg: 315, dir: { mr: "वायव्य", en: "Northwest" }, anchor: "middle", dx: 0, dy: -11 },
};

const CX = 210;
const CY = 186;
const MAX_KM = 8;
const MAX_R = 132;

function devDigits(value: string): string {
  const digits = "०१२३४५६७८९";
  return value.replace(/\d/g, (d) => digits[Number(d)] ?? d);
}

function formatKm(km: number, locale: Locale): string {
  const raw = km.toFixed(2);
  return locale === "en" ? `${raw} km` : `${devDigits(raw)} कि.मी.`;
}

function polarPoint(km: number, deg: number) {
  const r = (km / MAX_KM) * MAX_R;
  const rad = (deg * Math.PI) / 180;
  return {
    x: Number((CX + r * Math.sin(rad)).toFixed(1)),
    y: Number((CY - r * Math.cos(rad)).toFixed(1)),
  };
}

export function NeighbourRadarMap({
  locale,
  places,
}: {
  locale: Locale;
  places: RadarPlace[];
}) {
  const copy = ui(locale);
  const en = locale === "en";
  const plottedPlaces = places.filter((p) => Boolean(PLOTTED[p.id]));
  const unplottedPlaces = places.filter((p) => !PLOTTED[p.id]);
  const [selectedId, setSelectedId] = useState<string>(plottedPlaces[0]?.id ?? "unchkhadakwadi");

  const activePlace = plottedPlaces.find((p) => p.id === selectedId) ?? plottedPlaces[0];
  const activeCoord = activePlace ? PLOTTED[activePlace.id] : undefined;
  const activePt = activeCoord ? polarPoint(activeCoord.km, activeCoord.deg) : undefined;

  const rings = [2.5, 5, 7.5];

  return (
    <div className="radar-panel">
      <div className="radar-head">
        <div>
          <p className="atlas-kicker">
            {en ? "Directional locator · Straight-line radius" : "दिशादर्शक नकाशा · सरळ रेषेतील अंतर"}
          </p>
          <h3 className="radar-title">
            {en ? "Nalavane & neighbouring villages (0–8 km)" : "नळवणे आणि शेजारी गावे (०–८ कि.मी.)"}
          </h3>
        </div>
        <span className="radar-scale-pill">
          {en ? "1 ring = 2.5 km" : "प्रत्येक वर्तुळ = २.५ कि.मी."}
        </span>
      </div>

      <div className="radar-svg-wrap">
        <svg
          className="radar-svg"
          viewBox="0 0 420 372"
          role="img"
          aria-label={
            en
              ? "Compass distance diagram showing 10 neighbouring villages around Nalavane within 8 kilometres."
              : "नळवणेभोवती ८ किलोमीटर त्रिज्येतील १० शेजारी गावांचा दिशा आणि अंतर दर्शक आराखडा."
          }
        >
          <rect x="4" y="4" width="412" height="364" rx="14" className="radar-bg" />

          {/* Crosshairs & diagonal bearings */}
          <line x1={CX} y1="28" x2={CX} y2="344" className="radar-axis" />
          <line x1="42" y1={CY} x2="378" y2={CY} className="radar-axis" />
          <line x1="98" y1="74" x2="322" y2="298" className="radar-axis-diag" />
          <line x1="322" y1="74" x2="98" y2="298" className="radar-axis-diag" />

          {/* Range rings with labels placed along the clear NE ray */}
          {rings.map((km) => {
            const r = Number(((km / MAX_KM) * MAX_R).toFixed(1));
            const labelPt = polarPoint(km, km === 2.5 ? 52 : 42);
            const ringLabel = en ? `${km} km` : `${devDigits(String(km))} कि.मी.`;
            return (
              <g key={km}>
                <circle cx={CX} cy={CY} r={r} className="radar-ring" />
                <text x={labelPt.x} y={labelPt.y} textAnchor="middle" className="radar-ring-label">
                  {ringLabel}
                </text>
              </g>
            );
          })}

          {/* Cardinal direction badges */}
          <text x={CX} y="21" textAnchor="middle" className="radar-cardinal">
            {en ? "N" : "उ"}
          </text>
          <text x="394" y={CY + 4} textAnchor="middle" className="radar-cardinal">
            {en ? "E" : "पू"}
          </text>
          <text x={CX} y="361" textAnchor="middle" className="radar-cardinal">
            {en ? "S" : "द"}
          </text>
          <text x="26" y={CY + 4} textAnchor="middle" className="radar-cardinal">
            {en ? "W" : "प"}
          </text>

          {/* Active vector beam */}
          {activePt ? (
            <line
              x1={CX}
              y1={CY}
              x2={activePt.x}
              y2={activePt.y}
              className="radar-vector"
            />
          ) : null}

          {/* Plotted neighbour pins */}
          {plottedPlaces.map((place) => {
            const coord = PLOTTED[place.id];
            if (!coord) return null;
            const pt = polarPoint(coord.km, coord.deg);
            const active = place.id === activePlace?.id;
            const label = en ? place.name.en : place.name.mr;
            return (
              <g
                key={place.id}
                className={active ? "radar-node is-active" : "radar-node"}
                onClick={() => setSelectedId(place.id)}
              >
                <circle cx={pt.x} cy={pt.y} r={active ? 11 : 7} className="radar-node-halo" />
                <circle cx={pt.x} cy={pt.y} r={active ? 5.5 : 4.2} className="radar-node-dot" />
                <text
                  x={pt.x + coord.dx}
                  y={pt.y + coord.dy}
                  textAnchor={coord.anchor}
                  className="radar-node-label"
                >
                  {label}
                </text>
              </g>
            );
          })}

          {/* Center village marker: Nalavane */}
          <g className="radar-center">
            <circle cx={CX} cy={CY} r="13" className="radar-center-halo" />
            <circle cx={CX} cy={CY} r="6.5" className="radar-center-dot" />
            <rect x={CX - 30} y={CY + 11} width="60" height="17" rx="8.5" className="radar-center-pill" />
            <text x={CX} y={CY + 23} textAnchor="middle" className="radar-center-text">
              {en ? "Nalavane" : "नळवणे"}
            </text>
          </g>
        </svg>
      </div>

      {activePlace && activeCoord ? (
        <div className="radar-readout" aria-live="polite">
          <div className="radar-readout-copy">
            <strong>{en ? activePlace.name.en : activePlace.name.mr}</strong>
            <span>
              {formatKm(activeCoord.km, locale)} · {en ? activeCoord.dir.en : activeCoord.dir.mr}
            </span>
          </div>
          {activePlace.directionsUrl ? (
            <a
              className="btn secondary radar-route-btn"
              href={activePlace.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.directions}
              <span className="visually-hidden"> ({copy.external})</span>
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="radar-chips" role="group" aria-label={en ? "Select a neighbouring village" : "शेजारी गाव निवडा"}>
        {plottedPlaces.map((place) => {
          const coord = PLOTTED[place.id];
          const active = place.id === activePlace?.id;
          return (
            <button
              key={place.id}
              type="button"
              className="radar-chip"
              aria-pressed={active}
              onClick={() => setSelectedId(place.id)}
            >
              <span>{en ? place.name.en : place.name.mr}</span>
              {coord ? <small>{en ? `${coord.km.toFixed(1)} km` : `${devDigits(coord.km.toFixed(1))}`}</small> : null}
            </button>
          );
        })}
      </div>

      {unplottedPlaces.length ? (
        <div className="radar-unplotted">
          <span className="radar-unplotted-label">
            {en ? "Also named in regional reports (distance unstated):" : "प्रादेशिक नोंदीत उल्लेख (अंतर दिलेले नाही):"}
          </span>
          <div className="radar-unplotted-links">
            {unplottedPlaces.map((place) => {
              const name = en ? place.name.en : place.name.mr;
              return place.directionsUrl ? (
                <a key={place.id} href={place.directionsUrl} target="_blank" rel="noopener noreferrer">
                  {name}
                  <span className="visually-hidden"> ({copy.external})</span>
                </a>
              ) : (
                <span key={place.id}>{name}</span>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
